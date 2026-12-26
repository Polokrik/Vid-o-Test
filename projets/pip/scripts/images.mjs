// Images fixes de contrôle : node scripts/images.mjs <composition> <images séparées par des virgules> <dossier> [échelle]
import { bundle } from '@remotion/bundler'; import { renderStill, selectComposition } from '@remotion/renderer'; import path from 'path'; import fs from 'fs';
const [, , id, liste, dos, ech = '0.5'] = process.argv, nav = process.env.NAVIGATEUR ?? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') }), o = { serveUrl, id, browserExecutable: fs.existsSync(nav) ? nav : undefined, logLevel: 'error' };
const composition = await selectComposition(o); fs.mkdirSync(dos, { recursive: true });
const L = liste.split(',').map(Number), t0 = Date.now(); let k = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (k < L.length) { const f = L[k++]; await renderStill({ ...o, composition, frame: f, imageFormat: 'png', output: `${dos}/${id}_${String(f).padStart(4, '0')}.png`, scale: +ech }); } }));
console.log(L.length, 'images', ((Date.now() - t0) / 1000).toFixed(1), 's'); process.exit(0);
