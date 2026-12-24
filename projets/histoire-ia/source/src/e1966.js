// ---- 1966 : affiche psychédélique ; ELIZA répond avec ses vraies répliques
function e1966() {
  deux(); const T0 = 11.5, PAL6 = ['#ff2e88', '#ff7a00', '#ffd400', '#7a1fd1', '#00b39b'], t = TT - T0;
  rec(0, 0, W, H, '#ff5a1f'); const co = Q.confie - 0.1, k = EZ.o2(ev(co, 0.5));
  // ondes qui partent du visage
  const forme = (r, ph) => { const P = []; for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, w = 1 + 0.13 * Math.sin(a * 5 + ph) * Math.min(1, r / 500) + 0.07 * Math.sin(a * 3 - ph * 1.4) + 0.05 * Math.sin(a * 9 + ph * 0.6) * Math.min(1, r / 700); P.push([FX + Math.cos(a) * r * w * 0.94, FY + Math.sin(a) * r * w * 1.05]); } return P; };
  const d = mod(t * 110, 390), N = 22; for (let i = N; i >= 0; i--) { const r = i * 78 + d - 78; if (r < 60) continue; const q = mod(i - Math.floor(t * 110 / 390) * 5, 5); pol(forme(r, t * 1.2 + i * 0.16), PAL6[mod(q, 5)]); }
  // fleurs
  [[120, 1220, 92], [964, 1200, 104], [92, 640, 74], [992, 612, 82], [180, 1560, 80], [930, 1590, 96]].forEach(([x, y, r], i) => pose(x, y, (i % 2 ? 1 : -1) * t * 0.8, EZ.back(ev(T0 + 0.1 + i * 0.07, 0.35)) || 0.001, () => { for (let p = 0; p < 7; p++) { ctx.save(); ctx.rotate(p / 7 * TAU); dis(r * 0.62, 0, r * 0.44, i % 2 ? '#fff0c9' : '#ff2e88', r * 0.3); trait('#3a0a5e', 6); ctx.restore(); } dis(0, 0, r * 0.34, i % 2 ? '#ff7a00' : '#ffd400'); trait('#3a0a5e', 6); }));
  // le visage : cheveux d'ondes, yeux hypnotiques, bouche
  ctx.save(); const z = 1 + choc(T0, 0.14, 0.35) + 0.02 * Math.sin(t * 6); ctx.translate(FX, FY + 30); ctx.scale(z, z); ctx.translate(-FX, -FY - 30);
  const F6 = (g, ph) => { const P = []; for (let i = 0; i < 90; i++) { const a = i / 90 * TAU, w = (1 + 0.035 * Math.sin(a * 6 + t * 2 + ph)) / Math.pow(Math.cos(a) ** 4 + Math.sin(a) ** 4, 0.2); P.push([FX + Math.cos(a) * (262 + g) * w, FY + 30 + Math.sin(a) * (284 + g) * w]); } return P; };
  pol(F6(44, 0.6), '#3a0a5e'); pol(F6(28, 0.4), '#ffd400'); pol(F6(10, 0.2), '#3a0a5e'); pol(F6(-6, 0), '#ffb3d0');
  dis(FX - 176, MY - 26, 44, '#ff7aa8', 32); dis(FX + 176, MY - 26, 44, '#ff7aa8', 32);
  for (const s of [-1, 1]) { const x = FX + s * EX; for (let r = 92, i = 0; r > 8; r -= 14, i++) { ctx.beginPath(); for (let p = 0; p <= 40; p++) { const a = p / 40 * TAU, rr = r * (1 + 0.05 * Math.sin(a * 3 + t * 5)); ctx.lineTo(x + Math.cos(a + t * 2 * s) * rr, EY + Math.sin(a + t * 2 * s) * rr * (cligne(4) < 1 ? 0.12 : 1)); } ctx.closePath(); ctx.fillStyle = i % 2 ? '#fff0c9' : ['#3a0a5e', '#7a1fd1', '#ff2e88', '#3a0a5e'][i / 2 | 0]; ctx.fill(); } }
  const pa = 0.35 + 0.65 * Math.abs(Math.sin(t * 9)) * (TT > Q.bot ? 1 : 0.3), my = MY + 34; ctx.beginPath(); ctx.moveTo(FX - 118, my); ctx.bezierCurveTo(FX - 60, my - 66, FX - 24, my - 50, FX, my - 34); ctx.bezierCurveTo(FX + 24, my - 50, FX + 60, my - 66, FX + 118, my); ctx.bezierCurveTo(FX + 60, my + 70 * (0.7 + pa * 0.5), FX - 60, my + 70 * (0.7 + pa * 0.5), FX - 118, my); ctx.fillStyle = '#e0104f'; ctx.fill(); trait('#3a0a5e', 8); dis(FX, my + 4, 74, '#3a0a5e', 22 * pa); ctx.restore();
  // lettres gonflées ; rep = réplique de la machine
  const mv = (u, p) => Math.sin(u * TAU * 1.0 + t * 2 + p) * 14, L = (s, y0, y1, bo, c, tt) => { const a = EZ.back(ev(tt, 0.35)); if (TT < tt) return; const mid = (y0 + y1) / 2, h = (u) => lerp(mid, y0 - Math.sin(u * Math.PI) * bo + mv(u, 0), a), b = (u) => lerp(mid, y1 + mv(u, 0.7), a); gonfle(s, h, b, 66, 1014, c, '#3a0a5e', 34); gonfle(s, h, b, 66, 1014, c); };
  L('TELL ME MORE', 270, 388, 86, '#fff0c9', Q.bot - 0.3); L('ABOUT YOUR FAMILY', 418, 520, 30, '#ffd400', Q.psy - 0.3);
  L('1966', 1296, 1500, -40, '#fff0c9', T0 + 0.1);
  // les confidences remontent vers la machine (phrases de l'échange publié en 1966)
  [['I am unhappy.', 0], ['I need some help.', 0.28], ['My mother...', 0.56]].forEach(([s, dt], i) => { const u = ev(Q.gens - 0.1 + dt, 1.5); if (u <= 0 || u >= 1) return; const x = [250, 800, 380][i] + Math.sin(u * 7 + i) * 40, y = lerp(1260, 640, EZ.o2(u)), sc = Math.min(1, u * 7) * (1 - clamp((u - 0.8) / 0.2)); pose(x, y, Math.sin(u * 5 + i) * 0.1, sc, () => { const w = larg('typer', s, 46) + 56; rec(-w / 2 + 6, -40 + 8, w, 78, '#3a0a5e', 39); rec(-w / 2, -40, w, 78, '#ffffff', 39); ecr('typer', s, 0, 15, 46, { c: '#3a0a5e' }); }); });
  grainP(0.08);
}
