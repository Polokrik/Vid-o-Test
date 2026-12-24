// ---- 1997 : jeu de combat, dessiné en 180 x 320 puis agrandi six fois
function e1997() {
  deux(); const T0 = 20, coup = Q.bat, fini = Q.champ - 0.05, t = TT - T0;
  const c = toile('p97', 180, 320, () => {
    const p = (x, y, w, h, k) => { ctx.fillStyle = k; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const tx = (s, x, y, z, k, o) => { const w = Math.round(larg('chip', s, z)); if (o) for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) ecr('chip', s, Math.round(x - w / 2) + a * (z / 8), y + b * (z / 8), z, { al: 'l', c: o }); ecr('chip', s, Math.round(x - w / 2), y, z, { al: 'l', c: k }); };
    const sec = TT > coup && TT < fini + 0.3 ? RNG('s97', B, Math.floor(TT * 12)).i(-2, 2) : 0; ctx.translate(sec, 0);
    const CI = ['#0e0b2b', '#1a1246', '#2c1a63', '#4a2380', '#7a2f8f', '#b83f8c', '#f0607a', '#ff9a5c']; CI.forEach((k, i) => { p(-4, i * 26, 188, 26, k); for (let x = 0; x < 184; x += 2) { p(x - 4 + (i % 2), i * 26 - 1, 1, 1, k); p(x - 4 + ((i + 1) % 2), i * 26 - 2, 1, 1, i % 2 ? k : CI[Math.max(0, i - 1)]); } });
    for (let i = 0; i < 34; i++) { const R = RNG('et', i); if ((Math.floor(TT * 4) + i) % 5) p(R.i(0, 179), R.i(0, 110), 1, 1, '#ffffff'); }
    for (let y = -58; y <= 58; y++) { const w = Math.round(Math.sqrt(58 * 58 - y * y)); if (y > 4 && y % 8 < 2 + (y / 16 | 0)) continue; p(90 - w, 150 + y, w * 2, 1, y < -20 ? '#fff2a8' : y < 14 ? '#ffd257' : '#ff8f4d'); }
    for (let i = 0; i < 16; i++) { const h = 22 + (i * 29) % 46, x = i * 12 - 6; p(x, 206 - h, 11, h, '#160f38'); for (let a = 0; a < h / 6 - 1; a++) for (let b = 0; b < 3; b++) if (RNG('im', i, a, b).r(0, 1) > 0.5) p(x + 2 + b * 3, 209 - h + a * 6, 2, 3, i % 3 ? '#ffcf5c' : '#58d6ff'); }
    for (let y = 206; y < 320; y++) { const z = 60 / (y - 198), r = Math.floor(z * 6 + t * 1.6) & 1; for (let x = -4; x < 184; x += 1) { const u = Math.floor((x - 90) * z / 14 + 100) & 1; ctx.fillStyle = (u ^ r) ? (y < 226 ? '#8c6bd6' : '#e8dcff') : (y < 226 ? '#241459' : '#3a2380'); ctx.fillRect(x, y, 1, 1); } }
    // le boss : même visage, 16 couleurs
    const hy = Math.round(osc(3, 3)) + (TT < T0 + 0.3 ? 0 : 0), X = 90, Y = 147 + hy, bl = TT > coup && TT < coup + 0.9, bc = ['#0b1c5c', '#1b49c4', '#3f86ff', '#9fd0ff'];
    p(X - 47, Y - 46, 94, 92, '#05092b'); p(X - 45, Y - 48, 90, 96, '#05092b'); p(X - 45, Y - 46, 90, 92, bc[1]); p(X - 45, Y - 46, 90, 5, bc[3]); p(X - 45, Y - 41, 5, 82, bc[2]); p(X + 38, Y - 41, 7, 87, bc[0]); p(X - 45, Y + 38, 90, 8, bc[0]);
    for (const s of [-1, 1]) { p(X + s * 53 - 5, Y - 18, 10, 26, '#05092b'); p(X + s * 53 - 3, Y - 16, 6, 22, bc[2]); for (const q of [-38, 32]) p(X + s * 36 - 2, Y + q, 4, 4, bc[3]); }
    p(X - 1, Y - 60, 3, 13, '#05092b'); p(X - 3, Y - 65, 7, 7, Math.floor(TT * 6) % 2 ? '#ff3b3b' : '#ffd257');
    for (const s of [-1, 1]) { const x = X + s * 19; p(x - 14, Y - 21, 28, 24, '#05092b'); p(x - 12, Y - 19, 24, 20, bl ? '#ffffff' : '#7dffea'); p(x - 12, Y - 19, 24, 6, '#05092b'); p(x - 5 + Math.round(osc(3, 2)), Y - 11, 9, 10, bl ? '#ff3b3b' : '#083b57'); for (let i = 0; i < 12; i++) p(x + s * (i - 6), Y - 13 - i / 2, 2, 5, '#05092b'); }
    p(X - 27, Y + 14, 54, 16, '#05092b'); for (let i = 0; i < 8; i++) p(X - 25 + i * 6.5, Y + 16, 5, 12, (Math.floor(TT * 12) + i) % 4 ? '#ffd257' : '#ff7a3c');
    // le roi blanc
    const mort = seg(TT, fini, fini + 0.35), kx = 34 - Math.round(choc(coup, 14, 0.4)) + Math.round(EZ.i2(mort) * 6) * 7, ky = 262 + Math.round(mort * 8) - Math.abs(Math.round(osc(3, 6))) * (mort ? 0 : 1), fl = TT > coup && TT < fini && Math.floor(TT * 12) % 2;
    ctx.save(); ctx.translate(kx, ky); ctx.rotate(-Math.round(EZ.i2(mort) * 6) / 6 * 1.57); const kc = fl ? '#ff3b3b' : '#fff6de', ko = '#3b1f12';
    p(-15, -7, 30, 9, ko); p(-13, -5, 26, 5, kc); p(-11, -16, 22, 10, ko); p(-9, -15, 18, 9, kc); p(-8, -42, 16, 28, ko); p(-6, -41, 12, 27, kc); p(-12, -54, 24, 13, ko); p(-10, -52, 20, 10, kc); p(-2, -66, 5, 13, ko); p(-6, -62, 13, 5, ko); p(-1, -65, 3, 11, '#ffd257'); p(-5, -61, 11, 3, '#ffd257'); p(-5, -36, 3, 4, ko); p(3, -36, 3, 4, ko); p(-3, -28, 7, 2, ko); p(4, -50, 5, 8, '#e0cda6'); ctx.restore();
    // rayons et impacts
    if (TT > coup && TT < fini) { const u = mod((TT - coup) * 6, 1); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const a = i / 12; p(lerp(X + s * 19, 34, a), lerp(Y - 8, 224, a), 6, 6, (i + Math.floor(TT * 24)) % 3 ? '#ff3b3b' : '#fff2a8'); } etoile(36, 226, 20 + u * 10, 8, 8, '#fff2a8', u); etoile(36, 226, 12, 5, 8, '#ff7a3c', -u); }
    // barres de vie
    const vie = TT < coup ? 1 : lerp(1, 0, Math.round(seg(TT, coup, fini) * 8) / 8);
    p(6, 40, 72, 11, '#ffffff'); p(8, 42, 68, 7, '#7a1022'); p(8 + 68 * (1 - vie), 42, 68 * vie, 7, vie > 0.4 ? '#ffd257' : '#ff3b3b'); p(102, 40, 72, 11, '#ffffff'); p(104, 42, 68, 7, '#ffd257'); p(104, 42, 68, 2, '#fff2a8'); p(80, 36, 20, 19, '#05092b'); tx('97', 90, 50, 8, '#ffffff');
    ecr('chip', 'KASPAROV', 7, 64, 8, { al: 'l', c: '#05092b' }); ecr('chip', 'KASPAROV', 6, 63, 8, { al: 'l', c: '#ffffff' }); ecr('chip', 'DEEP BLUE', 103, 64, 8, { al: 'l', c: '#05092b' }); ecr('chip', 'DEEP BLUE', 102, 63, 8, { al: 'l', c: '#58d6ff' });
    if (t < 0.95) { if (t > 0.15) { tx('VS', 90, 88, 16, '#ffd257', '#7a1022'); } } else if (TT >= fini && (TT > fini + 0.5 || Math.floor(TT * 12) % 2 === 0)) { tx('2.5 - 3.5', 90, 90, 16, '#ffffff', '#b3123a'); }
    tx('1997', 102, 248, 24, '#ffd257', '#7a1022'); ctx.save(); ctx.beginPath(); ctx.rect(0, 236, 180, 12); ctx.clip(); ecr('chip', '1997', Math.round(102 - larg('chip', '1997', 24) / 2), 248, 24, { al: 'l', c: '#ff7a3c' }); ctx.restore();
    if (Math.floor(TT * 2.5) % 2) tx('INSERT COIN', 90, 292, 8, '#ffffff', '#05092b');
  });
  ctx.imageSmoothingEnabled = false; ctx.drawImage(c, 0, 0, W, H); ctx.imageSmoothingEnabled = true;
  for (let y = 0; y < H; y += 6) rec(0, y, W, 2, 'rgba(5,9,43,0.20)');
}
