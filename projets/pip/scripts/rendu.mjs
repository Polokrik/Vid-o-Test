// Rend les images du film. Reprend là où il s'est arrêté.
//   node scripts/rendu.mjs <dossier> [échelle] [début-fin] [qualité]   une image par image
//   node scripts/rendu.mjs <dossier> [échelle] flou [qualité]          passages rapides : plusieurs instants par image, dans <dossier>/flou
import { bundle } from '@remotion/bundler'; import { renderFrames, selectComposition } from '@remotion/renderer'; import path from 'path'; import fs from 'fs';
const [, , racine, ech = '1', quoi = '0-1439', q = '96'] = process.argv, flou = quoi === 'flou', nav = process.env.NAVIGATEUR ?? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
// passages rapides [première image, dernière image, un instant sur n] : 8 instants pour les gestes vifs, 4 pour les géants qui passent
const RAPIDES = [[1056, 1078, 1], [946, 962, 1], [1203, 1211, 1], [306, 318, 1], [452, 466, 1], [648, 658, 1], [742, 748, 1], [1046, 1055, 2], [1079, 1114, 2], [0, 113, 2], [145, 203, 2], [235, 284, 2], [580, 612, 2], [864, 874, 2], [963, 974, 2]];
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') }), browserExecutable = fs.existsSync(nav) ? nav : undefined, composition = await selectComposition({ serveUrl, id: flou ? 'FilmFlou' : 'Film', browserExecutable, logLevel: 'error' });
const dos = flou ? path.join(racine, 'flou') : racine; fs.mkdirSync(dos, { recursive: true }); const nom = i => `${dos}/f_${String(i).padStart(flou ? 5 : 4, '0')}.jpeg`, t0 = Date.now(); let n = 0;
const lots = flou ? RAPIDES.map(([a, b, p]) => [a * 8, b * 8 + 7, p]) : [[...quoi.split('-').map(Number), 1]], total = lots.reduce((s, [a, b, p]) => s + Math.floor((b - a) / p) + 1, 0);
for (const [a, b, p] of lots) { let i = a; while (i <= b) { while (i <= b && fs.existsSync(nom(i))) i += p; if (i > b) break; let j = i; while (j + p <= b && (j - i) / p < 119 && !fs.existsSync(nom(j + p))) j += p;
  const tmp = `${dos}/tmp_${i}`; fs.rmSync(tmp, { recursive: true, force: true });
  await renderFrames({ serveUrl, composition, browserExecutable, outputDir: tmp, frameRange: [i, j], everyNthFrame: p, imageFormat: 'jpeg', jpegQuality: +q, scale: +ech, concurrency: +(process.env.COEURS ?? 4), inputProps: flou ? { flou: true } : {}, logLevel: 'error', onStart: () => {}, onFrameUpdate: () => {} });
  const F = fs.readdirSync(tmp).sort((x, y) => +x.match(/(\d+)\.jpeg/)[1] - +y.match(/(\d+)\.jpeg/)[1]), dejaBon = +F[0].match(/(\d+)\.jpeg/)[1] === i && (F.length < 2 || +F[1].match(/(\d+)\.jpeg/)[1] === i + p);
  F.forEach((f, k) => fs.renameSync(`${tmp}/${f}`, nom(dejaBon ? +f.match(/(\d+)\.jpeg/)[1] : i + k * p))); fs.rmSync(tmp, { recursive: true }); n += F.length; const s = (Date.now() - t0) / 1000; console.log(`${n}/${total} (${(s / n).toFixed(2)} s par image, reste ${((total - n) * s / n / 60).toFixed(0)} min)`); i = j + p; } }
console.log('FINI', n, 'images', ((Date.now() - t0) / 1000).toFixed(0), 's'); process.exit(0);
