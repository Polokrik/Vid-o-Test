# Zootrope en volume : seize copies de chaque figure, chacune figée à un seizième du mouvement. Rien ne bouge sauf le plateau.
# Quand il tourne d'exactement une case par image, chaque place montre la pose suivante : les sculptures s'animent.
from atelier import *
D = 16.5; N = 16
NUIT, CREME, CORAIL, MENTHE, OR, BLEU, ROSE, BLANC, NOIR, PRUNE, CIEL, VERT = range(12)
A1, B0 = 4.5, 12.5                       # accrochage, puis ralentissement
PLANS = [(6.5, 'poissons'), (7 + 5 / 6, 'lapins'), (9 + 1 / 6, 'fleur'), (10.5, 'ensemble')]                 # gros plans, deux tours de cycle chacun
def plan(t): return next((n for a, n in PLANS[::-1] if t >= a - 1e-6), 'ensemble')
def vitesse(t):          # en cases par image
    lent = .07
    if t < 1: return lent
    if t < A1: return lerp(lent, 1, doux(seg(t, 1, A1 - .25)))
    if t < B0: return 1
    return lerp(1, lent, doux(seg(t, B0 + .1, D - .4)))
TOUR = [0.]
for i in range(round(D * FPS)): TOUR.append(TOUR[-1] + vitesse((i + .5) / FPS))
reste = round(TOUR[-1]) - TOUR[-1]                           # nombre entier de cases sur la boucle : le défaut est réparti hors de la partie accrochée
TOUR = [x + reste * (1.0 if i / FPS > B0 + .1 else 0) * doux(seg(i / FPS, B0 + .1, D)) for i, x in enumerate(TOUR)]
i0 = round((A1) * FPS); dec = TOUR[i0] - round(TOUR[i0]); TOUR = [x - dec * doux(seg(i / FPS, 1, A1 - .3)) if i < i0 else x - dec for i, x in enumerate(TOUR)]
TOUR = [x + dec * doux(seg(i / FPS, B0 + .1, D)) for i, x in enumerate(TOUR)]
flou = lambda t: 1 - doux(seg(t, A1 - .7, A1 - .1)) + doux(seg(t, B0 + .1, B0 + .5))   # le stroboscope remplace peu à peu la lumière continue

def poisson(a, T, p):          # saute de profil autour du bassin et replonge là où le suivant jaillit ; p de 0 à 1
    if p > .82: return
    q = p / .82; f = pi * (1.16 * q - .08); d = Vector((sin(f) * .31, 0, cos(f) * .60)).normalized(); o = .35 * sin(TAU * q * 2)
    U = T @ rot(-cos(f) * .185) @ dep(1.70, 0, .72 + .66 * sin(f)) @ rot(pi / 2) @ Matrix(((d.x, 0, -d.z, 0), (0, 1, 0, 0), (d.z, 0, d.x, 0), (0, 0, 0, 1))) @ ech(1.25)
    X = [-.20 + .40 * j / 20 for j in range(21)]; cy = lambda x: .8 * o * min(0, x - .08) ** 2; R = [.098 * sin(pi * (j / 20) ** .72) ** .75 + .006 + .012 * (j == 0) for j in range(21)]
    n = 28; V = [(x, cy(x) + .78 * q * cos(TAU * i / n), q * sin(TAU * i / n)) for x, q in zip(X, R) for i in range(n)]
    a.met(V, [(j * n + i, (j + 1) * n + i, (j + 1) * n + (i + 1) % n, j * n + (i + 1) % n) for j in range(20) for i in range(n)] + [tuple(range(n)), tuple(20 * n + i for i in range(n))[::-1]], CORAIL, U)
    q_ = cy(-.19); a.lame(U @ dep(-.18, q_, 0) @ rot(o * .8) @ rot(pi / 2, 'X'), CREME, [(.03, .016), (-.05, .06), (-.13, .125), (-.165, .12), (-.125, .05), (-.115, 0), (-.125, -.05), (-.165, -.12), (-.13, -.125), (-.05, -.06), (.03, -.016)], .02)
    a.lame(U @ dep(0, 0, .08) @ rot(pi / 2, 'X'), CREME, [(.07, -.01), (.03, .045), (-.03, .08), (-.09, .085), (-.075, .04), (-.08, -.01)], .016)
    for s in (-1, 1): a.boule(U, BLANC, (.105, .052 * s, .026), .026, 10); a.boule(U, NOIR, (.116, .064 * s, .028), .016, 10); a.lame(U @ dep(.02, .066 * s, -.012) @ rot(s * .9, 'X') @ rot(pi / 2, 'X'), CREME, [(.02, .012), (-.05, .04), (-.075, .01), (-.05, -.018), (.02, -.010)], .012)
def onde(a, T, p):          # ronds dans l'eau et gouttes, à l'entrée et à la sortie
    for w0, dp in ((-.19, .95), (.19, .20)):
        q = (p + dp) % 1; R = .05 + .20 * q; e = .022 * (1 - q)
        if e > .004: a.tuyau(T @ rot(w0) @ dep(1.70, 0, .79), BLANC, [(R * cos(i * TAU / 18) * .62, R * sin(i * TAU / 18), 0) for i in range(19)], e, 6)
        if q < .55:
            for j in range(5): w = j * TAU / 5; a.boule(T @ rot(w0) @ dep(1.70, 0, .79), CIEL, (cos(w) * (.05 + .20 * q), sin(w) * (.05 + .20 * q), 1.5 * q * (1 - q / .55) * .75), .026 * (1 - q), 8)
def lapin(a, T, p):          # court autour de l'étage : avance d'une case par cycle
    s = sin(TAU * p); c = cos(TAU * p); saut = max(0, sin(TAU * p)) * .13; U = T @ dep(1.08, 0, 2.03 + saut) @ rot(pi / 2) @ ech(.82) @ rot(-.32 * c * (1 if saut > .001 else .5), 'Y')
    lg = .13 + .05 * s; a.boule(U, CREME, (0, 0, .16), (lg + .03, .092, .10 - .02 * s), 14); a.boule(U, CREME, (.15 + .03 * s, 0, .27), (.082, .072, .075), 14); a.boule(U, BLANC, (-.17 - .04 * s, 0, .19), .045, 10)
    for k in (-1, 1):
        e = U @ dep(.13 + .03 * s, .035 * k, .33) @ rot(-.55 - .55 * s, 'Y') @ rot(-.15 * k, 'X'); a.boule(e, CREME, (0, 0, .12), (.022, .034, .13), 10); a.boule(e, ROSE, (.012, 0, .12), (.014, .02, .10), 8)
        a.boule(U, NOIR, (.205 + .03 * s, .045 * k, .285), .013, 8)
        for x0, ph, l in ((-.09, 1, .15), (.10, -1, .13)): a.tuyau(U, CREME, [(x0, .055 * k, .12), (x0 + .07 * s * ph + .02, .06 * k, .06), (x0 + l * s * ph, .06 * k, .01 + .02 * abs(s))], [.045, .03, .024], 8)
    a.boule(U, ROSE, (.232 + .03 * s, 0, .262), .012, 8)
def lisse(P, k=5):          # contour fermé adouci (Catmull-Rom)
    n = len(P); c = lambda a, b, d, e, u: .5 * (2 * b + (d - a) * u + (2 * a - 5 * b + 4 * d - e) * u * u + (3 * b - a - 3 * d + e) * u ** 3)
    return [tuple(c(P[i - 1][m], P[i][m], P[(i + 1) % n][m], P[(i + 2) % n][m], j / k) for m in (0, 1)) for i in range(n) for j in range(k)]
def oiseau(a, T, p):          # plane autour de la tour en battant des ailes
    U = T @ dep(1.02, 0, 3.05 + .05 * cos(TAU * p)) @ rot(pi / 2) @ ech(.9); b = sin(TAU * p)
    a.boule(U, CIEL, (0, 0, 0), (.115, .05, .05), 12); a.boule(U, CIEL, (.11, 0, .035), .045, 12); a.lame(U @ dep(.165, 0, .03) @ rot(pi / 2, 'X'), OR, [(0, .014), (.05, 0), (0, -.014)], .02); a.lame(U @ dep(-.10, 0, .0), BLEU, [(.02, .02), (-.11, .05), (-.08, 0), (-.11, -.05), (.02, -.02)], .012)
    for k in (-1, 1): W = U @ dep(.01, .035 * k, .02) @ rot(k * b * .95, 'X'); a.lame(W, BLANC, lisse([(.05, 0), (.045, .10 * k), (.02, .19 * k), (-.035, .25 * k), (-.06, .17 * k), (-.075, .08 * k), (-.06, 0)])[::k], .014); a.boule(U, NOIR, (.128, .035 * k, .045), .010, 6)
    a.tuyau(T, OR, [(.62, 0, 2.86), (.80, 0, 2.86 + .1), (1.0, 0, 3.0 + .05 * cos(TAU * p))], .008, 6)
def marche(k): return 2.10 + .22 * k, .76 - .20 * k          # rayon intérieur, hauteur de la marche k
def balle(a, T, p, k):          # descend une marche par cycle ; la suivante prend le relais
    r, z = marche(k); R = .075; x = p; h = .30 * 4 * x * (1 - x) * .8; zz = lerp(z, z - .20, x ** 2) + h * .8 + R; e = 1 + .30 * (max(0, 1 - x / .1) + max(0, (x - .92) / .08))
    a.boule(T @ rot((k % 2) * TAU / N / 2) @ dep(r + .10 + .22 * x, 0, zz - R * (1 - 1 / e)) @ ech(e ** .5, e ** .5, 1 / e), (CORAIL, OR, MENTHE)[k], r=R, n=14)
def fleur(a, T, p):          # trois couronnes de pétales qui s'ouvrent en vague, à l'angle d'or
    for c, (L, m, o, l) in enumerate(((.74, ROSE, 1.30, .17), (.58, CORAIL, .85, .15), (.40, OR, .42, .11))):
        b = .5 - .5 * cos(TAU * (p + c * .16)); an = lerp(.12 + .06 * c, o, b); P = []; V = []; F = []; n = 14
        for i in range(n + 1):
            u = i / n; f = an * (.35 + .9 * u); P.append((.07 + L * sum(sin(an * (.35 + .9 * j / n)) for j in range(i)) / n, L * sum(cos(an * (.35 + .9 * j / n)) for j in range(i)) / n))
            w = l * sin(pi * min(1, .10 + u * .93)) ** .75; V += [(P[-1][0] - .05 * abs(v) * w * 4, v * w, P[-1][1] + .10 * w * abs(v) * 2) for v in (-1, -.5, 0, .5, 1)]
        F = [(i * 5 + j, i * 5 + j + 1, i * 5 + j + 6, i * 5 + j + 5) for i in range(n) for j in range(4)]
        a.met(V, F, m, T @ rot(c * TAU / N / 2) @ dep(0, 0, 3.98) @ ech(1.55)); a.met([(x - .012, y, z - .006) for x, y, z in V], [f[::-1] for f in F], m, T @ rot(c * TAU / N / 2) @ dep(0, 0, 3.98) @ ech(1.55))
def etoile(a, T, p):          # monte en spirale en rapetissant
    for k in range(2):
        u = (p + k) / 2; r = .22 + .55 * sin(pi * u); s = .11 * (sin(pi * min(1, u * 1.02)) ** .7 if u < 1 else 0)
        if s > .008: a.lame(T @ dep(r, 0, 4.75 + 1.35 * u) @ rot(TAU * u) @ rot(pi / 2, 'X') @ rot(TAU * p / 5 * 1), OR, [((1 if j % 2 == 0 else .45) * s * sin(j * pi / 5), (1 if j % 2 == 0 else .45) * s * cos(j * pi / 5)) for j in range(10)], .03)
def paroi(a, T, p):          # murs : cœurs qui battent, festons qui ondulent, boutons qui grimpent
    b = .5 + .5 * cos(TAU * p); s = .055 + .055 * b
    H = [(s * 1.05 * sin(i * TAU / 60) ** 3, s * (13 * cos(i * TAU / 60) - 5 * cos(2 * i * TAU / 60) - 2 * cos(3 * i * TAU / 60) - cos(4 * i * TAU / 60)) / 16) for i in range(60)]
    a.lame(T @ dep(1.355, 0, 1.40) @ rot(pi / 2) @ rot(pi / 2, 'X'), CORAIL, H[::-1], .06)
    for d, z0, amp, m in ((0, 1.93, .05, CREME), (.5, 1.93, .05, CREME)): q = p + d * .5; a.boule(T @ rot(d * TAU / N), m, (1.33, 0, z0 - .03 - amp * (.5 + .5 * sin(TAU * q))), (.10, .135, .10 + amp * (.5 + .5 * sin(TAU * q))), 14)
    a.boule(T @ rot(TAU / N / 2), CREME, (.74, 0, 3.83 - .03 * sin(TAU * p)), (.085, .15, .10 + .03 * sin(TAU * p)), 12)
    g = .5 + .5 * sin(TAU * p); a.boule(T, OR, (2.80, 0, .07), .035 + .035 * g, 10); a.boule(T @ rot(TAU / N / 2), CREME, (2.80, 0, .07), .035 + .035 * (1 - g), 10)

def boutons(a, T, p, haut):          # perles qui grimpent le long des murs en avançant
    if haut:
        for k in range(4): u = (k + p) / 4; a.boule(T, ROSE if k % 2 else OR, (.74, 0, 2.20 + .55 * u), .042 * sin(pi * u) ** .5 + .003, 10)
    else:
        for k in range(3): u = (k + p) / 3; a.boule(T, MENTHE, (1.35, 0, .92 + .30 * u), .05 * sin(pi * u) ** .6 + .003, 10)

def construire():
    Amas.fin = 2
    s = vide(expo=.15); ciel('#2a1230', .5)
    M = [matiere('nuit', '#1d1440', .35, vernis=.5), matiere('creme', '#ffefd8', .4, sss=.1), matiere('corail', '#ff4b3e', .25, vernis=.6), matiere('menthe', '#37c9a2', .3, vernis=.5), matiere('or', '#ffbe3d', .25, .55), matiere('bleu', '#2b57e0', .3, vernis=.4),
         matiere('rose', '#ff8fb8', .4, vernis=.2), matiere('blanc', '#ffffff', .3, vernis=.4), matiere('noir', '#0b0710', .15, vernis=1), matiere('prune', '#5b2a86', .35, vernis=.4), matiere('ciel', '#4fb4ff', .25, vernis=.5), matiere('vert', '#1f8f6d', .35)]
    pivot = nul('pivot'); fixe = Amas(); I = Matrix.Identity(4)
    fixe.tour(I, PRUNE, [(2.98, -.12), (3.0, -.1), (3.0, 0), (2.96, .02), (2.74, .02)]); fixe.tour(I, OR, [(3.0, -.09), (3.03, -.06), (3.0, -.03)], bouts=False)
    for k in range(3): r, z = marche(k); fixe.tour(I, (BLANC, NUIT, BLANC)[k], [(r + .22, -.05), (r + .22, z - .025), (r + .20, z), (1.9, z)])
    fixe.tour(I, CREME, [(2.12, .7), (2.12, .84), (2.09, .87), (2.05, .87), (2.03, .84), (2.03, .7)], bouts=False); fixe.tour(I, BLEU, [(2.05, .6), (2.05, .785), (1.3, .785)])
    fixe.tour(I, NUIT, [(1.33, .7), (1.33, 1.98), (1.30, 2.02), (.6, 2.02)]); fixe.tour(I, OR, [(1.33, .80), (1.37, .83), (1.33, .86)], bouts=False); fixe.tour(I, OR, [(1.33, 1.96), (1.375, 1.99), (1.33, 2.02)], bouts=False)
    fixe.tour(I, PRUNE, [(.72, 2.0), (.72, 3.90), (.68, 3.95), (.1, 3.95)]); fixe.tour(I, OR, [(.72, 2.02), (.76, 2.05), (.72, 2.08)], bouts=False); fixe.tour(I, OR, [(.72, 3.88), (.765, 3.92), (.72, 3.96)], bouts=False); fixe.boule(I, OR, (0, 0, 4.12), (.22, .22, .24), 24)
    for i in range(48): w = i * TAU / 48; fixe.boule(rot(w), OR if i % 3 == 0 else CREME, (.725, 0, 3.55 if i % 3 else 3.5), .02 if i % 3 else .035, 8)
    fixe.objet('pièce montée', M, 40, pivot)
    vif = Amas()
    for i in range(N):
        T, p = rot(i * TAU / N), (i / N) % 1; p = (-i / N) % 1          # la case suivante arrive avec la pose suivante
        poisson(vif, T, p); onde(vif, T, p); fleur(vif, T, p); paroi(vif, T, p)
        for k in range(3): balle(vif, T, p, k)
    # ce qui avance : une figure de plus que de cases, sinon il reste un trou dans la ronde (dix-sept lapins pour seize cases)
    for i in range(N + 1): T, p = rot(i * TAU / (N + 1)), (-i / (N + 1)) % 1; lapin(vif, T, p); oiseau(vif, T, p); etoile(vif, T, p); boutons(vif, T, p, False)
    for i in range(N + 2): boutons(vif, rot(i * TAU / (N + 2)), (-i / (N + 2)) % 1, True)
    vif.objet('figures', M, 45, pivot)
    pivot.rotation_mode = 'XYZ'
    for i, x in enumerate([TOUR[-2] - TOUR[-1]] + TOUR): pivot.rotation_euler.z = x * TAU / N; pivot.keyframe_insert('rotation_euler', index=2, frame=i - 1)
    from bpy_extras import anim_utils
    for f in anim_utils.action_get_channelbag_for_slot(pivot.animation_data.action, pivot.animation_data.action_slot).fcurves:
        for k in f.keyframe_points: k.interpolation = 'LINEAR'
    fond = matiere('fond', '#4a1640', .55); objet('fond', [(-30, 9, -.12), (30, 9, -.12), (30, 9, 30), (-30, 9, 30)], [(0, 1, 2, 3)], fond); objet('sol', [(-30, -20, -.12), (30, -20, -.12), (30, 9, -.12), (-30, 9, -.12)], [(0, 1, 2, 3)], matiere('sol', '#3a1138', .18, vernis=.5))
    lampe('AREA', (-4.5, -5.5, 8), (0, 0, 1.8), 900, '#ffe3c4', 1.6); lampe('AREA', (5.5, -3, 4), (0, 0, 1.6), 260, '#ff9ecb', 2.5); lampe('AREA', (2.5, 5, 7), (0, 0, 2.5), 420, '#8fb6ff', 2); lampe('SPOT', (0, 4, .4), (0, 9, 4), 700, '#ff5a7a', 1, angle=110)
    C = dict(ensemble=camera((0, -14.0, 8.0), (0, 0, 2.42), 68), poissons=camera((1.1, -6.3, 3.75), (.12, -1.55, 1.20), 80, flou=2.6, net=5.35),
             lapins=camera((-1.7, -5.6, 3.9), (-.18, -.85, 2.36), 84, flou=2.2, net=5.0), fleur=camera((0, -6.2, 8.3), (0, 0, 4.72), 74, flou=2.8, net=7.0))
    globals()['C'] = C; s.render.use_motion_blur = True; return s
def poser(t):
    s = bpy.context.scene; s.frame_set(round(t * FPS)); f = flou(t); s.camera = C[plan(t)]; s.render.use_motion_blur = f > .02; s.render.motion_blur_shutter = max(.02, f)
def cle(i):
    t = i / FPS; return (plan(t), round(TOUR[i]) % N) if A1 - .05 <= t <= B0 and flou(t) < .02 else i
if __name__ == '__main__': principal(D, construire, poser, cle, ech=16)
