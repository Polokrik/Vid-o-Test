"""Toute la bande-son de Pip, synthétisée ici : aucun échantillon, aucune musique existante. python scripts/son.py
Cinq pistes (audio/stems/) puis le mixage (audio/mix.wav). Le temps est compté en images, 30 par seconde."""
import json, subprocess, wave, pathlib, numpy as np
R = json.load(open('audio/reperes.json')); T = R['T']; SR, IPS = 48000, 30; N = R['DUREE'] * SR // IPS; rng = np.random.default_rng(7)
B = {k: np.zeros((N, 2)) for k in ('musique', 'eau', 'voix', 'corps', 'effets', 'ambiance')}
def met(b, f, x, g=1., pan=0.):
    """pose un son à l'image f, en boucle : ce qui dépasse la fin revient au début"""
    i = int(round(f * SR / IPS)) % N; a = (pan + 1) * np.pi / 4; s = np.stack([x * np.cos(a), x * np.sin(a)], 1) * g * 1.414
    while len(s): n = min(len(s), N - i); B[b][i:i + n] += s[:n]; s = s[n:]; i = 0
sec = lambda images: images / IPS
t_ = lambda d: np.arange(int(d * SR)) / SR
def filtre(x, bas=None, haut=None, o=3):
    X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1 / SR); h = np.ones_like(f)
    if haut: h /= np.sqrt(1 + (f / haut) ** (2 * o))
    if bas: h *= 1 - 1 / np.sqrt(1 + (f / bas) ** (2 * o))
    return np.fft.irfft(X * (h[:, None] if x.ndim > 1 else h), len(x), axis=0)
bruit = lambda d: rng.standard_normal(int(d * SR))
def adsr(n, a, r, d=None):
    e = np.ones(n); A, r_ = max(1, int(a * SR)), max(1, int(r * SR)); A = min(A, n); r_ = min(r_, n); e[:A] = np.linspace(0, 1, A); e[-r_:] *= np.linspace(1, 0, r_) ** 1.5
    return e * (np.exp(-np.arange(n) / SR / d) if d else 1)
NOTES = dict(zip(['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'], range(12)))
hz = lambda n, tr=0: 440 * 2 ** ((NOTES[n[:-1]] + 12 * (int(n[-1]) + 1) - 69 + tr) / 12)
# ---- instruments
def lame(f, partiels, d): t = t_(d); return sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / k) for r, a, k in partiels) * adsr(len(t), .002, .03)
kalimba = lambda f, d=1.1: lame(f, [(1, 1, .42), (2.02, .22, .2), (5.4, .16, .05), (8.9, .06, .02)], d)
marimba = lambda f, d=.8: lame(f, [(1, 1, .2), (3.93, .36, .07), (9.2, .12, .02)], d) + .1 * filtre(bruit(d), 500, 2500) * np.exp(-t_(d) / .008)
boite = lambda f, d=1.8: lame(f, [(1, .8, .75), (2.76, .3, .3), (5.4, .2, .12), (8.93, .08, .05)], d)
def corde(f, d, clair=.5, tenue=.994):
    p = int(SR / f); b = filtre(rng.uniform(-1, 1, p), None, 900 + 9000 * clair, 1); o = []
    for _ in range(int(d * SR / p) + 1): o.append(b); b = tenue * (.5 + .5 * clair ** .15 * .0 + 0) * (b + np.roll(b, 1))
    x = np.concatenate(o)[:int(d * SR)]; return x / (np.abs(x).max() + 1e-9) * adsr(len(x), .001, .05)
def scie(f, d, a=.03, r=.1, h=14, pente=1.1, vib=0., ouvre=0., desac=0.):
    t = t_(d); ph = 2 * np.pi * (f * (1 + desac) * t + vib * f * np.sin(2 * np.pi * 5.3 * t) / 33); o = 0
    for k in range(1, h + 1):
        if k * f > 14000: break
        o = o + np.sin(k * ph + k) / k ** pente * (np.minimum(1, t / (.01 + ouvre * k)) if ouvre else 1)
    return o * adsr(len(t), a, r) * .5
cordes = lambda f, d, a=.25: sum(scie(f, d, a, .3, 12, 1.3, .1, 0, q) for q in (-.003, 0, .0035)) / 3
cor = lambda f, d: scie(f, d, .05, .15, 9, 1.25, .05, .012)
cuivre = lambda f, d: sum(scie(f, d, .03, .3, 18, .95, .04, .01, q) for q in (-.002, .002)) / 2
def choeur(f, d, a=.08):
    t = t_(d); o = 0
    for v in range(5):
        ph = 2 * np.pi * f * (1 + rng.normal(0, .0035)) * t + .35 * np.sin(2 * np.pi * (4.8 + rng.random()) * t + rng.random() * 6) * np.minimum(1, t / .4)
        for k in range(1, 22):
            g = k * f
            if g > 6500: break
            o = o + np.sin(k * ph + rng.random() * 6) * (np.exp(-((g - 760) / 260) ** 2) + .7 * np.exp(-((g - 1180) / 260) ** 2) + .28 * np.exp(-((g - 2800) / 500) ** 2) + .12 / k)
    return o / 9 * adsr(len(t), a, .35)
def puce(f, d): t = t_(d); return (np.sign(np.sin(2 * np.pi * f * t)) * .3 + .4 * np.sin(2 * np.pi * f * t)) * adsr(len(t), .002, .02, .09)
def basse(f, d=.45): t = t_(d); return (np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .1 * np.sin(6 * np.pi * f * t)) * adsr(len(t), .004, .08, .28)
# ---- percussions
def caisse(d=.35, f0=130, f1=48, k=.12): t = t_(d); return np.sin(2 * np.pi * (f1 * t + (f0 - f1) * .03 * (1 - np.exp(-t / .03)))) * np.exp(-t / k)
def claire(d=.2): t = t_(d); return (.8 * filtre(bruit(d), 1200, 8000) * np.exp(-t / .05) + .5 * np.sin(2 * np.pi * 190 * t) * np.exp(-t / .04))
def charley(d=.06): return filtre(bruit(d), 7000) * np.exp(-t_(d) / .016)
def oeuf(d=.09): t = t_(d); return filtre(bruit(d), 4000, 9000) * np.sin(np.pi * np.minimum(1, t / .07)) ** 2
def timbale(f=72, d=1.6): t = t_(d); return (np.sin(2 * np.pi * f * t * (1 + .04 * np.exp(-t / .05))) + .5 * np.sin(2 * np.pi * f * 1.5 * t) * np.exp(-t / .3)) * np.exp(-t / .5) + .5 * filtre(bruit(d), 60, 900) * np.exp(-t / .03)
bois = lambda f=900: lame(f, [(1, 1, .03), (2.7, .4, .012)], .12)
def clic(f=2600, d=.05): t = t_(d); return .7 * filtre(bruit(d), f * .6, f * 1.6) * np.exp(-t / .004) + .4 * np.sin(2 * np.pi * f * .5 * t) * np.exp(-t / .006)
# ---- musique. Une mesure = 45 images ; les barres tombent sur 15 + 45 k
THEME = [['D5', 0, 'F#5', 'A5', 0, 'B5', 'A5', 0], ['F#5', 0, 'D5', 0, 'E5', 'F#5', 0, 0], ['G5', 0, 'B5', 'D6', 0, 'B5', 'A5', 0], ['A5', 0, 'G5', 'F#5', 'E5', 0, 'A4', 0]]
ACC = [('D2', ['D4', 'F#4', 'A4']), ('B1', ['D4', 'F#4', 'B4']), ('G2', ['D4', 'G4', 'B4']), ('A2', ['C#4', 'E4', 'A4'])]; C8 = 45 / 8; barre = lambda k: 15 + 45 * k
def melodie(f0, m, ins, g, b='musique', tr=0, pas=C8, pan=.12, d=None):
    for i, n in enumerate(THEME[m]):
        if n: met(b, f0 + i * pas, ins(hz(n, tr), d) if d else ins(hz(n, tr)), g * (1.1 if i % 4 == 0 else .9), pan)
def fond(f0, m, b='musique', g=1., sh=True):
    met(b, f0, basse(hz(ACC[m][0]) * 2), .34 * g); met(b, f0 + 4 * C8, basse(hz(ACC[m][0]) * 3), .22 * g)
    for i in (2, 6):
        for j, n in enumerate(ACC[m][1]): met(b, f0 + i * C8 + j * .25, corde(hz(n), .5, .35, .985), .085 * g, -.3)
    if sh: [met(b, f0 + i * C8, oeuf(), (.1 if i % 2 else .055) * g, .4) for i in range(8)]
for k, m, g in ((31, 3, 1.), (0, 0, 1.), (30, 2, .55)): melodie(barre(k), m, kalimba, .26 * g); fond(barre(k), m, g=g)
# Tokyo anime : koto et synthé, batterie rapide
f0 = barre(1); melodie(f0, 1, lambda f: corde(f, .8, .9, .996), .26); melodie(f0, 1, lambda f: scie(f * 2, .16, .01, .05, 8, 1.4, .1), .1, pan=-.2)
for i in range(16): met('musique', f0 + i * C8 / 2, corde(hz(['B3', 'D4', 'F#4', 'B4'][i % 4]) * 2, .25, .8, .98), .07, -.4 + .05 * i)
for i in (0, 3, 4, 6): met('musique', f0 + i * C8, caisse(), .55)
for i in (2, 6): met('musique', f0 + i * C8, claire(), .3)
[met('musique', f0 + i * C8 / 2, charley(), .13 if i % 2 == 0 else .07, .3) for i in range(16)]; met('musique', f0, basse(hz('B1') * 2, .5), .35); met('musique', f0 + 4 * C8, basse(hz('B1') * 2), .3)
# argile : marimba et bois
f0 = barre(2); melodie(f0, 2, marimba, .36); [met('musique', f0 + i * C8, marimba(hz(['G3', 'D4', 'B3', 'D4'][i % 4])), .2, -.3) for i in range(8)]; [met('musique', f0 + i * C8, bois(700 + 300 * (i % 3 == 0)), .16, .4) for i in (0, 3, 6, 7)]; met('musique', f0, basse(hz('G2')), .3)
# bataille : tambours et cors
f0 = barre(3); melodie(f0, 3, lambda f: cor(f / 2, .34), .3); melodie(f0, 3, lambda f: cor(f / 3, .34), .16, pan=-.3)
for i, g in ((0, 1), (1.5, .5), (2, .7), (3, .5), (4, 1), (5.5, .5), (6, .8), (6.5, .5), (7, .6), (7.5, .7)): met('musique', f0 + i * C8, timbale(62 + 14 * (i % 2 == 0), .7), .4 * g, -.15 + .1 * (i % 3))
# briques : tout en clics de plastique
f0 = barre(4); melodie(f0, 0, lambda f: puce(f * 2, .16), .2); melodie(f0, 0, lambda f: puce(f, .14), .16, pan=-.3)
for i in range(16): met('musique', f0 + i * C8 / 2, clic(1500 + 700 * ((i * 7) % 5)), .22 if i % 4 == 0 else .12, .5 * np.sin(i * 2.1))
for i in (0, 4): met('musique', f0 + i * C8, caisse(.2, 160, 60, .06), .4); met('musique', f0 + (i + 2) * C8, clic(900, .08), .4)
# sous l'eau : la même musique, étouffée
f0 = barre(5); melodie(f0, 1, lambda f: boite(f, 1.4), .34, 'eau'); fond(f0, 1, 'eau', 1.6); [met('eau', f0 + i * C8, caisse(), .5) for i in (0, 4)]; [met('eau', f0, cordes(hz(n), 1.7), .22) for n in ('B2', 'F#3', 'D4')]
# croquis : crayon et mélodie nue, coupés net par le freinage
f0 = barre(6)
for i in range(4): met('musique', f0 + i * C8, corde(hz(['G4', 'B4', 'D5', 'B4'][i]), .3, .4, .98), .2)
for i in range(7): t = t_(.085); met('musique', f0 + i * C8 / 2, filtre(bruit(.085), 2500, 7500) * np.sin(np.pi * t / .085) ** 1.5, .2, .3 * (-1) ** i)
# retour, puis attente sous la boîte
[met('musique', 356, cordes(hz(n), 3.3, .6), .06) for n in ('D3', 'A3', 'D4', 'F#4')]
for i in range(14): met('musique', 376 + i * 2 * C8 / 1.5, corde(hz(['D4', 'A4', 'F#4', 'A4'][i % 4]), .4, .3, .98), .1 + .004 * i, -.2)
# « plus cinéma » : orchestre énorme
for f, ns, d in ((452, ['D2', 'D3', 'A3', 'D4', 'F4'], .55), (465, ['A#1', 'F3', 'A#3', 'D4', 'F4'], 1.45), (510, ['F2', 'F3', 'C4', 'F4', 'A4'], 1.0), (538, ['C2', 'G3', 'C4', 'E4', 'G4'], .5)):
    [met('musique', f, cuivre(hz(n), d), .13, .3 * (i - 2) / 2) for i, n in enumerate(ns)]; [met('musique', f, choeur(hz(n) * 2, d + .2), .1, .4 * (-1) ** i) for i, n in enumerate(ns[2:])]; met('musique', f, timbale(58, 1.8), .62); met('musique', f, filtre(bruit(1.6), 3000) * np.exp(-t_(1.6) / .5), .07)
for i in range(6): met('musique', 455 + i * 1.7, timbale(66, .5), .14 + .05 * i)
for i in range(26): met('musique', 545 + i * 1.32, scie(hz('A3') * (1 + .5 * (i % 2 == 9)), .06, .008, .02, 10, 1.2), .05 + .0065 * i); met('musique', 545 + i * 1.32, scie(hz('E4'), .06, .008, .02, 10, 1.2), .04 + .005 * i, .3)
met('musique', 580, cuivre(hz('D2'), .8), .22); met('musique', 592, cuivre(hz('D#2'), .7), .2); met('musique', 603, cuivre(hz('F2'), .5), .16)
# plus mignon : boîte à musique, un ton plus haut à chaque fois
[met('musique', 694 + i * 5.6, corde(hz(['D4', 'C#4', 'C4', 'B3'][i % 4]), .35, .25, .98), .13) for i in range(8)]
melodie(744, 0, boite, .22, tr=5, pas=4.6); met('musique', 776, boite(hz('C4'), 1.), .16); met('musique', 776, boite(hz('F#4'), 1.), .14)
[met('musique', 800 + i * 3, corde(hz('G4'), .2, .3, .98), .1) for i in range(3)]
melodie(812, 0, boite, .24, tr=7, pas=4.2); melodie(812, 0, kalimba, .16, tr=-5, pas=4.2); melodie(846, 1, boite, .2, tr=7, pas=2.3)
for i in range(4): met('musique', 812 + i * 8.4, bois(1400), .12, .4)
for j, (f, tr) in enumerate(((866, 9), (888.5, 10), (911, 11))):
    [met('musique', f, choeur(hz(n, tr - 9 + 4), .95, .03), .15, .4 * (-1) ** i) for i, n in enumerate(('D4', 'F#4', 'A4', 'D5'))]; melodie(f, 0, boite, .2, tr=tr, pas=2.8); [met('musique', f + i * 1.4, boite(hz(['D6', 'F#6', 'A6', 'F#6'][i % 4], tr - 12), .5), .07, .5 * np.sin(i)) for i in range(16)]; [met('musique', f + i * 5.6, caisse(), .4) for i in range(4)]; [met('musique', f + 2.8 + i * 5.6, claire(), .16) for i in range(4)]
t = t_(sec(22)); met('musique', 926, np.sin(2 * np.pi * (300 * t + 900 * t ** 2.2)) * t * .5, .22)
# colère, puis le moment doux
t = t_(sec(36)); met('musique', 950, (scie(hz('D2'), sec(36), .05, .4, 16, .9) * (1 + .5 * np.sin(2 * np.pi * 11 * t))), .16)
for i, n in enumerate(('D5', 'F#5', 'A5', 'B5', 'A5', 'F#5', 'D5')): met('musique', 988 + i * 7.6, boite(hz(n), 1.8), .15, .1)
[met('musique', 986, cordes(hz(n), 1.9, .5), .06) for n in ('G3', 'B3', 'D4')]
# la course
for k in range(2):
    f0 = 1050 + 45 * k; m = k; n8 = 8 if k == 0 else 4
    for i, n in enumerate(THEME[m][:n8]):
        if n: met('musique', f0 + i * C8, cuivre(hz(n, -12), .2), .24); met('musique', f0 + i * C8, corde(hz(n), .5, .8), .16, .3)
    for i in range(n8 * 2): met('musique', f0 + i * C8 / 2, timbale(74, .3), .24 if i % 4 == 0 else .11, .2 * (-1) ** i); met('musique', f0 + i * C8 / 2, charley(), .1, .3)
    for i in range(0, n8, 2): met('musique', f0 + i * C8, caisse(), .6); met('musique', f0 + i * C8, basse(hz(ACC[m][0]) * 2, .3), .34)
    for i in range(1, n8, 2): met('musique', f0 + i * C8, claire(), .2)
met('musique', 1109, cuivre(hz('D3'), .5), .3); met('musique', 1109, timbale(60, 1.2), .5)
for i in range(15): met('musique', 1118 + i * C8, corde(hz('D3' if i % 2 == 0 else 'D4'), .3, .25, .98), .15); met('musique', 1118 + i * C8, bois(1100 if i % 4 == 0 else 800), .08, .4)
t = t_(sec(12)); met('musique', 1197, filtre(bruit(sec(12)), 400, 5000) * (t / t[-1]) ** 2.5, .3); met('musique', 1197, np.sin(2 * np.pi * (220 * t + 700 * t ** 2)) * (t / t[-1]) ** 2, .15)
# l'atelier : nappe douce qui ramène au début
[met('musique', 1290, cordes(hz(n), 2.7, 1.1), .05) for n in ('G3', 'B3', 'D4', 'F#4')]
# ---- voix de Pip : petits sifflements modulés, un vocabulaire d'humeurs
def pepie(fs, d, fm=0., prof=0., rug=0., courbe=1.):
    t = t_(d); f = np.interp(t / d, np.linspace(0, 1, len(fs)), fs); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph + prof * np.sin(2 * np.pi * fm * t)) + .22 * np.sin(2 * ph) + .1 * np.sin(3 * ph)
    if rug: x = x * (1 - rug + rug * np.sign(np.sin(2 * np.pi * 34 * t)))
    return x * np.sin(np.pi * np.clip(t / d, 0, 1) ** courbe) ** .55
def dit(f, quoi, g=.3):
    V = {'curieux': [(0, [700, 760, 1180], .15), (6, [900, 1500], .12)], 'ravi': [(i * 2.2, [1300 + 180 * i, 1750 + 180 * i], .07) for i in range(5)], 'sursaut': [(0, [900, 2300, 1700], .12)], 'inquiet': [(0, [1050, 900, 980, 760], .32, 14, 1.2)], 'question': [(0, [820, 780, 1350], .22)], 'grogne': [(0, [230, 200, 260, 190], .5, 0, 0, .5)], 'soupir': [(0, [820, 640, 420], .42)], 'cri': [(0, [1500, 2700, 2100, 2500], .28, 26, 1.6)], 'oh': [(0, [600, 980, 900], .26)], 'tendre': [(0, [980, 1180], .13), (6, [1180, 990], .2)], 'effort': [(0, [420, 700, 640], .3, 0, 0, .3)], 'cri_mignon': [(0, [2100, 2900, 2500], .16), (5, [2300, 3100], .12)], 'joie': [(0, [1000, 1500], .08), (3, [1250, 1900], .1)]}
    for e in V[quoi]: met('voix', f + e[0], pepie(e[1], *e[2:]), g, .02)
for f, q, g in ((20, 'joie', .2), (38, 'tendre', .15), (62, 'sursaut', .3), (70, 'ravi', .22), (107, 'sursaut', .18), (113, 'joie', .2), (160, 'question', .26), (206, 'question', .26), (243, 'sursaut', .2), (250, 'inquiet', .22), (288, 'inquiet', .2), (307, 'cri', .24), (331, 'inquiet', .24), (357, 'sursaut', .18), (368, 'curieux', .24), (381, 'oh', .24), (454, 'sursaut', .28), (545, 'question', .16), (634, 'soupir', .4), (650, 'cri', .36), (681, 'inquiet', .22), (744, 'cri_mignon', .24), (753, 'question', .2), (777, 'cri', .3), (800, 'inquiet', .22), (813, 'cri_mignon', .26), (836, 'inquiet', .16), (867, 'cri_mignon', .28), (906, 'inquiet', .2), (955, 'grogne', .34), (972, 'grogne', .26), (1005, 'tendre', .22), (1038, 'joie', .2), (1050, 'grogne', .2), (1079, 'effort', .28), (1092, 'effort', .26), (1196, 'grogne', .28), (1204, 'cri', .2), (1354, 'soupir', .15), (1392, 'question', .2)): dit(f, q, g)
# ---- corps : roues, suspensions, moteurs, trappe
def roule(a, b, bas, haut, g, sac=0.):
    d = sec(b - a); x = filtre(bruit(d), bas, haut); t = t_(d); gr = np.repeat(rng.random(int(d * 70) + 2), SR // 70 + 1)[:len(t)] ** 3; x = x * (.35 + sac * gr) * (.8 + .2 * np.sin(2 * np.pi * 3.7 * t)); met('corps', a, x * adsr(len(x), .03, .05), g)
for a, b, l, h, g, s_ in ((0, 61, 300, 2400, .1, 1.6), (61, 106, 500, 3000, .06, .8), (106, 151, 150, 900, .13, .9), (151, 196, 200, 1500, .13, 2), (196, 241, 900, 5000, .05, 3), (241, 286, 80, 500, .12, .6), (286, 306, 1800, 6500, .06, 1.5)): roule(a, b, l, h, g, s_)
t = t_(.55); met('corps', 306, (filtre(bruit(.55), 1500, 4500) * .5 + scie(980, .55, .01, .1, 10, .9, .5) * .5) * np.exp(-t / .22), .34); met('corps', 322, lame(260, [(1, 1, .07), (2.4, .5, .04)], .3), .22); met('corps', 327, lame(310, [(1, 1, .05), (2.4, .4, .03)], .25), .13)
def moteur(f, d, a, b, g): t = t_(sec(d)); fr = np.linspace(a, b, len(t)); ph = 2 * np.pi * np.cumsum(fr) / SR; met('corps', f, (np.sin(ph) + .5 * np.sin(2.01 * ph) + .3 * np.sign(np.sin(ph * .5))) * np.sin(np.pi * t / t[-1]) ** .5, g)
for f, d, a, b, g in ((328, 7, 420, 520, .05), (337, 8, 520, 400, .05), (368, 9, 380, 560, .055), (596, 16, 420, 300, .06), (756, 7, 400, 520, .04), (990, 10, 500, 700, .06), (1029, 7, 700, 480, .06), (1384, 14, 360, 520, .03), (1196, 8, 300, 640, .07)): moteur(f, d, a, b, g)
moteur(1046, 20, 90, 420, .1); moteur(1078, 28, 380, 620, .055); roule(1050, 1066, 300, 3000, .2, 1.6)
met('corps', T['clic'], clic(1800, .08), .7); met('corps', T['clic'], lame(420, [(1, 1, .05), (2.3, .5, .03)], .2), .3); met('corps', 1015, lame(700, [(1, 1, .06)], .2), .16); met('corps', 990, clic(1400), .3)
met('corps', 1078, timbale(130, .3), .4); met('corps', 1078, clic(1500, .08), .5); met('corps', 1109, timbale(90, .4), .45)
# ---- effets
def souffle(f, i, g=.3):
    d = .62; t = t_(d); fc = [900, 1500, 600, 2000, 450, 2600, 1200][i % 7]; e = np.exp(-((t - .2) / .13) ** 2); x = filtre(bruit(d), fc * .4, fc * 2.6) * e; craq = np.zeros(len(t)); k = rng.integers(0, len(t), 260); craq[k] = rng.uniform(-1, 1, 260); craq = filtre(craq, 1800, 9000) * 7 * np.exp(-((t - .26) / .16) ** 2)
    num = np.sign(np.sin(2 * np.pi * np.cumsum(np.repeat(rng.uniform(300, 2600, 40), SR // 60)[:len(t)] if len(t) <= 40 * (SR // 60) else np.resize(np.repeat(rng.uniform(300, 2600, 40), SR // 60), len(t))) / SR)) * e * .12
    met('effets', f - 6, x + craq * .8 + num, g, .5 * (-1) ** i)
for i, (t0, _) in enumerate(R['REGEN']): souffle(t0, i)
souffle(1436, 3, .3)
def touche(f, g=.3, h=1.): met('effets', f, clic(2300 * h * rng.uniform(.9, 1.1), .05), g, rng.uniform(-.1, .3)); met('effets', f + .9, clic(1500 * h, .04), g * .35)
prec = ''
for k in R['TEXTES'][1:]:
    if k['txt'] != prec and not (k['txt'] == '' and k['t'] < T['efface']): touche(k['t'], .34 if k['t'] > T['efface'] else .24, .75 if k['t'] > T['efface'] else 1.)
    prec = k['txt']
for k in R['TEXTE2']: touche(k['t'], .24)
def valide(f, g=.6): met('effets', f, timbale(110, .4), g * .6); met('effets', f, clic(1100, .09), g); met('effets', f + .5, lame(880, [(1, 1, .16), (1.5, .6, .2)], .6), g * .14)
for f in R['ENTREES'][:-1] + [T['entree7']]: valide(f)
def apparait(f, g=.14): [met('effets', f + i * 1.3, boite(hz(n), .7), g, .3) for i, n in enumerate(('A5', 'E6'))]
for f in (376, 529, 685, 1368): apparait(f)
def boum(f, g, s=1., pan=0.): d = 1.9; t = t_(d); x = filtre(bruit(d), 25, 420 / s) * np.exp(-t / (.32 * s)) * 1.5 + np.sin(2 * np.pi * (38 * t + 60 * .06 * (1 - np.exp(-t / .06)))) * np.exp(-t / (.4 * s)) + .5 * filtre(bruit(d), 800, 6000) * np.exp(-t / .05); met('effets', f, np.tanh(1.6 * x), g, pan)
for f, g, s_, p in ((580, .55, .9, .4), (592, .5, .8, -.5), (603, .7, 1.2, .1), (616, .34, 1, .6), (630, .13, .9, -.6), (641, .15, 1, .4), (650, 1., 1.6, .3)): boum(f, g, s_, p)
[met('effets', 455, x, g) for x, g in ((timbale(50, 1.), .7), (filtre(bruit(.3), 100, 1200) * np.exp(-t_(.3) / .06), .5))]
t = t_(sec(80)); met('effets', 460, filtre(bruit(sec(80)), 200, 900) * (.5 + .5 * np.sin(2 * np.pi * .7 * t)) * adsr(len(t), .5, .6), .1)
def scintille(f, n, g=.08, h=1.): [met('effets', f + i * .8, boite(hz(['D6', 'F#6', 'A6', 'B6'][i % 4]) * h * (1 + (i // 4) * .5), .6), g, .6 * np.sin(i * 1.7)) for i in range(n)]
scintille(742, 9); scintille(811, 12, .08, 1.12); scintille(865, 18, .08, 1.26); [scintille(880 + 14 * i, 5, .05, 1.26) for i in range(3)]
t = t_(sec(22)); met('effets', 926, filtre(np.sign(np.sin(2 * np.pi * 27 * t)) * bruit(sec(22)), 400, 3000) * (t / t[-1]) ** 1.5, .3)
for i in range(46): f = rng.uniform(0, 1) ** 2 * 26; met('effets', 948 + f, lame(rng.uniform(1900, 7200), [(1, 1, .09), (1.63, .6, .06), (2.7, .4, .03)], .4), .2 * np.exp(-f / 12), rng.uniform(-.8, .8))
met('effets', 948, filtre(bruit(.5), 2500) * np.exp(-t_(.5) / .07), .28); boum(948, .3, .6)
t = t_(.4); met('effets', 1066, filtre(bruit(.4), 300, 2500) * np.sin(np.pi * t / .4) ** 2, .3)
boum(T['coup'], .8, .8); valide(T['coup'], 1.)
# pas du géant : les pieds tombent toutes les 26 images
SOLS = {'doree': (90, .3), 'anime': (120, .24), 'argile': (75, .3), 'guerre': (62, .5), 'brique': (170, .3)}
for t0 in (14, 98, 170, 214):
    for k in (-1, 0, 1):
        f = t0 + 26 * k; m = 'doree'
        for q, n in R['REGEN']: m = n if f >= q else m
        if m in SOLS and f > 0: h, g = SOLS[m]; met('effets', f, timbale(h, .5), g * (1 if k == 0 else .6), -.35 * k); (m == 'guerre') and met('effets', f, lame(1300, [(1, 1, .05), (1.7, .7, .04), (2.9, .5, .02)], .25), .09)
# bulles sous l'eau, flèches, pétales
for i in range(26): t = t_(.07); met('effets', 242 + rng.random() * 42, np.sin(2 * np.pi * (rng.uniform(380, 900) * t + 3200 * t ** 2)) * np.sin(np.pi * t / .07), .09, rng.uniform(-.7, .7))
for f in (156, 168, 181): t = t_(.3); met('effets', f, filtre(bruit(.3), 1800, 5000) * np.exp(-((t - .15) / .05) ** 2), .16, .5 - (f % 3) * .5)
# ---- ambiance : ville au loin, puis l'atelier
def amb(a, b, bas, haut, g, e=.2): d = sec(b - a); x = np.stack([filtre(bruit(d), bas, haut), filtre(bruit(d), bas, haut)], 1) * adsr(int(d * SR), e, e)[:, None]; i = int(a * SR / IPS); B['ambiance'][i:i + len(x)] += x[:N - i] * g
amb(0, 60, 120, 900, .035, .05); amb(354, 450, 120, 900, .035, .4); amb(690, 760, 120, 900, .03); amb(985, 1046, 120, 900, .03); amb(1112, 1212, 120, 900, .03, .3)
for f in (6, 372, 391, 420, 1000, 1024, 1130): [met('ambiance', f + i * 2.4, pepie([3400 + 300 * i, 4100, 3700], .06), .028, .7) for i in range(3)]
amb(1243, 1440, 60, 240, .10, .9); t = t_(sec(197)); met('ambiance', 1243, (np.sin(2 * np.pi * 100 * t) + .4 * np.sin(2 * np.pi * 200 * t)) * adsr(len(t), 1., .3), .02)
for i in range(7): met('ambiance', 1246 + 30 * i, bois(2100 if i % 2 else 1700), .17 * min(1, .4 + i * .2), -.5); met('ambiance', 1246 + 30 * i, clic(3000), .07, -.5)
# ---- réverbération circulaire (la queue de la fin revient au début), silence de l'arrêt, mixage
def salle(d, haut): n = int(d * SR * 1.5); t = np.arange(n) / SR; ir = np.stack([filtre(rng.standard_normal(n), 200, haut), filtre(rng.standard_normal(n), 200, haut)], 1) * np.exp(-t / (d / 5))[:, None]; ir[:int(.012 * SR)] = 0; return ir / np.sqrt((ir ** 2).sum(0))
def reverb(x, ir, g): Z = np.zeros_like(x); Z[:len(ir)] = ir[:N]; return x + g * np.fft.irfft(np.fft.rfft(x, axis=0) * np.fft.rfft(Z, axis=0), N, axis=0)
e = filtre(B.pop('eau'), None, 520, 2); r_ = np.arange(N) / SR; lf = (1.6e-3 * SR * (1 + np.sin(2 * np.pi * 1.1 * r_))).astype(int); B['musique'] += e * .8 + .6 * e[(np.arange(N) - lf) % N]
ir1, ir2 = salle(1.7, 6000), salle(.8, 5000); P = {'musique': reverb(B['musique'], ir1, .2), 'voix': reverb(B['voix'], ir2, .2), 'corps': reverb(B['corps'], ir2, .08), 'effets': reverb(B['effets'], ir1, .16), 'ambiance': B['ambiance']}
f = np.arange(N) * IPS / SR; seg = lambda a, b: np.clip((f - a) / (b - a), 0, 1)
silence = np.where((f >= T['gel']) & (f < T['recul']), 0, 1.) * np.where(f < T['gel'], 1, seg(T['recul'], T['recul'] + 3) * (f >= T['recul']) + (f < T['recul']))
P['ambiance'] *= (1 - seg(1428, 1439.9))[:, None]                                    # l'atelier s'efface sous le souffle final
P['musique'] *= (1 - .97 * ((f >= 306.5) & (f < 353)) * np.clip((353 - f) / 4, 0, 1))[:, None] * (1 - .9 * seg(607, 614) * (1 - seg(648, 650)))[:, None] * (1 - .55 * seg(650, 651) * (1 - seg(680, 692)))[:, None] * (1 - np.clip(seg(947.5, 948.2) - seg(949, 950), 0, 1))[:, None]
G = {'musique': .95, 'voix': 1.5, 'corps': 1.9, 'effets': .9, 'ambiance': 1.7}
# la musique s'efface un peu quand Pip parle
v = np.abs(P['voix']).max(1); n_ = int(.05 * SR); env = np.convolve(np.r_[v, v[:n_]], np.ones(n_) / n_, 'same')[:N]; P['musique'] *= (1 - .38 * np.clip(env / .05, 0, 1))[:, None]
# clarté : moins de grave qui bouche, plus d'air (un téléphone ne rend presque rien sous 150 Hz)
def clarte(x, grave, air): X = np.fft.rfft(x, axis=0); fr = np.fft.rfftfreq(N, 1 / SR); h = (1 / np.sqrt(1 + (32 / np.maximum(fr, 1)) ** 6)) * (1 + (10 ** (grave / 20) - 1) / (1 + (fr / 160) ** 2)) * (1 + (10 ** (air / 20) - 1) * (fr / 2600) ** 2 / (1 + (fr / 2600) ** 2)); return np.fft.irfft(X * h[:, None], N, axis=0)
P['musique'] = clarte(P['musique'], -4, 9); P['effets'] = clarte(P['effets'], -2, 3); P['corps'] = clarte(P['corps'], 0, 4)
for k in P: P[k] = P[k] * G[k] * silence[:, None]
def ecrit(nom, x): pathlib.Path(nom).parent.mkdir(parents=True, exist_ok=True); w = wave.open(nom, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes()); w.close()
def limite(x, c=.7):
    p = np.abs(x).max(1); n = int(.004 * SR); q = p.copy()                              # gain anticipé de 4 ms
    for s in range(0, n, 24): q = np.maximum(q, np.roll(p, -s)); q = np.maximum(q, np.roll(p, s))
    g = np.minimum(1, c / np.maximum(q, 1e-9)); k = np.hanning(n | 1); k /= k.sum(); g = np.fft.irfft(np.fft.rfft(g) * np.fft.rfft(np.r_[k[len(k) // 2:], np.zeros(N - len(k)), k[:len(k) // 2]]), N); return np.clip(x * np.minimum(g, 1)[:, None], -c, c)
def lufs(nom): s = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', nom, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; s = s[s.rindex('Summary'):]; g = lambda c: float(s.split(c)[1].split()[0]); return g('I:'), g('Peak:')
mix = sum(P.values()); mix *= .5 / np.abs(mix).max(); ecrit('audio/mix.wav', mix); g = 1.
for _ in range(4): I, _p = lufs('audio/mix.wav'); g *= 10 ** ((-14 - I) / 20); ecrit('audio/mix.wav', limite(mix * g))
k = .5 / np.abs(sum(P.values())).max() * g
for n in P: ecrit(f'audio/stems/{n}.wav', P[n] * k)
print('volume %.1f LUFS, crête %.1f dBFS' % lufs('audio/mix.wav'))
