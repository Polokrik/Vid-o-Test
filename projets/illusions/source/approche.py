# Mouvement d'approche ajouté après le rendu de miroir.py, pour que les poses ne soient pas figées.
# usage : python approche.py images/ images_finales/     (deux respirations par boucle, au milieu de chaque pose)
import sys, os, math
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
a, b = sys.argv[1:3]; L, H, D = 1080, 1920, 14
def une(f):
    im = Image.open(f'{a}/{f}').convert('RGB'); w, h = im.size; t = int(f[:4]) / 24; z = 1 + .085 * (.5 + .5 * math.cos(math.tau * (t - 1.1) / 7)); k = w / L / z; cx, cy = w * .5, h * .50
    im.transform((L, H), Image.AFFINE, (k, 0, cx - k * L / 2, 0, k, cy - k * H / 2), Image.BICUBIC).save(f'{b}/{f}', quality=96)
if __name__ == '__main__':
    os.makedirs(b, exist_ok=True)
    with ProcessPoolExecutor(3) as ex: list(ex.map(une, sorted(os.listdir(a)), chunksize=12))
