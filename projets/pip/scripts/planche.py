"""Planche contact : python scripts/planche.py <dossier d'images> <sortie> <début> <fin> <pas> [colonnes] [largeur]"""
import sys, cv2, numpy as np
d, o, a, b, p = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:6]); c, w = (int(sys.argv[6]) if len(sys.argv) > 6 else 8), (int(sys.argv[7]) if len(sys.argv) > 7 else 240); I = []
for i in range(a, b, p): im = cv2.resize(cv2.imread(f'{d}/f_{i:04d}.jpeg'), (w, w * 9 // 16), interpolation=cv2.INTER_AREA); cv2.putText(im, str(i), (5, 14), 0, .42, (0, 0, 0), 3); cv2.putText(im, str(i), (5, 14), 0, .42, (255, 255, 255), 1); I.append(im)
while len(I) % c: I.append(np.zeros_like(I[0]))
cv2.imwrite(o, np.vstack([np.hstack(I[k:k + c]) for k in range(0, len(I), c)]), [cv2.IMWRITE_JPEG_QUALITY, 90])
