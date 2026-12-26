// Fabrique les couches de décor : node scripts/decors.mjs [monde] [couche,couche]. Résultat dans public/decors/.
import { bundle } from '@remotion/bundler'; import { renderStill, selectComposition } from '@remotion/renderer'; import path from 'path'; import fs from 'fs'; import { spawn } from 'child_process';
const nav = process.env.NAVIGATEUR ?? '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell', py = process.env.PYTHON ?? 'python3', [, , quel, noms] = process.argv;
const { build } = await import('esbuild'); fs.mkdirSync('node_modules/.cache', { recursive: true });
await build({ entryPoints: ['src/worlds/index.ts'], bundle: true, format: 'esm', platform: 'node', outfile: 'node_modules/.cache/mondes.mjs', external: ['react', 'react/jsx-runtime'], jsx: 'automatic', logLevel: 'error' });
const { MONDES } = await import(path.resolve('node_modules/.cache/mondes.mjs') + '?' + Date.now());
const T = []; for (const [m, C] of Object.entries(MONDES)) if (!quel || quel.split(',').includes(m)) for (const c of C) if (!noms || noms.split(',').includes(c.nom)) for (let g = 1; g <= (c.variantes ?? 1); g++) T.push({ m, c, g });
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') }), t0 = Date.now(); fs.mkdirSync('public/decors', { recursive: true }); let k = 0;
await Promise.all([0, 1, 2, 3].map(async () => { while (k < T.length) { const { m, c, g } = T[k++], inputProps = { monde: m, nom: c.nom, graine: g }, o = { serveUrl, id: 'Couche', inputProps, browserExecutable: fs.existsSync(nav) ? nav : undefined, logLevel: 'error' }, f = `public/decors/${m}_${c.nom}${c.variantes ? '_' + g : ''}.png`, t1 = Date.now();
  await renderStill({ ...o, composition: await selectComposition(o), output: f, imageFormat: 'png' });
  if (c.fini) await new Promise((ok, ko) => spawn(py, ['scripts/finition.py', f, c.fini], { stdio: 'inherit' }).on('exit', x => (x ? ko(new Error(f)) : ok())));
  console.log(f, ((Date.now() - t1) / 1000).toFixed(1) + ' s'); } }));
console.log('total', ((Date.now() - t0) / 1000).toFixed(0), 's'); process.exit(0);
