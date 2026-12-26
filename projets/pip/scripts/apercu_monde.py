"""Assemble les couches d'un monde comme la caméra les verra : python scripts/apercu_monde.py <monde> <défilement> <sortie> [couches décrites en JSON]"""
import sys, json, subprocess, numpy as np, cv2, pathlib
m, dx, out = sys.argv[1], float(sys.argv[2]), sys.argv[3]
C = json.loads(subprocess.run(['node', '--input-type=module', '-e', "import('./node_modules/.cache/mondes.mjs').then(x => console.log(JSON.stringify(x.MONDES['%s'].map(({nom,w,h,y,p,variantes}) => ({nom,w,h,y,p,variantes})))))" % m], capture_output=True, text=True, check=True).stdout)
im = np.zeros((1080, 1920, 3), np.float32)
for c in C:
    q = cv2.imread(f"public/decors/{m}_{c['nom']}{'_1' if c.get('variantes') else ''}.png", cv2.IMREAD_UNCHANGED).astype(np.float32); x0 = int(min(dx * c['p'], c['w'] - 1920)); y0 = -c['y']; q = q[max(y0, 0):max(y0, 0) + 1080, x0:x0 + 1920]; Y = max(c['y'], 0); q = q[:1080 - Y]
    a = q[..., 3:] / 255 if q.shape[2] == 4 else 1; im[Y:Y + q.shape[0]] = im[Y:Y + q.shape[0]] * (1 - a) + q[..., :3] * a
cv2.imwrite(out, im)
