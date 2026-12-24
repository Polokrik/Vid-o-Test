// =====================================================================
//  UN = bleu, UNE = rose, AGE = jaune (il ne change jamais). Tout le décor suit cette règle.
// =====================================================================
const P = { bleu: '#2348d6', bleuD: '#172f9c', nuit: '#111b5e', ciel: '#7fb0ff', glace: '#d3e4ff', rose: '#ff4f87', roseD: '#d92a66', roseP: '#ffc0d4', corail: '#ff6a45', jaune: '#ffc93c', jauneP: '#ffe59a', ambre: '#f59a1b', blanc: '#fff8ea', turq: '#19bdb2', turqD: '#0c7f8c', petrole: '#0b4f6b', sable: '#ffd993', ink: '#17152b' };
const fond = (k, c, pat, f) => poser(papier(k, R4(-320, -900, W + 640, H + 2100), c, { pat, fibre: f ?? 1 }), 0, 0, { z: 0, j: 0 });
const osc = (a, v, p = 0) => Math.sin(TT * v + p) * a;
const chute = (t, d = 0.4) => 1 - EZ.o2(ev(t, d));

// ---- la voiture, vue de face ; (x, y) = sol sous la voiture
function voiture(x, y, s, o = {}) {
  const saut = Math.abs(osc(6, 11)) * (o.roule ? 1 : 0.15);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(o.r ?? 0);
  for (const q of [-1, 1]) poser(papier('vroue' + q, R4(q * 150 - 38, -70, 76, 78, 5), P.ink, { pat: M.rayures('rgba(255,255,255,0.12)', 5, 14, 1.57) }), 0, 0, { z: 4 });
  ctx.translate(0, -saut);
  poser(papier('vtoit', [[-118, -290], [112, -296], [168, -176], [-172, -172]], P.ambre, { pat: M.rayures('rgba(255,255,255,0.22)', 9, 26) }), 0, 0, { z: 5 });
  poser(papier('vpare', [[-96, -270], [92, -275], [132, -184], [-136, -180]], P.glace, { pat: M.rayures('rgba(255,255,255,0.75)', 26, 92, 0.5) }), 0, 0, { z: 2 });
  poser(papier('vcaisse', [[-204, -188], [-150, -204], [148, -206], [206, -186], [214, -58], [190, -34], [-192, -32], [-212, -60]], P.jaune, { pat: M.pois('rgba(245,154,27,0.55)', 7, 34) }), 0, 0, { z: 8 });
  poser(papier('vcalandre', R4(-72, -122, 144, 48, 4), P.ink, { pat: M.rayures(P.jauneP, 7, 20) }), 0, 0, { z: 3 });
  poser(papier('vpare2', R4(-206, -62, 412, 30, 4), P.glace, { pat: M.rayures('rgba(23,21,43,0.18)', 6, 26, 0.6) }), 0, 0, { z: 5 });
  for (const q of [-1, 1]) {   // les phares sont ses yeux
    poser(papier('vph' + q, rond(q * 138, -128, 45), P.blanc), 0, 0, { z: 5 });
    const cl = (B + 9) % 34 < 2;
    poser(papier('vpu', rond(0, 0, 19), P.ink), q * 138 + (o.rx ?? 0), -128 + (o.ry ?? 0), { z: 1, sy: cl ? 0.15 : 1, k: 'pu' + q });
  }
  if (o.lunettes) { const u = popS(o.lunettes); if (u > 0) { const dy = -128 - (1 - EZ.o2(ev(o.lunettes, 0.3))) * 240; for (const q of [-1, 1]) poser(papier('vlu' + q, [[q * 138 - 66, -34], [q * 138 + 66, -38], [q * 138 + 48, 34], [q * 138 - 44, 38]], P.ink, { pat: M.rayures('rgba(255,79,135,0.75)', 18, 60, 0.6) }), 0, dy, { z: 9 }); poser(papier('vlub', R4(-78, -30, 156, 15, 2), P.ink), 0, dy, { z: 6 }); } }
  ctx.restore();
}
// ---- monde 1 : le garage. p = porte (0 fermée, 1 ouverte), v = avancée de la voiture
function garage(p, v, o = {}) {
  fond('gfond', P.bleu, M.chevrons('rgba(127,176,255,0.24)', 13, 62, 58));
  poser(papier('glune', rond(0, 0, 108, 108, 18), P.jaune, { pat: M.cercles(P.ambre, 7, 25, 0.36, 0.4) }), 838 + osc(5, 1.2), 398, { z: 14, r: TT * 0.12 });
  [[90, 250], [600, 190], [690, 560], [640, 240], [1010, 220]].forEach(([x, y], i) => poser(papier('get' + i, starPts(0, 0, 26 + i % 3 * 8, 4, -1.57, 16), P.blanc), x, y, { s: 0.8 + 0.25 * Math.sin(TT * 5 + i * 2), z: 4, k: 'get' + i }));
  const px = osc(4, 0.9);
  [[-30, 900, 210], [190, 1010, 170], [690, 960, 190], [890, 870, 230]].forEach(([x, y, w], i) => poser(papier('gim' + i, R4(x, y, w, 760, 8, 'im' + i), i % 2 ? P.bleuD : '#1b39b4', { pat: M.fenetres(i % 2 ? P.jaune : P.ciel, 22, 30, 22, 28, 0.5) }), px, 0, { z: 8 }));
  poser(papier('gsol', [[1500, 1574], [1500, 2900], [-420, 2900], [-420, 1592]], P.nuit, { pat: M.damier('rgba(127,176,255,0.10)', 46) }), 0, 0, { z: 12 });
  // intérieur
  poser(papier('gmur', R4(166, 1106, 748, 500, 5), P.glace, { pat: M.plus(M.rayures('rgba(35,72,214,0.30)', 40, 80), M.rayures('rgba(35,72,214,0.20)', 40, 80, 1.5708)) }), 0, 0, { z: 16 });
  ctx.save(); ctx.beginPath(); ctx.rect(262, 1196, 556, 404); ctx.clip();
  poser(papier('gint', R4(256, 1190, 568, 420), P.ink, { pat: M.croix('rgba(255,201,60,0.20)', 16, 46) }), 0, 0, { z: 0, j: 0 });
  poser(papier('glampe', [[-26, 0], [26, 0], [150, 330], [-150, 330]], '#3b3566', { pat: M.croix(P.jaune, 16, 46) }), 540, 1200, { z: 0, r: osc(0.05, 3), py: 0, px: 0 });
  ctx.restore();
  if (v <= 0.12) { ctx.save(); ctx.beginPath(); ctx.rect(262, 1196, 556, 420); ctx.clip(); voiture(540, 1590, 0.82, { ry: 4 }); ctx.restore(); }
  // rideau de fer : des lames de papier plié qui s'enroulent
  ctx.save(); ctx.beginPath(); ctx.rect(256, 1190, 568, 424); ctx.clip();
  const n = 9, lh = 47; for (let i = 0; i < n; i++) { const y = 1192 + i * lh - p * (n * lh - 26); if (y > 1192 - lh) poser(papier('glame' + (i % 2), R4(258, 0, 564, lh + 3, 1), i % 2 ? P.ciel : P.blanc, { pat: M.rayures('rgba(23,47,156,0.16)', 4, 22, 1.5708) }), 0, y, { z: 3, j: 0.5, k: 'la' + i }); }
  ctx.restore();
  for (const q of [0, 1]) poser(papier('gmont' + q, R4(q ? 806 : 236, 1180, 38, 432, 3), P.bleuD, { pat: M.rayures(P.jaune, 14, 40, 0.8) }), 0, 0, { z: 6 });
  poser(papier('glint', R4(226, 1148, 628, 50, 4), P.bleuD, { pat: M.triangles(P.jaune, 40) }), 0, 0, { z: 8 });
  poser(papier('gtoit', [[100, 1124], [330, 960], [540, 868], [752, 962], [980, 1120], [952, 1150], [124, 1152]], P.bleuD, { pat: M.tuiles(P.rose, '#ff7aa4', 34) }), 0, 0, { z: 18 });
  poser(papier('groue', rond(540, 1030, 62, 62, 14), P.jaune, { pat: M.cercles(P.ink, 9, 26) }), 0, 0, { z: 9, r: p * 6 });
  if (o.phares > 0) for (const q of [-1, 1]) poser(papier('gfais' + q, [[-10, 0], [10, 0], [190 + q * 190, 1200], [-190 + q * 190, 1200]], '#2f52d8', { pat: M.pois(P.jaune, 9, 46) }), 540 + q * 115 * (0.82 + v), 1485 + v * 60, { z: 3, sy: o.phares, py: 0, px: 0 });
  [[-60, 0.35, 190, P.ciel], [1010, -0.35, 210, '#4a7bf0']].forEach(([x, r, s, c], i) => plante(x + (i ? 40 : 60), 1850, s, r, c, 'gp' + i));
  if (v > 0.12) voiture(540 + osc(8, 6) * v, 1590 + v * 170, 0.82 + v * 0.75, { roule: 1, ry: 6 });
}
function plante(x, y, s, r, c, k) {   // feuillage à la Matisse
  const f = () => { const A = []; const n = 7; for (let i = 0; i <= n; i++) { const u = i / n; A.push([-(0.16 + 0.34 * Math.sin(u * 2.9)) * s, -u * s * 2.1 - (i % 2 ? 0 : 0.0) * s]); A.push([-0.07 * s, -(u + 0.075) * s * 2.1]); } const D = A.map(([a, b]) => [-a, b]).reverse(); return [[-0.05 * s, 40], ...A, [0, -s * 2.4], ...D, [0.05 * s, 40]]; };
  [-0.6, 0.6, 0].forEach((q, i) => poser(papier(k + i, f, c), x, y + (i < 2 ? 30 : 0), { r: r + q + osc(0.03, 1.8, i), px: 0, py: 0, z: 12, s: i < 2 ? 0.8 : 1 }));
}
// ---- monde 2 : la plage
function vague(k, y, c, pat, v, z, amp = 20) {
  const f = () => { const A = []; for (let x = -240; x <= W + 240; x += 20) { const u = mod(x, 120) / 120; A.push([x, y - Math.sin(u * Math.PI) ** 0.8 * amp * 2 + amp]); } return [...A, [W + 240, y + 420], [-240, y + 420]]; };
  poser(papier(k, f, c, { pat, bord: 'dechire', amt: 2.4, lb: 7 }), osc(58, v, y), Math.abs(osc(7, v * 1.4, y)), { z });
}
function plage(t0, o = {}) {
  const lev = EZ.back(clamp((TT - t0) / 0.7));
  fond('pfond', P.rose);
  ctx.save(); ctx.translate(540, 1010); ctx.rotate(TT * 0.1); for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; poser(papier('pray' + (i % 2), [[0, -8], [2300, -257], [2300, 257], [0, 8]], i % 2 ? '#ff86ab' : P.roseP, { pat: i % 2 ? M.pois('rgba(255,255,255,0.40)', 11, 52) : null }), 0, 0, { r: a, px: 0, py: 0, z: 5, j: 0, k: 'ray' + i }); } ctx.restore();
  const sy = 1010 + (1 - lev) * 420;
  poser(papier('psolD', () => { const A = []; for (let i = 0; i < 36; i++) { const a = i / 36 * TAU, r = i % 2 ? 262 : 312; A.push([Math.cos(a) * r, Math.sin(a) * r]); } return A; }, P.corail), 540, sy, { z: 12, r: -TT * 0.25, px: 0, py: 0 });
  poser(papier('psol', rond(0, 0, 232, 232, 30), P.jaune, { pat: M.cercles(P.ambre, 12, 40) }), 540, sy, { z: 8, r: TT * 0.2, px: 0, py: 0 });
  [[170, 940, 1], [905, 860, 0.8], [330, 1080, 0.6]].forEach(([x, y, s], i) => { const b = Math.sin(TT * 7 + i * 2) * 0.28; for (const q of [-1, 1]) poser(papier('pmo' + q, [[0, 0], [q * 48, -34], [q * 104, -20], [q * 52, -12]], P.blanc), x + osc(16, 1.1, i), y + osc(9, 2, i), { r: q * b, px: 0, py: 0, s, z: 8, k: 'mo' + i + q }); });
  vague('pv1', 1170, P.petrole, M.ecailles('#126b86', '#0b4f6b', 34, '#19bdb2'), 1.3, 10);
  vague('pv2', 1262, P.turqD, M.chevrons('rgba(255,255,255,0.26)', 8, 40, 30), -1.6, 11);
  vague('pv3', 1352, P.turq, M.ecailles('#5fd8cf', '#19bdb2', 30, '#fff8ea'), 1.9, 12);
  vague('pv4', 1440, P.blanc, M.vagues('rgba(25,189,178,0.55)', 7, 28, 30), -2.2, 8, 13);
  poser(papier('psable', () => { const A = []; for (let x = -60; x <= W + 60; x += 40) A.push([x, 1498 + Math.sin(x * 0.009) * 26]); return [...A, [W + 420, 1500], [W + 420, 2900], [-420, 2900], [-420, 1500]]; }, P.sable, { pat: M.terrazzo([P.ambre, P.rose, P.blanc, P.turq], 520, 11), bord: 'dechire' }), 0, 0, { z: 12 });
  // serviette, parasol, ballon
  poser(papier('pserv', [[80, 1700], [470, 1670], [520, 1830], [60, 1866]], P.blanc, { pat: M.rayures(P.rose, 30, 60, 0.06) }), 0, 0, { z: 5 });
  const u = EZ.back(clamp((TT - t0 - 0.35) / 0.35)); if (u > 0.02) {
    ctx.save(); ctx.translate(250, 1770); ctx.rotate(-0.16 + osc(0.02, 2.4));
    poser(papier('ppied', R4(-9, -500, 18, 510, 2), P.blanc, { pat: M.rayures(P.turqD, 12, 34, 1.1) }), 0, 0, { z: 6 });
    for (let i = 0; i < 6; i++) { const w = 86, a = -258 + i * w; poser(papier('ppar' + i, () => { const top = [0, -640], A = [top]; for (let k = 0; k <= 6; k++) { const x = a + w * k / 6, y = -470 + (x / 258) ** 2 * 30 + Math.sin(k / 6 * Math.PI) * 24; A.push([x, y]); } const c0 = a / 258, c1 = (a + w) / 258; return [[c0 * 30, -640], ...[[c0 * 160, -600], [c0 * 232, -540]], ...A.slice(1), [c1 * 232, -540], [c1 * 160, -600], [c1 * 30, -640]]; }, i % 2 ? P.blanc : P.roseD, { pat: i % 2 ? M.pois(P.rose, 7, 28) : null }), 0, 0, { sx: u, px: 0, py: -560, z: 9 }); }
    ctx.restore();
  }
  const bx = lerp(1180, o.bx ?? 900, EZ.o2(ev(t0 + 0.4, 0.9))); ctx.save(); ctx.translate(bx, 1812 - Math.abs(Math.sin((TT - t0) * 6)) * 60 * chute(t0 + 0.4, 1.4)); ctx.rotate((bx - 900) / -74);
  for (let i = 0; i < 6; i++) poser(papier('pbal' + i, () => { const A = [[0, 0]]; for (let k = 0; k <= 6; k++) { const a = (i + k / 6) / 6 * TAU; A.push([Math.cos(a) * 74, Math.sin(a) * 74]); } return A; }, [P.blanc, P.corail, P.blanc, P.turq, P.blanc, P.jaune][i]), 0, 0, { z: i ? 0 : 8, px: 0, py: 0, j: 0 }); ctx.restore();
  voiture(o.vx ?? 640, 1760, 0.86, { lunettes: t0 + 0.55, r: osc(0.012, 3) });
}
// ---- les mots : UN / UNE, GAR / PL, et AGE qui reste
const HA = 178, YA = 800, XA = 70 + largeurMot('GAR', HA);
function ageFixe(t0) { return mot('AGE', XA, YA, HA, { key: 'AGE', fill: P.jaune, pat: M.pois(P.ambre, 8, 34), liseret: P.ink, t0, z: 16, hop: Q.dechire + 0.3 }); }
const patUn = [M.rayures(P.ciel, 14, 34, 0.5), M.chevrons(P.ciel, 9, 34, 26)], patUne = [M.pois(P.rose, 11, 40), M.ecailles(P.roseP, P.blanc, 26, P.rose), M.damier('#ff9dbb', 28)];
function motsGarage(t0) { mot('UN', 78, 566, 262, { key: 'UN', fill: P.blanc, pat: patUn, liseret: P.nuit, t0, pas: 0.09, z: 14 }); mot('GAR', XA - largeurMot('GAR', HA), YA, HA, { key: 'GAR', fill: P.ciel, pat: [M.damier('#a9cbff', 26), M.rayures('#a9cbff', 10, 26, 0.8), M.croix(P.blanc, 20, 46)], liseret: P.nuit, t0: t0 + 0.2, z: 14 }); }
function motsPlage(t0) { mot('UNE', 78, 566, 262, { key: 'UNE', fill: P.blanc, pat: patUne, liseret: '#8f1244', t0, pas: 0.07, z: 14 }); mot('PL', XA - largeurMot('PL', HA), YA, HA, { key: 'PL', fill: P.roseP, pat: [M.chevrons(P.rose, 9, 32, 24), M.pois(P.blanc, 9, 34)], liseret: '#8f1244', t0: t0 + 0.24, z: 14 }); }
function trad(t, x, y, t0) { const u = popS(t0); if (u > 0) bande(t, x, y, 50, { s: u, r: -0.03, fill: P.blanc }); }

function scMots() {
  const T = Q.dechire, d = EZ.i2(ev(T, 0.5));
  const porte = EZ.io(ev(Q.porte, 0.45)), v = EZ.i2(ev(Q.sort, 0.85));
  const G = () => { garage(porte, v, { phares: ev(Q.porte + 0.3, 0.2) }); motsGarage(0.02); trad('a garage', 858, 880, 0.62); };
  if (TT < T - 0.17) G();
  else {
    if (TT >= T) { ctx.save(); const z = 1.12 - 0.12 * EZ.o2(ev(T, 0.7)); ctx.translate(540, 960); ctx.scale(z, z); ctx.translate(-540, -960); plage(T); ctx.restore(); motsPlage(Q.une - 0.14); trad('a beach', 858, 880, Q.une + 0.42); }
    if (d < 1) {   // le monde bleu se déchire en deux, de haut en bas
      const src = calque('garage', G), L = [[640, -80], [520, 300], [610, 620], [430, 980], [560, 1330], [400, 1640], [470, 2000]], fente = EZ.o2(ev(T - 0.17, 0.25));
      if (TT < T) { ctx.drawImage(src, 0, 0); const n = 7 * fente, A = [], Z = []; L.forEach(([x, y], i) => { const w = Math.max(0, n - i) * 9; A.push([x - w, y]); Z.unshift([x + w, y]); }); const F2 = dechirer([...A, ...Z], 'fente', 7, 12); ctx.save(); chemin(ctx, [F2]); ctx.lineWidth = 20; ctx.lineJoin = 'round'; ctx.strokeStyle = '#fffaf0'; ctx.stroke(); ctx.fillStyle = P.roseD; ctx.fill(); ctx.restore(); }
      else { morceau(src, [[-90, -90], ...L, [-90, 2010]], 'mg', -d * 980 - 24, d * 130, -d * 0.24); morceau(src, [[1170, -90], ...L, [1170, 2010]], 'md', d * 980 + 24, d * 210, d * 0.24); }
    }
  }
  ageFixe(0.38);
}
// ---- même fin, deux genres
function scCoupe() {
  const a = EZ.o3 ? EZ.o3(ev(3.5, 0.35)) : EZ.o2(ev(3.5, 0.35));
  const mi = (f, cx, k) => calque(k, () => { ctx.translate(cx, 1010); ctx.scale(0.66, 0.66); ctx.translate(-540, -1210); OMBRE = 0.66; f(); OMBRE = 1; });
  const cg = mi(() => garage(1, 0.12, { phares: 1 }), 262, 'cg'), cp = mi(() => plage(2.0, { bx: 960, vx: 610 }), 818, 'cp');
  const ligne = [[570, -80], [520, 260], [566, 560], [516, 900], [562, 1240], [522, 1560], [556, 2000]], nz2 = osc(3, 3);
  const cote = (t) => 1 + 0.045 * Math.sin(clamp((TT - t) / 0.45) * Math.PI);
  ctx.drawImage(cp, (1 - a) * 0, 0);
  if (TT >= Q.fem) { const z = cote(Q.fem); ctx.save(); ctx.translate(818, 1010); ctx.scale(z, z); ctx.translate(-818, -1010); ctx.drawImage(cp, 0, 0); ctx.restore(); }
  morceau(cg, [[-90, -90], ...ligne, [-90, 2010]], 'coupe', -(1 - a) * 720 + nz2 * 0.3, 0, -(1 - a) * 0.12, 18 + 24 * (cote(Q.masc) - 1) * 20);
  const g2 = (t, h, c) => c - largeurMot(t, h) / 2;
  mot('UN', g2('UN', 172, 262), 392, 172, { key: 'UNc', fill: P.blanc, pat: patUn, liseret: P.nuit, t0: 3.62, hop: Q.masc }); mot('UNE', g2('UNE', 172, 806), 392, 172, { key: 'UNEc', fill: P.blanc, pat: patUne, liseret: '#8f1244', t0: 3.7, hop: Q.fem });
  mot('GAR', g2('GAR', 146, 262), 580, 146, { key: 'GARc', fill: P.ciel, pat: [M.damier('#a9cbff', 22), M.rayures('#a9cbff', 9, 22, 0.8), M.croix(P.blanc, 16, 38)], liseret: P.nuit, t0: 3.75 }); mot('PL', g2('PL', 146, 806), 580, 146, { key: 'PLc', fill: P.roseP, pat: [M.chevrons(P.rose, 8, 28, 20), M.pois(P.blanc, 8, 28)], liseret: '#8f1244', t0: 3.8 });
  const h = 330, w = largeurMot('AGE', h); mot('AGE', 540 - w / 2 + 5, 938, h, { key: 'AGEg', fill: P.jaune, pat: M.pois(P.ambre, 11, 46), liseret: P.ink, t0: 3.86, pas: 0.07, z: 20, hop: 4.45 });
  const u1 = popS(Q.masc), u2 = popS(Q.fem); if (u1 > 0) bande('masculine', 262, 1024, 62, { fill: P.bleu, c: P.blanc, s: u1, r: -0.05, bord: 'dechire', z: 16 }); if (u2 > 0) bande('feminine', 812, 1024, 62, { fill: P.roseD, c: P.blanc, s: u2, r: 0.05, bord: 'dechire', z: 16 });
  const m = EZ.back(ev(Q.ask - 0.06, 0.36)); if (TT >= Q.ask - 0.06) {
    [[190, 1330, -0.3, 200, P.ciel], [900, 1300, 0.28, 220, P.roseP], [330, 1190, -0.12, 120, P.jaune], [764, 1180, 0.15, 130, P.jaune]].forEach(([x, y, r, s, c], i) => { const t = Q.ask + 0.12 + i * 0.06, q = popS(t); if (q > 0) poser(lettre('?', s, c, i > 1 ? null : M.rayures('rgba(255,255,255,0.5)', 9, 26, 0.6), P.ink, 'qm' + i), x - s * 0.25, y + s * 0.5 + osc(9, 5, i), { r: r + osc(0.09, 4, i), s: q, z: 14, k: 'qm' + i }); });
    poser(vignette('oops', 'img_miner_oops.webp', 780), 540, 1640 + (1 - m) * 760, { r: osc(0.022, 5), z: 26, px: 0, py: 300 });
  }
}
// ---- le patchwork : 13 masculins, 5 féminins (la liste d'exceptions de l'appli)
const I = {   // petites icônes, dessinées dans un carré de 200 centré
  p(k, f, c, o) { poser(papier('i' + k, f, c, o), 0, 0, { z: 4, j: 0.6 }); },
  garage() { I.p('ga1', [[-82, 62], [-82, -14], [0, -66], [82, -14], [82, 62]], P.jaune); I.p('ga2', R4(-48, 0, 96, 62, 2), P.ink, { pat: M.rayures(P.ciel, 8, 17, 1.57) }); },
  voyage() { I.p('vo1', R4(-28, -66, 56, 34, 2), P.ink); I.p('vo2', R4(-82, -44, 164, 106, 5), P.corail, { pat: M.rayures('rgba(255,255,255,0.3)', 8, 38) }); I.p('vo3', rond(30, 14, 21), P.jaune); },
  fromage() { I.p('fr1', [[-90, 50], [76, -58], [90, 50]], P.jaune); [[-10, 24, 13], [38, -6, 16], [54, 32, 9]].forEach(([x, y, r], i) => I.p('fr' + (2 + i), rond(x, y, r, r, 12), P.ambre)); },
  message() { I.p('me1', R4(-84, -50, 168, 106, 3), P.blanc); I.p('me2', [[-84, -50], [84, -50], [0, 18]], P.glace, { pat: M.rayures(P.rose, 8, 24, 0.7) }); I.p('me3', rond(0, 10, 15, 15, 9), P.rose); },
  nuage() { I.p('nu1', () => [...arcPts(-46, 22, 40, 2.6, 4.7, 7), ...arcPts(4, -14, 50, 3.6, 6, 8), ...arcPts(52, 22, 36, 4.8, 7.4, 7)], P.blanc, { pat: M.vagues('rgba(127,176,255,0.7)', 6, 24, 20) }); },
  village() { [[-62, P.blanc, P.rose, 0], [0, P.jauneP, P.corail, -26], [62, P.blanc, P.turq, 4]].forEach(([x, a, b, y], i) => { I.p('vi' + i, R4(x - 28, y - 4, 56, 66 - y, 2), a, { pat: M.fenetres(P.nuit, 10, 13, 10, 12, 1) }); I.p('vit' + i, [[x - 36, y], [x, y - 42], [x + 36, y]], b); }); },
  visage() { I.p('vs1', rond(0, 0, 66, 70, 18), '#e9a37a'); I.p('vs2', [[-70, -8], [-60, -70], [20, -84], [70, -40], [66, -6], [20, -38]], P.ink); I.p('vs3', rond(-22, 4, 7, 7, 8), P.ink); I.p('vs4', rond(24, 4, 7, 7, 8), P.ink); I.p('vs5', () => arcPts(0, 22, 24, 0, Math.PI, 8), P.roseD); },
  mariage() { for (const q of [-1, 1]) { I.p('ma' + q, [rond(q * 32, 8, 48), rond(q * 32, 8, 31).reverse()], P.jaune, { pat: M.rayures(P.ambre, 7, 20, 0.5) }); } I.p('ma3', [[-52, -44], [-32, -70], [-12, -44], [-32, -26]], P.glace); },
  bagage() { I.p('ba0', rond(0, -40, 34, 32), P.ink); I.p('ba1', () => rrectPts(-60, -44, 120, 112, 24), P.turq, { pat: M.pois(P.blanc, 6, 26) }); I.p('ba2', R4(-38, 10, 76, 40, 3), P.jaune); },
  etage() { for (let i = 0; i < 4; i++) I.p('et' + i, R4(-86 + i * 42, 44 - i * 32, 172 - i * 42, 22 + i * 0, 1), i % 2 ? P.jaune : P.blanc); },
  orage() { I.p('or1', () => [...arcPts(-44, -10, 36, 2.6, 4.7, 7), ...arcPts(4, -34, 44, 3.6, 6, 8), ...arcPts(48, -8, 32, 4.8, 7.4, 7)], P.nuit, { pat: M.rayures('rgba(127,176,255,0.4)', 5, 16, 0.4) }); I.p('or2', [[10, 0], [-26, 46], [-2, 44], [-18, 86], [34, 30], [8, 32], [30, 0]], P.jaune); },
  potage() { I.p('po1', rond(0, -8, 82, 20), P.corail, { pat: M.pois(P.jaune, 5, 22) }); I.p('po2', () => [[-84, -4], [84, -4], [56, 58], [-56, 58]], P.blanc, { pat: M.triangles(P.ciel, 28) }); },
  courage() { I.p('co1', () => { const A = []; for (let i = 0; i < 26; i++) { const t = i / 26 * TAU; A.push([16 * Math.sin(t) ** 3 * 4.7, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 4.5]); } return A; }, P.corail, { pat: M.ecailles('#ff8d6e', P.corail, 16, P.jaune) }); },
  plage() { I.p('pl1', rond(44, -40, 30, 30, 14), P.jaune); I.p('pl2', R4(-34, -20, 9, 84, 1), P.blanc); I.p('pl3', () => [...arcPts(-30, -12, 66, Math.PI, TAU, 12), [-30, -4]], P.blanc, { pat: M.rayures(P.rose, 20, 40) }); I.p('pl4', [[-92, 60], [0, 46], [92, 56], [92, 84], [-92, 84]], P.sable); },
  page() { I.p('pa1', [[-58, -74], [34, -74], [62, -44], [62, 74], [-58, 74]], P.blanc, { pat: M.rayures('rgba(255,79,135,0.65)', 6, 22, 1.57) }); I.p('pa2', [[34, -74], [62, -44], [34, -44]], P.jaune); },
  image() { I.p('im1', R4(-86, -64, 172, 128, 4), P.jaune); I.p('im2', R4(-70, -48, 140, 96, 2), P.glace); I.p('im3', [[-70, 48], [-24, -20], [12, 24], [36, -6], [70, 48]], P.turqD); I.p('im4', rond(42, -26, 12, 12, 10), P.corail); },
  cage() { I.p('ca0', () => [[-62, 66], [-62, -16], ...arcPts(0, -16, 62, Math.PI, TAU, 10), [62, 66]], P.roseP); I.p('ca2', () => [[-34, 26], [-6, 2], [26, 6], [42, -6], [36, 22], [10, 40], [-14, 40]], P.jaune); for (let i = -2; i <= 2; i++) I.p('cb' + i, R4(i * 27 - 3, -62 + Math.abs(i) * 12, 6, 130 - Math.abs(i) * 12, 0), P.ink); I.p('ca3', R4(-70, 60, 140, 14, 2), P.ink); },
  nage() { I.p('na1', rond(28, -22, 23, 23, 14), '#e9a37a'); I.p('na2', () => arcPts(28, -24, 25, Math.PI, TAU, 8), P.jaune); I.p('na3', [[-66, 10], [-30, -34], [-14, -24], [-32, 14]], '#e9a37a'); I.p('na4', () => { const A = []; for (let x = -92; x <= 92; x += 8) A.push([x, 10 + Math.sin(x * 0.13) * 9]); return [...A, [92, 72], [-92, 72]]; }, P.turq, { pat: M.vagues(P.blanc, 5, 18, 16) }); },
};
const CARTES = ['voyage', 'fromage', 'page', 'nuage', 'cage', 'village', 'message', 'plage', 'visage', 'garage', 'courage', 'image', 'nage', 'bagage', 'orage', 'mariage', 'etage', 'potage'], FEM = { page: 1, cage: 2, plage: 0, image: 3, nage: 4 };
const PB = [M.chevrons('rgba(255,255,255,0.32)', 9, 36, 30), M.pois('rgba(255,255,255,0.36)', 9, 40), M.ecailles('rgba(255,255,255,0.26)', 'rgba(17,27,94,0.28)', 30), M.damier('rgba(255,255,255,0.18)', 36), M.triangles('rgba(17,27,94,0.30)', 50), M.croix('rgba(255,255,255,0.34)', 20, 50), M.rayures('rgba(255,255,255,0.26)', 13, 36, 0.7), M.feuilles('rgba(255,255,255,0.30)', 26, 84)];
function carte(n, i, x, y, s, dos, flip, z, su) {   // su : le genre est révélé   // flip : -1..1, dos = féminin
  const f = dos ? [P.rose, '#ff7aa4', P.roseD][i % 3] : [P.bleu, '#4a7bf0', P.bleuD, '#2f63e8'][(i * 3 + (i / 3 | 0)) % 4], w = 336, h = 300;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * Math.abs(flip), s); if (Math.abs(flip) < 0.03) { ctx.restore(); return; }
  ctx.rotate(RNG('ca', i).n(0.03) + osc(0.014, 3.1, i * 1.9));
  poser(papier('carte' + n + dos, R4(-w / 2, -h / 2, w, h, 5, n), f, { pat: PB[(i * 5 + (dos ? 3 : 0)) % 8] }), 0, 0, { z });
  ctx.save(); ctx.translate(0, -42); I[n](); ctx.restore();
  bande((dos ? 'une ' : su ? 'un ' : '__ ') + (n === 'etage' ? 'étage' : n), 0, 102, 45, { fill: dos ? P.blanc : P.jauneP, r: 0, z: 5 });
  ctx.restore();
}
function scPatch() {
  fond('qfond', P.nuit, M.croix('rgba(127,176,255,0.22)', 18, 60));
  const fz = EZ.io(ev(Q.isnt - 0.15, 0.4)), cz = 1 + 0.025 * (TT - 8);
  ctx.save(); ctx.translate(540, 1000); ctx.scale(cz, cz); ctx.translate(-540, -1000);
  let gros = null;
  CARTES.forEach((n, i) => {
    const c = i % 3, l = i / 3 | 0, x = 186 + c * 354, y = 536 + l * 316, t = 8 + (c + l) * 0.055, a = clamp((TT - t) / 0.24); if (TT < t) return;
    const e = 1 - (1 - a) ** 3, hop = Math.sin(clamp((TT - Q.masc2 - (c + l) * 0.05) / 0.34) * Math.PI) * (n in FEM ? 0 : 1);
    let dos = 0, flip = 1; if (n in FEM) { const u = ev(Q.beach + FEM[n] * 0.09, 0.26); dos = u >= 0.5 ? 1 : 0; flip = Math.cos(u * Math.PI); }
    const su = !(n in FEM) && TT >= Q.masc2 + (c + l) * 0.05 + 0.12;
    const d = () => carte(n, i, x, y - hop * 26 - (1 - e) * 300, 1 + (1 - e) * 0.5 + hop * 0.05, dos, flip, 7 + (1 - e) * 40 + hop * 18, su);
    if (n === 'plage' && fz > 0) gros = () => carte(n, i, lerp(x, 540, fz), lerp(y, 1010, fz), 1 + fz * 1.55, dos, flip, 10 + fz * 40); else d();
  });
  if (fz > 0) { ctx.fillStyle = `rgba(17,14,60,${0.5 * fz})`; ctx.fillRect(-60, -60, W + 120, H + 120); }
  if (gros) { ctx.save(); ctx.translate(540, 1010); ctx.rotate(fz * osc(0.045, 9)); ctx.translate(-540, -1010); gros(); ctx.restore(); }
  ctx.restore();
  { const h = 172, w = largeurMot('AGE', h) + 88; mot('AGE', 540 - w / 2 + 88, 262, h, { key: 'AGEp', fill: P.jaune, pat: M.pois(P.ambre, 7, 30), liseret: P.ink, t0: 8.02, z: 16, hop: TT < 9.95 ? 9.45 : Q.masc2 }); if (TT >= 8) poser(papier('tiret', R4(0, 0, 66, 34, 3), P.jaune, { liseret: P.ink, lw: 17 }), 540 - w / 2, 160, { z: 12 }); }
  const u = popS(Q.masc2), v2 = popS(Q.beach + 0.05);
  if (u > 0 && v2 <= 0) bande('almost always “un”', 540, 338, 74, { fill: P.jaune, s: u, r: -0.025, bord: 'dechire', z: 24 });
  if (v2 > 0) bande('…but not these', 540, 338, 74, { fill: P.rose, c: P.blanc, s: v2, r: 0.025, bord: 'dechire', z: 24 });
  if (TT >= Q.feu) flammes(lerp(2350, -420, EZ.io(ev(Q.feu, 0.4))));
}
// ---- flammes de papier : y = sommet de la première rangée
function flammes(y) {
  const L = [['#8f1244', M.triangles('rgba(255,79,135,0.35)', 60), 0, 300, 250], [P.roseD, M.pois('rgba(255,192,212,0.45)', 11, 50), 130, 250, 220], [P.corail, M.chevrons('rgba(255,229,154,0.5)', 10, 44, 34), 270, 210, 190], [P.ambre, M.ecailles(P.jaune, P.ambre, 32, P.jauneP), 400, 170, 170], [P.jauneP, M.rayures('rgba(255,201,60,0.55)', 14, 40, 0.3), 520, 120, 140]];
  L.forEach(([c, pat, dy, h, w], i) => {
    const f = () => { const R = RNG('fl', i), A = []; for (let x = -w * 2; x < W + w * 2; x += w) { const k = R.r(0.65, 1.15); A.push([x, 0], [x + w * 0.16, -h * 0.35 * k], [x + w * 0.34, -h * 0.72 * k], [x + w * 0.62, -h * k], [x + w * 0.56, -h * 0.62 * k], [x + w * 0.74, -h * 0.34 * k], [x + w * 0.92, -h * 0.12 * k]); } return [...A, [W + w * 2, 2700], [-w * 2, 2700]]; };
    poser(papier('flam' + i, f, c, { pat }), osc(34, 3.2 + i * 0.5, i * 1.7), y + dy + h + osc(16, 6, i * 2), { z: 14, sy: 1 + osc(0.02, 5, i), py: 600, j: 1.5 });
  });
}
function scForge() {
  const T = 13;
  fond('ffond', P.ink, M.etoiles('rgba(255,201,60,0.55)', 13, 90));
  ctx.save(); ctx.translate(540, 1150); ctx.rotate(-TT * 0.08); for (let i = 0; i < 12; i++) poser(papier('fray' + (i % 2), [[0, -6], [1400, -150], [1400, 150], [0, 6]], i % 2 ? '#2a2350' : '#3a1c4e', { pat: i % 2 ? M.pois('rgba(255,79,135,0.22)', 9, 46) : M.rayures('rgba(255,154,27,0.12)', 12, 40) }), 0, 0, { r: i / 12 * TAU, px: 0, py: 0, z: 4, j: 0, k: 'fr' + i }); ctx.restore();
  const u = EZ.back(ev(T + 0.12, 0.45));
  poser(papier('frond', () => { const A = []; for (let i = 0; i < 40; i++) { const a = i / 40 * TAU, r = i % 2 ? 330 : 378; A.push([Math.cos(a) * r, Math.sin(a) * r]); } return A; }, P.corail, { pat: M.cercles(P.jaune, 20, 62) }), 540, 1090, { s: u, r: TT * 0.2, px: 0, py: 0, z: 16 });
  mot('LA FORGE', 540 - largeurMot('LA FORGE', 146) / 2, 410, 146, { fill: [P.jaune, P.jauneP, P.ambre], pat: [M.pois(P.ambre, 7, 30), M.chevrons(P.ambre, 8, 30, 22), M.rayures(P.jaune, 10, 28, 0.6)], liseret: '#8f1244', t0: Q.forge - 0.12, pas: 0.04, z: 16 });
  mot('DES MOTS', 540 - largeurMot('DES MOTS', 146) / 2, 596, 146, { fill: [P.blanc, P.roseP, P.ciel], pat: [M.rayures(P.ciel, 10, 30, 0.5), M.pois(P.rose, 8, 30), M.damier(P.blanc, 24), M.ecailles(P.roseP, P.blanc, 20, P.rose)], liseret: P.nuit, t0: Q.forge + 0.24, pas: 0.04, z: 16 });
  const m = EZ.back(ev(T + 0.2, 0.42)), saut = TT > Q.go ? Math.abs(Math.sin((TT - Q.go) * 7.5)) * 34 * Math.max(0.25, 1 - (TT - Q.go) * 0.5) : 0;
  poser(vignette('mine', 'img_miner_happy.webp', 660), 540, 1090 + (1 - m) * 1100 - saut, { r: osc(0.03, 6), z: 24, px: 0, py: 300 });
  flammes(lerp(-420, 1500, EZ.io(ev(T, 0.45))));
  for (let i = 0; i < 26; i++) { const R = RNG('etin', i), v = R.r(170, 420), y = 1960 - mod(TT * v + R.r(0, 2000), 2000), s = R.r(9, 22); poser(papier('etin' + (i % 3), [[0, -1], [0.6, 0], [0, 1], [-0.6, 0]].map(([a, b]) => [a * 20, b * 20]), [P.jaune, P.corail, P.jauneP][i % 3]), R.r(30, 1050) + Math.sin(TT * 2 + i) * 26, y, { s: s / 20, r: TT * R.n(4), z: 3, k: 'e' + i }); }
  [[190, 1290, -0.35, 13.55], [896, 1310, 0.3, 13.7]].forEach(([x, y, r, t], i) => { const q = EZ.back(ev(t, 0.3)); if (TT >= t) poser(vignette('ling', 'img_ingot.webp', 150, 11), x, y - (1 - q) * 300, { r: r + osc(0.05, 4, i), z: 18, k: 'ling' + i }); });
  const g = popS(Q.go - 0.04); if (g > 0) bande("Allez, c'est parti !", 540, 1500, 104, { fill: P.jaune, s: g, r: -0.035 + osc(0.008, 8), bord: 'dechire', z: 26, pat: M.rayures('rgba(245,154,27,0.35)', 16, 44, 0.5) });
  const w = popS(Q.go + 0.35); if (w > 0) bande('polokrik.github.io/Clicker', 540, 1668, 54, { fill: P.ink, c: P.blanc, s: w, r: 0.012, z: 18 });
}
