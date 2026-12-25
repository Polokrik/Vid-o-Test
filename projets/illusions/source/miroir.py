# Le chat et le poisson : un seul objet, deux contours. Vu à 40° de haut, le bord dessine un chat ; vu par le miroir, un poisson.
# Chaque point du bord est l'intersection de deux rayons : celui de l'œil vers le chat, celui du reflet vers le poisson.
from atelier import *
D = 14; E = math.radians(40); M = 2.05
def courbe(P, x):          # interpolation douce et sans dépassement (x croissant)
    X, Y = np.array(P, float).T; i = int(np.clip(np.searchsorted(X, x) - 1, 0, len(X) - 2)); h = np.diff(X); d = np.diff(Y) / h
    m = lambda j: d[0] if j == 0 else d[-1] if j == len(X) - 1 else 0 if d[j - 1] * d[j] <= 0 else 2 * d[j - 1] * d[j] / (d[j - 1] + d[j])
    k = (x - X[i]) / h[i]; return float((1 + 2 * k) * (1 - k) ** 2 * Y[i] + k * (1 - k) ** 2 * h[i] * m(i) + k * k * (3 - 2 * k) * Y[i + 1] + k * k * (k - 1) * h[i] * m(i + 1))
droite = lambda P, x: float(np.interp(x, *np.array(P, float).T))
CHAT = (lambda x: droite([(-1, .12), (-.84, .98), (-.40, .60), (.40, .60), (.84, .98), (1, .12)], x) + (.05 * (1 - (x / .4) ** 2) if abs(x) < .4 else 0),
        lambda x: -.78 * (1 - abs(x) ** 2.6) ** (1 / 2.0) + .0)
POIS = (lambda x: courbe([(-1, .0), (-.86, .26), (-.55, .50), (-.15, .60), (.22, .42), (.52, .15), (.62, .14), (.82, .44), (1, .66)], x),
        lambda x: -courbe([(-1, .0), (-.86, .24), (-.55, .46), (-.15, .52), (.22, .38), (.52, .15), (.62, .14), (.82, .44), (1, .66)], x))
def anneau(A, B, haut, ex=1., n=150):          # A : contour vu de face, B : contour vu dans le miroir ; (bord loin, puis bord près)
    X = [-cos(pi * i / n) for i in range(n + 1)]; X = sorted(set(X + [-.84, -.4, .4, .84])); P = []
    def pt(x, v1, v2): y1, y2 = v1 / sin(E), -v2 / sin(E); return (x * ex, (y1 + y2) / 2 * ex, haut + (y1 - y2) / 2 * math.tan(E) * ex)
    coud = lambda x, a0, a1, b0, b1, m=14: [pt(x, lerp(a0, a1, i / m), lerp(b0, b1, i / m)) for i in range(1, m)]
    P += [pt(x, A[0](x), B[1](x)) for x in X]                                   # bord éloigné : haut du chat, bas du poisson
    P += coud(1, A[0](1), A[1](1), B[1](1), B[0](1))
    P += [pt(x, A[1](x), B[0](x)) for x in X[::-1]]                             # bord proche : bas du chat, haut du poisson
    P += coud(-1, A[1](-1), A[0](-1), B[0](-1), B[1](-1))
    return P
def construire():
    s = vide(expo=.35); ciel('#e6ecf2', .4); O = {}
    corail, creme = matiere('email', '#f2653a', .22, vernis=.6), matiere('bord', '#fff3df', .3, vernis=.5); dedans = matiere('dedans', '#8f2a18', .35, vernis=.4)
    P = anneau(CHAT, POIS, 1.0); n = len(P); q = .93; Q = [(x * q, y * q, z) for x, y, z in P]
    socle = nul('socle')
    objet('mur', P + [(x, y, .02) for x, y, _ in P], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)][::-1], corail, 32, socle)
    objet('creux', Q + [(x, y, .02) for x, y, _ in Q], [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], dedans, 32, socle)
    objet('fond', [(x, y, .03) for x, y, _ in Q], [tuple(range(n))], dedans, None, socle)
    objet('tranche', P + Q, [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)], creme, 32, socle)
    tube('ourlet', [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]) for a, b in zip(P, Q)], .055, creme, True, socle)
    laiton = matiere('laiton', '#d9a441', .22, 1.)
    plateau = tour('plateau', [(1.52, 0), (1.56, .02), (1.56, .05), (1.52, .07)], 128, matiere('bois', '#2b4a45', .35, vernis=.3), 40, socle); plateau.location.z = -.06
    tube('cercle', [(1.565 * cos(a * TAU / 128), 1.565 * sin(a * TAU / 128), -.025) for a in range(128)], .028, laiton, True, socle)
    for a in range(24): bille('clou', (1.42 * cos(a * TAU / 24), 1.42 * sin(a * TAU / 24), .015), .026, laiton, socle, 12)
    sol = matiere('carreaux', '#ffffff', .28, vernis=.25); c = noeud(sol, 'TexChecker', Scale=1.0); c.inputs['Color1'].default_value = (*lin('#f3ead8'), 1); c.inputs['Color2'].default_value = (*lin('#7fa79b'), 1)
    g = noeud(sol, 'TexCoord'); mp = noeud(sol, 'Mapping'); mp.inputs['Rotation'].default_value = (0, 0, pi / 4); mp.inputs['Scale'].default_value = (1.55,) * 3; relier(sol, g.outputs['Object'], mp.inputs[0]); relier(sol, mp.outputs[0], c.inputs[0]); relier(sol, c.outputs[0], principe(sol).inputs['Base Color'])
    pave('table', (0, 0, -.16), (14, 14, .2), sol)
    glace = matiere('glace', '#f4f8f8', .0, 1.); pave('glace', (0, M + .02, 3.1), (3.0, .04, 6.6), glace)
    for x in (-1.56, 1.56): pave('cadre', (x, M, 3.1), (.15, .16, 6.7), laiton, .035)
    pave('cadre', (0, M, -.02), (3.25, .16, .1), laiton, .03)
    for x in (-1.56, 1.56): pave('coin', (x, M - .01, .02), (.24, .2, .24), laiton, .04)
    pave('mur', (0, M + .25, 4), (16, .1, 12), matiere('mur', '#c9d8cf', .8))
    lampe('AREA', (-4.2, -3.2, 6.4), (0, .2, .4), 640, '#ffe9cf', 1.5); lampe('AREA', (4.5, -1, 5), (0, .4, .5), 130, '#cfe2ff', 3.); O['s'] = socle
    camera((0, -12 * cos(E), 12 * sin(E) + 0), (0, 0, 0), ortho=5.9); cam = s.camera; d = Vector((0, sin(E), cos(E))) * 1.62; cam.location += d
    globals()['O'] = O; return s
def angle(t): return pi * (doux(seg(t, 3, 6.2)) + doux(seg(t, 10, 13.2)))
def poser(t): O['s'].rotation_euler.z = angle(t)
if __name__ == '__main__': principal(D, construire, poser, lambda i: round(angle(i / FPS) % TAU, 6), ech=40)
