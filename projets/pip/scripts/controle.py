"""Repère les images ratées. Quand plusieurs pages tournent en parallèle, le navigateur capture parfois un coin de 780 × 380 et le répète en mosaïque.
python scripts/controle.py <dossier> [effacer]        cherche la mosaïque, efface les images touchées ; code 1 s'il y en avait
python scripts/controle.py <dossier> avec <contrôle>  compare en plus à un rendu en petit (node scripts/rendu.mjs controle .2)"""
import sys, os, glob, re, numpy as np, cv2; from concurrent.futures import ThreadPoolExecutor
D = sys.argv[1]; C = sys.argv[3] if len(sys.argv) > 3 else None; cv2.setNumThreads(1); vus = f'{D}/vus.txt'; deja = set(open(vus).read().split()) if os.path.exists(vus) and not C else set()
def ecart(p):
    a = cv2.imread(p)
    if a is None: return p, 999.
    e = a.shape[1] / 1920; g = cv2.GaussianBlur(a, (0, 0), 2).astype(np.int16); dx, dy = round(780 * e), round(380 * e); m = min(np.abs(g[:, :dx] - g[:, dx:2 * dx]).mean(), np.abs(g[:dy] - g[dy:2 * dy]).mean())
    if m < 2.5 and np.abs(g[:, :dx // 2] - g[:, dx // 2:2 * (dx // 2)]).mean() > 4: return p, 999.
    if not C: return p, 0.
    f = int(re.search(r'f_(\d+)', p)[1]); c = f'{C}/f_{f // 8 if "flou" in p else f:04d}.jpeg'
    if not os.path.exists(c): return p, 0.
    q = lambda i: cv2.blur(cv2.resize(i, (192, 108), interpolation=cv2.INTER_AREA).astype(float), (5, 5)); return p, float(np.abs(q(a) - q(cv2.imread(c))).mean())
L = [p for p in sorted(glob.glob(D + '/f_*.jpeg')) + sorted(glob.glob(D + '/flou/f_*.jpeg')) if p not in deja]
with ThreadPoolExecutor(3) as e: R = list(e.map(ecart, L))
m = [r for r in R if r[1] > 9]; print(len(L), 'images vues, ratées :', len(m), *[f'{os.path.basename(p)}:{x:.0f}' for p, x in m[:12]], '' if not C else 'écart médian %.2f, 99e centile %.2f' % tuple(np.percentile([r[1] for r in R], [50, 99])))
open(vus, 'a').write('\n'.join(p for p, x in R if x <= 9) + '\n')
if 'effacer' in sys.argv: [os.remove(p) for p, _ in m]
sys.exit(1 if m else 0)
