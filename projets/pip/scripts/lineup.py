"""Pip dans tous les mondes : python scripts/lineup.py <dossier d'images>  ->  out/lineup.png et ../../apercus/pip.jpg"""
import sys, cv2, numpy as np
D = sys.argv[1]; I = [50, 82, 138, 170, 228, 274, 340, 626, 905]; T = []      # ville, anime, argile, bataille, briques, eau, croquis, cinéma, peluche
for i in I:
    a = cv2.imread(f'{D}/f_{i:04d}.jpeg'); a = a[104:976] if i == 626 else a; h = a.shape[0]; w = min(1920, int(h * 4 / 3)); x = {626: 380, 905: 230}.get(i, 90); a = a[:, x:x + w]; T.append(cv2.resize(a, (960, 720), interpolation=cv2.INTER_AREA))
G = 24; C = np.full((720 * 3 + G * 4, 960 * 3 + G * 4, 3), (223, 240, 250), np.uint8)
for k, a in enumerate(T): y, x = G + (k // 3) * (720 + G), G + (k % 3) * (960 + G); C[y:y + 720, x:x + 960] = a
cv2.imwrite('out/lineup.png', cv2.resize(C, None, fx=.62, fy=.62, interpolation=cv2.INTER_AREA), [cv2.IMWRITE_PNG_COMPRESSION, 9]); cv2.imwrite('../../apercus/pip.jpg', cv2.resize(C, (1500, C.shape[0] * 1500 // C.shape[1]), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 86])
