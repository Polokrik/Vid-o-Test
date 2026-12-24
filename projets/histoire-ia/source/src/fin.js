// ---- fin : toutes les époques ensemble, puis il ne reste que la case
function maintenant() {   // la case nue, sur fond noir
  const q = 'Can machines think?', T1 = V.fin + 0.24, n = Math.floor(seg(TT, T1 - 0.05, V.fin + 1.25) * q.length + 1e-6), D = V.demande + 0.6, tx = 'Ask one.', m = Math.floor(seg(TT, D - 0.02, D + 0.5) * tx.length + 1e-6), av = TT < V.demande - 0.1;
  rec(0, 0, W, H, '#101016'); const g = ctx.createRadialGradient(FX, FY, 60, FX, FY, 900); g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(255,255,255,0)'); rec(0, 0, W, H, g);
  ecr('interb', 'Can machines', FX, 440, 126, { c: '#ffffff', ls: -5, n: Math.min(12, n) }); ecr('interb', 'think?', FX, 580, 126, { c: '#ffffff', ls: -5, n: Math.max(0, n - 13) });
  boite22(FX, FY + 30, 1, { f: '#ffffff', c: '#ffffff', bl: TT > 47.25 && TT < 47.38 ? 0.1 : cligne(5), rx: av ? osc(6, 1.4) : lerp(-26, 26, m / tx.length) * (1 - EZ.io(ev(46.55, 0.3))), ry: av ? -6 : lerp(18, -14 - Math.abs(osc(12, 5)), EZ.io(ev(46.55, 0.3))) }); const cur = Math.floor(TT * 2.4) % 2 === 0 || (m > 0 && m < tx.length);
  ecr('inter', tx, FX - 262, MY + 57, 54, { al: 'l', c: '#101016', n: m }); if (cur) rec(FX - 262 + larg('inter', tx.slice(0, m), 54) + 5, MY + 8, 6, 62, '#6b4df0', 2);
}
function eFin() {
  const T0 = 42, t = TT - T0, fz = EZ.io(ev(V.demande - 0.45, 0.8)), z = Math.exp(lerp(0, Math.log(3), fz)), TR = TT;
  const L = [[e1950, 3.6, 0.8], [e1956, 6.3, 0.5], [e1966, 13.7, 0.8], [e1973, 18.9, 1], null, [e1997, 21.6, 0.9], [e2012, 27.8, 0.6], [e2016, 34.2, 0.5], [e2022, 36.7, 0.7]];
  rec(0, 0, W, H, '#101016'); ctx.save(); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960);
  const ordre = [0, 1, 2, 3, 5, 6, 7, 8]; L.forEach((e, i) => { const c = i % 3, l = i / 3 | 0, k = ordre.indexOf(i), t0 = T0 + (k < 0 ? 0 : k * 0.085), a = i === 4 ? 1 : EZ.back(clamp((TR - t0) / 0.24)); if (TR < t0) return; if (fz >= 1 && i !== 4) return;
    if (e) { const c9 = toile('t9' + i, 360, 640, () => { ctx.scale(1 / 3, 1 / 3); TT = e[1] + mod(t, e[2] * 2 > 0 ? e[2] : 1); e[0](); }); TT = TR; pose(c * 360 + 180, l * 640 + 320, 0, a * (1 + 0.02 * Math.sin(t * 5 + i)), () => ctx.drawImage(c9, -174, -314, 348, 628)); }
    else pose(540, 960, 0, 1 / 3, () => dans(() => { ctx.translate(-540, -960); maintenant(); }, () => { ctx.beginPath(); ctx.rect(-522, -942, 1044, 1884); })); });
  ctx.restore(); if (fz >= 1) maintenant();
}
