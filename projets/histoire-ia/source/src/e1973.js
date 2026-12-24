// ---- 1973 : fanzine photocopié, lettres découpées, une seule encre fluo
function e1973() {
  deux(); const T0 = 16, N = '#0d0d0d', BL = '#ecebe6', FL = '#ff2fa0', pas = Math.floor(TT * 6);
  const src = toile('x73', 540, 960, (g) => { g.scale(0.5, 0.5);
    const gr = g.createLinearGradient(0, 300, 0, 1500); gr.addColorStop(0, '#dcdcdc'); gr.addColorStop(1, '#8a8a8a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 7; i++) { const R = RNG('ombre', i); pose(R.r(0, 1080), R.r(200, 1700), R.n(1), 1, () => rec(-300, -50, 600, 100, `rgba(0,0,0,${R.r(0.05, 0.2)})`)); }
    const fr = RNG('froid', Math.floor(TT * 12)).n(7), z = 1 + choc(T0, 0.12); g.translate(FX + fr, FY); g.scale(z, z); g.translate(-FX, -FY);   // il grelotte
    const h = g.createLinearGradient(240, 600, 840, 1150); h.addColorStop(0, '#f4f4f4'); h.addColorStop(0.55, '#8d8d8d'); h.addColorStop(1, '#222'); rec(250, 620, 580, 540, h, 26); rec(250, 620, 580, 540, null, 26); trait('#000', 16);
    for (const s of [-1, 1]) { rec(FX + s * 316 - 26, 800, 52, 130, '#444', 6); for (const [x, y] of [[FX + s * 256, 655], [FX + s * 256, 1125]]) { dis(x, y, 14, '#222'); lig(x - 9, y - 9, x + 9, y + 9, '#eee', 4); } }
    lig(FX, 620, FX - 30, 540, '#111', 12); dis(FX - 30, 536, 22, '#111');
    for (const s of [-1, 1]) { dis(FX + s * EX, EY, 82, '#0a0a0a'); dis(FX + s * EX, EY, 66, '#fff'); dis(FX + s * EX + osc(6, 9), EY + 18, 28, '#000'); rec(FX + s * EX - 86, EY - 88, 172, 74, '#777'); lig(FX + s * EX - 88, EY - 12, FX + s * EX + 88, EY - 20, '#000', 9); }
    rec(FX - 150, MY + 10, 300, 78, '#0a0a0a', 8); for (let i = 0; i < 6; i++) { const o = (Math.floor(TT * 12) + i) % 2 * 9; rec(FX - 140 + i * 48, MY + 16 + o, 40, 26, '#e8e8e8'); rec(FX - 140 + i * 48, MY + 56 - o, 40, 26, '#e8e8e8'); }   // les dents claquent
  });
  // photocopie : seuil dur avec grain de toner
  const xx = toile('x73b', 540, 960, (g) => { g.drawImage(src, 0, 0); const im = g.getImageData(0, 0, 540, 960), D = im.data, R = RNG('toner', pas); let s = R.i(1, 1e9); for (let y = 0; y < 960; y++) for (let x = 0; x < 540; x++) { const i = (y * 540 + x) * 4; s = (s * 1103515245 + 12345) & 0x7fffffff; const tr = ((Math.sin((x + y) * 1.05) * Math.sin((x - y) * 1.05)) * 0.5 + 0.5) * 120 + 62 + (s / 0x7fffffff - 0.5) * 60, v = D[i] > tr ? 236 : 13; D[i] = v; D[i + 1] = v - (v > 99 ? 1 : 0); D[i + 2] = v - (v > 99 ? 6 : 0); D[i + 3] = 255; } g.putImageData(im, 0, 0); });
  ctx.save(); ctx.imageSmoothingEnabled = false; const gl = choc(T0, 40, 0.25); ctx.drawImage(xx, gl, 0, W, H); if (pas % 7 === 0) { const y = RNG('gl', pas).r(300, 1500); ctx.drawImage(xx, 0, y / 2, 540, 60, 26, y, W, 120); } ctx.restore();
  // bandes déchirées
  const bande7 = (y, h, c, k) => { const R = RNG('b7', k), P = []; for (let x = -20; x <= W + 20; x += 26) P.push([x, y + R.n(9)]); for (let x = W + 20; x >= -20; x -= 26) P.push([x, y + h + R.n(9)]); pol(P, c); };
  bande7(196, 380, N, 1); bande7(1232, 300, N, 2); bande7(1226, 16, BL, 3); bande7(566, 14, BL, 4);
  // neige de toner
  for (let i = 0; i < 90; i++) { const R = RNG('neige', i), v = R.r(260, 620), x = mod(R.r(0, W) + Math.sin(TT * 2 + i) * 40 - TT * 90, W), y = mod(R.r(0, H) + (TT - T0) * v, H), r = R.r(4, 13); pose(x, y, TT * R.n(3) + i, 1, () => pol([[-r, -r * 0.6], [r * 0.5, -r], [r, r * 0.4], [-r * 0.3, r]], '#ffffff')); }
  // lettres de rançon
  const FO = ['anton', 'abril', 'slab', 'typer', 'lime', 'interb', 'lob'], ran = (s, x0, y, z, t0, dt, k) => { const G = [...s].map((c, i) => { const f = FO[RNG('rf', k, i).i(0, FO.length - 1)], cc = POLICES[f][c] ? c : c.toUpperCase(), zz = z * RNG('rz', k, i).r(0.84, 1.1); return { f, c: cc, z: zz, w: c === ' ' ? z * 0.3 : larg(f, cc, zz) + z * 0.24 }; }); const tot = G.reduce((a, g) => a + g.w, 0); let x = x0 - tot / 2; G.forEach((g, i) => { if (g.c !== ' ' && TT >= t0 + i * dt) { const R = RNG('rg', k, i), st = R.i(0, 4), bg = [BL, N, FL, BL, '#fff'][st], fg = [N, BL, N, N, N][st], u = 1 + choc(t0 + i * dt, 0.5, 0.16); pose(x + g.w / 2, y + R.n(z * 0.08), R.n(0.1), u, () => { const w = g.w - z * 0.02, h = z * 1.18; pol([[-w / 2 + R.n(5), -h * 0.76 + R.n(7)], [w / 2 + R.n(5), -h * 0.76 + R.n(7)], [w / 2 + R.n(5), h * 0.24 + R.n(7)], [-w / 2 + R.n(5), h * 0.24 + R.n(7)]], bg); if (bg === N) trait(BL, 4); ecr(g.f, g.c, 0, 0, g.z, { c: fg }); }); } x += g.w; }); };
  ran("IT ISN'T", FX, 346, 136, Q.isnt - 0.12, 0.035, 1); ran('WORKING', FX, 520, 150, Q.work - 0.06, 0.035, 2);
  ran('1973', FX, 1440, 210, T0 + 0.08, 0.05, 3);
  if (TT < Q.isnt - 0.12) { const u = seg(TT, Q.report - 0.25, Q.report); ecr('typer', 'ARTIFICIAL INTELLIGENCE:', FX, 330, 62, { c: BL, n: Math.floor(24 * u) }); ecr('typer', 'A GENERAL SURVEY', FX, 420, 62, { c: BL, n: Math.floor(16 * seg(TT, Q.report - 0.02, Q.report + 0.3)) }); }
  if (TT >= Q.dries) { const u = 1 + choc(Q.dries, 1.4, 0.16); pose(FX + 20, 1010, -0.16, u, () => { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.beginPath(); ctx.rect(-420, -112, 840, 206); trait(FL, 20); ecr('anton', 'FUNDING CUT', 0, 58, 168, { c: FL }); ctx.restore(); ctx.globalAlpha = 0.55; ecr('anton', 'FUNDING CUT', 0, 58, 168, { c: FL }); }); }
}
