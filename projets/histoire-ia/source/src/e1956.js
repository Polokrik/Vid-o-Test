// ---- 1956 : carte postale atomique
function e1956() {
  deux(); const T0 = 4.5, CI = '#36b3b0', CO = '#f0603f', JA = '#ffc845', CR = '#fff3d9', BR = '#24424d', VE = '#1f7a68', RO = '#f7a8a0';
  rec(0, 0, W, H, CI); const n2 = EZ.io(ev(Q.dix - 0.6, 0.6)), nm = TT >= Q.art - 0.12;
  // soleil en éclats derrière le visage
  pose(FX, FY - 20, TT * 0.14, 1, () => { for (let i = 0; i < 18; i++) { ctx.save(); ctx.rotate(i / 18 * TAU); pol([[0, -30], [1500, -10], [1500, 150], [0, 30]], i % 2 ? '#6fd0c6' : '#2ba19f'); ctx.restore(); } });
  etoile(FX, FY - 20, 490 + choc(T0, 90), 392, 22, JA, -TT * 0.2); dis(FX, FY - 20, 372, '#ffdf8a'); ctx.save(); dis(FX, FY - 20, 372); ctx.clip(); rec(0, 400, W, 900, trame('rgba(240,96,63,0.5)', 18, 4.6)); ctx.restore();
  // atomes
  [[150, 700, 0.9], [952, 640, 0.75], [930, 1130, 0.6]].forEach(([x, y, s], i) => pose(x, y + osc(12, 1.6, i), TT * 0.5 + i, s, () => { for (let k = 0; k < 3; k++) { ctx.save(); ctx.rotate(k * Math.PI / 3); dis(0, 0, 92, null, 32); trait(CR, 6); const a = TT * 4 + k * 2; dis(Math.cos(a) * 92, Math.sin(a) * 32, 12, CO); ctx.restore(); } dis(0, 0, 17, BR); }));
  // collines, sapins, lac, plage
  pol([[-20, 1230], [180, 1080], [330, 1180], [520, 1110], [760, 1210], [930, 1070], [1100, 1190], [1100, 1500], [-20, 1500]], VE);
  for (let i = 0; i < 9; i++) { const x = [30, 110, 196, 276, 812, 884, 952, 1010, 1064][i], h = 150 + (i * 37) % 80, y = 1262; for (let k = 0; k < 3; k++) pol([[x, y - h + k * 34], [x - 34 - k * 10, y - h + 74 + k * 40], [x + 34 + k * 10, y - h + 74 + k * 40]], '#145b50'); }
  rec(0, 1240, W, 140, '#7fd8d2'); for (let i = 0; i < 12; i++) rec(mod(i * 173 + TT * 26, 1240) - 120, 1256 + (i % 5) * 24, 96, 7, CR, 4); pol([[0, 1352], [380, 1326], [760, 1362], [1080, 1330], [1080, 1920], [0, 1920]], '#f6d79a'); rec(0, 1360, W, 560, trame('rgba(240,96,63,0.28)', 22, 3.6));
  // le visage : robot de carnaval en lunettes de soleil
  const sa = Math.abs(osc(12, 6)), z = 1 + choc(T0, 0.14, 0.35);
  ctx.save(); ctx.translate(FX, FY + 300); ctx.scale(z, z); ctx.rotate(osc(0.025, 3)); ctx.translate(-FX, -FY - 300 - sa * (1 - n2 * 0.4));
  lig(FX, 640, FX, 560, BR, 12); etoile(FX, 545, 44, 17, 8, CR, TT * 2); dis(FX, 545, 15, CO);
  for (const s of [-1, 1]) { rec(FX + s * 282 - 30, 780, 60, 150, BR, 14); rec(FX + s * 282 - 17, 800, 34, 110, JA, 8); }
  pol([[300, 640], [780, 640], [820, 690], [806, 1090], [762, 1130], [318, 1130], [274, 1090], [260, 690]], BR); pol([[292, 632], [772, 632], [812, 682], [798, 1082], [754, 1122], [310, 1122], [266, 1082], [252, 682]], CO);
  pol([[300, 640], [420, 640], [300, 1100], [268, 1070], [256, 690]], 'rgba(255,255,255,0.18)');
  const lu = TT < 5.0 ? 0 : EZ.back(ev(5.0, 0.3));   // les lunettes tombent sur les yeux
  for (const s of [-1, 1]) { dis(FX + s * EX, EY, 56, CR); pose(FX + s * EX, EY, 0, [1, cligne()], () => dis(osc(12, 2), 0, 26, BR)); }
  if (TT >= 5.0) { const dy = -(1 - lu) * 330; for (const s of [-1, 1]) { ctx.save(); ctx.translate(FX + s * EX, EY + dy); ctx.scale(s, 1); pol([[-92, -44], [60, -56], [134, -108], [112, 14], [60, 70], [-30, 74], [-84, 34]], CR); pol([[-72, -30], [58, -40], [102, -66], [90, 8], [50, 52], [-24, 56], [-66, 24]], BR); pol([[-40, -24], [0, -28], [-34, 44], [-58, 22]], 'rgba(255,255,255,0.35)'); ctx.restore(); } }
  ctx.beginPath(); ctx.arc(FX, MY - 40, 96, 0.12 * Math.PI, 0.88 * Math.PI); ctx.closePath(); ctx.fillStyle = BR; ctx.fill(); dans(() => rec(FX - 100, MY - 10, 200, 22, CR), () => { ctx.beginPath(); ctx.arc(FX, MY - 40, 96, 0.12 * Math.PI, 0.88 * Math.PI); }); ctx.restore();
  // titres : carte postale, puis étiquette de nom, puis l'été
  const hors = nm ? EZ.i2(ev(Q.art - 0.12, 0.25)) : 0; if (hors < 1) { ctx.save(); ctx.translate(0, -hors * 620);
    const a = EZ.back(ev(T0 + 0.2, 0.3)), g = (i) => { const u = popS(Q.dart - 0.5 + i * 0.05); return u > 0 ? { s: u, dy: Math.sin(i / 8 * Math.PI) * -34 } : null; };
    if (TT >= T0 + 0.2) { ecr('script', 'Greetings from', FX + 5, 298 + 6, 104 * a, { c: BR, r: -0.05 }); ecr('script', 'Greetings from', FX, 298, 104 * a, { c: CR, r: -0.05 }); }
    for (let k = 9; k > 0; k--) ecr('slab', 'DARTMOUTH', FX + k * 1.4, 486 + k * 2.2, 122, { c: BR, each: g }); ecr('slab', 'DARTMOUTH', FX, 486, 122, { c: CO, st: CR, lw: 7, each: g }); ctx.restore(); }
  if (nm && n2 < 1) { const u = EZ.back(ev(Q.art - 0.12, 0.35)); pose(FX + 10, 400 - (1 - u) * 640 - n2 * 700, -0.055 + osc(0.012, 4), 1, () => {
    ctx.save(); ctx.shadowColor = 'rgba(20,50,58,0.45)'; ctx.shadowOffsetY = 14; ctx.shadowBlur = 4; rec(-452, -190, 904, 400, CO, 44); ctx.restore(); rec(-430, -46, 860, 208, CR, 6); ecr('slab', 'HELLO', 0, -104, 92, { c: CR, ls: 10 }); ecr('slab', 'MY NAME IS', 0, -60, 36, { c: CR, ls: 6 });
    dans(() => ecr('script', 'Artificial Intelligence', 0, 88, 84, { c: BR }), () => { ctx.beginPath(); ctx.rect(-440, -60, 880 * seg(TT, Q.art, Q.intel + 0.5), 260); }); }); }
  if (n2 > 0) { const u = EZ.back(ev(Q.dix - 0.1, 0.3)), v = EZ.back(ev(Q.ete - 0.08, 0.3)); if (TT >= Q.dix - 0.1) ecr('slab', '10 PEOPLE', FX, 342, 150 * u, { c: CR, st: BR, lw: 9 }); if (TT >= Q.ete - 0.08) { ecr('script', 'one summer', FX + 5, 506, 148 * v, { c: BR, r: -0.04 }); ecr('script', 'one summer', FX, 500, 148 * v, { c: CO, st: CR, lw: 9, r: -0.04 }); ecr('script', 'one summer', FX, 500, 148 * v, { c: CO, r: -0.04 }); } }
  for (let i = 0; i < 10; i++) { const t = Q.dix + i * 0.07, u = popS(t); if (u <= 0) continue; const x = 96 + i * 98.6, y = 1348 + (i % 2) * 44; pose(x, y + 20, osc(0.05, 5, i), [u * 1.35, u * 1.35], () => { const c = [CO, CR, BR, JA, RO][i % 5]; rec(-27, -86, 54, 92, c, 20); if (i % 3 === 0) for (let k = 0; k < 3; k++) rec(-27, -66 + k * 24, 54, 9, i % 2 ? CO : CR); dis(0, -112, 27, ['#e9b18a', '#c98a63', '#f2c9a5'][i % 3]); pol(i % 2 ? [[-42, -122], [42, -122], [24, -132], [16, -152], [-16, -152], [-24, -132]] : [[-27, -116], [27, -116], [20, -140], [-20, -140]], i % 2 ? CR : BR); if (i % 4 === 1) { rec(-20, -116, 40, 11, BR, 5); } }); }
  const a2 = EZ.back(ev(T0 + 0.1, 0.35)); if (TT >= T0 + 0.1) { for (let k = 7; k > 0; k--) ecr('script', '1956', FX + k, 1580 + k * 1.6, 240 * a2, { c: BR }); ecr('script', '1956', FX, 1580, 240 * a2, { c: CO, st: CR, lw: 10 }); ecr('script', '1956', FX, 1580, 240 * a2, { c: CO }); }
  [[190, 1760, 118, CO], [890, 1790, 136, CI], [540, 1830, 92, JA]].forEach(([x, y, r, c], i) => pose(x, y, TT * 0.12 * (i % 2 ? -1 : 1), EZ.back(ev(T0 + 0.25 + i * 0.1, 0.35)) || 0.001, () => { dis(10, 14, r, 'rgba(36,66,77,0.28)'); for (let k = 0; k < 12; k++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, k / 12 * TAU, (k + 1) / 12 * TAU); ctx.closePath(); ctx.fillStyle = k % 2 ? CR : c; ctx.fill(); } dis(0, 0, 13, BR); }));
  rec(0, 0, W, 34, CR); rec(0, H - 34, W, 34, CR); rec(0, 0, 34, H, CR); rec(W - 34, 0, 34, H, CR); grainP(0.09);
}
