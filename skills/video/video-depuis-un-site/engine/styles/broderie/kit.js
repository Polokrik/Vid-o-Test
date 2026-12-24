// =====================================================================
//  BRODERIE : laine couchée sur lin, contours au point de tige, lettres cousues, comme la tapisserie de Bayeux.
//  couche(P, couleur, angle, f)  remplit une forme ; tige(P, couleur, w, o)  la cerne ; brode(txt, x, y, h, o)  écrit.
//  f va de 0 (rien) à 1 (cousu) partout : c'est le même paramètre qui coud et qui découd.
// =====================================================================
const STYLE = { name: 'broderie', paper: '#d9c8a2', heroColor: '#a83f2c', ones: true, backdrop() {}, window() {}, blob() {}, hero() {}, post() {} };
const LA = { rouge: '#a93d2b', brique: '#c56d47', ocre: '#cc9836', paille: '#dfbc6e', vert: '#55754f', sauge: '#8f9f6c', bleu: '#2c567c', ciel: '#6d99ae', nuit: '#263445', noir: '#2b2526', creme: '#eee0c0', rose: '#cf8d76', gris: '#8d8a80' };
const nu = (h, k) => { const v = parseInt(h.slice(1), 16), f = (c) => Math.round(clamp(k < 0 ? c * (1 + k) : c + (255 - c) * k, 0, 255)); return `rgb(${f(v >> 16)},${f((v >> 8) & 255)},${f(v & 255)})`; };
const CACHE = {};
function tuile(nom, w, h, fn) { if (CACHE[nom]) return CACHE[nom]; const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn(g); return (CACHE[nom] = c); }
const pose = (x, y, r, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
const saccade = (n = 8) => Math.floor(TT * n + 1e-6) / n;      // les figures bougent 8 fois par seconde, la caméra 24
// ---- géométrie
function cr(P, ferme = false, n = 7) {   // courbe lisse par les points donnés
  const o = [], N = P.length, q = (i) => (ferme ? P[(i + N) % N] : P[Math.max(0, Math.min(N - 1, i))]), M = ferme ? N : N - 1;
  for (let i = 0; i < M; i++) { const a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2); for (let j = 0; j < n; j++) { const t = j / n, t2 = t * t, t3 = t2 * t; o.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } }
  if (!ferme) o.push(P[N - 1]); return o;
}
const ova = (x, y, rx, ry = rx, a = 0, n = 26) => Array.from({ length: n }, (_, i) => { const t = i / n * TAU, c = Math.cos(t) * rx, s = Math.sin(t) * ry; return [x + c * Math.cos(a) - s * Math.sin(a), y + c * Math.sin(a) + s * Math.cos(a)]; });
const boite = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
function membre(L, W) {   // tube souple le long de L, largeurs W
  const R = cr(L, false, 6), n = R.length, a = [], b = []; for (let i = 0; i < n; i++) { const p = R[Math.max(0, i - 1)], q = R[Math.min(n - 1, i + 1)], l = dist(p, q) || 1, u = i / (n - 1) * (W.length - 1), k = Math.min(W.length - 2, Math.floor(u)), w = lerp(W[k], W[k + 1], u - k) / 2, nx = -(q[1] - p[1]) / l * w, ny = (q[0] - p[0]) / l * w; a.push([R[i][0] + nx, R[i][1] + ny]); b.unshift([R[i][0] - nx, R[i][1] - ny]); } return [...a, ...b];
}
const chemin = (P, ferme = true) => { const p = new Path2D(); P.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y))); if (ferme) p.closePath(); return p; };
// ---- le lin : armure toile, fils irréguliers, taches anciennes
function lin(x0, y0, w, h) {
  const t = tuile('lin', 720, 720, (g) => { g.fillStyle = '#d6c49c'; g.fillRect(0, 0, 720, 720); const R = RNG('lin', 1), H2 = Array.from({ length: 144 }, () => R.r(-0.09, 0.1)), V2 = Array.from({ length: 144 }, () => R.r(-0.09, 0.1));
    for (let j = 0; j < 144; j++) for (let i = 0; i < 144; i++) { const d = (i + j) % 2, k = (d ? H2[j] : V2[i]) + R.r(-0.05, 0.05); g.fillStyle = nu('#d9c8a2', k); d ? g.fillRect(i * 5 - 0.6, j * 5 + 0.5, 6.2, 4) : g.fillRect(i * 5 + 0.5, j * 5 - 0.6, 4, 6.2); g.fillStyle = 'rgba(255,248,225,0.35)'; d ? g.fillRect(i * 5, j * 5 + 1, 5, 1) : g.fillRect(i * 5 + 1, j * 5, 1, 5); g.fillStyle = 'rgba(95,70,35,0.22)'; d ? g.fillRect(i * 5, j * 5 + 4, 5, 1) : g.fillRect(i * 5 + 4, j * 5, 1, 5); }
    for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(120,92,52,0.25)'; R.r(0, 1) > 0.5 ? g.fillRect(R.r(0, 680), R.i(0, 143) * 5 + 1, R.r(20, 90), 3) : g.fillRect(R.i(0, 143) * 5 + 1, R.r(0, 680), 3, R.r(20, 90)); } });
  const p = ctx.createPattern(t, 'repeat'); ctx.fillStyle = p; ctx.fillRect(x0, y0, w, h);
  for (let k = Math.floor(x0 / 700) - 1; k <= (x0 + w) / 700 + 1; k++) { const R = RNG('tache', k); for (let i = 0; i < 3; i++) { const x = k * 700 + R.r(0, 700), y = R.r(y0, y0 + h), r = R.r(160, 420), g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, R.r(0, 1) > 0.45 ? 'rgba(130,92,45,0.13)' : 'rgba(255,246,220,0.2)'); g.addColorStop(1, 'rgba(130,92,45,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); } }
}
// ---- laine couchée : fils parallèles tenus par des barres perpendiculaires
function laine(c) {
  return tuile('laine' + c, 252, 252, (g) => { const R = RNG('laine', c); g.fillStyle = nu(c, -0.38); g.fillRect(0, 0, 252, 252);
    for (let j = 0; j < 36; j++) { const y = j * 7, k = R.r(-0.11, 0.1); g.fillStyle = nu(c, k); g.fillRect(0, y + 0.7, 252, 5.5); g.fillStyle = nu(c, k + 0.2); g.globalAlpha = 0.75; g.fillRect(0, y + 1.5, 252, 1.5); g.globalAlpha = 0.2; g.fillStyle = '#140c06'; for (let x = R.r(0, 5); x < 252; x += 6) { g.beginPath(); g.moveTo(x, y + 6); g.lineTo(x + 3, y + 1); g.lineTo(x + 4.2, y + 1); g.lineTo(x + 1.2, y + 6); g.fill(); } g.globalAlpha = 1; }
    for (let i = 0; i < 6; i++) { const x = i * 42 + 18; g.fillStyle = 'rgba(25,14,6,0.34)'; g.fillRect(x + 4.5, 0, 3.5, 252); g.fillStyle = nu(c, 0.06); g.fillRect(x, 0, 5.4, 252); g.fillStyle = nu(c, 0.3); g.globalAlpha = 0.7; g.fillRect(x + 1.2, 0, 1.4, 252); g.globalAlpha = 1; for (let j = 0; j < 12; j++) { const y = j * 21 + (i % 2) * 10; g.fillStyle = 'rgba(25,14,6,0.3)'; g.fillRect(x - 3, y + 3.4, 11, 2); g.fillStyle = nu(c, -0.16); g.fillRect(x - 3, y, 11, 3.6); } } });
}
function mailles() { return tuile('mailles', 36, 32, (g) => { g.fillStyle = '#c9b98f'; g.fillRect(0, 0, 36, 32); for (const [x, y] of [[9, 8], [27, 8], [0, 24], [18, 24], [36, 24]]) { g.strokeStyle = 'rgba(40,25,12,0.35)'; g.lineWidth = 5; g.beginPath(); g.arc(x, y + 1.5, 6.5, 0, TAU); g.stroke(); g.strokeStyle = '#41586b'; g.lineWidth = 3.6; g.beginPath(); g.arc(x, y, 6.5, 0, TAU); g.stroke(); g.strokeStyle = '#8fa6b3'; g.lineWidth = 1; g.beginPath(); g.arc(x - 0.5, y - 0.7, 6.5, 2.6, 5.2); g.stroke(); } }); }
function couche(P, c, a = 0, f = 1) {
  if (f <= 0) return; const p = chemin(P);
  if (f >= 1) { ctx.save(); ctx.translate(2.5, 4.5); ctx.fillStyle = 'rgba(66,42,18,0.34)'; ctx.fill(p); ctx.restore(); }
  const pat = c === 'lin' ? ctx.createPattern(tuile('lin', 1, 1, () => {}), 'repeat') : ctx.createPattern(c === 'mailles' ? mailles() : laine(c), 'repeat'); pat.setTransform(new DOMMatrix().rotate(a * 180 / Math.PI)); ctx.fillStyle = pat;
  if (f >= 1) return ctx.fill(p);
  const C2 = Math.cos(a), S2 = Math.sin(a); let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9; for (const [x, y] of P) { const u = x * C2 + y * S2, v = -x * S2 + y * C2; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); }
  const v = lerp(v0, v1, f), n = Math.floor(v / 7) * 7, q = (v - n) / 7; ctx.save(); ctx.clip(p); ctx.rotate(a); pat.setTransform(new DOMMatrix()); ctx.fillStyle = pat; ctx.fillRect(u0, v0, u1 - u0, n - v0); ctx.fillRect(u0, n, (u1 - u0) * q, 7); ctx.restore();
}
// ---- point de tige : une corde de petits points inclinés ; c2 = second brin
function tige(P, c, w = 6.5, o = {}) {
  const f = o.f ?? 1; if (f <= 0 || P.length < 2) return P[0]; const pas = w * 1.75, Q2 = o.ferme ? [...P, P[0]] : P; let L = 0; for (let i = 1; i < Q2.length; i++) L += dist(Q2[i - 1], Q2[i]); if (L < 0.5) return P[0];
  const n = Math.max(1, Math.round(L / pas)), R = [Q2[0]]; let k = 1, d = 0; for (let i = 1; i <= n; i++) { const but = L * i / n; while (k < Q2.length - 1 && d + dist(Q2[k - 1], Q2[k]) < but) { d += dist(Q2[k - 1], Q2[k]); k++; } const l = dist(Q2[k - 1], Q2[k]) || 1, t = clamp((but - d) / l); R.push([lerp(Q2[k - 1][0], Q2[k][0], t), lerp(Q2[k - 1][1], Q2[k][1], t)]); }
  const m = Math.max(1, Math.ceil(n * f)), A = new Path2D(), B1 = new Path2D(), B2 = new Path2D(), Hh = new Path2D(); A.moveTo(...R[0]); for (let i = 1; i <= m; i++) A.lineTo(...R[i]);
  for (let i = 0; i < m; i++) { const a = R[i], b = R[i + 1], l = dist(a, b) || 1, dx = (b[0] - a[0]) / l, dy = (b[1] - a[1]) / l, nx = -dy * w * 0.2, ny = dx * w * 0.2, e = pas * 0.16, T = o.c2 && Math.floor(i / 2) % 2 ? B2 : B1; T.moveTo(a[0] - dx * e + nx, a[1] - dy * e + ny); T.lineTo(b[0] + dx * e - nx, b[1] + dy * e - ny); Hh.moveTo(a[0] + dx * e + nx * 0.5 - w * 0.1, a[1] + dy * e + ny * 0.5 - w * 0.17); Hh.lineTo(b[0] - dx * e - nx * 0.5 - w * 0.1, b[1] - dy * e - ny * 0.5 - w * 0.17); }
  ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const tr = (p, s, lw) => { ctx.strokeStyle = s; ctx.lineWidth = lw; ctx.stroke(p); };
  if (o.ombre !== 0) { ctx.save(); ctx.translate(w * 0.22, w * 0.5); tr(A, 'rgba(66,42,18,0.36)', w * 1.05); ctx.restore(); }
  tr(A, nu(c, -0.45), w); if (o.c2) tr(B2, nu(o.c2, 0.03), w * 0.66); tr(B1, nu(c, 0.03), w * 0.66); tr(Hh, 'rgba(255,240,214,0.42)', w * 0.2); return R[m];
}
const forme = (P, c, o = {}) => { couche(P, c, o.a ?? 0, o.f == null ? 1 : clamp(o.f * 1.6 - 0.6)); tige(P, o.t ?? LA.nuit, o.w ?? 5.5, { ferme: true, f: o.f == null ? 1 : clamp(o.f * 1.6) }); };
// ---- lettres à un seul fil, d'après les inscriptions de Bayeux ; boîte de 0 (haut) à 1 (ligne)
const arcL = (x, y, rx, ry, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [x + Math.cos(t) * rx, y + Math.sin(t) * ry]; });
const LET = {
  A: [0.72, [[0, 1], [0.36, 0]], [[0.36, 0], [0.72, 1]], [[0.13, 0.64], [0.36, 0.8], [0.59, 0.64]], [[0.2, 0], [0.52, 0]]], B: [0.54, [[0, 0], [0, 1]], [[0, 0], ...arcL(0.24, 0.235, 0.24, 0.235, -90, 90), [0, 0.47]], [[0, 0.47], ...arcL(0.27, 0.735, 0.27, 0.265, -90, 90), [0, 1]]],
  C: [0.62, arcL(0.42, 0.5, 0.42, 0.5, -52, -308, 20)], D: [0.66, [[0, 0], [0, 1]], [[0, 0], ...arcL(0.2, 0.5, 0.46, 0.5, -90, 90, 18), [0, 1]]], E: [0.6, arcL(0.42, 0.5, 0.42, 0.5, -56, -304, 20), [[0.02, 0.5], [0.52, 0.5]]],
  F: [0.5, [[0, 0], [0, 1]], [[0, 0], [0.5, 0]], [[0, 0.47], [0.4, 0.47]]], G: [0.7, arcL(0.42, 0.5, 0.42, 0.5, -52, -322, 20), [[0.42, 0.58], [0.7, 0.58], [0.7, 0.92]]], H: [0.62, [[0, 0], [0, 1]], [[0.62, 0], [0.62, 1]], [[0, 0.5], [0.62, 0.5]]], I: [0.0, [[0, 0], [0, 1]]],
  J: [0.36, [[0.36, 0], [0.36, 0.75], ...arcL(0.12, 0.75, 0.24, 0.25, 0, 130, 8)]], K: [0.58, [[0, 0], [0, 1]], [[0.55, 0], [0, 0.55]], [[0.17, 0.42], [0.58, 1]]], L: [0.48, [[0, 0], [0, 1]], [[0, 1], [0.48, 1]]], M: [0.86, [[0, 1], [0.12, 0]], [[0.12, 0], [0.43, 0.72], [0.74, 0]], [[0.74, 0], [0.86, 1]]],
  N: [0.64, [[0, 1], [0, 0]], [[0, 0], [0.64, 1]], [[0.64, 1], [0.64, 0]]], O: [0.84, arcL(0.42, 0.5, 0.42, 0.5, -90, 270, 28)], P: [0.52, [[0, 0], [0, 1]], [[0, 0], ...arcL(0.24, 0.27, 0.28, 0.27, -90, 90), [0, 0.54]]], Q: [0.84, arcL(0.42, 0.5, 0.42, 0.5, -90, 270, 28), [[0.5, 0.74], [0.86, 1.08]]],
  R: [0.56, [[0, 0], [0, 1]], [[0, 0], ...arcL(0.24, 0.26, 0.28, 0.26, -90, 90), [0, 0.52]], [[0.2, 0.52], [0.56, 1]]], S: [0.52, [...arcL(0.27, 0.25, 0.25, 0.25, -30, -255, 14), ...arcL(0.25, 0.74, 0.27, 0.26, -75, 150, 14)]], T: [0.62, [[0, 0], [0.62, 0]], [[0.31, 0], [0.31, 1]]], U: [0.62, [[0, 0], [0, 0.66], ...arcL(0.31, 0.66, 0.31, 0.34, 180, 0, 14), [0.62, 0]]],
  V: [0.68, [[0, 0], [0.34, 1]], [[0.34, 1], [0.68, 0]]], W: [1.0, [[0, 0], [0.26, 1]], [[0.26, 1], [0.5, 0.12]], [[0.5, 0.12], [0.74, 1]], [[0.74, 1], [1, 0]]], X: [0.62, [[0, 0], [0.62, 1]], [[0.62, 0], [0, 1]]], Y: [0.62, [[0, 0], [0.31, 0.5]], [[0.62, 0], [0.31, 0.5], [0.31, 1]]], Z: [0.58, [[0, 0], [0.58, 0], [0, 1], [0.58, 1]]],
  'Œ': [1.08, arcL(0.42, 0.5, 0.42, 0.5, -60, -300, 22), [[0.62, 0.02], [0.62, 0.98]], [[0.62, 0.02], [1.08, 0.02]], [[0.62, 0.5], [0.98, 0.5]], [[0.62, 0.98], [1.08, 0.98]]],
  0: [0.6, arcL(0.3, 0.5, 0.3, 0.5, -90, 270, 24)], 1: [0.24, [[0, 0.2], [0.2, 0], [0.2, 1]]], 2: [0.54, [...arcL(0.27, 0.28, 0.26, 0.28, -160, 25, 12), [0, 1], [0.54, 1]]], 3: [0.52, arcL(0.24, 0.25, 0.25, 0.25, -150, 90, 12), arcL(0.25, 0.75, 0.27, 0.25, -90, 150, 12)], 4: [0.6, [[0.42, 1], [0.42, 0], [0, 0.68], [0.6, 0.68]]], 5: [0.52, [[0.48, 0], [0.08, 0], [0.04, 0.44]], arcL(0.23, 0.7, 0.29, 0.3, -130, 145, 14)],
  6: [0.56, [[0.44, 0.02], [0.1, 0.45], ...arcL(0.28, 0.7, 0.28, 0.3, 200, -160, 20)]], 7: [0.52, [[0, 0], [0.52, 0], [0.16, 1]]], 8: [0.54, arcL(0.27, 0.24, 0.22, 0.24, -90, 270, 16), arcL(0.27, 0.74, 0.27, 0.26, -90, 270, 18)], 9: [0.56, [...arcL(0.28, 0.3, 0.28, 0.3, 20, -340, 20), [0.46, 0.55], [0.14, 0.98]]],
  ':': [0.1, arcL(0.05, 0.3, 0.05, 0.05, 0, 360, 6), arcL(0.05, 0.72, 0.05, 0.05, 0, 360, 6)], '.': [0.1, arcL(0.05, 0.95, 0.05, 0.05, 0, 360, 6)], ',': [0.12, [[0.1, 0.9], [0.1, 1], [0, 1.18]]], "'": [0.06, [[0.05, 0], [0.02, 0.26]]], '-': [0.34, [[0, 0.52], [0.34, 0.52]]], '!': [0.1, [[0.05, 0], [0.05, 0.68]], arcL(0.05, 0.95, 0.05, 0.05, 0, 360, 6)], '?': [0.5, [...arcL(0.25, 0.25, 0.24, 0.25, -170, 70, 14), [0.25, 0.68]], arcL(0.25, 0.95, 0.05, 0.05, 0, 360, 6)], ' ': [0.3],
};
function noeud(x, y, r, c) { for (const [d, q, k] of [[r * 0.5, 1.05, 'rgba(66,42,18,0.36)'], [0, 1, nu(c, -0.4)], [-r * 0.08, 0.72, nu(c, 0.05)]]) { ctx.beginPath(); ctx.arc(x + d * 0.4, y + d, r * q, 0, TAU); ctx.fillStyle = k; ctx.fill(); } ctx.beginPath(); ctx.arc(x, y, r * 0.42, 2.6, 5.4); ctx.strokeStyle = 'rgba(255,240,214,0.6)'; ctx.lineWidth = r * 0.24; ctx.stroke(); }   // point de nœud : ponctuation
const largeur = (s, h, ls = 0.24) => [...s].reduce((w, c) => w + (LET[c][0] + ls) * h, -ls * h);
// o : c, c2 (second brin), f, w épaisseur, al 'l'|'c'|'r', ls, each(i, c) -> {dx, dy, r, c, c2, f} ; renvoie la pointe du fil
function brode(s, x, y, h, o = {}) {
  const ls = o.ls ?? 0.24, w = o.w ?? Math.max(4.5, h * 0.115), W2 = largeur(s, h, ls); let X = o.al === 'l' ? x : o.al === 'r' ? x - W2 : x - W2 / 2, tip = null; const G = []; let tot = 0;
  [...s].forEach((ch, i) => { const g = LET[ch], e = o.each ? o.each(i, ch) : null; if (e !== undefined && !(o.each && e === null)) for (const st of g.slice(1)) { const P = st.map(([a, b]) => [a * h, b * h - h]); const L = pathLen(P) + h * 0.2; G.push([P, X, e || {}, L, tot, st]); tot += L; } X += (g[0] + ls) * h; });
  const av = (o.f ?? 1) >= 1 ? Infinity : o.f * tot;
  for (const [P, X0, e, L, t0, st] of G) { const f = e.f != null ? e.f : clamp((av - t0) / L); if (f <= 0) continue; ctx.save(); ctx.translate(X0 + (e.dx || 0), y + (e.dy || 0)); if (e.r) ctx.rotate(e.r); const c = e.c ?? o.c ?? LA.nuit, c2 = e.c2 ?? o.c2, nd = st.length === 7; if (nd) { noeud((P[0][0] + P[3][0]) / 2, P[0][1], w * 0.95, c2 ?? c); ctx.restore(); continue; } const q = tige(P, c, w, { f, c2 });
    if (st.length === 2 && f >= 1 && h > 34) for (const [a, b] of [st[0], st[st.length - 1]]) if ((b === 0 || b === 1) && Math.abs(st[0][1] - st[1][1]) > 0.5) tige([[a * h - h * 0.085, b * h - h], [a * h + h * 0.085, b * h - h]], c, w * 0.8, { c2, ombre: 0 });
    if (f < 1) tip = [X0 + (e.dx || 0) + q[0], y + (e.dy || 0) + q[1]]; ctx.restore(); }
  return tip;
}
const hPour = (s, W2, ls = 0.24) => W2 / largeur(s, 1, ls);   // hauteur de lettre pour remplir une largeur
// ---- l'aiguille : suit la pointe du fil
function aiguille(p, c = LA.rouge, k = 1) {
  if (!p) return; if (p[0] > W * 0.8 && !p[2]) { ctx.save(); ctx.translate(2 * p[0], 0); ctx.scale(-1, 1); aiguille([p[0], p[1], 1], c, k); return ctx.restore(); } const u = Math.abs(Math.sin(TT * 17)), a = -0.62 + 0.16 * Math.sin(TT * 11), [x, y] = [p[0] + 10 + u * 24, p[1] - 8 - u * 22]; ctx.save(); ctx.lineCap = 'round'; const ex = x + Math.cos(a) * 150 * k, ey = y + Math.sin(a) * 150 * k;
  ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.bezierCurveTo(p[0] - 50, p[1] + 90, ex + 60, ey + 150, ex - 4, ey + 3); ctx.strokeStyle = 'rgba(66,42,18,0.3)'; ctx.lineWidth = 7; ctx.save(); ctx.translate(6, 10); ctx.stroke(); ctx.restore(); ctx.strokeStyle = nu(c, -0.35); ctx.lineWidth = 6; ctx.stroke(); ctx.strokeStyle = nu(c, 0.12); ctx.lineWidth = 3.4; ctx.setLineDash([7, 4]); ctx.stroke(); ctx.setLineDash([]);
  ctx.translate(x, y); ctx.rotate(a); ctx.scale(k, k); ctx.save(); ctx.translate(10, 16); ctx.fillStyle = 'rgba(66,42,18,0.3)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(150, -5); ctx.arc(152, 0, 5, -1.5, 1.5); ctx.closePath(); ctx.fill(); ctx.restore();
  const g = ctx.createLinearGradient(0, -6, 0, 6); g.addColorStop(0, '#f7f6f0'); g.addColorStop(0.45, '#b9bcbd'); g.addColorStop(1, '#5e6468'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(148, -6); ctx.arc(152, 0, 6.2, -1.5, 1.5); ctx.lineTo(148, 6); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#4a3a26'; ctx.beginPath(); ctx.ellipse(143, 0, 8, 2, 0, 0, TAU); ctx.fill(); ctx.restore();
}
