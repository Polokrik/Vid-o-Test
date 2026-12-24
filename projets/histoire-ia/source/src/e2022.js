// ---- 2022 : une interface presque vide, puis la foule
function boite22(x, y, k, o = {}) {   // le visage : deux points et une case ; k = échelle
  const w = 640 * k, h = 128 * k; if (k > 0.12) { ctx.save(); ctx.shadowColor = 'rgba(70,50,140,0.22)'; ctx.shadowBlur = 60 * k; ctx.shadowOffsetY = 22 * k; rec(x - w / 2, y + (MY - FY) * k - h / 2 + 10 * k, w, h, o.f ?? '#ffffff', h / 2); ctx.restore(); } else rec(x - w / 2, y + (MY - FY + 10) * k - h / 2, w, h, o.f ?? '#ffffff', h / 2);
  for (const s of [-1, 1]) { const r = 36 * k; ctx.save(); ctx.translate(x + (s * EX + (o.rx ?? 0)) * k, y + (EY - FY + (o.ry ?? 0)) * k); ctx.scale(1, o.bl ?? 1); dis(0, 0, r, o.c ?? '#1d1b2e'); ctx.restore(); }
}
function e2022() {
  const T0 = 35, t = TT - T0, FO = V.foule - 0.15; rec(0, 0, W, H, '#f5f2fd');
  [['#b79bff', 160, 460, 820, 0.5], ['#ffab94', 980, 880, 820, 0.42], ['#8fd8ff', 220, 1540, 860, 0.36], ['#ffd77a', 920, 1760, 640, 0.6]].forEach(([c, x, y, r, v], i) => { const xx = x + osc(150, v, i * 2), yy = y + osc(120, v * 1.3, i), g = ctx.createRadialGradient(xx, yy, 0, xx, yy, r); g.addColorStop(0, c); g.addColorStop(1, c + '00'); rec(0, 0, W, H, g); });
  const txt = 'Can machines think?', nt = Math.floor(seg(TT, Q.type - 0.08, Q.type + 0.62) * txt.length + 1e-6), cur = Math.floor(TT * 2.4) % 2 === 0 || (nt > 0 && nt < txt.length);
  if (TT < FO) {
    const z = 1 + choc(T0, 0.05, 0.5) + choc(Q.box, 0.06, 0.4), lo = TT > Q.type - 0.1; ctx.save(); ctx.translate(FX, FY); ctx.scale(z, z); ctx.translate(-FX, -FY);
    boite22(FX, FY, 1, { bl: cligne(9), ry: lo ? 16 : 0, rx: lo ? lerp(-16, 16, nt / txt.length) : osc(8, 1.6) }); ecr('inter', txt, FX - 262, MY + 27, 50, { al: 'l', c: '#1d1b2e', n: nt }); if (cur) rec(FX - 262 + larg('inter', txt.slice(0, nt), 50) + 4, MY - 20, 5, 60, '#6b4df0', 2); ctx.restore();
    const a = EZ.o2(ev(Q.box - 0.12, 0.35)); if (a > 0) { ctx.save(); ctx.globalAlpha = a; ecr('interb', 'a box', FX, 470 + (1 - a) * 24, 150, { c: '#1d1b2e', ls: -6 }); ctx.restore(); }
    const b = EZ.o2(ev(Q.type - 0.12, 0.35)); if (b > 0) { ctx.save(); ctx.globalAlpha = b; ecr('inter', 'you type in', FX, 566 + (1 - b) * 24, 78, { c: '#6f6a86', ls: -2 }); ctx.restore(); }
  } else {
    // la caméra recule : la même case, à l'infini
    const u = EZ.io(clamp((TT - FO) / 2.3)), s = Math.exp(lerp(0, Math.log(0.165), u)), cw = 800 * s, chh = 470 * s, nx = Math.ceil(W / cw / 2) + 1, ny = Math.ceil(H / chh / 2) + 2, CO = ['#ffffff', '#7c5cff', '#ff6f4e', '#23a8f2', '#ffb81f'], CF = ['#1d1b2e', '#3a1fa8', '#a32a10', '#07517d', '#8a5200'], CP = ['#1d1b2e', '#ffffff', '#ffffff', '#ffffff', '#3d2600'];
    for (let j = -ny; j <= ny; j++) for (let i = -nx; i <= nx; i++) { const k0 = i === 0 && j === 0, q = k0 ? 0 : RNG('foule', i, j).i(0, 4), ap = k0 ? 1 : clamp((TT - FO - 0.04 * Math.min(12, Math.hypot(i, j)) + 0.05) / 0.2); if (ap <= 0) continue; const x = FX + i * cw + (j & 1 ? cw / 2 : 0), y = FY + j * chh, k = s * 0.94 * (k0 ? 1 / 0.94 : 1) * ap; if (x < -cw || x > W + cw || y < -chh || y > H + chh) continue;
      const b = Math.sin(TT * 7 + i * 1.7 + j * 2.3); boite22(x, y + b * 10 * k, k, { f: CO[q], c: CF[q], bl: (Math.floor(TT * 12) + ((i * 7 + j * 13) & 63)) % 31 < 2 ? 0.12 : 1 });
      if (k > 0.1) { if (k0) ecr('inter', txt, x - 262 * k, y + (MY - FY + 27) * k + b * 10 * k, 50 * k, { al: 'l', c: '#1d1b2e' }); else for (let d = 0; d < 3; d++) dis(x + (d - 1) * 58 * k, y + (MY - FY + 10 - Math.max(0, Math.sin(TT * 9 - d * 0.8 + i)) * 22) * k + b * 10 * k, 15 * k, CP[q]); } }
    const a = EZ.o2(ev(Q.cent - 0.6, 0.4)); if (a > 0) { const n = Math.floor(Math.pow(10, lerp(0, 8, EZ.o2(seg(TT, Q.cent - 0.6, Q.cent + 0.85)))) + 0.5); ctx.save(); ctx.globalAlpha = a; ctx.shadowColor = 'rgba(70,50,140,0.28)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 18; rec(90, 780, 900, 300, '#ffffff', 64); ctx.restore(); if (a > 0.5) { ecr('interb', n.toLocaleString('en-US'), FX, 940, 124, { c: '#5a34d6', ls: -5 }); ecr('inter', 'monthly users, estimate, January 2023', FX, 1020, 42, { c: '#6f6a86' }); } }
  }
  const a2 = EZ.o2(ev(T0 + 0.1, 0.4)); if (TT >= FO) { ctx.save(); ctx.shadowColor = 'rgba(70,50,140,0.2)'; ctx.shadowBlur = 40; rec(330, 1290, 420, 190, 'rgba(255,255,255,0.94)', 60); ctx.restore(); } ctx.save(); ctx.globalAlpha = a2; ecr('interb', '2022', FX, 1440, TT >= FO ? 150 : 210, { c: '#1d1b2e', ls: -8 }); ctx.restore();
}
