// Outils communs aux petites boucles : hasard fixe, bruit, courbes, calques en cache. Un film = FILM = { D: durée, draw(c, t) }.
const W = 1080, H = 1920, FPS = 24, TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a));
const io = k => k < .5 ? 4 * k * k * k : 1 - (2 - 2 * k) ** 3 / 2, eo = k => 1 - (1 - k) ** 3, ei = k => k * k * k, sm = k => k * k * (3 - 2 * k);
const rebond = k => k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
function h(a, b = 0, s = 0) { let n = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(s | 0, 1274126177) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
function alea(s) { let i = 0; return (a = 0, b = 1) => a + (b - a) * h(++i, s * 7919, 17); }
function bruit(x, y, s = 0) { const i = Math.floor(x), j = Math.floor(y), u = sm(x - i), v = sm(y - j); return lerp(lerp(h(i, j, s), h(i + 1, j, s), u), lerp(h(i, j + 1, s), h(i + 1, j + 1, s), u), v); }
const fbm = (x, y, s = 0, o = 4) => { let a = .5, r = 0; for (let k = 0; k < o; k++) { r += a * bruit(x, y, s + k); x *= 2.03; y *= 2.03; a *= .5; } return r / (1 - .5 ** o); };
const toile = (w = W, hh = H) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; c.g = c.getContext('2d'); return c; };
const _c = {}; const garde = (nom, fn, w, hh) => _c[nom] || (_c[nom] = (() => { const c = toile(w, hh); fn(c.g, c); return c; })());
const pixels = (g, w, hh, fn) => { const d = g.createImageData(w, hh); for (let y = 0, i = 0; y < hh; y++) for (let x = 0; x < w; x++, i += 4) { const p = fn(x, y); d.data[i] = p[0]; d.data[i + 1] = p[1]; d.data[i + 2] = p[2]; d.data[i + 3] = p[3] ?? 255; } g.putImageData(d, 0, 0); };
const rgb = x => [parseInt(x.slice(1, 3), 16), parseInt(x.slice(3, 5), 16), parseInt(x.slice(5, 7), 16)], css = (r, g, b, a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;
const mix = (a, b, k) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(lerp(v, q[i], k)).toString(16).padStart(2, '0')).join(''); };
function lisse(P, ferme = true, k = 1 / 6) { const p = new Path2D(), n = P.length, q = i => ferme ? P[(i + n) % n] : P[clamp(i, 0, n - 1)]; p.moveTo(...P[0]); for (let i = 0; i < (ferme ? n : n - 1); i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); p.bezierCurveTo(b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k, c[0], c[1]); } if (ferme) p.closePath(); return p; }
const poly = (P, ferme = true) => { const p = new Path2D(); P.forEach((a, i) => i ? p.lineTo(...a) : p.moveTo(...a)); if (ferme) p.closePath(); return p; };
const rond = (x, y, r, r2 = r, a = 0) => { r = Math.max(0, r); r2 = Math.max(0, r2); const p = new Path2D(); p.ellipse(x, y, r, r2, a, 0, TAU); return p; };
const pose = (c, x, y, a, s, fn, sy = s) => { c.save(); c.translate(x, y); c.rotate(a); c.scale(s, sy); fn(); c.restore(); };
const grain = (c, f, a, mode = 'overlay') => { const g = garde('grain', g => pixels(g, 512, 512, (x, y) => { const v = 255 * h(x, y, 99); return [v, v, v]; }), 512, 512); c.save(); c.globalAlpha = a; c.globalCompositeOperation = mode; const ox = 512 * h(f, 1), oy = 512 * h(f, 2); for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) c.drawImage(g, x, y); c.restore(); };
// cellules de Voronoï d'une liste de points, découpées dans un polygone convexe
function cellules(S, cadre) { return S.map(([x, y], i) => { let P = cadre; for (let j = 0; j < S.length && P.length; j++) { if (j === i) continue; const [u, v] = S[j], mx = (x + u) / 2, my = (y + v) / 2, nx = u - x, ny = v - y, d = p => (p[0] - mx) * nx + (p[1] - my) * ny, Q = []; for (let k = 0; k < P.length; k++) { const a = P[k], b = P[(k + 1) % P.length], da = d(a), db = d(b); if (da <= 0) Q.push(a); if (da * db < 0) { const r = da / (da - db); Q.push([lerp(a[0], b[0], r), lerp(a[1], b[1], r)]); } } P = Q; } return P; }); }
const centre = P => { let x = 0, y = 0; for (const p of P) { x += p[0]; y += p[1]; } return [x / P.length, y / P.length]; };
