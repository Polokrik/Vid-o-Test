"""Fond les passages rapides, finit l'image (grain, frange de couleur du passage « cinéma »), ajoute le son.
python scripts/assemble.py <dossier d'images> [crf]   ->  out/pip_final_1080p.mp4, out/pip_loop_check.mp4, out/poster_frame.png
crf 20 par défaut, assez léger pour le dépôt. En dessous de 18 : version maître, dans out/pip_maitre_1080p.mp4, gardée dans le dépôt pour les publications."""
import sys, glob, os, re, subprocess, collections, numpy as np, cv2
from concurrent.futures import ThreadPoolExecutor
D, CRF = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else '20'; O = 'out/pip_maitre_1080p.mp4' if int(CRF) < 18 else 'out/pip_final_1080p.mp4'; M = D + '/mix'; os.makedirs(M, exist_ok=True); os.makedirs('out', exist_ok=True); cv2.setNumThreads(1)
G = collections.defaultdict(list)
for p in glob.glob(D + '/flou/f_*.jpeg'): G[int(re.search(r'f_(\d+)', p)[1]) // 8].append(p)
def fond(f):                                                   # moyenne en lumière linéaire : les reflets gardent leur éclat
    o = f'{M}/f_{f:04d}.jpeg'
    if os.path.lexists(o): os.remove(o)
    if len(G.get(f, [])) < 2: os.symlink(os.path.abspath(f'{D}/f_{f:04d}.jpeg'), o); return 0
    s = sum(cv2.imread(p).astype(np.float32) ** 2.2 for p in G[f]) / len(G[f]); cv2.imwrite(o, (s ** (1 / 2.2) + .5).clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 97]); return 1
if 'encoder' not in sys.argv:                                  # « encoder » en dernier : garde les images déjà fondues
    with ThreadPoolExecutor(3) as e: print('images fondues :', sum(e.map(fond, range(1440))))
# la frange de couleur ne sert qu'au « cinéma » (452-690) ; le grain s'arrête quand tout se fige (1212-1242)
FIN = "rgbashift=rh=2:bh=-2:enable='between(n,454,688)',noise=alls=%d:allf=t:enable='not(between(n,1212,1241))',format=yuv420p" % (3 if int(CRF) < 18 else 2)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '30', '-i', M + '/f_%04d.jpeg', '-i', 'audio/mix.wav', '-vf', FIN, '-c:v', 'libx264', '-preset', 'slow', '-crf', CRF, '-profile:v', 'high', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', O], check=True)
if int(CRF) < 18: print(O, round(os.path.getsize(O) / 1e6, 1), 'Mo'); sys.exit()
open(M + '/deux.txt', 'w').write(f"file '{os.path.abspath('out/pip_final_1080p.mp4')}'\n" * 2)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', M + '/deux.txt', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '27', '-vf', 'scale=960:540', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', 'out/pip_loop_check.mp4'], check=True)
cv2.imwrite('out/poster_frame.png', cv2.imread(f'{M}/f_0626.jpeg'), [cv2.IMWRITE_PNG_COMPRESSION, 9])
for p in ('out/pip_final_1080p.mp4', 'out/pip_loop_check.mp4'): print(p, round(os.path.getsize(p) / 1e6, 1), 'Mo')
