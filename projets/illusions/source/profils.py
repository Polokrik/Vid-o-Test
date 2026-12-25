# Le vase aux deux profils (d'après la figure de Rubin) : on peut voir un vase, ou deux visages. Ici le vase est en terre, sur un tour,
# et les visages sont le vide de chaque côté. Quand ils s'embrassent, le col du vase se pince et tout s'effondre.
from atelier import *
D = 12.5; NU, NA = 260, 144
def ligne(P):          # courbe lisse passant par les points (u, r)
    X, Y = np.array(P, float).T; h = np.diff(X); d = np.diff(Y) / h; m = np.empty(len(X)); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(X) - 1): m[i] = 0 if d[i - 1] * d[i] <= 0 else 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])
    def f(x): i = np.clip(np.searchsorted(X, x, 'right') - 1, 0, len(X) - 2); k = (x - X[i]) / h[i]; return (1 + 2 * k) * (1 - k) ** 2 * Y[i] + k * (1 - k) ** 2 * h[i] * m[i] + k * k * (3 - 2 * k) * Y[i + 1] + k * k * (k - 1) * h[i] * m[i + 1]
    return f
U = np.linspace(0, 1, NU)
def visage(bouche=0., moue=0., rire=0.):          # distance à l'axe, du pied (u = 0) au bord (u = 1)
    b = bouche; g = lambda a, k: lerp(a, k, moue)          # g(au repos, au moment du baiser)
    return ligne([(0, 1.12), (.03, 1.12), (.08, 1.02), (.14, .93), (.185, g(.86, .80)), (.215 - .020 * b, g(.66, .54)), (.248 - .034 * b, g(.50, .40)), (.285 - .036 * b, g(.53, .38)), (.318 - .034 * b, g(.70, .46)), (.350 - .030 * b, g(.52, .06)), (.372 - .024 * b, g(.505, .045) + .02 * b), (.392 - .010 * b, g(.68, .05) + .24 * b + .05 * rire), (.412 + .004 * b, g(.505, .045)), (.436, g(.50, .06)), (.462, g(.66, .32)), (.482, g(.60, .34)), (.497, g(.36, .30)), (.520, g(.25, .27)), (.555, g(.33, .34)), (.620, g(.56, .50)), (.680, g(.76, .66)), (.712, g(.785, .69)), (.755, g(.64, .56)), (.815, g(.62, .55)), (.885, g(.71, .65)), (.95, g(.93, .88)), (.985, g(1.04, 1.0)), (1, g(1.045, 1.0))])(U)
BOULE = 1.05 * np.sqrt(np.clip(1 - (U * .999) ** 2.4, 0, 1)) ** .9 + .03; CYL = ligne([(0, .80), (.05, .74), (.5, .60), (.93, .60), (1, .57)])(U)
parle = lambda t, a, b: 0 if not a < t < b else seg(t, a, a + .12) * (1 - seg(t, b - .15, b)) * abs(sin(pi * (t - a) * 2.0)) * (.65 + .35 * sin((t - a) * 5.1))
def etat(t):
    mont = io(seg(t, .5, 1.9)); vis = doux(seg(t, 1.8, 3.2)); moue = io(seg(t, 8.7, 10.1)); chute = seg(t, 10.8, 11.5); fin = chute ** 2 if chute < 1 else 1
    rb = max(0, 1 - abs(t - 11.65) / .28) * .10 - max(0, 1 - abs(t - 12.15) / .3) * .05
    rire = seg(t, 7.6, 7.75) * (1 - seg(t, 8.5, 8.7)); s = .5 + .5 * sin(t * 26)
    mG, mD = max(parle(t, 5.75, 7.5), rire * (.55 + .45 * s)), max(parle(t, 3.75, 5.5), rire * (.55 + .45 * (1 - s)))
    H = lerp(lerp(lerp(1.0, 4.3, mont), 4.9, vis), 1.0 - rb, fin); R = []
    for b in (mG, mD): f = visage(b, moue, rire); r = BOULE + (CYL - BOULE) * mont; r = r + (f - r) * vis; r = r + (BOULE * (1.0 + rb * .9) - r) * fin; R.append(r)
    creux = vis * (1 - fin) + mont * (1 - vis) * .7; peint = sm(seg(t, 2.6, 3.7)) * (1 - seg(t, 10.9, 11.4)); return H, R[0], R[1], creux, peint, moue, fin
def yeux(t): o = io(seg(t, 3.0, 3.45)) * (1 - io(seg(t, 9.0, 9.7))); c = [1 - max(0, 1 - abs(t - a) / .09) for a in (4.7, 6.6, 8.75)]; return o * min(c) * lerp(1, .55, seg(t, 7.6, 7.8) * (1 - seg(t, 8.5, 8.7)))
def tours(t): return t * 13 / D          # treize tours par boucle

def motif():          # décor peint, enroulé autour du vase : bandes, vagues, points
    w, h = 2048, 1024; X, Y = np.meshgrid(np.arange(w) / w, 1 - (np.arange(h) + .5) / h); A = np.ones((h, w, 3)) * np.array(lin('#fff4e2')); peint = lambda m, c: A.__setitem__(m, np.array(lin(c)))
    B, C, O = '#1c4fc4', '#f04a3e', '#f2b233'
    for a, b, c in ((.0, .02, B), (.115, .125, B), (.185, .205, C), (.235, .24, B), (.335, .345, O), (.47, .48, O), (.60, .612, B), (.745, .765, C), (.785, .79, B), (.925, .935, B), (.975, 1, C)): peint((Y >= a) & (Y < b), c)
    peint(np.abs(Y - .068 - .018 * np.sin(TAU * 12 * X)) < .009, C); peint(np.abs(Y - .068 + .018 * np.sin(TAU * 12 * X)) < .005, B)
    def points(y, n, r, c, d=0.): fx = ((X * n + d) % 1 - .5) / n * 3.2; peint(fx ** 2 + ((Y - y) * 1.35) ** 2 < r * r, c)
    points(.155, 30, .020, B); points(.155, 30, .009, O); points(.288, 22, .034, C); points(.288, 22, .020, '#fff4e2'); points(.288, 22, .010, B); points(.40, 16, .045, B); points(.40, 16, .030, O); points(.40, 16, .014, C)
    peint(np.abs(((X * 24) % 1) - .5) * .09 > np.abs(Y - .54) + .012, B); peint(np.abs(((X * 24 + .5) % 1) - .5) * .09 > np.abs(Y - .54) + .012, C); points(.675, 14, .050, C); points(.675, 14, .034, '#fff4e2'); points(.675, 14, .018, B); points(.675, 28, .012, O, 0)
    peint(np.abs(Y - .855 - .030 * np.sin(TAU * 10 * X)) < .012, B); points(.875, 10, .016, O, .25); points(.835, 10, .016, C, .75); points(.955, 40, .010, O)
    im = bpy.data.images.new('motif', w, h, float_buffer=True); im.colorspace_settings.name = 'Linear Rec.709'; im.pixels.foreach_set(np.dstack([A, np.ones((h, w))])[::-1].astype('f4').ravel()); im.pack() if False else None; return im

def construire():
    s = vide('Khronos PBR Neutral', 'None', .05); ciel('#f3ead8', .55); O = {}
    F = [(i * NA + a, i * NA + (a + 1) % NA, (i + 1) * NA + (a + 1) % NA, (i + 1) * NA + a) for i in range(NU - 1) for a in range(NA)]; k = NU * NA; q = NU // 2
    F += [(k + i * NA + a, k + (i + 1) * NA + a, k + (i + 1) * NA + (a + 1) % NA, k + i * NA + (a + 1) % NA) for i in range(q - 1) for a in range(NA)] + [((NU - 1) * NA + a, (NU - 1) * NA + (a + 1) % NA, k + (a + 1) % NA, k + a) for a in range(NA)] + [tuple(k + (q - 1) * NA + a for a in range(NA))]
    m = matiere('terre', '#b5603a', .32, vernis=.35); p = principe(m); uv = noeud(m, 'UVMap'); im = noeud(m, 'TexImage'); im.image = motif(); im.extension = 'REPEAT'; relier(m, uv.outputs[0], im.inputs[0]); mx = noeud(m, 'Mix'); mx.data_type = 'RGBA'; O['mix'] = mx.inputs[0]
    b = noeud(m, 'TexNoise', Scale=5.); mp = noeud(m, 'Mapping'); mp.inputs['Scale'].default_value = (3, 26, 1); relier(m, uv.outputs[0], mp.inputs[0]); relier(m, mp.outputs[0], b.inputs[0]); r = degrade(m, b.outputs[0], [(.3, '#8f4526'), (.7, '#d07b4c')]); relier(m, r, mx.inputs[6]); relier(m, im.outputs[0], mx.inputs[7]); relier(m, mx.outputs[2], p.inputs['Base Color'])
    bp = noeud(m, 'Bump', Strength=.22, Distance=.05); relier(m, b.outputs[0], bp.inputs['Height']); relier(m, bp.outputs[0], p.inputs['Normal']); O['bosse'] = bp.inputs['Strength']
    o = objet('vase', [(0, 0, 0)] * (k + q * NA), F, m) if False else None
    V = np.zeros((k + q * NA, 3)); V[:, 0] = np.arange(len(V)) * 1e-4; me = bpy.data.meshes.new('vase'); me.from_pydata(V.tolist(), [], F); me.shade_smooth(); me.materials.append(m); o = bpy.data.objects.new('vase', me); s.collection.objects.link(o); O['vase'] = me; me.uv_layers.new(name='UVMap'); me.materials.append(m)
    L = np.empty(len(me.loops), 'i4'); me.loops.foreach_get('vertex_index', L); O['L'] = L; idx = L.copy(); a = idx % NA; i = idx // NA; dedans = idx >= k; n4 = (len(L) - NA) // 4
    premier = np.concatenate([np.repeat(a[:n4 * 4].reshape(-1, 4).min(1), 4), np.zeros(NA, 'i4')]); boucle = np.concatenate([np.repeat((a[:n4 * 4].reshape(-1, 4).max(1) - a[:n4 * 4].reshape(-1, 4).min(1)) > 1, 4), np.zeros(NA, bool)]); O['ua'] = np.where(boucle & (a == 0), NA, a) / NA; O['va'] = np.where(dedans, 1 - (idx - k) // NA / NU, i / (NU - 1))
    tour_ = Amas(); I = Matrix.Identity(4); tour_.tour(I, 0, [(1.62, -.30), (1.70, -.26), (1.70, -.06), (1.66, -.01), (1.60, 0)], 128); tour_.tour(I, 1, [(1.705, -.20), (1.735, -.16), (1.705, -.12)], 128, False)
    for j in range(40): tour_.boule(rot(j * TAU / 40), 1, (1.45, 0, 0), .028, 10)
    O['tour'] = tour_.objet('tour', [matiere('plateau', '#2a1c3d', .35, vernis=.6), matiere('laiton', '#e0a63e', .22, .95)], 40); pave('table', (0, 0, -2.80), (30, 5.2, 4.88), matiere('table', '#3b2352', .5, vernis=.2), .06)
    for sgn, c in ((-1, '#f2533f'), (1, '#2368d8')): fm = matiere('fond', '#000000', 1, lueur=c, force=1.0); principe(fm).inputs['Specular IOR Level'].default_value = 0; objet('fond', [(0, 4, -8), (sgn * 20, 4, -8), (sgn * 20, 4, 14), (0, 4, 14)], [(0, 1, 2, 3) if sgn > 0 else (3, 2, 1, 0)], fm)
    O['yeux'] = []; blanc, encre, iris = (matiere(n, '#000000', 1, lueur=c) for n, c in (('blanc', '#fff6e6'), ('encre', '#1b1030'), ('iris', '#f2b233')))
    for sgn in (-1, 1):
        base = nul('oeil'); am = lambda w, h: [(w * cos(j * TAU / 40), 0, h * sin(j * TAU / 40) * (1 if sin(j * TAU / 40) > 0 else .8)) for j in range(40)]; P = []
        for w, h, mt, y in ((.36, .235, encre, 0), (.30, .185, blanc, -.01)): P.append(objet('oeil', [(x, y, z) for x, _, z in am(w, h)], [tuple(range(40))], mt, None, base))
        pu = [objet('iris', [(r_ * cos(j * TAU / 32), y, r_ * sin(j * TAU / 32)) for j in range(32)], [tuple(range(32))], mt, None, base) for r_, mt, y in ((.155, iris, -.02), (.085, encre, -.03), (.03, blanc, -.04))]
        sou = tube('sourcil', [(-.36 + .72 * j / 12, 0, .10 * sin(pi * j / 12)) for j in range(13)], .045, encre, rayons=[.4 + .8 * sin(pi * (j + 1) / 14) for j in range(13)]); pli = tube('paupiere', [(-.33 + .66 * j / 12, 0, -.10 * sin(pi * j / 12)) for j in range(13)], .032, encre); O['yeux'].append((sgn, base, P, pu, sou, pli))
    lampe('AREA', (-4, -6, 6.5), (0, 0, 2.4), 620, '#fff0dc', 2.2); lampe('AREA', (5, -4.5, 3), (0, 0, 2.2), 210, '#d6e4ff', 3); lampe('AREA', (0, -3, 9), (0, 0, 0), 120, '#ffffff', 2)
    el = math.radians(7); camera((0, -30 * cos(el), 2.05 + 30 * sin(el)), (0, 0, 2.05), ortho=7.5); globals()['O'] = O; return s
TH = np.arange(NA) * TAU / NA; CO, SI = np.cos(TH), np.sin(TH); W = .5 + .5 * CO
def poser(t):
    H, rG, rD, creux, peint, moue, fin = etat(t); vib = 1 + .006 * np.sin(TAU * tours(t) + TH)          # la terre n'est jamais parfaitement centrée
    r = (rG[:, None] * (1 - W) + rD[:, None] * W) * vib; Z = np.repeat((U * H)[:, None], NA, 1); V = np.stack([r * CO, r * SI, Z], 2).reshape(-1, 3); q = NU // 2; j = NU - 1 - np.arange(q); e = np.minimum(.075, r[j] * .5)
    prof = 1 - creux * np.linspace(0, 1, q)[:, None]; plein = np.maximum(.004, (r[-1:] - .01) * np.linspace(1, 0, q)[:, None]); ri = lerp(plein, np.maximum(.004, r[j] - e), sm(clamp(creux * 6))); zi = lerp(H - np.linspace(0, .02, q)[:, None] * H, Z[j], creux); V2 = np.stack([ri * CO, ri * SI, zi], 2).reshape(-1, 3)
    me = O['vase']; me.vertices.foreach_set('co', np.concatenate([V, V2]).astype('f4').ravel()); uv = np.stack([O['ua'] - tours(t) % 1, O['va']], 1); me.uv_layers[0].data.foreach_set('uv', uv.astype('f4').ravel()); me.update(); me.update_tag()
    O['mix'].default_value = peint; O['bosse'].default_value = lerp(.35, .05, peint); O['tour'].rotation_euler.z = TAU * tours(t); o = yeux(t); vu = 3.0 < t < 10.75; pl = seg(t, 3.0, 3.2) * (1 - seg(t, 10.7, 10.78))
    for sgn, base, P, pu, sou, pli in O['yeux']:
        rr = (rD if sgn > 0 else rG); x = sgn * (float(rr[round(.70 * NU)]) + .60 + .06 * moue); z = H * .672 * cos(math.radians(7)) - .49; base.location = (x, 3.9, z); base.scale = (1, 1, max(.001, o)); regard = -sgn * .10; bas = -.02 * sin(t * 2)
        for a in P + pu: a.hide_render = not vu or o < .04
        for a in pu: a.location = (regard + (.03 if a is pu[2] else 0), 0, bas + (.04 if a is pu[2] else 0))
        dit = parle(t, 3.75, 5.5) if sgn > 0 else parle(t, 5.75, 7.5); sou.location = (x, 3.88, z + .38 + .10 * dit - .06 * (1 - o)); sou.rotation_euler.y = sgn * .12; sou.hide_render = pli.hide_render = not vu; pli.hide_render = not vu or o > .10; pli.location = (x, 3.87, z + .02); sou.scale = pli.scale = (max(.01, pl),) * 3
if __name__ == '__main__': principal(D, construire, poser, ech=12)
