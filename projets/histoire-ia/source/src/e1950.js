// ---- 1950 : jaquette de livre, trois encres, machine à écrire
function e1950() {
  deux(); const R1 = '#d63f2a', N = '#1f1b1a', J = '#e6a92f', K = '#f1e6cf', P = '#fbf6e8';
  rec(0, 0, W, H, K);
  dis(250, 1190, 560, J); ctx.save(); dis(250, 1190, 560); ctx.clip(); rec(0, 600, W, 1300, trame('rgba(214,63,42,0.55)', 16, 4.2)); ctx.restore();
  pol([[760, 0], [1080, 0], [1080, 830], [930, 760]], R1); pol([[0, 0], [210, 0], [80, 560], [0, 600]], '#2d6f73');
  // la feuille monte pendant la frappe
  const q1 = 'Can machines', q2 = 'think?', n1 = Math.floor(lerp(0, 12, seg(TT, Q.can - 0.12, Q.machines + 0.36))), n2 = Math.floor(lerp(0, 6, seg(TT, Q.think - 0.06, Q.think + 0.34)) + 1e-6);
  const mo = EZ.back(ev(0.05, 0.5)), sy = 700 - 500 * mo + (n2 > 0 ? -26 : 0), fr = (n1 > 0 && n1 < 12) || (n2 > 0 && n2 < 6);
  ctx.save(); ctx.shadowColor = 'rgba(31,27,26,0.35)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 10; rec(170, sy, 740, 620, P); ctx.restore(); lig(262, sy, 262, sy + 620, 'rgba(214,63,42,0.55)', 3);
  ecr('typer', 'A. M. Turing, 1950', 296, sy + 70, 34, { al: 'l', c: '#5a514b', n: Math.floor(lerp(0, 18, seg(TT, V.turing + 0.5, V.turing + 1.6))) });
  const j = (i) => { const r = RNG('fr', i); return { dy: r.n(1.6), r: r.n(0.012) }; };
  ecr('typer', q1, 296, sy + 200, 84, { al: 'l', c: N, n: n1, ls: -3, each: j }); ecr('typer', q2, 296, sy + 318, 130, { al: 'l', c: R1, n: n2, ls: -3, each: j });
  if (!fr && (Math.floor(TT * 4) % 2) && n2 < 6) rec(296 + larg('typer', q1, 84, -3) * n1 / 12 + 8, sy + 138, 8, 74, N);
  // la machine est un visage : rouleau, deux touches rondes, un clavier en guise de bouche
  const sec = fr ? RNG('sec', B).n(3) : 0, z = 1 + choc(0, 0.12, 0.4);
  ctx.save(); ctx.translate(FX + sec, FY + (fr ? RNG('sy', B).r(0, 5) : 0)); ctx.scale(z, z); ctx.translate(-FX, -FY);
  const ch = fr ? (n1 < 12 ? n1 * 9 : n2 * 16) : 0;
  rec(150 - ch * 0.3, 610, 780, 74, N, 30); for (const s of [-1, 1]) { rec(FX + s * 430 - 34 - ch * 0.3, 594, 68, 106, R1, 16); rec(FX + s * 430 - 34 - ch * 0.3 + 12, 604, 8, 86, 'rgba(255,255,255,0.35)', 4); }
  pol([[190, 668], [890, 668], [960, 1130], [990, 1210], [90, 1210], [120, 1130]], N); pol([[214, 690], [866, 690], [880, 780], [200, 780]], '#352e2b');
  for (const s of [-1, 1]) { const x = FX + s * EX * 1.25; dis(x + 7, EY + 8, 92, R1); dis(x, EY, 92, P); dis(x, EY, 78, null); trait(N, 7); pose(x + (fr ? 8 * Math.sin(TT * 20) : s * 0 + osc(10, 1.3)), EY + (n2 >= 6 ? -26 : fr ? 24 : -10), 0, [1, cligne()], () => { dis(0, 0, 34, N); dis(-10, -11, 9, P); }); }
  for (let l = 0; l < 3; l++) for (let c = 0; c < 9 - l; c++) { const x = FX + (c - (8 - l) / 2) * 76, y = 968 + l * 66, dn = fr && RNG('tk', B, 0).i(0, 23) === l * 9 + c ? 9 : 0; dis(x, y + 6, 27, '#000'); dis(x, y + dn, 27, l === 2 && c === 3 ? R1 : P); dis(x, y + dn, 21, null); trait('rgba(31,27,26,0.8)', 3); }
  rec(330, 1154, 420, 34, P, 17); ctx.restore();
  // l'année, imprimée avec un léger décalage
  const a = EZ.back(ev(0.12, 0.35)); if (TT >= 0.12) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ecr('abril', '1950', FX + 12, 1452 + 10, 300, { c: J, ls: 6, each: () => ({ s: a }) }); ecr('abril', '1950', FX, 1452, 300, { c: R1, ls: 6, each: () => ({ s: a }) }); ctx.restore(); }
  rec(0, 1530, W, 6, N); ecr('typer', 'Computing Machinery and Intelligence', FX, 1600, 42, { c: N });
  grainP(0.1);
}
