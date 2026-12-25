"""Dominos : la mer calme est peinte sur une face, la pieuvre sur l'autre. La chute vient de dominos-physique.mjs, le retour est la même chute à l'envers.
CHUTE=chute.bin IMAGES=dom_im.png python dominos.py images 0,3 essai.jpg     (outils : ../../illusions/source/atelier.py)"""
import os, sys; sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../illusions/source'))
from atelier import *
from PIL import Image
NX, NY, DX, DY, w, e, hh, IM = 56, 124, .56, .50, .515, .11, 1., 156; N = NX * NY; D = 2 * IM / FPS; O = {}
P = np.memmap(os.environ['CHUTE'], '<f4', 'r').reshape(IM, N, 7)
def mosaique():          # une couleur moyenne par domino, pour les deux images
    im = Image.open(os.environ['IMAGES']).convert('RGB'); W = im.size[0] // 2; R = []
    for k in (0, 1):
        a = np.asarray(im.crop((k * W, 0, k * W + W, im.size[1])).resize((NX, NY), Image.BOX), float) / 255; g = a.mean(2, keepdims=True); a = np.clip(g + (a - g) * 1.12, 0, 1)
        R.append(np.where(a <= .04045, a / 12.92, ((a + .055) / 1.055) ** 2.4).reshape(N, 3))
    return R
def construire():
    s = vide('Standard', 'None', 0.); s.cycles.max_bounces = 3; ciel('#dfeaf4', .75)
    A, B = mosaique(); b = .018; rng = np.random.default_rng(5); v = rng.normal(1, .035, (N, 1)); A, B = np.clip(A * v, 0, 1), np.clip(B * v, 0, 1)
    # domino chanfreiné : 24 sommets, une facette par arête, donc un petit filet de lumière sur chaque bord
    X, Y, Z = w / 2, e / 2, hh / 2; V, F, G = [], [], []; S3 = [(a, c, d) for a in (-1, 1) for c in (-1, 1) for d in (-1, 1)]
    for a, c, d in S3: V += [(a * X, c * (Y - b), d * (Z - b)), (a * (X - b), c * Y, d * (Z - b)), (a * (X - b), c * (Y - b), d * Z)]
    i = lambda a, c, d, k: S3.index((a, c, d)) * 3 + k
    def face(L, g):
        q = np.array([V[j] for j in L]); n = np.cross(q[1] - q[0], q[2] - q[0]); F.append(L if n @ q.mean(0) > 0 else L[::-1]); G.append(g)
    for a in (-1, 1): face([i(a, -1, -1, 0), i(a, 1, -1, 0), i(a, 1, 1, 0), i(a, -1, 1, 0)], 2)
    for c in (-1, 1): face([i(-1, c, -1, 1), i(1, c, -1, 1), i(1, c, 1, 1), i(-1, c, 1, 1)], 0 if c < 0 else 1)
    for d in (-1, 1): face([i(-1, -1, d, 2), i(1, -1, d, 2), i(1, 1, d, 2), i(-1, 1, d, 2)], 3 if d > 0 else 4)
    for c in (-1, 1):
        for d in (-1, 1): face([i(-1, c, d, 1), i(1, c, d, 1), i(1, c, d, 2), i(-1, c, d, 2)], 0 if c < 0 else 1)
    for a in (-1, 1):
        for d in (-1, 1): face([i(a, -1, d, 0), i(a, 1, d, 0), i(a, 1, d, 2), i(a, -1, d, 2)], 2)
        for c in (-1, 1): face([i(a, c, -1, 0), i(a, c, 1, 0), i(a, c, 1, 1), i(a, c, -1, 1)], 0 if c < 0 else 1)
    n = len(V); O['V'] = np.array(V); lg = [len(f) for f in F]
    FF = [tuple(int(j) + k * n for j in f) for k in range(N) for f in F]; me = bpy.data.meshes.new('dominos'); me.from_pydata([(0, 0, 0)] * (n * N), [], FF); me.update()
    blanc = np.ones(3); C = np.stack([A, B, (A + B) * .3, A * .82 + .18 * blanc, B * .5], 1)          # face, dos, côtés, dessus, dessous
    col = np.repeat(C[:, G], lg, axis=1).reshape(-1, 3); at = me.color_attributes.new('teinte', 'FLOAT_COLOR', 'CORNER'); at.data.foreach_set('color', np.c_[col, np.ones(len(col))].astype('f').ravel())
    m = matiere('domino', '#ffffff', .34, vernis=.25); u = noeud(m, 'VertexColor', layer_name='teinte'); relier(m, u.outputs[0], principe(m).inputs['Base Color']); me.materials.append(m)
    o = bpy.data.objects.new('dominos', me); s.collection.objects.link(o); O['me'] = me
    t = matiere('table', '#15243f', .5); objet('table', [(-400, -400, 0), (400, -400, 0), (400, 400, 0), (-400, 400, 0)], [(0, 1, 2, 3)], t)
    O['bille'] = bille('bille', (0, 0, .42), .42, matiere('bille', '#e3342b', .12, vernis=1.), n=48)
    lampe('SUN', (-9, -17, 20), (0, 0, 0), 3.3, '#fff3e2', angle=4); lampe('SUN', (16, -30, 9), (0, 0, 0), 1.1, '#e6efff', angle=30)
    O['cam'] = camera((0, -60, 60), (0, 0, 0), 85); return s
def trajet(t):          # clés : temps, cible (x, y), distance, hauteur en degrés, cap en degrés
    K = [(0, 0, .3, 106, 58, 0), (1.0, 0, .3, 106, 58, 0), (2.7, -5.0, 9.0, 34, 33, -20), (4.0, 1.5, -5.0, 38, 35, 10), (5.9, 0, 0, 106, 58, 0), (7.3, 0, 0, 106, 58, 0), (9.2, 3.5, -8.0, 46, 40, 24), (10.6, -1.0, 6.0, 50, 42, -12), (12.2, 0, .3, 106, 58, 0), (13, 0, .3, 106, 58, 0)]
    T = [k[0] for k in K]; i = max(0, min(len(K) - 2, sum(x <= t for x in T) - 1)); q = lambda j: np.array(K[max(0, min(len(K) - 1, j))][1:], float); a, b_, c, d = (q(i + z) for z in (-1, 0, 1, 2)); h = T[i + 1] - T[i]; u = (t - T[i]) / h
    pente = lambda j: np.zeros(5) if j in (0, len(K) - 1) or np.allclose(q(j), q(j - 1)) or np.allclose(q(j), q(j + 1)) else (q(j + 1) - q(j - 1)) / (T[j + 1] - T[j - 1])
    m0, m1 = pente(i) * h, pente(i + 1) * h; return (2 * u ** 3 - 3 * u * u + 1) * b_ + (u ** 3 - 2 * u * u + u) * m0 + (3 * u * u - 2 * u ** 3) * c + (u ** 3 - u * u) * m1
def poser(t):
    f = t * FPS; f = f if f < IM else 2 * IM - 1 - f; f = max(0., min(IM - 1., f)); i = int(f); q = np.array(P[i]); u = f - i
    if u > 1e-3 and i < IM - 1: r = np.array(P[i + 1]); r[:, 3:] *= np.sign((q[:, 3:] * r[:, 3:]).sum(1, keepdims=True)); q = q * (1 - u) + r * u; q[:, 3:] /= np.linalg.norm(q[:, 3:], axis=1, keepdims=True)
    p, W_, v = q[:, None, :3], q[:, None, 3:4], q[:, None, 4:]; X = np.broadcast_to(O['V'], (N, *O['V'].shape)); c = 2 * np.cross(v, X); R = X + W_ * c + np.cross(np.broadcast_to(v, X.shape), c) + p
    O['me'].vertices.foreach_set('co', R.astype('f').ravel()); O['me'].update()
    x = lerp(-NX * DX / 2 - 1.2, NX * DX / 2 + 1.2, clamp(f / FPS / 1.15, 0, 1)); y = (NY - 1) / 2 * DY + e / 2 + .44; O['bille'].location = (x, y, .42); O['bille'].rotation_euler = (0, x / .42, 0); O['bille'].hide_render = not -.01 < f / FPS < 1.16
    cx, cy, d, el, cap = trajet(t); el, cap = math.radians(el), math.radians(cap); cible = Vector((cx, cy, .3)); O['cam'].location = cible + Vector((sin(cap) * cos(el), -cos(cap) * cos(el), sin(el))) * d; vise(O['cam'], cible)
if __name__ == '__main__': principal(D, construire, poser, ech=10)
