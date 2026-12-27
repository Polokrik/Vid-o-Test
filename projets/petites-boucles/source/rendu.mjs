// node rendu.mjs <film> images 0,1.5,3 sortie.png [largeur]     planche d'images choisies
// node rendu.mjs <film> video sortie.mp4 [pages en parallèle]    film entier, sans son (CRF=4 : copie presque exacte, utile pour les trames d'impression) ; <film> peut être un chemin (./neon)
import { createRequire } from 'module'; import { spawn } from 'child_process'; import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const { chromium } = createRequire(import.meta.url)('playwright');
const ici = path.dirname(fileURLToPath(import.meta.url)), [film, mode, a, b, n] = process.argv.slice(2);
const nav = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ouvrir = async () => { const p = await nav.newPage(); p.on('pageerror', e => { console.error('ERREUR', e.message); process.exit(1); }); p.on('console', m => /GL Driver|Canvas2D/.test(m.text()) || console.log(m.text()));
  await p.setContent('<canvas id="k" width="1080" height="1920"></canvas>'); for (const f of ['commun.js', film + '.js']) await p.addScriptTag({ path: f.includes('/') ? path.resolve(f) : path.join(ici, f) });
  const bes = await p.evaluate(() => FILM.besoins), base = path.dirname(film.includes('/') ? path.resolve(film) : ici); if (bes) await p.evaluate(s => FILM.recoit(s), bes.map(f => fs.readFileSync(path.join(base.startsWith('/tmp') ? process.cwd() : base, f), 'utf8')));   // un film peut en contenir d'autres
  await p.evaluate(() => { window.ctx = document.getElementById('k').getContext('2d'); window.image = (t, q) => { ctx.reset(); FILM.draw(ctx, t); return document.getElementById('k').toDataURL('image/jpeg', q).split(',')[1]; }; }); return p; };
const page = await ouvrir(), D = await page.evaluate(() => FILM.D), t0 = Date.now();
if (mode === 'images') {
  const T = a.split(',').map(Number), l = +(n || 480), tmp = [];
  for (const t of T) { const f = b.replace(/\.\w+$/, '') + '_' + tmp.length + '.jpg'; fs.writeFileSync(f, Buffer.from(await page.evaluate(t => image(t, .95), t), 'base64')); tmp.push(f); }
  await new Promise(r => spawn('ffmpeg', ['-v', 'error', '-y', ...tmp.flatMap(f => ['-i', f]), '-filter_complex', tmp.map((_, i) => `[${i}]scale=${l}:-1[s${i}]`).join(';') + ';' + tmp.map((_, i) => `[s${i}]`).join('') + (tmp.length > 1 ? `hstack=${tmp.length}` : 'null'), '-frames:v', '1', b], { stdio: 'inherit' }).on('close', r));
  tmp.forEach(f => fs.unlinkSync(f)); console.log(film, D + ' s', Math.round((Date.now() - t0) / T.length) + ' ms par image');
} else {
  const N = Math.round(D * 24), k = +(b || 3), pages = [page, ...await Promise.all([...Array(k - 1)].map(ouvrir))], buf = new Map(); let suiv = 0, ecrit = 0, plein;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', '24', '-i', '-', '-c:v', 'libx264', '-crf', process.env.CRF || '15', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', a], { stdio: ['pipe', 'inherit', 'inherit'] }), fin = new Promise(r => ff.on('close', r));
  await Promise.all(pages.map(async p => { while (suiv < N) { const i = suiv++; buf.set(i, Buffer.from(await p.evaluate(t => image(t, .97), i / 24), 'base64')); while (buf.has(ecrit)) { if (!ff.stdin.write(buf.get(ecrit))) await new Promise(r => ff.stdin.once('drain', r)); buf.delete(ecrit++); } } }));
  ff.stdin.end(); await fin; console.log('fini', film, N, 'images', ((Date.now() - t0) / 1000).toFixed(0) + ' s');
}
await nav.close();
