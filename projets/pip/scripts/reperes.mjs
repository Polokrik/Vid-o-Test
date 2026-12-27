// Exporte les repères de src/film/temps.ts vers audio/reperes.json, lus par scripts/son.py
import { build } from 'esbuild'; import fs from 'fs';
await build({ entryPoints: ['src/film/temps.ts'], outfile: 'node_modules/.cache/temps.mjs', format: 'esm', logLevel: 'error' }); const m = await import(process.cwd() + '/node_modules/.cache/temps.mjs');
fs.mkdirSync('audio', { recursive: true }); fs.writeFileSync('audio/reperes.json', JSON.stringify({ T: m.T, REGEN: m.REGEN, ENTREES: m.ENTREES, TEXTES: m.TEXTES, TEXTE2: m.TEXTE2, DUREE: m.DUREE }));
