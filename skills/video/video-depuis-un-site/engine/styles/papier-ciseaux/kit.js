// =====================================================================
//  styles/papier-ciseaux/kit.js : collage de papiers imprimés, découpés aux ciseaux ou déchirés.
//  Chaque pièce est un "papier" (sprite mis en cache) : aplat + motif + fibre + tranche claire, posé avec deux ombres
//  (contact + ambiante) qui grandissent avec sa hauteur z. Rien ne se déforme : les papiers bougent, comme en stop-motion.
//    papier(cle, contours, couleur, { pat, bord: 'ciseaux'|'dechire', liseret })  -> sprite
//    poser(sprite, x, y, { r, s, sx, sy, z, j })                                   -> dessin
//    mot(txt, x, y, h, { fill, pat, t0, pas, ... })                                -> lettres découpées
//  Motifs : M.* (chevrons, ecailles, damier, pois, rayures, cercles, triangles, terrazzo, croix, vagues, feuilles, fenetres, etoiles)
// =====================================================================
const PAL = { ink: '#17152b', paper: '#fff8ea' };
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
// ---- fibre du papier : une seule tuile, posée en multiplication et en éclaircissement
let FIBRE = null;
function fibre() {
  if (FIBRE) return FIBRE;
  const n = 512, c = mk(n, n), g = c.getContext('2d'), R = RNG('fibre'), id = g.createImageData(n, n);
  for (let i = 0; i < n * n; i++) { const v = 136 + R.n(30); id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v; id.data[i * 4 + 3] = 255; }
  g.putImageData(id, 0, 0);
  for (let i = 0; i < 1500; i++) {
    const x = R.r(0, n), y = R.r(0, n), a = R.r(0, TAU), l = R.r(6, 26), b = R.n(1.2);
    g.strokeStyle = R.f() < 0.5 ? `rgba(255,255,255,${R.r(0.08, 0.34)})` : `rgba(0,0,0,${R.r(0.05, 0.16)})`; g.lineWidth = R.r(0.6, 1.5);
    for (const [ox, oy] of [[0, 0], [n, 0], [-n, 0], [0, n], [0, -n]]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.quadraticCurveTo(x + ox + Math.cos(a) * l * 0.5, y + oy + Math.sin(a) * l * 0.5, x + ox + Math.cos(a + b) * l, y + oy + Math.sin(a + b) * l); g.stroke(); }
  }
  return (FIBRE = c);
}
function matiere(g, x, y, w, h, k = 1) {
  g.save(); g.globalCompositeOperation = 'soft-light'; g.globalAlpha = 0.85 * k; g.fillStyle = g.createPattern(fibre(), 'repeat'); g.fillRect(x, y, w, h); g.restore();
}
// ---- contours
const cts = (P) => (Array.isArray(P[0][0]) ? P : [P]);
function chemin(g, C) { g.beginPath(); for (const P of C) { P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); } }
function dechirer(P, key, amt = 5, step = 9) {
  const R = RNG('dch', key), Q = resample(P, true, step); let d = 0;
  return Q.map((p, i) => { const a = Q[(i + 1) % Q.length], b = Q[(i - 1 + Q.length) % Q.length], nx = a[1] - b[1], ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1; d = d * 0.72 + R.n(amt) * 0.6; const j = d + R.n(amt * 0.28); return [p[0] + nx / l * j, p[1] + ny / l * j]; });
}
const boite = (C) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const P of C) for (const [x, y] of P) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return { x: a, y: b, w: c - a, h: d - b }; };
// ---- un papier : sprite mis en cache, coordonnées locales conservées (ox, oy)
const CACHE = new Map();
function papier(key, forme, fill, o = {}) {
  if (CACHE.has(key)) return CACHE.get(key);
  let C = cts(typeof forme === 'function' ? forme() : forme); const pad = 16;
  let bord = null;
  if (o.bord === 'dechire') { bord = C.map((P, i) => dechirer(P, key + 'b' + i, o.amt ?? 5)); C = C.map((P, i) => dechirer(P, key + 'c' + i, o.amt ?? 5)); }
  const b = boite(bord ? [...bord, ...C] : C), c = mk(b.w + pad * 2, b.h + pad * 2), g = c.getContext('2d'), ox = b.x - pad, oy = b.y - pad;
  g.translate(-ox, -oy); g.lineJoin = 'round';
  if (o.liseret) { chemin(g, C); g.strokeStyle = o.liseret; g.lineWidth = o.lw ?? 16; g.lineJoin = 'miter'; g.miterLimit = 2; g.stroke(); g.fillStyle = o.liseret; g.fill(); }
  if (bord) { chemin(g, bord); g.strokeStyle = o.tranche ?? '#fffaf0'; g.lineWidth = o.lb ?? 9; g.stroke(); g.fillStyle = o.tranche ?? '#fffaf0'; g.fill('evenodd'); }
  g.save(); chemin(g, C); g.clip('evenodd'); g.fillStyle = fill; g.fillRect(b.x, b.y, b.w, b.h);
  if (o.pat) { g.save(); o.pat(g, b); g.restore(); }
  if (o.fibre !== 0) matiere(g, b.x, b.y, b.w, b.h, o.fibre ?? 1);
  const d = g.createLinearGradient(b.x, b.y, b.x + b.w * 0.35, b.y + b.h); d.addColorStop(0, 'rgba(255,255,255,0.13)'); d.addColorStop(0.5, 'rgba(255,255,255,0)'); d.addColorStop(1, 'rgba(10,5,40,0.055)'); g.fillStyle = o.fibre === 0 ? 'rgba(0,0,0,0)' : d; g.fillRect(b.x, b.y, b.w, b.h);
  if (!bord) {   // tranche du papier : un filet clair en haut à gauche, sombre en bas à droite
    g.lineWidth = 3; g.save(); g.translate(1.2, 1.6); chemin(g, C); g.strokeStyle = 'rgba(255,255,255,0.42)'; g.stroke(); g.restore();
    g.save(); g.translate(-1.2, -1.6); chemin(g, C); g.strokeStyle = 'rgba(10,5,40,0.20)'; g.stroke(); g.restore();
  }
  g.restore();
  const s = { c, ox, oy, cx: b.x + b.w / 2, cy: b.y + b.h / 2, w: b.w, h: b.h }; CACHE.set(key, s); return s;
}
// une image (photo, dessin) détourée et collée : contour blanc découpé large
function vignette(key, name, h, lw = 14) {
  if (CACHE.has(key)) return CACHE.get(key);
  const im = asset(name), k = h / im.naturalHeight, w = im.naturalWidth * k, p = lw + 8, m = mk(w + p * 2, h + p * 2), g = m.getContext('2d');
  for (let i = 0; i < 40; i++) { const a = i / 40 * TAU; g.drawImage(im, p + Math.cos(a) * lw, p + Math.sin(a) * lw, w, h); }
  g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fffaf0'; g.fillRect(0, 0, m.width, m.height); g.globalCompositeOperation = 'source-over'; g.drawImage(im, p, p, w, h);
  const seul = mk(m.width, m.height), gs = seul.getContext('2d'); gs.drawImage(m, 0, 0); matiere(g, 0, 0, m.width, m.height, 0.5); g.globalCompositeOperation = 'destination-in'; g.drawImage(seul, 0, 0);
  const s = { c: m, ox: -w / 2 - p, oy: -h / 2 - p, cx: 0, cy: 0, w, h }; CACHE.set(key, s); return s;
}
// ---- poser un papier : pivot (px, py), petite secousse de stop-motion (j), hauteur z -> ombre
let OMBRE = 1;
function poser(s, x = 0, y = 0, o = {}) {
  const sx = (o.s ?? 1) * (o.sx ?? 1), sy = (o.s ?? 1) * (o.sy ?? 1); if (Math.abs(sx) < 0.012 || Math.abs(sy) < 0.012) return;
  const R = RNG('pose', o.k ?? s.ox + ':' + s.w, Math.floor(B / 2)), j = o.j ?? 1, z = o.z ?? 6, px = o.px ?? s.cx, py = o.py ?? s.cy, u = OMBRE;
  ctx.save(); ctx.translate(x + px + R.n(0.9 * j), y + py + R.n(0.9 * j)); ctx.rotate((o.r ?? 0) + R.n(0.0035 * j)); ctx.scale(sx, sy); ctx.translate(-px, -py);
  if (o.al != null) ctx.globalAlpha *= o.al; if (o.mode) ctx.globalCompositeOperation = o.mode;
  if (z > 0) {
    ctx.shadowColor = 'rgba(12,8,45,0.30)'; ctx.shadowBlur = (7 + z * 1.7) * u; ctx.shadowOffsetX = z * 0.55 * u; ctx.shadowOffsetY = z * 1.05 * u; ctx.drawImage(s.c, s.ox, s.oy);
    ctx.shadowColor = 'rgba(12,8,45,0.38)'; ctx.shadowBlur = 3 * u; ctx.shadowOffsetX = 1.4 * u; ctx.shadowOffsetY = 2.4 * u;
  }
  ctx.drawImage(s.c, s.ox, s.oy); ctx.restore();
}
// ---- motifs : (g, b) dessine dans la boîte b
const M = {
  rayures: (c, w, gap, a = 0) => (g, b) => { const r = Math.hypot(b.w, b.h) / 2 + gap; g.translate(b.x + b.w / 2, b.y + b.h / 2); g.rotate(a); g.fillStyle = c; for (let x = -Math.ceil(r / gap) * gap; x < r; x += gap) g.fillRect(x, -r, w, r * 2); },
  chevrons: (c, w, p, amp) => (g, b) => { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'miter'; for (let y = b.y - amp; y < b.y + b.h + p + amp; y += p) { g.beginPath(); let i = 0; for (let x = b.x - amp; x < b.x + b.w + amp * 2; x += amp, i++) g.lineTo(x, y + (i % 2 ? amp * 0.8 : 0)); g.stroke(); } },
  pois: (c, r, gap) => (g, b) => { g.fillStyle = c; g.beginPath(); let k = 0; for (let y = b.y; y < b.y + b.h + gap; y += gap * 0.86, k++) for (let x = b.x + (k % 2) * gap / 2; x < b.x + b.w + gap; x += gap) { g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.fill(); },
  damier: (c, w) => (g, b) => { g.fillStyle = c; for (let i = 0, y = b.y; y < b.y + b.h; y += w, i++) for (let k = i % 2, x = b.x + k * w; x < b.x + b.w; x += w * 2) g.fillRect(x, y, w, w); },
  ecailles: (c1, c2, r, c3) => (g, b) => { let k = 0; for (let y = b.y - r; y < b.y + b.h + r; y += r * 0.62, k++) for (let x = b.x - r + (k % 2) * r; x < b.x + b.w + r * 2; x += r * 2) for (const [q, c] of [[1, c1], [0.72, c2], [0.42, c3 ?? c1]]) { g.fillStyle = c; g.beginPath(); g.arc(x, y + r, r * q, Math.PI, TAU); g.fill(); } },
  tuiles: (c1, c2, r) => (g, b) => { const n = Math.ceil(b.h / (r * 0.95)) + 1; for (let k = n; k >= 0; k--) for (let i = 0, x = b.x - r + (k % 2) * r; x < b.x + b.w + r * 2; x += r * 2, i++) { g.fillStyle = (i + k) % 2 ? c1 : c2; g.beginPath(); g.rect(x - r + 1, b.y + k * r * 0.95 - r, r * 2 - 2, r); g.arc(x, b.y + k * r * 0.95, r - 1, 0, Math.PI); g.fill(); } },
  cercles: (c, w, p, fx = 0.5, fy = 0.5) => (g, b) => { g.strokeStyle = c; g.lineWidth = w; const m = Math.hypot(b.w, b.h); for (let r = p * 0.6; r < m; r += p) { g.beginPath(); g.arc(b.x + b.w * fx, b.y + b.h * fy, r, 0, TAU); g.stroke(); } },
  triangles: (c, w) => (g, b) => { g.fillStyle = c; g.beginPath(); let k = 0; for (let y = b.y; y < b.y + b.h; y += w * 0.87, k++) for (let x = b.x - w + (k % 2) * w / 2; x < b.x + b.w; x += w) { g.moveTo(x, y + w * 0.87); g.lineTo(x + w / 2, y); g.lineTo(x + w, y + w * 0.87); g.closePath(); } g.fill(); },
  terrazzo: (cs, n, r) => (g, b) => { const R = RNG('tz', Math.round(b.w), n); for (let i = 0; i < n; i++) { const x = b.x + R.f() * b.w, y = b.y + R.f() * b.h, q = R.r(r * 0.5, r * 1.4), a = R.f() * TAU, m = R.i(3, 5); g.fillStyle = R.pick(cs); g.beginPath(); for (let k = 0; k < m; k++) g.lineTo(x + Math.cos(a + k / m * TAU + R.n(0.3)) * q, y + Math.sin(a + k / m * TAU + R.n(0.3)) * q * 0.8); g.fill(); } },
  croix: (c, s, gap, w = 0.34) => (g, b) => { g.fillStyle = c; let k = 0; for (let y = b.y + gap / 3; y < b.y + b.h + gap; y += gap * 0.8, k++) for (let x = b.x + gap / 3 + (k % 2) * gap / 2; x < b.x + b.w + gap; x += gap) { g.fillRect(x - s / 2, y - s * w / 2, s, s * w); g.fillRect(x - s * w / 2, y - s / 2, s * w, s); } },
  vagues: (c, w, p, amp) => (g, b) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; for (let y = b.y; y < b.y + b.h + p; y += p) { g.beginPath(); for (let x = b.x - 10; x < b.x + b.w + 20; x += 8) g.lineTo(x, y + Math.sin(x / amp * 1.6) * amp * 0.28); g.stroke(); } },
  feuilles: (c, s, gap) => (g, b) => { const R = RNG('fe', Math.round(b.w)); g.fillStyle = c; let k = 0; for (let y = b.y; y < b.y + b.h + gap; y += gap * 0.8, k++) for (let x = b.x + (k % 2) * gap / 2; x < b.x + b.w + gap; x += gap) { g.save(); g.translate(x, y); g.rotate(R.r(0, TAU)); for (let i = 0; i < 4; i++) for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * s * 0.3, -s + i * s * 0.5, s * 0.32, s * 0.13, q * -0.6, 0, TAU); g.fill(); } g.fillRect(-s * 0.05, -s * 1.1, s * 0.1, s * 2); g.restore(); } },
  fenetres: (c, w, h, gx, gy, p = 0.62) => (g, b) => { const R = RNG('fn', Math.round(b.w), Math.round(b.x)); g.fillStyle = c; for (let y = b.y + gy; y < b.y + b.h - h; y += h + gy) for (let x = b.x + gx; x < b.x + b.w - w; x += w + gx) if (R.f() < p) g.fillRect(x, y, w, h); },
  etoiles: (c, s, n) => (g, b) => { const R = RNG('et', n, Math.round(b.w)); g.fillStyle = c; for (let i = 0; i < n; i++) { const x = b.x + R.f() * b.w, y = b.y + R.f() * b.h, q = R.r(s * 0.4, s); g.beginPath(); for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, r = k % 2 ? q * 0.32 : q; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.fill(); } },
  plus: (...f) => (g, b) => f.forEach((q) => { g.save(); q(g, b); g.restore(); }),
};
// ---- formes
const R4 = (x, y, w, h, k = 0, key = 'r') => { const R = RNG('r4', key, x, y); return [[x + R.n(k), y + R.n(k)], [x + w + R.n(k), y + R.n(k)], [x + w + R.n(k), y + h + R.n(k)], [x + R.n(k), y + h + R.n(k)]]; };
const rond = (x, y, r, ry = r, n = 26) => ellipsePts(x, y, r, ry, 0, n);
const bandeau = (x, y, w, h) => [[x, y], [x + w, y + 2], [x + w - h * 0.28, y + h / 2], [x + w, y + h], [x, y + h - 2], [x + h * 0.28, y + h / 2]];
// ---- lettres découpées. o : fill, pat (ou tableaux), liseret, t0 (arrivée), pas (décalage), ecart, danse, z
const SERRE = 0.84;   // la police est large : on resserre
function largeurMot(t, h, e = 0.03) { let w = 0; for (const ch of t) w += ch === ' ' ? h * 0.3 : (LETTRES[ch].w + e) * h * SERRE; return w; }
function lettre(ch, h, fill, pat, lis, key) { return papier('L' + key + ch + h + fill, () => LETTRES[ch].c.map((P) => P.map(([x, y]) => [x * h * SERRE, y * h])), fill, { pat, liseret: lis, lw: h * 0.1 }); }
function mot(t, x, y, h, o = {}) {   // x = gauche, y = ligne de base
  const R = RNG('mot', o.key ?? t); let X = x, i = 0; const t0 = o.t0 ?? -9;
  for (const ch of t) {
    if (ch === ' ') { X += h * 0.3; continue; }
    const f = Array.isArray(o.fill) ? o.fill[i % o.fill.length] : o.fill, p = Array.isArray(o.pat) ? o.pat[i % o.pat.length] : o.pat;
    const s = lettre(ch, h, f, p, o.liseret, (o.key ?? t) + i), a = t0 + i * (o.pas ?? 0.05), u = clamp((TT - a) / 0.17), r0 = R.n(o.danse ?? 0.05), dy = R.n(h * 0.03), dir = R.n(0.5);
    if (TT >= a - 1e-6) {
      const e = 1 - (1 - u) ** 3, hop = o.hop != null ? Math.max(0, Math.sin(clamp((TT - o.hop - i * 0.05) / 0.3) * Math.PI)) : 0;
      poser(s, X, y + dy - (1 - e) * h * 0.5 - hop * h * 0.16, { k: 'l' + t + i, r: r0 + (1 - e) * dir + hop * 0.06, s: 1 + (1 - e) * 0.7, z: (o.z ?? 9) + (1 - e) * 34 + hop * 14, al: u < 0.2 ? 0.0 : 1 });
    }
    X += (LETTRES[ch].w + 0.03) * h * SERRE; i++;
  }
  return X - x;
}
// ---- texte imprimé sur une bande de papier
const larg = (t, h) => { const g = mk(1, 1).getContext('2d'); g.font = `800 ${h}px ${HAND}`; return g.measureText(t).width; };
function bande(t, x, y, h, o = {}) {   // centré en (x, y)
  const w = larg(t, h) + h * 1.1, H2 = h * 1.62, k = 'bd' + t + h + (o.fill ?? '');
  const neuf = !CACHE.has(k), s = papier(k, o.fanion ? bandeau(-w / 2 - h * 0.3, -H2 / 2, w + h * 0.6, H2) : R4(-w / 2, -H2 / 2, w, H2, 4, t), o.fill ?? PAL.paper, { pat: o.pat, bord: o.bord, amt: 3, lb: 6 });
  if (neuf) { const g = s.c.getContext('2d'); g.font = `800 ${h}px ${HAND}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = o.c ?? PAL.ink; g.fillText(t, 0, h * 0.35); }
  poser(s, x, y, { r: o.r ?? -0.02, s: o.s ?? 1, sx: o.sx ?? 1, z: o.z ?? 9, k });
}
// ---- calque hors champ : dessine f() à part, renvoie le canvas
const CAL = {};
function calque(n, f) { const c = CAL[n] ?? (CAL[n] = mk(W, H)), keep = ctx; ctx = c.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); ctx.save(); f(); ctx.restore(); ctx = keep; return c; }
// un morceau déchiré d'un calque : contour P (écran), bord blanc fibreux, déplacé de (dx, dy, r)
function morceau(src, P, key, dx, dy, r, z = 26) {
  const Q = dechirer(P, key, 13, 13), Q2 = dechirer(P, key + 'w', 15, 11);
  const c = calque('m' + key, () => { chemin(ctx, [Q2]); ctx.fillStyle = '#fffaf0'; ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 20; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fill(); matiere(ctx, 0, 0, W, H, 0); chemin(ctx, [Q]); ctx.clip(); ctx.drawImage(src, 0, 0); });
  ctx.save(); ctx.translate(W / 2 + dx, H / 2 + dy); ctx.rotate(r); ctx.translate(-W / 2, -H / 2); ctx.shadowColor = 'rgba(12,8,45,0.5)'; ctx.shadowBlur = 14 + z; ctx.shadowOffsetX = z * 0.3; ctx.shadowOffsetY = z * 0.7; ctx.drawImage(c, 0, 0); ctx.restore();
}
const STYLE = {
  name: 'papier-ciseaux', paper: '#fff8ea', heroColor: '#ffc93c',
  backdrop(c) { ctx.fillStyle = c; ctx.fillRect(0, 0, W, H); },
  window(P, key, src) { morceau(src, P, key, 0, 0, 0, 10); },
  blob(P, c, key) { poser(papier(key + F, P, c), 0, 0); },
  hero() {},
  post() { const g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.3, W / 2, H * 0.5, H * 0.72); g.addColorStop(0, 'rgba(10,5,40,0)'); g.addColorStop(1, 'rgba(10,5,40,0.26)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); },
};
