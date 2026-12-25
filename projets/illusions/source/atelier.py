"""Outils communs aux films en 3D (Blender 5.3 en module : pip install bpy). Un film définit D, construire(), poser(t).
python <film>.py images 0,2.5 planche.jpg [largeur] [échantillons]     images d'essai
python <film>.py rendu dossier [largeur] [échantillons]                 toutes les images ; reprend là où il s'est arrêté"""
import bpy, math, os, random, subprocess, sys, time
import numpy as np
from mathutils import Matrix, Vector
FPS, TAU, pi, sin, cos = 24, math.tau, math.pi, math.sin, math.cos
clamp = lambda x, a=0., b=1.: a if x < a else b if x > b else x
seg = lambda t, a, b: clamp((t - a) / (b - a))
lerp = lambda a, b, k: a + (b - a) * k
sm = lambda k: k * k * (3 - 2 * k)
io = lambda k: 4 * k ** 3 if k < .5 else 1 - (2 - 2 * k) ** 3 / 2
doux = lambda k: k ** 3 * (k * (6 * k - 15) + 10)
lin = lambda c: tuple(((v / 255 / 12.92) if v / 255 <= .04045 else ((v / 255 + .055) / 1.055) ** 2.4) for v in (int(c[i:i + 2], 16) for i in (1, 3, 5)))   # « #rrggbb » vers couleur linéaire

def vide(vue='AgX', look='AgX - Medium High Contrast', expo=0.):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.render.fps = FPS
    s.world = bpy.data.worlds.new('monde'); s.view_settings.view_transform = vue
    try: s.view_settings.look = look
    except TypeError: pass
    s.view_settings.exposure = expo; c = s.cycles
    c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.use_adaptive_sampling = True; c.adaptive_threshold = .03
    c.denoising_quality = c.denoising_prefilter = 'FAST'; c.use_light_tree = False
    c.max_bounces = 5; c.diffuse_bounces = 2; c.glossy_bounces = 4; c.transmission_bounces = 6; c.sample_clamp_indirect = 6; c.caustics_reflective = c.caustics_refractive = False
    s.render.use_persistent_data = True; s.render.film_transparent = False
    return s

def ciel(couleur, force=1.):
    n = bpy.context.scene.world.node_tree.nodes; b = next(x for x in n if x.type == 'BACKGROUND')
    b.inputs['Color'].default_value = (*lin(couleur), 1); b.inputs['Strength'].default_value = force; return b

def matiere(nom, couleur='#ffffff', rugueux=.5, metal=0., vernis=0., verre=0., ior=1.45, lueur=None, force=1., sss=0., sheen=0.):
    m = bpy.data.materials.new(nom); p = next(x for x in m.node_tree.nodes if x.type == 'BSDF_PRINCIPLED'); q = p.inputs
    q['Base Color'].default_value = (*lin(couleur), 1); q['Roughness'].default_value = rugueux; q['Metallic'].default_value = metal
    q['Coat Weight'].default_value = vernis; q['Coat Roughness'].default_value = .06; q['Transmission Weight'].default_value = verre; q['IOR'].default_value = ior
    q['Subsurface Weight'].default_value = sss; q['Sheen Weight'].default_value = sheen
    if lueur: q['Emission Color'].default_value = (*lin(lueur), 1); q['Emission Strength'].default_value = force
    m.diffuse_color = (*lin(couleur), 1); m['p'] = p.name; return m
principe = lambda m: m.node_tree.nodes[m['p']]

def noeud(m, genre, **kw):          # noeud(m, 'TexNoise', Scale=4)
    n = m.node_tree.nodes.new('ShaderNode' + genre)
    for k, v in kw.items():
        if k in n.inputs: n.inputs[k].default_value = v
        else: setattr(n, k, v)
    return n
relier = lambda m, a, b: m.node_tree.links.new(a, b)

def degrade(m, entree, stops, interp='LINEAR'):   # rampe de couleurs [(position, '#rrggbb')]
    r = noeud(m, 'ValToRGB'); e = r.color_ramp; e.interpolation = interp
    while len(e.elements) < len(stops): e.elements.new(.5)
    for x, (p, c) in zip(e.elements, stops): x.position = p; x.color = (*lin(c), 1)
    relier(m, entree, r.inputs[0]); return r.outputs[0]

def objet(nom, V, F, mat=None, lisse=None, parent=None):   # lisse : angle en degrés au-delà duquel l'arête reste vive
    me = bpy.data.meshes.new(nom); me.from_pydata([tuple(map(float, v)) for v in V], [], F); me.validate(); me.update()
    if lisse is not None: me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(lisse))
    o = bpy.data.objects.new(nom, me); bpy.context.scene.collection.objects.link(o)
    for x in (mat if isinstance(mat, (list, tuple)) else [mat] if mat else []): me.materials.append(x)
    if parent: o.parent = parent
    return o

class Amas:          # accumule des formes simples dans un seul maillage (plusieurs matières)
    fin = 1          # multiplie le nombre de facettes des formes rondes, pour les gros plans
    def __init__(s): s.V, s.F, s.M = [], [], []
    def met(s, V, F, m, T=None):
        k = len(s.V); s.V += [tuple(T @ Vector(v)) if T else tuple(v) for v in V]; s.F += [tuple(k + i for i in f) for f in F]; s.M += [m] * len(F)
    def boule(s, T, m, c=(0, 0, 0), r=(1, 1, 1), n=14):          # ellipsoïde
        n *= s.fin; r = (r,) * 3 if isinstance(r, (int, float)) else r; h = n // 2; V = [(c[0], c[1], c[2] - r[2])]
        V += [(c[0] + r[0] * sin(pi * i / h) * cos(TAU * a / n), c[1] + r[1] * sin(pi * i / h) * sin(TAU * a / n), c[2] - r[2] * cos(pi * i / h)) for i in range(1, h) for a in range(n)] + [(c[0], c[1], c[2] + r[2])]
        F = [(0, 1 + (a + 1) % n, 1 + a) for a in range(n)] + [(1 + i * n + a, 1 + i * n + (a + 1) % n, 1 + (i + 1) * n + (a + 1) % n, 1 + (i + 1) * n + a) for i in range(h - 2) for a in range(n)]
        z = len(V) - 1; s.met(V, F + [(z, z - n + a, z - n + (a + 1) % n) for a in range(n)], m, T)
    def tour(s, T, m, profil, n=96, bouts=True):
        n *= s.fin
        V = [(q * cos(a * TAU / n), q * sin(a * TAU / n), z) for q, z in profil for a in range(n)]; k = len(profil)
        s.met(V, [(i * n + a, i * n + (a + 1) % n, (i + 1) * n + (a + 1) % n, (i + 1) * n + a) for i in range(k - 1) for a in range(n)] + ([tuple(range(n))[::-1], tuple((k - 1) * n + a for a in range(n))] if bouts else []), m, T)
    def lame(s, T, m, P, e):          # contour plan P extrudé d'une épaisseur e selon z
        n = len(P); s.met([(x, y, -e / 2) for x, y in P] + [(x, y, e / 2) for x, y in P], [tuple(range(n))[::-1], tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], m, T)
    def tuyau(s, T, m, P, R, n=8, bouts=True):          # tube de rayon variable le long de P
        n *= s.fin; P = [Vector(p) for p in P]; k = len(P); R = R if isinstance(R, (list, tuple)) else [R] * k; V = []; u = Vector((.3, .2, .93)).normalized()
        for i, p in enumerate(P):
            d = (P[min(i + 1, k - 1)] - P[max(i - 1, 0)]).normalized(); a = d.cross(u if abs(d.dot(u)) < .95 else Vector((1, 0, 0))).normalized(); b = d.cross(a); u = a.cross(d)          # le repère suit la courbe sans se tordre
            V += [p + (a * cos(TAU * j / n) + b * sin(TAU * j / n)) * R[i] for j in range(n)]
        F = [(i * n + j, i * n + (j + 1) % n, (i + 1) * n + (j + 1) % n, (i + 1) * n + j) for i in range(k - 1) for j in range(n)]
        s.met(V, F + ([tuple(range(n))[::-1], tuple((k - 1) * n + j for j in range(n))] if bouts else []), m, T)
    def objet(s, nom, mats, lisse=40, parent=None):
        o = objet(nom, s.V, s.F, mats, lisse, parent); o.data.polygons.foreach_set('material_index', s.M); o.data.update(); return o
dep = lambda x=0, y=0, z=0: Matrix.Translation((x, y, z))
rot = lambda a, axe='Z': Matrix.Rotation(a, 4, axe)
ech = lambda x, y=None, z=None: Matrix.Diagonal((x, x if y is None else y, x if z is None else z, 1))

def pave(nom, centre, taille, mat=None, biseau=0., parent=None, seg_=3):
    x, y, z = (a / 2 for a in taille); V = [(i * x, j * y, k * z) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]
    F = [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)]
    o = objet(nom, V, F, mat, 30 if biseau else None, parent); o.location = centre
    if biseau: b = o.modifiers.new('biseau', 'BEVEL'); b.width = biseau; b.segments = seg_
    return o

def tour(nom, profil, n=64, mat=None, lisse=40, parent=None):   # solide de révolution : profil [(rayon, z)]
    V = [(r * cos(a * TAU / n), r * sin(a * TAU / n), z) for r, z in profil for a in range(n)]; k = len(profil)
    F = [(i * n + a, i * n + (a + 1) % n, (i + 1) * n + (a + 1) % n, (i + 1) * n + a) for i in range(k - 1) for a in range(n)]
    if profil[0][0] > 1e-6: F.append(tuple(range(n))[::-1])
    if profil[-1][0] > 1e-6: F.append(tuple((k - 1) * n + a for a in range(n)))
    return objet(nom, V, F, mat, lisse, parent)

def tube(nom, P, r, mat=None, ferme=False, parent=None, res=5, rayons=None):
    c = bpy.data.curves.new(nom, 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = res; c.use_fill_caps = True
    s = c.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = ferme
    for i, p in enumerate(P): s.points[i].co = (*p, 1); s.points[i].radius = rayons[i] if rayons else 1
    o = bpy.data.objects.new(nom, c); bpy.context.scene.collection.objects.link(o)
    if mat: c.materials.append(mat)
    if parent: o.parent = parent
    return o

def bille(nom, centre, r, mat=None, parent=None, n=32):
    o = tour(nom, [(max(1e-7, r * sin(pi * i / (n // 2))), -r * cos(pi * i / (n // 2))) for i in range(n // 2 + 1)], n, mat, 180, parent); o.location = centre; return o

def nul(nom, centre=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(nom, None); bpy.context.scene.collection.objects.link(o); o.location = centre
    if parent: o.parent = parent
    return o

def vise(o, cible, haut='Y'): o.rotation_euler = (Vector(cible) - Vector(o.location)).to_track_quat('-Z', haut).to_euler()

def lampe(genre, pos, cible, force, couleur='#ffffff', taille=1., taille_y=None, angle=None):
    l = bpy.data.lights.new(genre, genre); l.energy = force; l.color = lin(couleur)
    if genre == 'AREA':
        l.size = taille
        if taille_y: l.shape = 'RECTANGLE'; l.size_y = taille_y
    elif genre == 'SUN': l.angle = math.radians(angle or 1)
    elif genre == 'SPOT': l.spot_size = math.radians(angle or 45); l.spot_blend = .4; l.shadow_soft_size = taille
    else: l.shadow_soft_size = taille
    o = bpy.data.objects.new(genre, l); bpy.context.scene.collection.objects.link(o); o.location = pos; vise(o, cible); return o

def camera(pos, cible, focale=50, ortho=None, flou=None, net=None):   # ortho = hauteur visible ; flou = ouverture f/x
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); s = bpy.context.scene; s.collection.objects.link(o); s.camera = o
    c.clip_end = 1000; c.sensor_fit = 'VERTICAL'; c.sensor_height = 36
    if ortho: c.type = 'ORTHO'; c.ortho_scale = ortho
    else: c.lens = focale
    if flou: c.dof.use_dof = True; c.dof.aperture_fstop = flou; c.dof.focus_distance = net
    o.location = pos; vise(o, cible); return o

def principal(D, construire, poser, cle=None, **reglages):   # cle(i) : deux images de même clé sont identiques, une seule est calculée
    mode, a, b = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None
    plus = sys.argv[4:] if mode == 'images' else sys.argv[3:]
    s = construire() or bpy.context.scene; r = s.render; l = int(plus[0]) if plus else 1080
    r.resolution_x, r.resolution_y, r.resolution_percentage = l, l * 16 // 9, 100; s.cycles.samples = int(plus[1]) if len(plus) > 1 else reglages.get('ech', 32)
    r.image_settings.media_type = 'IMAGE'; r.image_settings.file_format = 'JPEG'; r.image_settings.quality = 97
    def image(t, f): poser(t); r.filepath = f + '.tmp.jpg'; bpy.ops.render.render(write_still=True); os.replace(f + '.tmp.jpg', f)
    t0 = time.time()
    if mode == 'images':
        T = [float(x) for x in a.split(',')]; F = []
        for i, t in enumerate(T): F.append(f'{b}_{i}.jpg'); image(t, F[-1])
        subprocess.run(['ffmpeg', '-v', 'error', '-y', *sum([['-i', f] for f in F], []), '-filter_complex', ''.join(f'[{i}]' for i in range(len(F))) + (f'hstack={len(F)}' if len(F) > 1 else 'null'), '-frames:v', '1', b])
        [os.remove(f) for f in F]; print('ESSAI', round((time.time() - t0) / len(T), 1), 's par image')
    else:
        os.makedirs(a, exist_ok=True); vu = {}; n = 0
        for i in range(round(D * FPS)):
            f = f'{a}/{i:04d}.jpg'; k = cle(i) if cle else i
            if not os.path.exists(f):
                if k in vu: os.link(vu[k], f)
                else: image(i / FPS, f); n += 1
                if n % 24 == 1: print('IMAGE', i, round((time.time() - t0) / max(1, n), 1), 's par image', flush=True)
            vu.setdefault(k, f)
        print('FINI', n, 'images', round(time.time() - t0), 's', flush=True)
