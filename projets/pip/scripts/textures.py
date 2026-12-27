"""Textures répétables : crasse (taches et rayures) et usure (éclats sur les bords). Tout est à graine."""
import numpy as np, cv2, pathlib
D = pathlib.Path(__file__).parent.parent / 'public' / 'tex'; D.mkdir(parents=True, exist_ok=True); N = 512; r = np.random.default_rng(7)
def bruit(ech, g):  # bruit lisse qui se répète, par filtrage de Fourier
    q = np.random.default_rng(g).standard_normal((N, N)); fx = np.fft.fftfreq(N)[:, None]; fy = np.fft.fftfreq(N)[None]; f = np.hypot(fx, fy)
    x = np.fft.ifft2(np.fft.fft2(q) * np.exp(-((f * ech) ** 2))).real; return (x - x.mean()) / x.std()
def ecrit(nom, a, coul): im = np.zeros((N, N, 4), np.uint8); im[..., :3] = coul[::-1]; im[..., 3] = np.clip(a, 0, 1) * 255; cv2.imwrite(str(D / nom), im)
ray = np.zeros((N, N), np.float32)
for i in range(46):
    x, y = r.uniform(0, N, 2); a = r.normal(.5, .5); l = r.uniform(8, 46)
    cv2.line(ray, (int(x), int(y)), (int(x + np.cos(a) * l), int(y + np.sin(a) * l)), float(r.uniform(.25, .8)), 1, cv2.LINE_AA)
for i in range(150): cv2.circle(ray, tuple(int(v) for v in r.uniform(0, N, 2)), int(r.integers(1, 3)), float(r.uniform(.2, .75)), -1, cv2.LINE_AA)
ecrit('crasse.png', np.clip((bruit(60, 1) - .4) * .16, 0, .24) + np.clip((bruit(4, 2) - 2.0) * .35, 0, .45) + ray * .5, (94, 62, 38))
ecrit('usure.png', np.clip((bruit(22, 3) * .75 + bruit(4, 4) * .5 - .3) * .5, 0, .7), (112, 76, 46))
