// Rend les images du film : node scripts/rendu.mjs <dossier> [échelle] [début-fin] [qualité]. Reprend là où il s'est arrêté.
import { bundle } from '@remotion/bundler'; import { renderFrames, selectComposition, openBrowser } from '@remotion/renderer'; import path from 'path'; import fs from 'fs';
const [, , dos, ech = '1', plage = '0-1439', q = '96'] = process.argv, nav = process.env.NAVIGATEUR ?? '/opt/pw-browsers/chromium', [a, b] = plage.split('-').map(Number);
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') }), browserExecutable = fs.existsSync(nav) ? nav : undefined, composition = await selectComposition({ serveUrl, id: 'Film', browserExecutable, logLevel: 'error' });
fs.mkdirSync(dos, { recursive: true }); const nom = i => `${dos}/f_${String(i).padStart(4, '0')}.jpeg`, t0 = Date.now(); let i = a, n = 0;
while (i <= b) { while (i <= b && fs.existsSync(nom(i))) i++; if (i > b) break; let j = i; while (j < b && j - i < 119 && !fs.existsSync(nom(j + 1))) j++; const tmp = `${dos}/tmp_${i}`; fs.rmSync(tmp, { recursive: true, force: true });
  await renderFrames({ serveUrl, composition, browserExecutable, outputDir: tmp, frameRange: [i, j], imageFormat: 'jpeg', jpegQuality: +q, scale: +ech, concurrency: +(process.env.COEURS ?? 4), inputProps: {}, logLevel: 'error', onStart: () => {}, onFrameUpdate: () => {}, imageSequencePattern: 'f_[frame].[ext]' });
  for (const f of fs.readdirSync(tmp)) { const k = +f.match(/(\d+)\.jpeg/)[1]; fs.renameSync(`${tmp}/${f}`, nom(k)); } fs.rmSync(tmp, { recursive: true }); n += j - i + 1; console.log(`${j} (${((Date.now() - t0) / n / 1000).toFixed(2)} s par image)`); i = j + 1; }
console.log('FINI', n, 'images', ((Date.now() - t0) / 1000).toFixed(0), 's'); process.exit(0);
