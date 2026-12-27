"""Le flamant qui boit le tableau. Tout est peint avec le skill paint (paintkit) ; l'aquarelle est ensuite traitée comme une densité de pigment :
une couleur = papier x exp(-densité), donc on peut la déplacer, la vider ou la remettre sans jamais mélanger de gris.
python flamant.py images 0,2,5 planche.png [largeur]      python flamant.py rendu dossier [part] [parts]"""
import sys, os, math, numpy as np, cv2
RACINE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..'); sys.path.insert(0, os.path.join(RACINE, 'skills/design/paint')); os.environ.setdefault('CANVAS_WORKERS', '0'); cv2.setNumThreads(1)
from paintkit import Canvas, hex_rgb as C
W, H, FPS, D, TAU, EAU = 1080, 1920, 24, 14., math.tau, 1440
clamp = lambda x, a=0., b=1.: np.minimum(b, np.maximum(a, x)); seg = lambda t, a, b: float(clamp((t - a) / (b - a))); sm = lambda k: k * k * (3 - 2 * k); lerp = lambda a, b, k: a + (b - a) * k
def flow(K, t):          # poses enchaînées sans arrêt ni dépassement (rossark-motion-skill), refermées sur la boucle
    n = len(K); t %= D; T = lambda i: K[i % n][0] + D * (i // n); V = lambda i: np.asarray(K[i % n][1], float); i = max([j for j in range(n) if K[j][0] <= t], default=-1)
    def m(i): a, b = (V(i) - V(i - 1)) / (T(i) - T(i - 1)), (V(i + 1) - V(i)) / (T(i + 1) - T(i)); s = a + b; return np.where(a * b <= 0, 0, 2 * a * b / np.where(np.abs(s) < 1e-9, 1, s))
    h = T(i + 1) - T(i); u = (t - T(i)) / h; a, b, q, r = V(i), V(i + 1), m(i) * h, m(i + 1) * h; return a + u * (q + u * ((3 * (b - a) - 2 * q - r) + u * (q + r - 2 * (b - a))))
houle = lambda t, n, p=0.: math.sin(TAU * (t * n / D + p))
def bruit(pas, graine, octaves=4):          # bruit lisse sur toute l'image
    r = np.random.default_rng(graine); o = np.zeros((H, W), 'f'); a, s = .5, 0.
    for k in range(octaves): p = max(3, pas / 2 ** k); g = r.random((int(H / p) + 4, int(W / p) + 4)).astype('f'); o += a * cv2.resize(g, (W, H), interpolation=cv2.INTER_CUBIC); s += a; a *= .5
    return o / s
class Toile(Canvas):
    def __init__(s, graine, marge=0): super().__init__(W + 2 * marge, H, seed=graine, paper='#ffffff'); s.m = marge
    def tache(s, P, c, a=.12, n=5, flou=3., var=.2, gr=.35, bord=.55, prof=3): s.watercolor_blob(np.asarray(P, 'f') + np.array([s.m, 0], 'f'), C(c), layers=n, alpha=a, softness=flou, depth=prof, variance=var, granulation=gr, edge=bord)
    def trait(s, P, c, l, a=.6, fin=(.15, .1), flou=1., tex=.35, w=1.): s.stroke(np.asarray(P, 'f') + np.array([s.m, 0], 'f'), C(c), l, taper=fin, alpha=a, softness=flou, wobble=w, texture=tex)
    def densite(s): return -np.log(np.clip(s.to_uint8()[:, s.m:s.m + W].astype('f') / 255, .012, 1))
def tableau():          # le couchant : le ciel, les monts, le lac salé
    v = Toile(5, 120); r = v.rng
    v.wash(0, 620, C('#4b56a6'), C('#e2568f'), alpha=.86, mottling=.6, wobble=26, softness=16, feather=240); v.wash(420, 1060, C('#ee5c86'), C('#ffb04a'), alpha=.82, mottling=.5, wobble=20, softness=14, feather=200)
    for x, y, a, b, c, q in ((180, 230, 330, 60, '#3d3f93', .10), (860, 330, 380, 58, '#7a3d95', .10), (330, 520, 420, 50, '#b0367c', .10), (900, 610, 300, 40, '#c93a6d', .11), (120, 700, 300, 34, '#d8493f', .10), (660, 770, 420, 28, '#e0552f', .10), (520, 120, 260, 40, '#343a8c', .09)): v.tache(v.ellipse_points(x, y, a, b, n=60, jitter=.22), c, q, 5, 9, .35)
    v.tache(v.ellipse_points(330, 905, 96, 96, n=50), '#ffe14d', .10, 4, 3, .04, .2, .6); v.tache(v.ellipse_points(330, 905, 190, 180, n=50, jitter=.1), '#ff9d3c', .07, 4, 34, .2)
    X = np.linspace(-180, W + 180, 70)
    for y, h, c, a, f in ((1040, 110, '#9c4a93', .13, 6), (1056, 64, '#5d3b86', .16, 3)): Y = y - h * np.abs(.6 * np.sin(X / 190 + r.uniform(0, 6)) + .4 * np.sin(X / 83 + r.uniform(0, 6))) - r.normal(6, 4, 70); v.tache([*zip(X, Y), (W + 180, y + 26), (-180, y + 26)], c, a, 5, f, .08)
    v.wash(1050, H, C('#ff9a56'), C('#6a4aa6'), alpha=.88, mottling=.5, wobble=5, softness=4, feather=20); v.wash(1240, 1720, C('#ea5a86'), C('#b5488f'), alpha=.40, mottling=.6, wobble=40, softness=30, feather=200)
    for i in range(120):
        y = 1066 + 850 * (i / 120) ** 1.35; x = r.uniform(-160, 1060); l = r.uniform(80, 320) * (.35 + (y - 1000) / 900); c = ('#c23a72', '#7a3f97', '#e2553d', '#5a3f96')[int(r.integers(4))]; v.trait([(x, y), (x + l * .5, y + r.uniform(-5, 5)), (x + l, y + r.uniform(-4, 4))], c, 5 + 12 * (y - 1000) / 900, .30, (.5, .5), 2.4)
    for i in range(16): y = 1070 + i * 26; l = 60 + i * 5; v.trait([(330 - l + r.uniform(-30, 30), y), (330 + r.uniform(-20, 20), y + 3), (330 + l + r.uniform(-30, 30), y)], '#ffb02e', 8, .32, (.5, .5), 2.4)
    for x, k in ((640, 1.), (700, .8), (745, 1.1), (905, .9), (948, .7)): v.trait([(x, 1092), (x + 1, 1092 - 34 * k)], '#7c2a5e', 3, .7); v.trait([(x - 12 * k, 1092 - 38 * k), (x + 12 * k, 1092 - 42 * k)], '#7c2a5e', 13 * k, .6, (.3, .3)); v.trait([(x + 10 * k, 1092 - 42 * k), (x + 20 * k, 1092 - 62 * k), (x + 12 * k, 1092 - 78 * k), (x + 22 * k, 1092 - 80 * k)], '#7c2a5e', 4 * k, .7)
    return v.densite()
# --- l'oiseau : cou en six points, angle de la tête ; tout le reste en découle
COU = {'boit': [(622, 822), (706, 684), (836, 690), (900, 880), (893, 1110), (866, 1318)], 'droit': [(622, 822), (786, 822), (800, 640), (656, 520), (620, 352), (752, 262)], 'recul': [(622, 822), (776, 850), (742, 664), (566, 580), (440, 440), (520, 316)], 'jette': [(622, 822), (672, 650), (800, 556), (930, 610), (968, 756), (930, 900)], 'penche': [(622, 822), (770, 780), (830, 600), (720, 440), (690, 290), (820, 226)]}
q = lambda n, dx=0, dy=0: [(x + dx * (i / 5) ** 1.5, y + dy * (i / 5) ** 1.5) for i, (x, y) in enumerate(COU[n])]
def segs(P): d = np.diff(np.asarray(P, float), axis=0); return np.r_[np.degrees(np.arctan2(d[:, 1], d[:, 0])), np.hypot(d[:, 0], d[:, 1])]          # le cou tourne autour de ses articulations : on enchaîne des angles et des longueurs, jamais des points
def deplie(A, L): a = np.radians(A); P = np.vstack([[0, 0], np.cumsum(np.c_[np.cos(a) * L, np.sin(a) * L], 0)]) + [622, 822]; x = P[:, 0]; P[:, 0] = np.where(x > 800, 800 + 215 * np.tanh((x - 800) / 215), x); return P
arc = lambda *a: np.r_[a, [176, 180, 190, 190, 180]]
K_COU = [(0, q('boit')), (1.4, q('boit', 6, 8)), (2.8, q('boit', -8, 0)), (4.0, q('boit', 2, 6)), (4.4, arc(-74, -34, 36, 86, 82)), (4.75, arc(-68, -92, -72, -8, 48)), (5.25, q('droit', 10, 0)), (5.7, q('droit', -14, 22)), (6.25, q('penche')), (6.8, q('droit', 0, 26)), (7.5, q('recul', 10, 20)), (7.93, q('recul', -34, -30)), (8.12, q('jette')), (8.5, q('jette', -26, -30)), (8.9, arc(-70, -94, -70, 0, 54)), (9.3, q('droit', 16, 12)), (10.2, q('penche', 0, 14)), (11.2, q('droit', -10, 10)), (11.9, q('penche', 10, 20)), (12.35, arc(-62, -96, -84, -20, 44)), (12.8, arc(-72, -36, 36, 86, 84)), (13.3, q('boit', 0, -30))]
K_COU = [(a, b if isinstance(b, np.ndarray) else segs(b)) for a, b in K_COU]
K_TETE = [(0, 128), (1.4, 124), (2.8, 131), (4.0, 127), (4.4, 116), (4.75, 74), (5.25, 20), (5.7, 30), (6.25, 4), (6.8, 26), (7.5, -28), (7.93, -52), (8.12, 78), (8.5, 66), (9.3, 24), (10.2, 40), (11.2, 14), (11.9, 36), (12.35, 80), (12.8, 112), (13.3, 125)]
K_CORPS = [(0, .97), (4.0, 1.07), (5.2, 1.11), (6.1, 1.10), (6.25, 1.17), (6.5, 1.10), (7.5, 1.16), (7.9, 1.22), (8.12, .93), (8.5, .97), (9.4, .95), (12, .97)]
CLIN = ((2.2, .10), (4.9, .10), (5.75, .12), (9.55, .10), (9.95, .09), (11.5, .10))
def oeil_ferme(t):
    k = seg(t, 7.55, 7.8) * (1 - sm(seg(t, 8.45, 8.75)))
    for c, l in CLIN: u = t - c; k = max(k, 0 if abs(u) > .4 else clamp(1 + u / .11) if u < 0 else 1. if u < .04 else 1 - clamp((u - .04) / .2))
    return float(k)
def courbe(P, n=64):
    P = np.asarray(P, float); m = len(P); Q = np.vstack([2 * P[0] - P[1], P, 2 * P[-1] - P[-2]]); o = []
    for j in range(n): f = j / (n - 1) * (m - 1); i = min(m - 2, int(f)); u = f - i; a, b, c, d = Q[i:i + 4]; o.append(.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3))
    return np.array(o)
def ruban(P, l): d = np.gradient(P, axis=0); d /= np.linalg.norm(d, axis=1, keepdims=True) + 1e-9; n = np.c_[-d[:, 1], d[:, 0]] * np.asarray(l)[:, None]; return np.vstack([P + n, (P - n)[::-1]])
def pose(t):
    r = 8 * houle(t, 4); Q = flow(K_COU, t); K = deplie(Q[:5], Q[5:]) + np.array([[0, 0], [3, 0], [5, 2], [6, 3], [7, 5], [8, 6]]) * [houle(t, 5, .1), houle(t, 7, .3)]; g = float(flow([(a, [b]) for a, b in K_CORPS], t)[0]) * (1 + .010 * houle(t, 6)); an = math.radians(float(flow([(a, [b]) for a, b in K_TETE], t)[0]) + 2.5 * houle(t, 6, .4))
    c = np.array([466., 872 + r * .3]); B = lambda P: (np.asarray(P, float) * [g ** .6, g] + c); K[0] = B([(84, -16)])[0]; K[1] += (B([(150, -52)])[0] - [622, 822]) * .6
    N = courbe(K); e = np.interp(np.linspace(0, 1, len(N)), [0, .06, .16, .4, .85, 1], [30, 72 * g, 54 * g, 31, 26, 31]); R = np.array([[math.cos(an), -math.sin(an)], [math.sin(an), math.cos(an)]]); T = lambda P: np.asarray(P, float) @ R.T + N[-1]
    return dict(N=N, e=e, B=B, T=T, g=g, bec=T([(150, 78)])[0], an=an)
CORPS = [(-268, 30), (-190, -58), (-70, -126), (70, -132), (170, -84), (206, -6), (170, 78), (70, 128), (-60, 122), (-170, 82)]
TETE = [(-40, -30), (-8, -52), (36, -48), (62, -20), (66, 14), (40, 40), (-6, 42), (-38, 20)]
BEC = [(46, -26), (92, -18), (132, 8), (152, 48), (148, 82), (122, 70), (98, 44), (52, 34)]; BOUT = [(118, 0), (140, 18), (153, 50), (149, 84), (128, 74), (112, 48), (106, 22)]
def pattes(p, t):
    g = p['B']; k = 7 * houle(t, 3, .2); a, b = g([(-28, 100)])[0], g([(64, 104)])[0]; f = 10 * houle(t, 4, .6) + 60 * seg(t, 8.02, 8.16) * (1 - sm(seg(t, 8.3, 9.2)))
    return [np.array([a, (a[0] + k * .5 - 6, a[1] + 120), (448 + k * .3, 1220), (452, 1330), (450, EAU + 10)]), np.array([b, (b[0] + 46, b[1] + 70 + f * .2), (b[0] + 60 + f * .4, b[1] + 150 + f * .3)]), np.array([(b[0] + 60 + f * .4, b[1] + 150 + f * .3), (b[0] - 30 + f, b[1] + 172 + f * .4), (b[0] - 118 + f * 1.5, b[1] + 168 + f)])]
def oiseau(t):          # rend la densité rose, la densité d'ombre et d'encre, le masque, et la distance au bec le long du corps
    p = pose(t); N, e, B, T = p['N'], p['e'], p['B'], p['T']; J = pattes(p, t); her = seg(t, 8.0, 8.14) * (1 - sm(seg(t, 8.6, 10.2))); corps = courbe(B(CORPS + [CORPS[0]]), 70)[:-1]; cou = ruban(N, e); bec = courbe(T(BEC + [BEC[0]]), 30)[:-1]; tete = courbe(T(TETE + [TETE[0]]), 30)[:-1]
    r = np.random.default_rng(3); plumes = []          # queue et ailes
    for i in range(30):
        u = i / 29; x, y = -40 - 170 * u + r.uniform(-20, 20), -60 + 120 * r.random(); l = r.uniform(80, 150) * (1 + .3 * her); a = math.pi - .10 + r.uniform(-.16, .16) + .05 * houle(t, 5, u) - her * (r.uniform(-.2, 1.2)); A = B([(x, y)])[0]; plumes.append(np.array([A, A + [math.cos(a) * l * .5, math.sin(a) * l * .5 + 8], A + [math.cos(a) * l, math.sin(a) * l + 26]]))
    # rose
    base = 0.
    for g_, P, a in ((20, corps, .17), (23, cou, .17), (24, tete, .18)): v = Toile(g_); v.tache(P, '#ff7b93', a, 5, 2, .06); base = np.maximum(base, v.densite())
    v = Toile(21); v.tache(B([(-230, 20), (-120, -40), (60, -30), (120, 40), (40, 96), (-110, 90)]), '#f0385f', .13, 4, 5, .22)
    for i, P in enumerate(plumes): v.trait(P, ('#ee2f58', '#ff6a6a', '#d81f52')[i % 3], 24, .46, (.1, .6), 1.4)
    for P, l in ((J[0], 13), (J[1], 13), (J[2], 11)): v.flat_shape(ruban(courbe(P, 24), [l * .62] * 24).astype('f'), C('#ee3a62'), .95, 1., .25, .5)
    v.trait(N[6:] + np.c_[-e[6:] * .3, e[6:] * .2], '#ee4468', 16, .30, (.3, .3), 3); rose = np.maximum(base, 0) + v.densite()
    # ombre bleue, bec, encre : toujours là
    v = Toile(22); v.tache(B([(-240, 40), (-100, 70), (80, 60), (180, 20), (150, 90), (60, 128), (-70, 122), (-180, 84)]), '#7f95c4', .07, 4, 7, .15); v.trait(N[3:] + np.c_[-e[3:] * .55, e[3:] * .25], '#7f95c4', 15, .26, (.3, .3), 3); v.trait(tete[14:26], '#7f95c4', 11, .3, (.3, .3), 2)
    for i, P in enumerate(plumes): v.trait(P + [0, 6], '#6f86b8', 6, .30, (.1, .6), 1)
    for P in plumes[18:26]: v.trait(P[1:] + [-6, 14], '#2a2440', 15, .55, (.2, .5), 1.2)
    for P, l in ((J[0], 5), (J[1], 5), (J[2], 5)): v.trait(P + [4, 0], '#8a93b5', l, .5, (.05, .05), 1.)
    v.tache(v.ellipse_points(*J[0][2], 13, 16, n=16), '#8a7fa8', .12, 3, 1.5); v.tache(bec, '#f0a56c', .30, 4, 1.4, .05); v.trait(np.vstack([bec, bec[:1]]), '#8a4a3a', 4, .55); v.tache(courbe(T(BOUT + [BOUT[0]]), 24)[:-1], '#1c1a2c', .42, 4, 1.2, .05, .2); v.trait(T([(56, 20), (96, 26), (126, 56)]), '#5b3344', 4, .7)
    v.outline(np.asarray(cou[:64], 'f')[8:], C('#5a5a86'), 2.2, .7, .35, closed=False); v.outline(np.asarray(cou[64:], 'f')[:56], C('#5a5a86'), 2.2, .7, .35, closed=False)
    f = oeil_ferme(t); o = T([(24, -12)])[0]; ec = 1.25 if 6.2 < t < 6.5 else 1.
    if f < .85: cv = Toile(1); v.flat_shape(np.asarray(v.ellipse_points(*o, 17 * ec, 17 * ec * (1 - f), n=24, jitter=0), 'f'), C('#ffd23c'), .95, 1., 0., .3); v.flat_shape(np.asarray(v.ellipse_points(*(o + [2, 1]), 9.5, 9.5 * (1 - f), n=20, jitter=0), 'f'), C('#141226'), 1., .8, 0., 0.); v.outline(np.asarray(v.ellipse_points(*o, 18 * ec, 18 * ec * (1 - f), n=24, jitter=0), 'f'), C('#141226'), 3.4, .7, .9, closed=True)
    else: v.trait(T([(6, -10), (24, -2), (42, -12)]), '#141226', 5, .95)
    if f > .5 and 7.5 < t < 8.8: v.trait(T([(4, -36), (26, -24), (46, -22)]), '#3b3560', 6, .8)
    encre = v.densite(); A = np.zeros((H, W), 'f'); cv2.fillPoly(A, [np.round(np.asarray(cou) * 8).astype(np.int32)], 1., cv2.LINE_AA, 3); v = Toile(25); v.outline(np.asarray(corps, 'f'), C('#5a5a86'), 2.2, .7, .28, closed=True); encre = encre + v.densite() * (1 - A)[..., None]
    # masque et chemin de la couleur (0 au bec, 1 au bout de la queue)
    M = np.zeros((H, W), 'f'); S = np.full((H, W), 1.1, 'f'); I = lambda P: [np.round(np.asarray(P) * 8).astype(np.int32)]; poly = lambda A, P, c: cv2.fillPoly(A, I(P), c, cv2.LINE_AA, 3)
    for P, l in ((J[0], 13), (J[1], 13), (J[2], 11)): cv2.polylines(M, I(courbe(P, 20)), False, 1., l, cv2.LINE_AA, 3)
    for P in plumes: cv2.polylines(M, I(courbe(P, 8)), False, 1., 17, cv2.LINE_AA, 3)
    for P in (corps, cou, tete, bec): poly(M, P, 1.)
    gx = np.linspace(0, W - 1, W, dtype='f')[None]; S[:] = .98 - .42 * clamp((gx - 230) / 420); yy = np.arange(H, dtype='f')[:, None]; S = np.maximum(S, (.70 + .35 * clamp((yy - 990) / 440)) * (yy > 985)).astype('f')
    for i in range(len(N)): u = 1 - i / (len(N) - 1); cv2.circle(S, tuple(int(a) for a in N[i]), int(e[i] + 16), .06 + .5 * u, -1)
    cv2.circle(S, tuple(int(a) for a in T([(6, -4)])[0]), 64, .05, -1); poly(S, T(np.array(BEC) * 1.1), .0); S = cv2.GaussianBlur(S, (0, 0), 7); return rose, encre, cv2.GaussianBlur(M, (0, 0), .8), S, p
# --- le pigment
class Monde: pass
def prepare():
    m = Monde(); m.T = tableau(); m.n1 = bruit(150, 1); m.n2 = bruit(46, 2); m.n3 = bruit(300, 3); g = Toile(9); g.paper_texture(.03); m.papier = g.to_uint8().astype('f') / 255 * np.array([1., .992, .972], 'f')
    m.X, m.Y = np.meshgrid(np.arange(W, dtype='f'), np.arange(H, dtype='f')); m.c = pose(2.)['bec'] + [0, 14]; m.s = pose(8.12)['bec']
    r = np.random.default_rng(12); m.G = []; Ta = np.full((H // 2, W // 2), 99., 'f'); x2, y2 = m.X[::2, ::2], m.Y[::2, ::2]; no = m.n2[::2, ::2]; no3 = m.n1[::2, ::2]
    for i in range(110):
        a = r.uniform(0, TAU); d = 120 + 1500 * r.random() ** .8; x, y = m.s[0] + math.cos(a) * d, m.s[1] + math.sin(a) * d
        if not (-60 < x < W + 60 and -60 < y < H + 60): continue
        vol = .10 + d / 1500 * .42 + r.uniform(0, .10); t0 = 8.08 + r.uniform(0, .16); m.G.append((x, y, t0, vol, r.uniform(7, 24), r.uniform(-60, 120))); q = np.hypot(x2 - x, y2 - y) * (1 + 1.0 * (no - .5) + .7 * (no3 - .5)); Ta = np.minimum(Ta, t0 + vol + (np.maximum(q - 26, 0) / 300) ** 1.35)
    m.Ta = cv2.GaussianBlur(cv2.resize(Ta, (W, H), interpolation=cv2.INTER_CUBIC), (0, 0), 1.5); m.tmax = float(m.Ta.max()); return m
def fond(m, t):
    if t < 8.0:          # un puits : r² source = r² + débit, avec la spirale qui va avec ; la bordure se défait en doigts
        k = seg(t, .35, 4.35); Q = (k ** 1.55) * 2.9e6
        if k <= 0: return m.T
        dx, dy = m.X - m.c[0], m.Y - m.c[1]; r2 = dx * dx + dy * dy + 1; rs = np.sqrt(r2 + Q * (1 + 1.1 * (m.n1 - .5) + .5 * (m.n2 - .5))); f = rs / np.sqrt(r2); a = .55 * np.log(f); ca, sa = np.cos(a), np.sin(a)
        mx, my = m.c[0] + (dx * ca - dy * sa) * f, m.c[1] + (dx * sa + dy * ca) * f; bord = np.minimum(np.minimum(mx, W - mx), np.minimum(my, H - my)) if k > 0 else 1; dedans = sm(clamp(bord / (30 + 60 * k)))
        z = cv2.remap(m.T, mx.astype('f'), my.astype('f'), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); dedans = dedans * (1 - seg(t, 4.15, 4.55)); liseré = np.exp(-((bord - 26) / 22) ** 2) * .35 * (k > .02) * (1 - seg(t, 4.15, 4.55)); reste = .05 * (1 - .4 * seg(t, 4.5, 7.5)); return z * (dedans * (1 + liseré))[..., None] + m.T * (reste * (1 - dedans))[..., None]
    u = t - m.Ta; k = sm(clamp(u / .22)); anneau = np.exp(-((u - .16) / .11) ** 2) * .55 * (u > -.05); return m.T * (np.maximum(.03, k) * (1 + anneau) + .10 * np.exp(-((u - .6) / .5) ** 2) * (u > 0) * m.n2)[..., None]
def ronds(m, t):          # ronds dans l'eau autour de la patte, et du bec quand il boit
    Z = np.zeros((H, W), 'f')
    def cercle(x, y, r, f, l):
        P = np.array([(x + r * math.cos(a) * (1 + .02 * math.sin(3 * a + r * .02)), y + r * .24 * math.sin(a)) for a in np.linspace(0, TAU, 64)]); cv2.polylines(Z, [np.round(P * 8).astype(np.int32)], True, float(f), l, cv2.LINE_AA, 3)
    for i in range(3): p = (t * 6 / D + i / 3) % 1; cercle(450, EAU + 8, 20 + 190 * p, .42 * math.sin(math.pi * p), 4)
    b = clamp(1 - seg(t, 4.1, 4.4) + seg(t, 13.2, 13.6))
    for i in range(3): p = (t * 9 / D + i / 3) % 1; cercle(m.c[0], EAU + 6, 14 + 150 * p, .55 * b * math.sin(math.pi * p), 5)
    return cv2.GaussianBlur(Z, (0, 0), 1.6)[..., None] * -np.log(np.array(C('#4a5fa8'), 'f'))
def image(m, t):
    t %= D; F = fond(m, t); rose, encre, M, S, p = oiseau(t); av = 1.12 * sm(seg(t, .55, 4.5)) * (1 - sm(seg(t, 8.02, 8.55))) if t < 8.6 else 0.; x = S + .10 * (m.n2 - .5); k = sm(clamp((av - x) / .07 + .5)) if av > 0 else np.zeros_like(S); front = np.exp(-(((av - x) - .02) / .035) ** 2) * .5 * (av > .01) * (av < 1.1)
    B = rose * (k * 1.12 + front * k)[..., None] + encre * (1 - .35 * k[..., None])
    # reflet
    dy = m.Y - EAU; o = (3 + dy.clip(0) * .035) * np.sin(dy * .11 + 1.3 * np.sin(m.X * .008) - TAU * t * 14 / D) ; sx, sy = m.X + o, EAU - dy * 1.18 + 1.5 * np.sin(m.X * .02 + TAU * t * 8 / D); eau = (dy > 0).astype('f') * clamp(1.15 - dy / 520); Mr = cv2.remap(M, sx.astype('f'), sy.astype('f'), cv2.INTER_LINEAR) * eau * .62; Br = cv2.remap(B, sx.astype('f'), sy.astype('f'), cv2.INTER_LINEAR) * (eau * .62)[..., None]
    Z = F * (1 - .8 * Mr)[..., None] + Br + ronds(m, t); Z = Z * (1 - M * (m.Y < EAU + 6))[..., None] + B * (m.Y < EAU + 6)[..., None]
    # gouttes en vol, couleur du tableau là où elles tomberont ; quelques plumes
    if 8.05 < t < 9.4:
        for x, y, t0, vol, r, h in m.G:
            u = (t - t0) / vol
            if 0 < u < 1: a = m.s + (np.array([x, y]) - m.s) * u - [0, 4 * h * u * (1 - u)]; b = m.s + (np.array([x, y]) - m.s) * max(0, u - .07) - [0, 4 * h * max(0, u - .07) * (1 - u + .07)]; c = m.T[int(clamp(y, 0, H - 1)), int(clamp(x, 0, W - 1))] * 1.2; [cv2.circle(Z, tuple(int(v) for v in b + (a - b) * j / 15), int(max(2, r * (.3 + .7 * j / 15))), tuple(float(v) for v in c), -1, cv2.LINE_AA) for j in range(16)]; [cv2.circle(Z, (int(a[0] + r * 3 * math.cos(x + j * 2)), int(a[1] + r * 3 * math.sin(y + j * 2))), max(2, int(r * .28)), tuple(float(v) for v in c), -1, cv2.LINE_AA) for j in range(3)]
    if 8.05 < t < 11.4:
        r = np.random.default_rng(8); s = t - 8.05; v = Toile(4)
        for i in range(9): a = r.uniform(-2.9, -.4); d = r.uniform(160, 420) * (1 - math.exp(-s * 2.2)); x, y = 430 + math.cos(a) * d + 34 * math.sin(s * 3 + i), 800 + math.sin(a) * d + 90 * s + 20 * s * s; w = math.sin(s * 3 + i) * .9; l = 34; al = .6 * (1 - seg(s, 2.4, 3.3)); P = courbe(np.array([(x - math.cos(w) * l, y - math.sin(w) * l), (x, y + 10), (x + math.cos(w) * l, y + math.sin(w) * l)]), 14); A = np.zeros((H, W), 'f'); cv2.fillPoly(A, [np.round(ruban(P, 15 * np.sin(np.linspace(.15, math.pi, 14)) ** .7) * 8).astype(np.int32)], float(min(1, al * 2)), cv2.LINE_AA, 3); Z = Z * (1 - A)[..., None] + A[..., None] * np.array([.12, .07, .02], 'f'); cv2.polylines(Z, [np.round(P * 8).astype(np.int32)], False, (.5, .4, .2), 2, cv2.LINE_AA, 3) if al > .1 else None
    return np.clip(m.papier * np.exp(-Z), 0, 1)
if __name__ == '__main__':
    m = prepare(); mode = sys.argv[1]
    if mode == 'images':
        T = [float(x) for x in sys.argv[2].split(',')]; l = int(sys.argv[4]) if len(sys.argv) > 4 else 360; import time; a = time.time(); L = [cv2.resize(image(m, t), (l, l * 16 // 9), interpolation=cv2.INTER_AREA) for t in T]; print(round((time.time() - a) / len(T), 2), 's par image, fin du retour à', round(m.tmax, 2)); cv2.imwrite(sys.argv[3], (np.hstack(L) * 255).round().astype('u1')[..., ::-1])
    else:
        d = sys.argv[2]; i0, n = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (0, 1); os.makedirs(d, exist_ok=True)
        for i in range(i0, round(D * FPS), n):
            f = f'{d}/{i:04d}.jpg'
            if not os.path.exists(f): cv2.imwrite(f + '.tmp.jpg', (image(m, i / FPS) * 255).round().astype('u1')[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 97]); os.replace(f + '.tmp.jpg', f)
