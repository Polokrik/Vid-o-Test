"""Couleurs grossières de chaque monde (48 × 27), pour que le bruit de régénération annonce déjà l'image suivante."""
import json, subprocess, sys, cv2, pathlib
R = {}; tmp = pathlib.Path('node_modules/.cache/v.jpg')
for m, x in [('anime', 840), ('argile', 1470), ('guerre', 2100), ('brique', 2730), ('marine', 3360), ('croquis', 3990), ('doree', 100)]:
    subprocess.run([sys.executable, 'scripts/apercu_monde.py', m, str(x), str(tmp)], check=True, stderr=subprocess.DEVNULL)
    v = cv2.resize(cv2.imread(str(tmp)), (48, 27), interpolation=cv2.INTER_AREA)[..., ::-1]; R[m] = v.reshape(-1).tolist()
pathlib.Path('src/film/vignettes.json').write_text(json.dumps(R, separators=(',', ':')))
