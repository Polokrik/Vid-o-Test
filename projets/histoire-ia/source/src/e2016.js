// ---- 2016 : lavis sur papier, Séoul, partie 2, coup 37
// coup de pinceau : poils parallèles, encre qui s'épuise ; f = part tracée
function pinceau(P, w, cle, f = 1, o = {}) {
  const Q2 = resample(P, false, 7), m = Math.max(2, Math.floor(Q2.length * f)), R = RNG('pin', cle), nb = Math.round(w / 1.7); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const nor = Q2.map((p, i) => { const a = Q2[Math.max(0, i - 1)], b = Q2[Math.min(Q2.length - 1, i + 1)], l = dist(a, b) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  for (let b = 0; b < nb; b++) { const u = b / (nb - 1) * 2 - 1, al = R.r(0.25, 0.95) * (1 - Math.abs(u) ** 6 * 0.5), sec = R.r(0.45, 1.5) * (o.humide ?? 1), lw = R.r(1.4, 3.6), wa = R.r(0, 9); ctx.beginPath(); let on = false;
    for (let i = 0; i < m; i++) { const q = i / Q2.length, pr = Math.min(1, (i + 2) / 9) * (o.fin ? Math.min(1, (Q2.length - i) / o.fin) : 1), lar = w / 2 * (0.72 + 0.28 * Math.sin(q * 5 + 1)) * pr, vide = q > sec || (q > 0.35 && Math.sin(i * 0.21 + wa * 7) > 1.25 - q * 0.9); if (vide) { on = false; continue; } const x = Q2[i][0] + nor[i][0] * lar * u + Math.sin(i * 0.13 + wa) * 1.6, y = Q2[i][1] + nor[i][1] * lar * u + Math.cos(i * 0.11 + wa) * 1.6; on ? ctx.lineTo(x, y) : ctx.moveTo(x, y); on = true; }
    ctx.strokeStyle = `rgba(${o.c ?? '22,20,24'},${al * (o.a ?? 1)})`; ctx.lineWidth = lw; ctx.stroke(); } ctx.restore();
}
function tache(x, y, r, a, cle, dur = 0.3) { const R = RNG('tac', cle); for (let i = 0; i < 9; i++) { const rr = r * R.r(0.5, 1), xx = x + R.n(r * 0.42), yy = y + R.n(r * 0.42), g = ctx.createRadialGradient(xx, yy, rr * dur, xx, yy, rr); g.addColorStop(0, `rgba(24,24,34,${a * 0.22})`); g.addColorStop(0.86, `rgba(24,24,34,${a * 0.16})`); g.addColorStop(1, 'rgba(24,24,34,0)'); dis(xx, yy, rr, g); } }
function pierre(x, y, r, blanche, h = 0) { ctx.save(); ctx.fillStyle = `rgba(20,18,24,${0.34 * (1 - h * 0.7)})`; ctx.filter = `blur(${6 + h * 26}px)`; dis(x + 8 + h * 60, y + 13 + h * 90, r * (1 + h * 0.2), `rgba(20,18,24,${0.4 - h * 0.25})`); ctx.restore(); const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); if (blanche) { g.addColorStop(0, '#ffffff'); g.addColorStop(0.7, '#f1ede4'); g.addColorStop(1, '#c4bcad'); } else { g.addColorStop(0, '#6d6a72'); g.addColorStop(0.35, '#2a282d'); g.addColorStop(1, '#0d0c10'); } dis(x, y, r, g); }
function e2016() {
  const T0 = 28.5, t = TT - T0, PI = Q.pierre, SX = 540 + 3 * 104, SY = FY + 2 * 104 - 14;
  ctx.drawImage(toile('riz', W, H, (g) => { const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, '#f3edde'); b.addColorStop(1, '#e6dcc6'); rec(0, 0, W, H, b); const R = RNG('riz', 0); ctx.lineCap = 'round'; for (let i = 0; i < 900; i++) { const x = R.r(0, W), y = R.r(0, H), a = R.r(0, TAU), l = R.r(12, 60); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + 0.7) * l * 1.5, y + Math.sin(a + 0.7) * l * 1.5); trait(R.r(0, 1) > 0.5 ? 'rgba(255,255,255,0.45)' : 'rgba(150,125,85,0.13)', R.r(0.8, 2)); }
    // montagnes lointaines, trois couches d'encre de plus en plus diluée
    for (let k = 0; k < 3; k++) { const y0 = 1560 + k * 96, P = []; for (let x = -20; x <= W + 20; x += 9) P.push([x, y0 - 120 * Math.max(0, Math.sin(x * (0.0052 - k * 0.0009) + k * 2.2)) ** 1.6 - 42 * Math.sin(x * 0.013 + k) - RNG('mt', k, Math.floor(x / 9)).r(0, 9)]); const m = ctx.createLinearGradient(0, y0 - 170, 0, y0 + 210); m.addColorStop(0, `rgba(38,42,54,${0.24 + k * 0.17})`); m.addColorStop(1, 'rgba(38,42,54,0)'); pol([...P, [W + 20, H], [-20, H]], m); } }, true), 0, 0);
  for (let i = 0; i < 4; i++) { const x = mod(i * 420 + TT * (9 + i * 3), 1700) - 300, g = ctx.createRadialGradient(x, 1640 + i * 40, 10, x, 1640 + i * 40, 340); g.addColorStop(0, 'rgba(243,237,222,0.55)'); g.addColorStop(1, 'rgba(243,237,222,0)'); dis(x, 1640 + i * 40, 340, g, 120); }
  // goban : quelques lignes, tracées en vitesse
  const gl = EZ.io(ev(Q.jeu - 0.25, 0.9)); if (gl > 0) { for (let i = -4; i <= 4; i++) { const R = RNG('gob', i), d = clamp(gl * 1.6 - Math.abs(i) * 0.13); if (d <= 0) continue; ctx.lineCap = 'round'; const x = 540 + i * 104, y = FY - 14 + i * 104; lig(x + R.n(3), FY - 14 - 470, x + R.n(3), FY - 14 - 470 + 940 * d, `rgba(30,28,34,${R.r(0.2, 0.36)})`, R.r(2.2, 4)); lig(70, y + R.n(3), 70 + 940 * d, y + R.n(3), `rgba(30,28,34,${R.r(0.2, 0.36)})`, R.r(2.2, 4)); } }
  // le visage : un cercle d'un seul geste, deux pierres, un trait
  const PC = arcPts(FX, FY + 20, 316, -2.05, -2.05 + TAU * 0.955, 90), fc = EZ.io(ev(T0 - 0.12, 0.62)), z = 1 + choc(PI, 0.035, 0.5);
  ctx.save(); ctx.translate(FX, FY); ctx.scale(z, z); ctx.translate(-FX, -FY); ctx.globalCompositeOperation = 'multiply';
  if (fc < 1) pinceau(PC, 74, 'enso', fc); else ctx.drawImage(toile('enso', W, H, () => pinceau(PC, 74, 'enso', 1), true), 0, 0);
  const lev = TT > PI ? -22 : 0; pinceau([[FX - 78, MY + 26], [FX - 30, MY + 40], [FX + 34, MY + 36], [FX + 84, MY + 20]], TT > PI ? 24 : 18, 'bou', ev(T0 + 0.45, 0.25), { fin: 6 });
  if (TT > PI + 0.05) for (const s of [-1, 1]) pinceau([[FX + s * EX - 60, EY - 104 - s * 4], [FX + s * EX, EY - 128], [FX + s * EX + 60, EY - 104 + s * 4]], 16, 'sou' + s, ev(PI + 0.05, 0.16), { fin: 5 }); ctx.restore();
  for (const s of [-1, 1]) { const u = ev(T0 + 0.3 + (s > 0 ? 0.16 : 0), 0.2); if (u > 0) pierre(FX + s * EX, EY + lev * 0, 50, s > 0, 1 - EZ.i2(u)); }
  if (cligne(3) < 1 && TT < PI - 1) for (const s of [-1, 1]) dis(FX + s * EX, EY, 53, '#eee6d5', 53);
  if (cligne(3) < 1 && TT < PI - 1) for (const s of [-1, 1]) lig(FX + s * EX - 44, EY, FX + s * EX + 44, EY, '#1a181d', 9);
  // le coup : la pierre tombe loin du visage, l'encre part en ondes
  if (TT >= PI) { const u = TT - PI; ctx.save(); ctx.globalCompositeOperation = 'multiply'; for (let k = 0; k < 3; k++) { const q = clamp((u - k * 0.13) / 1.5); if (q > 0 && q < 1) { ctx.beginPath(); ctx.arc(SX, SY, 60 + EZ.o2(q) * 620, 0, TAU); trait(`rgba(26,26,38,${0.34 * (1 - q)})`, 26 * (1 - q) + 3); } } const e = EZ.o2(clamp(u / 0.7)); tache(SX, SY, 190 * e, 1.1, 'coup'); const R = RNG('gout', 1); for (let i = 0; i < 26; i++) { const a = R.r(0, TAU), d = R.r(90, 330) * EZ.o2(clamp(u / 0.22)), r = R.r(2, 13); dis(SX + Math.cos(a) * d, SY + Math.sin(a) * d, r, 'rgba(20,18,26,0.85)', r * R.r(0.6, 1), a); } ctx.restore(); }
  const ch = (TT - (PI - 0.2)) / 0.2; if (ch >= 0) pierre(SX, SY - (ch < 1 ? (1 - ch * ch) * 760 : 0), 54, false, ch < 1 ? 1 - ch : 0);
  // texte au pinceau
  const ap = (t0, i, dt = 0.03) => { const u = clamp((TT - t0 - i * dt) / 0.12); return u > 0 ? { s: 0.86 + 0.14 * u, dy: (1 - u) * 8 } : null; };
  ecr('brush', 'a game of Go,', 540, 300, 150, { c: '#1a181d', each: (i) => ap(Q.jeu - 0.1, i) }); ecr('brush', 'a move nobody expects', 540, 436, 138, { c: '#1a181d', each: (i) => ap(i < 7 ? Q.coup - 0.25 : Q.perso - 0.05, i < 7 ? i : i - 7) });
  ecr('brush', '2016', 540, 1448, 330, { c: '#1a181d', each: (i) => ap(T0 + 0.15, i, 0.09) });
  const sc = PI + 0.42; if (TT >= sc) pose(870, 1372, 0.05, 1 + choc(sc, 0.8, 0.14), () => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; rec(-66, -66, 132, 132, '#c8281e', 14); ctx.restore(); ecr('brush', '37', 0, 42, 150, { c: '#f6eede' }); });
  grainP(0.05);
}
