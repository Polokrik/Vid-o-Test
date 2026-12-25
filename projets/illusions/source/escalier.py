# L'escalier qui monte toujours (Penrose). L'objet est réel, mais cassé : la fin est trois unités plus haut, plus à droite et plus près que le début.
# Vu exactement dans l'axe (1, 1, 1), ces trois écarts se compensent et la fin touche le début. Au milieu du film, la caméra bouge et montre le trou.
from atelier import *
D = 16; NB = 18; K = 3; R = K / NB                                # 6 + 6 + 3 + 3 marches ; 6 - 3 = K ; hauteur d'une marche = K / 18
P = [(0, 0)]
for d, n in (((1, 0), 6), ((0, 1), 6), ((-1, 0), 3), ((0, -1), 3)): P += [(P[-1][0] + d[0] * (i + 1), P[-1][1] + d[1] * (i + 1)) for i in range(n)]
P = [(x, y, i * R) for i, (x, y) in enumerate(P)]                   # P[18] = (3, 3, 3) : même endroit à l'écran que P[0]
assert max(abs(a - b - K) for a, b in zip(P[18], P[0])) < 1e-9
A0, A1, B0, B1 = 5.25, 7.5, 10.2, 12.5                               # la caméra part, arrive, repart, revient
hors = lambda t: io(seg(t, A0, A1)) * (1 - io(seg(t, B0, B1)))
def avance(t):          # deux marches par seconde, 18 par boucle ; tout le monde s'arrête quand le trou apparaît, le premier exactement au bord
    return 3 + 2 * (min(t, A0 + .25) + max(0, t - B1))
def lieu(s):            # position et cap d'un marcheur à l'abscisse s (en marches), sans retour au début
    i = math.floor(s); f = s - i; g = i // NB; j = i % NB; a = Vector(P[j]); b = Vector(P[j + 1]); q = sm(seg(f, .12, .9)); z = a.z + (b.z - a.z) * sm(seg(f, .10, .5)) + .10 * sin(pi * f) ** 2
    d0 = Vector(P[j]) - Vector(P[j - 1]) if j else Vector((0, -1, 0)); d1 = b - a; a0, a1 = math.atan2(d0.y, d0.x), math.atan2(d1.y, d1.x); e = (a1 - a0 + pi) % TAU - pi
    return Vector((lerp(a.x, b.x, q), lerp(a.y, b.y, q), z)) + Vector((K, K, K)) * g, a0 + e * sm(seg(f, 0, .35))

def construire():
    s = vide('Khronos PBR Neutral', 'None', .1); ciel('#cfe4ff', .62)
    M = [matiere('mur', '#f2836f', .75), matiere('marche', '#fff0d6', .55), matiere('or', '#f5b83d', .25, .85), matiere('dome', '#1f9c9a', .3, vernis=.5), matiere('rose', '#f9b4a4', .7), matiere('sombre', '#6d3550', .8), matiere('drapeau', '#ffd34d', .6), matiere('blanc', '#ffffff', .9), matiere('lampe', '#fff2c0', .4, lueur='#ffd98a', force=3), matiere('ile', '#5fb48a', .8)]
    MUR, MARCHE, OR, DOME, ROSE, SOMBRE, DRAP, BLANC, LAMPE, ILE = range(10); I = Matrix.Identity(4); a = Amas(); H = 1.75
    def boite(T, m, x, y, z): a.met([(i * x / 2, j * y / 2, k * z / 2) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)], [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], m, T)
    def carre(T, m, L):          # empilement de sections carrées (demi-côté, z)
        V = [(i * r, j * r, z) for r, z in L for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))]; n = len(L); a.met(V, [(4 * k + i, 4 * k + (i + 1) % 4, 4 * k + 4 + (i + 1) % 4, 4 * k + 4 + i) for k in range(n - 1) for i in range(4)] + [(3, 2, 1, 0), tuple(4 * n - 4 + i for i in range(4))], m, T)
    def dome(T, r, h, m=DOME):          # bulbe
        a.tour(T, m, [(r * .92, 0), (r * 1.06, h * .14), (r * 1.10, h * .28), (r * .98, h * .46), (r * .68, h * .64), (r * .34, h * .80), (r * .12, h * .93), (.02, h)], 32); a.tour(T, OR, [(r * .98, -.05), (r * 1.02, 0), (r * .95, .05)], 32, False); a.boule(T, OR, (0, 0, h + .05), .06, 12); a.tuyau(T, OR, [(0, 0, h), (0, 0, h + .34)], [.022, .008], 8)
    arche = [(-.5, -.06), (-.5, -H), (-.33, -H), (-.33, -1.02)] + [(-.33 * cos(pi * i / 14), -1.02 + .50 * sin(pi * i / 14) ** .9) for i in range(1, 14)] + [(.33, -1.02), (.33, -H), (.5, -H), (.5, -.06)]
    for i in range(NB):
        x, y, z = P[i]; T = dep(x, y, z); axe = 0 if i in range(1, 6) or i in range(13, 15) else 1
        if i in (0, 6, 12, 15):          # tours d'angle, pointe en bas
            carre(T, MUR, [(.10, -4.6 if i == 12 else -3.9), (.20, -3.4), (.42, -2.75), (.42, -2.6), (.5, -2.45), (.5, -.07)]); carre(T, ROSE, [(.54, -2.62), (.56, -2.52), (.54, -2.42)]); carre(T, ROSE, [(.53, -.52), (.545, -.46), (.53, -.40)]); a.boule(T, OR, (0, 0, -4.62 if i == 12 else -3.92), .12, 14)
            for q in range(4):
                U = T @ rot(q * pi / 2); f = [(-.17, -1.9), (.17, -1.9), (.17, -1.2)] + [(.17 * cos(pi * k / 10), -1.2 + .26 * sin(pi * k / 10)) for k in range(1, 10)] + [(-.17, -1.2)]; a.lame(U @ dep(0, -.5, 0) @ rot(pi / 2, 'X'), LAMPE if (i + q) % 2 else SOMBRE, f, .02); a.tuyau(U, ROSE, [(u, -.515, v) for u, v in f[1:]] , .028, 6); boite(U @ dep(0, -.53, -1.93), ROSE, .46, .10, .07)
        else:
            a.lame(T @ (rot(pi / 2) if axe else I) @ rot(pi / 2, 'X'), MUR, arche, 1.0)
            for sgn in (-1, 1): a.tuyau(T @ (rot(pi / 2) if axe else I), ROSE, [(u, sgn * .505, v) for u, v in arche[2:-2]], .034, 6)
            a.boule(T @ (rot(pi / 2) if axe else I), OR, (0, .52, -.33), .055, 10); a.boule(T @ (rot(pi / 2) if axe else I), OR, (0, -.52, -.33), .055, 10)
        boite(T @ dep(0, 0, -.035), MARCHE, 1.0, 1.0, .07); boite(T @ dep(0, 0, -.115), ROSE, 1.03, 1.03, .05)
    for i in range(NB):          # un losange incrusté par marche, et du lierre qui pend çà et là
        T = dep(*P[i]) @ rot(pi / 4); boite(T, ROSE, .34, .34, .012); boite(T, OR if i in (0, 6, 12, 15) else MUR, .20, .20, .02)
    g = random.Random(11)
    for i, u, v, l in ((3, -.3, 1, 1.0), (8, 1, .3, 1.3), (10, 1, -.35, .8), (12, 1, .3, 1.5), (12, -.2, 1, 1.0), (14, .2, 1, 1.4), (6, .3, 1, 1.1), (15, .35, 1, 1.5), (4, .35, 1, .7), (17, 1, .1, 1.1)):
        for q in range(int(26 * l)): h = g.random() ** 1.3 * l; e = (1 - h / l) * .16 + .03; w = g.uniform(-e, e); a.boule(dep(P[i][0] + (u * .5 + .03 if u == 1 else u + w), P[i][1] + (v * .5 + .03 if v == 1 else v + w), P[i][2] - .02 - h), ILE, r=(.045, .045, .055), n=8)
    for q in range(70): w = g.uniform(0, 2.6); a.boule(dep(-1.25 + .52 + g.uniform(-.2, .2) * (1 - w / 3), -1.25 + .77, 3.4 - w), ILE, r=(.055, .05, .07), n=8)
    for i, (dx, dy) in ((6, (1, -1)), (15, (-1, 1))):          # pavillons ouverts sur les deux angles de côté
        T = dep(*P[i])
        for u in (-1, 1):
            for v in (-1, 1): a.tour(T @ dep(.42 * u, .42 * v, 0), MARCHE, [(.075, 0), (.075, .08), (.045, .11), (.04, 1.62), (.075, 1.68), (.075, 1.75)], 14)
        carre(T, MARCHE, [(.53, 1.72), (.55, 1.80), (.55, 1.90)]); carre(T, OR, [(.565, 1.86), (.57, 1.90), (.565, 1.94)]); dome(T @ dep(0, 0, 1.96), .46, .98)
    for u, v in ((.40, .40), (-.40, .40), (.40, -.40)): T = dep(P[12][0] + u, P[12][1] + v, P[12][2]); a.tuyau(T, OR, [(0, 0, 0), (0, 0, .42)], .022, 8); a.boule(T, LAMPE, (0, 0, .47), .075, 14)
    # grande tour, derrière la première marche
    T = dep(-1.25, -1.25, 0); carre(T, MUR, [(.1, -6.2), (.3, -4.6), (.72, -3.2), (.75, -3.0), (.75, 3.7)]); carre(T, ROSE, [(.80, -3.05), (.83, -2.95), (.80, -2.85)]); carre(T, ROSE, [(.78, 1.2), (.80, 1.27), (.78, 1.34)]); carre(T, ROSE, [(.80, 3.55), (.94, 3.72), (.94, 3.84)]); a.boule(T, OR, (0, 0, -6.2), .13, 14)
    for q in range(4):
        U = T @ rot(q * pi / 2)
        for k, (x, z, l) in enumerate(((-.36, 1.75, 1), (.36, 1.75, 0), (-.36, -.2, 0), (.36, -.2, 1), (0, -1.6, 1))): f = [(-.13, z), (.13, z), (.13, z + .5)] + [(.13 * cos(pi * j / 10), z + .5 + .2 * sin(pi * j / 10)) for j in range(1, 10)] + [(-.13, z + .5)]; a.lame(U @ dep(x, -.75, 0) @ rot(pi / 2, 'X'), LAMPE if l else SOMBRE, f, .02); a.tuyau(U, ROSE, [(x + u, -.765, v) for u, v in f[1:]], .024, 6)
        a.tuyau(U, OR, [(.27 * cos(j * TAU / 32), -.77, 3.02 + .27 * sin(j * TAU / 32)) for j in range(33)], .03, 6); a.lame(U @ dep(0, -.76, 3.02) @ rot(pi / 2, 'X'), MARCHE, [(.27 * cos(j * TAU / 32), .27 * sin(j * TAU / 32)) for j in range(32)], .02)
        for u, v in ((0, .17), (.12, .05)): a.tuyau(U, SOMBRE, [(0, -.785, 3.02), (u, -.785, 3.02 + v)], .016, 6)
        for k in range(4): boite(U @ dep(-.76 + .38 * k, -.80, 3.93), MARCHE, .19, .19, .2)
    dome(T @ dep(0, 0, 3.86), .66, 1.5); a.objet('château', M, 35)
    # drapeau, îlots, nuages, montgolfières
    n = Amas(); rng = random.Random(4)
    for x, y, z, e in ((-4.5, 1.5, -3.5, 1.5), (4.6, -5.6, 1.4, 1.2), (8.5, 3.2, -4.6, 1.7), (2.5, 9.0, -3.4, 1.4), (-7.0, -2.0, 1.6, 1.25), (9.5, 9.5, -3.8, 1.5), (-1.5, -8.5, 3.4, .9), (-6, 4.5, 4.4, .9), (3, -9, -5.5, 1.6)):
        for k in range(8): n.boule(dep(x, y, z) @ rot(-pi / 4), 0, ((k - 3.5) * .34 * e, rng.uniform(-.2, .2) * e, rng.uniform(-.05, .22) * e * (1 if 1 < k < 6 else 0)), e * (.30 + .24 * sin(pi * (k + .5) / 8)), 20)
    n.objet('nuages', [M[BLANC]], 180)
    b = Amas(); O = {'ballons': []}
    for k, (x, y, z, c) in enumerate(((8.6, -3.4, 5.2, DRAP), (-2.6, 4.6, 5.0, MUR))):
        o = Amas(); o.tour(I, c, [(.12, -.62), (.30, -.36), (.50, .0), (.54, .22), (.44, .48), (.22, .66), (.02, .72)], 24); o.tour(I, BLANC, [(.515, .02), (.555, .12), (.548, .24)], 24, False); o.tour(I, SOMBRE, [(.10, -1.0), (.13, -.84)], 12)
        for w in range(4): o.tuyau(rot(w * pi / 2), SOMBRE, [(.11, 0, -.86), (.12, 0, -.60)], .01, 5)
        q = o.objet('ballon', M, 50); q.location = (x, y, z); O['ballons'].append((q, z, k))
    # marcheurs : cape, tête, chapeau, bras et pieds
    peau, noir = matiere('peau', '#ffd9b8', .6), matiere('noir', '#2a1838', .5); O['gens'] = []
    for k, c in enumerate(('#3a49c9', '#ffc226', '#ffffff', '#e0324b', '#1fa97c', '#8d4fd6')):
        for copie in range(2):          # la seconde copie ne sert qu'à porter l'ombre au bon endroit pendant le raccord
            r = nul('marcheur'); cape = matiere('cape', c, .7); w = Amas(); w.tour(I, 0, [(.24, .10), (.235, .13), (.17, .42), (.09, .66), (.06, .70)], 24); w.boule(I, 1, (0, 0, .80), .135, 18); w.tour(I, 0, [(.21, .86), (.215, .875), (.14, .90), (.09, 1.05), (.01, 1.26)], 24); w.boule(I, 2, (.12, .05, .81), .020, 8); w.boule(I, 2, (.12, -.05, .81), .020, 8); w.tour(I, 2, [(.142, .905), (.140, .94)], 24, False)
            corps = w.objet('corps', [cape, peau, noir], 50, r); G = []
            for sgn in (-1, 1):
                q = Amas(); q.tuyau(I, 0, [(0, 0, 0), (0, sgn * .10, -.12), (0, sgn * .16, -.25)], [.045, .04, .045], 8); q.boule(I, 1, (0, sgn * .17, -.29), .045, 10); br = q.objet('bras', [cape, peau], 60, corps); br.location = (0, sgn * .09, .60); G.append(br)
            Pd = [bille('pied', (0, 0, 0), .062, noir, r, 14) for _ in (0, 1)]; O['gens'].append((k, copie, r, corps, G, Pd))
    c = matiere('fond', '#000000', 1.); p = principe(c); p.inputs['Base Color'].default_value = (0, 0, 0, 1); p.inputs['Specular IOR Level'].default_value = 0
    g = noeud(c, 'TexCoord'); x = noeud(c, 'SeparateXYZ'); relier(c, g.outputs['Window'], x.inputs[0]); relier(c, degrade(c, x.outputs[1], [(0, '#f7b7a3'), (.30, '#fbd9b8'), (.62, '#bfe3e6'), (1, '#5fb4dc')], 'EASE'), p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = 1
    O['fond'] = objet('fond', [(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [(0, 1, 2, 3)], c); O['fond'].visible_shadow = O['fond'].visible_diffuse = O['fond'].visible_glossy = False
    lampe('SUN', (10, 2.6, 11.5), (0, 0, 0), 3.4, '#fff0d8', angle=2.5); O['cam'] = camera((30, 30, 30), (0, 0, 0), ortho=15.6); globals()['O'] = O; return s
def poser(t):
    k = hors(t); V = (-50, 14, 19.4, -.55, -.7); az = pi / 4 + k * math.radians(V[0]); el = lerp(math.asin(1 / math.sqrt(3)), math.radians(V[1]), k); d = Vector((cos(el) * cos(az), cos(el) * sin(az), sin(el))); c = O['cam']
    centre = Vector((1.5, 1.5, 1.5)).lerp(Vector((2.2, 2.4, 1.3)), k); droite_ = Vector((-sin(az), cos(az), 0)); haut = d.cross(droite_); c.data.ortho_scale = lerp(15.6, V[2], k)
    c.location = centre + d * 60 + droite_ * lerp(-1.0, V[3], k) + haut * lerp(-1.0, V[4], k); vise(c, c.location - d); O['fond'].location = c.location - d * 130; O['fond'].rotation_euler = c.rotation_euler
    for q, z, j in O['ballons']: q.location.z = z + .22 * sin(TAU * t / D * 2 + j * 2); q.rotation_euler.z = TAU * t / D + j
    peur = seg(t, A0 + .4, A0 + 1.0) * (1 - seg(t, B1 - .6, B1)); u = avance(t)
    for j, copie, r, corps, G, Pd in O['gens']:
        s = (u + 3 * j) % NB; loin = s < 17.99 and not copie; montre = not copie; pos, cap = lieu(s)          # original : au bon endroit
        if copie: montre = s > 14.5 and k < 1e-4; pos = pos - Vector((K, K, K))                                       # ombre portée d'avance sur la première marche
        [setattr(x, 'hide_render', not montre) for x in (corps, *G, *Pd)]; f = s % 1; pas = sin(TAU * (s % 2) / 2); av = t if peur > 0 else 0; tete = s > 16.5
        r.location = pos; r.rotation_euler = (0, 0, cap); lead = peur * (1 if tete else 0)
        corps.rotation_euler = (.10 * pas * (1 - peur) + lead * .10 * sin(t * 13), .06 * (1 - peur) + lead * (.20 + .22 * sin(t * 6.5)) + peur * (0 if tete else -.05 + .03 * sin(t * 3 + j)), 0 if tete else peur * .5 * sin(t * 1.6 + j * 2)); corps.location = (lead * .10, 0, .02 * abs(pas))
        for q, sgn in zip(G, (-1, 1)): q.rotation_euler = (sgn * (lead * (1.5 + .5 * sin(t * 13 + sgn)) + peur * (0 if tete else .15)), .75 * pas * sgn * (1 - peur) + lead * 2.4 * sin(t * 13 + sgn * 1.2), 0)
        for q, sgn in zip(Pd, (-1, 1)): h = max(0, sin(TAU * (s % 2) / 2) * sgn) * (1 - peur); q.location = (.04 + .10 * (.5 - f) * (1 if h else -1) * 0 + lead * .12 * (sgn > 0), sgn * .085, .05 + .08 * h)
if __name__ == '__main__': principal(D, construire, poser, ech=12)
