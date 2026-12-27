"""Relève la palette d'une planche de référence : python scripts/palette.py reference/pip_sheet.png [nombre]
La planche n'a pas été fournie : src/theme/palette.ts suit les noms de couleurs du brief. Quand elle arrivera, comparer ses teintes à celles que ce script affiche."""
import sys, numpy as np; from PIL import Image
a = np.asarray(Image.open(sys.argv[1]).convert('RGB').resize((400, 400))).reshape(-1, 3).astype(float); k = int(sys.argv[2]) if len(sys.argv) > 2 else 12; r = np.random.default_rng(1); c = a[r.choice(len(a), k, replace=False)]
for _ in range(25): q = ((a[:, None] - c[None]) ** 2).sum(2).argmin(1); c = np.array([a[q == i].mean(0) if (q == i).any() else c[i] for i in range(k)])
for i in np.argsort(-np.bincount(q, minlength=k)): print('#%02x%02x%02x' % tuple(int(v) for v in c[i]), f'{(q == i).mean():.1%}')
