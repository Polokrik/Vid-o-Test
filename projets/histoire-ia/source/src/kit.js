// =====================================================================
//  Un visage, neuf époques. Le visage est toujours au même endroit : yeux en (FX ± EX, EY), bouche en (FX, MY).
//  Chaque époque fournit son décor, ses lettres et sa façon de dessiner ce visage.
// =====================================================================
const FX = 540, FY = 880, EX = 112, EY = 830, MY = 1010;
const STYLE = { name: 'epoques', paper: '#111111', heroColor: '#ffffff', ones: true, backdrop() {}, window() {}, blob() {}, hero() {}, post() {} };
const deux = () => { TT = Math.floor(TT * FPS / 2 + 1e-6) * 2 / FPS; };          // mouvement toutes les deux images
const osc = (a, v, p = 0) => Math.sin(TT * v + p) * a;
const cligne = (k = 0) => ((Math.floor(TT * 12) + k) % 31 < 2 ? 0.1 : 1);
const choc = (t0, a = 0.1, d = 0.3) => (TT < t0 ? 0 : a * Math.pow(1 - clamp((TT - t0) / d), 3));
const TOILES = {};
function toile(nom, w, h, fn, garder) {   // calque hors écran ; garder = dessiné une seule fois
  let c = TOILES[nom]; if (c && garder) return c;
  if (!c) { c = TOILES[nom] = document.createElement('canvas'); c.width = w; c.height = h; }
  const g = c.getContext('2d'), av = ctx; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.filter = 'none'; g.clearRect(0, 0, w, h);
  ctx = g; g.save(); fn(g); g.restore(); ctx = av; return c;
}
// ---- formes
const pol = (P, c) => { ctx.beginPath(); P.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); if (c) { ctx.fillStyle = c; ctx.fill(); } };
const rec = (x, y, w, h, c, r = 0) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (c) { ctx.fillStyle = c; ctx.fill(); } };
const dis = (x, y, r, c, ry = r, a = 0) => { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, r), Math.max(0, ry), a, 0, TAU); if (c) { ctx.fillStyle = c; ctx.fill(); } };
const trait = (c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke(); };
const lig = (x1, y1, x2, y2, c, w) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); trait(c, w); };
const dans = (fn, clip) => { ctx.save(); clip(); ctx.clip(); fn(); ctx.restore(); };
const pose = (x, y, r, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); if (Array.isArray(s)) ctx.scale(s[0], s[1]); else ctx.scale(s, s); fn(); ctx.restore(); };
const etoile = (x, y, r1, r2, n, c, a = 0) => { const P = []; for (let i = 0; i < n * 2; i++) { const t = a + i / (n * 2) * TAU, r = i % 2 ? r2 : r1; P.push([x + Math.cos(t) * r, y + Math.sin(t) * r]); } pol(P, c); };
// ---- lettres : contours des polices d'époque
const CHEM = {};
const chem = (f, c) => CHEM[f + c] || (CHEM[f + c] = new Path2D((POLICES[f][c] || POLICES[f]['-'])[1]));
const larg = (f, s, z, ls = 0) => [...s].reduce((w, c) => w + (POLICES[f][c] ? POLICES[f][c][0] : 300) * z / 1000 + ls, -ls);
// o : c couleur, al 'l'|'c'|'r', ls interlettrage, n lettres visibles, st/lw contour, each(i, ch) -> {dx, dy, r, s, c} ou null, r rotation du mot
function ecr(f, s, x, y, z, o = {}) {
  const ls = o.ls || 0, w = larg(f, s, z, ls), k = z / 1000; ctx.save(); ctx.translate(x, y); if (o.r) ctx.rotate(o.r);
  let X = o.al === 'l' ? 0 : o.al === 'r' ? -w : -w / 2; ctx.lineJoin = 'round';
  [...s].forEach((c, i) => {
    const a = (POLICES[f][c] ? POLICES[f][c][0] : 300) * k; if (o.n != null && i >= o.n) return;
    const e = o.each ? o.each(i, c, X + a / 2) : {}; if (e && c !== ' ') {
      ctx.save(); ctx.translate(X + a / 2 + (e.dx || 0), e.dy || 0); if (e.r) ctx.rotate(e.r); const q = k * (e.s ?? 1); ctx.scale(q, q); ctx.translate(-a / 2 / k, 0);
      const p = chem(f, c); if (o.st) { ctx.strokeStyle = o.st; ctx.lineWidth = (o.lw || 6) * 2 / k; ctx.stroke(p); } const cl = e.c || o.c; if (cl !== 'none') { ctx.fillStyle = cl || '#000'; ctx.fill(p); } ctx.restore();
    } X += a + ls;
  }); ctx.restore(); return w;
}
// lettres qui remplissent une forme : haut(u) et bas(u) donnent les bords, u de 0 à 1
function gonfle(s, haut, bas, x0, x1, c, st, lw) {
  const G = [...s].map((k) => (k === ' ' ? [0.34, []] : BULLE[k])), tot = G.reduce((a, g) => a + g[0], 0); let X = 0; ctx.beginPath();
  for (const g of G) { for (const C2 of g[1]) { C2.forEach(([px, py], i) => { const u = (X + px) / tot, a = haut(u), b = bas(u), q = b + (a - b) * py, xx = lerp(x0, x1, u); i ? ctx.lineTo(xx, q) : ctx.moveTo(xx, q); }); ctx.closePath(); } X += g[0]; }
  ctx.lineJoin = 'round'; if (st) { ctx.strokeStyle = st; ctx.lineWidth = lw; ctx.stroke(); } ctx.fillStyle = c; ctx.fill();
}
// ---- matières
function bruit(nom, w, h, a, taille, cle) { return toile(nom, w, h, (g) => { const im = g.createImageData(w, h), R = RNG('bruit', cle ?? nom); for (let i = 0; i < w * h; i++) { const v = R.r(0, 1); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v < 0.5 ? 0 : 255; im.data[i * 4 + 3] = Math.abs(v - 0.5) * 2 * a * 255; } g.putImageData(im, 0, 0); }, true); }
function grainP(a = 0.12, v = 3, z = 2) { const c = bruit('gr' + a + '_' + (Math.floor(TT * 12) % v), 540, 480, a, 1); ctx.save(); ctx.imageSmoothingEnabled = false; for (let y = 0; y < H; y += 480 * z) for (let x = 0; x < W; x += 540 * z) ctx.drawImage(c, x, y, 540 * z, 480 * z); ctx.restore(); }
const TRAMES = {};
function trame(c, p, r, a = 0.4) { const k = [c, p, r].join(); if (!TRAMES[k]) { const t = document.createElement('canvas'); t.width = t.height = p; const g = t.getContext('2d'); g.fillStyle = c; for (const [x, y] of [[p / 2, p / 2]]) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } TRAMES[k] = t; } const q = ctx.createPattern(TRAMES[k], 'repeat'); q.setTransform(new DOMMatrix().rotate(a * 57.3)); return q; }
