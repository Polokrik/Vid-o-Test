// Le carnet. Style « riso pop » du skill take-one : trois encres seulement (jaune, rose, bleu), chacune sur sa trame inclinée, tirées avec un léger décalage.
// On dessine en taux d'encre : rouge = jaune, vert = rose, bleu = bleu. La fonction presse() change ces taux en points imprimés sur du papier.
// Le film est une journée de 8 s, jouée trois fois avec une autre cabane. tau = heure de la journée : -4,2 marée blanche, 0 cabane finie, 3,8 marée blanche.
// Règle de lecture : le rouge (jaune + rose pleins) est réservé au carnet.
window.FILM = (() => {
  const e = (y, p, b) => `rgb(${Math.round(clamp(y) * 255)},${Math.round(clamp(p) * 255)},${Math.round(clamp(b) * 255)})`;
  const J = e(1, 0, 0), R = e(0, 1, 0), B = e(0, 0, 1), V = e(0, .9, 1), G = e(1, 0, .9), N = e(.9, .9, 1), O = e(0, 0, 0), ROUGE = e(1, 1, 0);
  const HOR = 800, RIV = 1046, SOL = 1290, PX = 500, NX = 690, NY = 1392;
  const bell = k => k <= 0 || k >= 1 ? 0 : Math.sin(Math.PI * k), houle = (t, p, d = 0) => Math.sin(TAU * (t / p + d));
  const flow = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (t < K[i + 1][0]) { const [a, x] = K[i], [b, y] = K[i + 1], d = b - a, m = q => q <= 0 || q >= K.length - 1 ? 0 : (() => { const l = (K[q][1] - K[q - 1][1]) / (K[q][0] - K[q - 1][0]), r = (K[q + 1][1] - K[q][1]) / (K[q + 1][0] - K[q][0]); return l * r <= 0 ? 0 : 2 * l * r / (l + r); })(), s = (t - a) / d, s2 = s * s, s3 = s2 * s; return (2 * s3 - 3 * s2 + 1) * x + (s3 - 2 * s2 + s) * d * m(i) + (3 * s2 - 2 * s3) * y + (s3 - s2) * d * m(i + 1); } return K[K.length - 1][1]; };
  const passes = k => Math.round(k * 8) / 8;                 // la nuit et l'aube s'impriment en huit passages, pas en fondu continu
  const plus = (c, fn) => { c.save(); c.globalCompositeOperation = 'lighter'; fn(); c.restore(); };
  const deg = (c, x0, y0, x1, y1, ...S) => { const g = c.createLinearGradient(x0, y0, x1, y1); S.forEach((s, i) => g.addColorStop(i / (S.length - 1), s)); return g; };
  const trait = (c, P, w, s, cap = 'round') => { c.lineWidth = w; c.strokeStyle = s; c.lineCap = cap; c.lineJoin = 'round'; c.stroke(P); };

  // ---------- la presse ----------
  let pr;
  function presse(ctx, d, jour) {
    const n = W * H;
    if (!pr) {
      const T = [], M = [], pap = new Float32Array(n * 3), ENC = [[244, 197, 26], [240, 80, 140], [33, 96, 168]], PAP = [232, 224, 206];
      [75, 15, 45].forEach((a, k) => { const co = Math.cos(a * Math.PI / 180), si = Math.sin(a * Math.PI / 180), t = new Uint8Array(n), m = new Uint8Array(n); const gros = new Float32Array(136 * 242); for (let y = 0; y < 242; y++) for (let x = 0; x < 136; x++) gros[y * 136 + x] = .86 + .16 * fbm(x / 7, y / 7, 40 + k, 3);
        for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const u = (x * co + y * si) / 10, v = (y * co - x * si) / 10; t[i] = 255 * clamp((Math.cos(TAU * u) + Math.cos(TAU * v)) / 4 + .5 + (h(x >> 1, y >> 1, k + 5) - .5) * .1 + (h(x, y, k + 9) - .5) * .07); const vide = h(x >> 1, y >> 1, k + 70) > .9988 ? .35 : 1; m[i] = 255 * clamp(gros[(y >> 3) * 136 + (x >> 3)] * vide); } T.push(t); M.push(m); });
      for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) { const g = 1 + (h(x, y, 3) - .5) * .035 + (h(x >> 2, y, 4) - .5) * .02 + (h(x >> 5, y >> 5, 8) - .5) * .008 - (h(x >> 1, y >> 1, 6) > .9994 ? .16 : 0); for (let k = 0; k < 3; k++) pap[i * 3 + k] = Math.min(250, PAP[k] * g); }
      const L = new Uint8Array(65536); for (let q = 0; q < 256; q++) { let v = q / 255; const g = v < .035 ? 0 : v > .96 ? 2 : v + .5 * v * (1 - v); for (let t = 0; t < 256; t++) L[q << 8 | t] = 255 * clamp((t / 255 - (1 - g)) / .1 + (g >= 2 ? 1 : 0)); }
      const Mu = ENC.map(k => k.map(v => Float32Array.from({ length: 256 }, (_, a) => 1 - a / 255 * (1 - v / 255)))); pr = { T, M, pap, L, Mu, im: ctx.createImageData(W, H) };
    }
    const { T: [t0, t1, t2], M: [m0, m1, m2], pap, L, Mu: [[a0, a1, a2], [b0, b1, b2], [c0, c1, c2]], im } = pr, o = im.data, D = [[[0, 0], [2, -1], [-2, 2]], [[1, 1], [-2, 1], [1, -2]], [[-1, 0], [1, 2], [2, -1]]][jour].map(([x, y]) => (y * W + x));
    const [d0, d1, d2] = D;
    for (let i = 0, j = 0, q = 0; i < n; i++, j += 4, q += 3) {
      let x = i + d0, y = i + d1, z = i + d2; const co = i % W; if (co < 3 || co > W - 4 || i < 3 * W || i > n - 3 * W) x = y = z = i;
      const A = L[d[x << 2] << 8 | t0[i]] * m0[i] >> 8, P = L[d[(y << 2) + 1] << 8 | t1[i]] * m1[i] >> 8, U = L[d[(z << 2) + 2] << 8 | t2[i]] * m2[i] >> 8;
      o[j] = pap[q] * a0[A] * b0[P] * c0[U]; o[j + 1] = pap[q + 1] * a1[A] * b1[P] * c1[U]; o[j + 2] = pap[q + 2] * a2[A] * b2[P] * c2[U]; o[j + 3] = 255;
    }
    ctx.putImageData(im, 0, 0);
  }

  // ---------- ce que la mer apporte ----------
  function coquille(c, r, v = 0, n = 7, ouv = .98) {         // charnière en (0, r*.8), éventail vers le haut
    const Rr = r * 1.6, y0 = r * .8, P = new Path2D(), pt = (a, q = 1) => [Math.sin(a) * Rr * q, y0 - Math.cos(a) * Rr * q], S = [[R, O, .5], [O, R, .5], [e(0, 0, .85), O, .3], [J, O, .28], [e(0, .45, 0), R, .4]][v % 5];
    P.moveTo(-r * .2, y0); P.lineTo(...pt(-ouv, .97)); for (let i = 0; i < n; i++) { const a = -ouv + 2 * ouv * i / n, b = a + 2 * ouv / n; P.quadraticCurveTo(...pt((a + b) / 2, 1.13), ...pt(b, .97)); } P.lineTo(r * .2, y0); P.closePath();
    c.fillStyle = S[0]; c.fill(new Path2D(`M${-r * .42} ${y0 + r * .12}L${-r * .3} ${y0 - r * .22}L${r * .3} ${y0 - r * .22}L${r * .42} ${y0 + r * .12}Z`)); c.fill(P);
    c.save(); c.clip(P); for (let i = 0; i <= n; i++) { const a = -ouv + 2 * ouv * i / n, q = new Path2D(); q.moveTo(0, y0); q.lineTo(...pt(a, 1.02)); trait(c, q, r * .055, S[1]); }
    plus(c, () => { const g = c.createRadialGradient(0, y0, r * .1, 0, y0, Rr); g.addColorStop(0, e(0, 0, S[2] + .25)); g.addColorStop(.45, e(0, 0, .04)); g.addColorStop(1, e(0, 0, 0)); c.fillStyle = g; c.fillRect(-Rr, -Rr, Rr * 2, Rr * 2.4); });
    for (const q of [.58, .82]) { const w = new Path2D(); for (let i = 0; i <= 24; i++) { const a = -ouv + 2 * ouv * i / 24; w[i ? 'lineTo' : 'moveTo'](...pt(a, q + .018 * Math.cos(i / 24 * n * TAU))); } trait(c, w, r * .025, S[1]); }
    c.restore(); trait(c, P, Math.max(3, r * .05), B);
  }
  function tour(c) { for (let i = 0; i < 6; i++) { const w = 47 - i * 7.2, y = -i * 38, H2 = 44, P = new Path2D(`M${-w} ${y}C${-w - 9} ${y - H2 * .6} ${-w + 2} ${y - H2} ${-w + 9} ${y - H2}L${w - 9} ${y - H2 - 6}C${w + 5} ${y - H2} ${w + 9} ${y - H2 * .5} ${w} ${y - 6}Z`); c.fillStyle = i % 2 ? O : e(0, .8, 0); c.fill(P); c.save(); c.clip(P); for (let k = -3; k < 6; k++) trait(c, new Path2D(`M${k * 20 - 10} ${y + 4}l16 -60`), 4, i % 2 ? R : O); plus(c, () => { c.fillStyle = deg(c, -w, 0, w, 0, e(0, 0, 0), e(0, 0, 0), e(0, 0, .6)); c.fillRect(-60, y - 60, 120, 70); }); c.restore(); trait(c, P, 5, B); } }
  const perle = (c, x, y, r, f = O) => { c.fillStyle = f; c.fill(rond(x, y, r)); plus(c, () => { c.fillStyle = deg(c, x - r, y - r, x + r, y + r, e(0, 0, 0), e(0, 0, .1), e(0, 0, .75)); c.fill(rond(x, y, r)); }); trait(c, rond(x, y, r), 4, B); };
  const arche = c => { for (let i = 0; i <= 12; i++) { const a = Math.PI + Math.PI * i / 12; perle(c, Math.cos(a) * 104, Math.sin(a) * 104, 15); } for (let i = 1; i < 9; i++) for (const s of [-1, 1]) perle(c, s * 104, i * 30, 15); };
  const nautile = c => { c.fillStyle = e(0, .2, 1); c.fill(rond(0, 0, 64)); for (let i = 0; i < 11; i++) { const a = TAU * i / 11; pose(c, Math.cos(a) * 66, Math.sin(a) * 66, a + Math.PI / 2, 1, () => coquille(c, 19, i % 2 ? 0 : 1, 4)); } trait(c, new Path2D('M-52 0H52M0 -52V52'), 9, O); };
  function planche(c, w, l, v, s) {                          // debout, centrée
    const r = alea(s), P = poly([[-w / 2, -l / 2 + r(0, 16)], [-w * .1, -l / 2 + r(-4, 8)], [w / 2, -l / 2 + r(0, 18)], [w / 2 + r(-2, 2), l / 2 - r(0, 6)], [r(-8, 8), l / 2 + r(0, 4)], [-w / 2, l / 2 - r(0, 6)]]), S = [[e(0, 0, .95), O], [O, B], [e(.95, 0, 0), e(.9, 0, .8)], [e(0, .72, 0), O], [e(0, 0, .42), B], [e(.4, 0, 0), B]][v % 6];
    c.fillStyle = S[0]; c.fill(P); c.save(); c.clip(P); for (let i = 0; i < 4; i++) { const x = -w / 2 + w * (i + .6) / 4.2 + r(-3, 3), n = r(-l * .3, l * .3), q = new Path2D(`M${x} ${-l / 2}C${x + r(-5, 5)} ${n - 60} ${x + r(-9, 9)} ${n - 30} ${x} ${n}S${x + r(-5, 5)} ${l * .3} ${x} ${l / 2}`); trait(c, q, r(2, 4), S[1]); } if (l > 150) { const n = r(-l * .3, l * .3); trait(c, rond(0, n, 7, 12), 4, S[1]); } plus(c, () => { c.fillStyle = deg(c, -w / 2, 0, w / 2, 0, e(0, 0, 0), e(0, 0, 0), e(0, 0, .35)); c.fillRect(-w, -l, w * 2, l * 2); }); c.restore(); trait(c, P, 5, B); c.fillStyle = B; for (const y of [-l / 2 + 26, l / 2 - 22]) c.fill(rond(0, y, 4.5));
  }
  function coque(c) { const P = new Path2D('M-352 108C-338 -20 -262 -128 -120 -158C20 -186 190 -172 262 -132C330 -92 346 20 352 108Z'); c.fillStyle = e(0, 0, .92); c.fill(P); c.save(); c.clip(P);
    c.fillStyle = O; c.fillRect(-400, 62, 800, 26); c.fillStyle = J; c.fillRect(-400, 28, 800, 20); for (const y of [-6, -46, -84, -118]) trait(c, new Path2D(`M-380 ${y + 40}C-260 ${y - 14} 240 ${y - 26} 380 ${y + 30}`), 5, O); plus(c, () => { c.fillStyle = deg(c, 0, -170, 0, 110, e(0, 0, 0), e(0, .2, 0), e(0, .8, 0)); c.fillRect(-400, -200, 800, 230); });
    c.restore(); c.fillStyle = V; c.fill(new Path2D('M-268 -96C-160 -196 150 -214 292 -124L300 -140C160 -240 -170 -222 -282 -108Z')); pose(c, 150, -48, -.12, 1, () => { c.fillStyle = O; c.fillRect(-42, -32, 84, 64); trait(c, new Path2D('M-42 -32H42V32H-42Z'), 4, R); for (let i = 0; i < 6; i++) { trait(c, new Path2D(`M${-34 + i * 13} -40v16M${-34 + i * 13} 24v16`), 4, R); } }); trait(c, P, 6, B); }
  const bouee = c => { c.fillStyle = e(0, .2, 1); c.fill(rond(0, 0, 44)); trait(c, rond(0, 0, 62), 40, O, 'butt'); for (let i = 0; i < 4; i++) { const q = new Path2D(); q.arc(0, 0, 62, i * TAU / 4 + .35, i * TAU / 4 + 1.05); trait(c, q, 40, R, 'butt'); } plus(c, () => { const q = new Path2D(); q.arc(0, 0, 56, .2, 2.6); trait(c, q, 14, e(0, 0, .4), 'butt'); }); trait(c, rond(0, 0, 82), 5, B); trait(c, rond(0, 0, 42), 5, B); for (let i = 0; i < 4; i++) { const a = i * TAU / 4 - .05, q = new Path2D(); q.arc(0, 0, 90, a, a + .75); trait(c, q, 5, B); } trait(c, new Path2D('M-40 0H40M0 -40V40'), 8, O); };
  const tuyau = c => { c.fillStyle = e(0, 0, .75); c.fillRect(-25, -170, 50, 210); c.fillStyle = O; c.fillRect(-25, -120, 50, 12); c.fillRect(-25, -40, 50, 12); plus(c, () => { c.fillStyle = deg(c, -25, 0, 25, 0, e(0, 0, 0), e(0, .2, 0), e(0, 1, 1)); c.fillRect(-25, -170, 50, 210); }); c.fillStyle = V; c.fill(poly([[-46, -178], [0, -218], [46, -178]])); trait(c, new Path2D('M-18 -178V-168M18 -178V-168'), 6, B); };
  const filet = c => { c.save(); const P = new Path2D('M-130 0C-90 60 -60 150 -70 200C-20 170 60 120 130 0Z'); c.clip(P); for (let i = -12; i < 14; i++) { trait(c, new Path2D(`M${i * 26} -10l170 260M${i * 26} -10l-170 260`), 4, G); } c.restore(); for (const [x, y] of [[-112, 22], [-84, 84], [-68, 150], [-66, 204], [-4, 164], [56, 112], [102, 50]]) perle(c, x, y, 14, J); };
  const rame = c => { trait(c, new Path2D('M0 60V-190'), 14, O); trait(c, new Path2D('M-8 60V-190M8 60V-190'), 4, B); };
  function parasol(c, w, l, A, Z, mat = 60, n = 7) { const P = new Path2D(), x = i => -w / 2 + w * i / n; P.moveTo(-w / 2, 0); P.bezierCurveTo(-w * .42, -l * .75, -w * .16, -l, 0, -l); P.bezierCurveTo(w * .16, -l, w * .42, -l * .75, w / 2, 0); for (let i = n; i > 0; i--) P.quadraticCurveTo((x(i) + x(i - 1)) / 2, l * .2, x(i - 1), 0); P.closePath();
    trait(c, new Path2D(`M0 0V${mat}`), 12, O); trait(c, new Path2D(`M-7 0V${mat}M7 0V${mat}`), 4, B); c.fillStyle = Z; c.fill(P); c.save(); c.clip(P); for (let i = 0; i < n; i += 2) { const q = new Path2D(), k = v => (v / n - .5) * 2; q.moveTo(0, -l - 4); q.bezierCurveTo(k(i) * w * .3, -l * .92, k(i) * w * .46, -l * .5, x(i), 0); q.lineTo(x(i), l * .3); q.lineTo(x(i + 1), l * .3); q.lineTo(x(i + 1), 0); q.bezierCurveTo(k(i + 1) * w * .46, -l * .5, k(i + 1) * w * .3, -l * .92, 0, -l - 4); c.fillStyle = A; c.fill(q); }
    plus(c, () => { c.fillStyle = deg(c, 0, -l, 0, l * .12, e(0, 0, 0), e(0, 0, .05), e(0, 0, .42)); c.fillRect(-w, -l * 1.2, w * 2, l * 1.6); }); c.restore(); trait(c, P, 6, B); c.fillStyle = B; c.fill(rond(0, -l - 6, 11)); }
  const toileR = (c, w, l, A, n = 5) => { c.fillStyle = O; c.fillRect(-w / 2, -l / 2, w, l); c.fillStyle = A; for (let i = 0; i < n; i += 2) c.fillRect(-w / 2 + w * i / n, -l / 2, w / n, l); plus(c, () => { c.fillStyle = deg(c, -w / 2, 0, w / 2, 0, e(0, 0, .3), e(0, 0, 0), e(0, 0, .0), e(0, 0, .35)); c.fillRect(-w / 2, -l / 2, w, l); }); trait(c, new Path2D(`M${-w / 2} ${-l / 2}h${w}v${l}h${-w}Z`), 5, B); for (const s of [-1, 1]) { trait(c, new Path2D(`M${s * w / 2} ${-l / 2 - 22}V${l / 2}`), 13, B); trait(c, new Path2D(`M${s * w / 2} ${-l / 2 - 20}V${l / 2}`), 5, O); } };
  const serviette = c => { c.fillStyle = O; c.fillRect(-116, -40, 232, 74); c.fillStyle = J; for (let i = 0; i < 3; i++) c.fillRect(-116, -34 + i * 26, 232, 13); for (let i = 0; i < 16; i++) trait(c, new Path2D(`M${-110 + i * 14.6} 34v18`), 4, B); trait(c, new Path2D('M-116 -40h232v74h-232Z'), 5, B); };
  const masque = c => { const P = new Path2D('M-84 -34C-84 -62 -60 -66 0 -66S84 -62 84 -34C84 26 66 52 34 52C16 52 12 26 0 26S-16 52 -34 52C-66 52 -84 26 -84 -34Z'); trait(c, P, 26, B); c.fillStyle = e(0, .1, .9); c.fill(P); trait(c, P, 14, J); trait(c, new Path2D('M-50 -40l-16 26M-28 -44l-30 48'), 8, O); };
  const tuba = c => { const P = new Path2D('M0 60V-150C0 -190 0 -200 10 -214'); trait(c, P, 40, B); trait(c, P, 29, R); trait(c, new Path2D('M0 -120V-196'), 29, O, 'butt'); trait(c, new Path2D('M0 -146V-164'), 29, R, 'butt'); trait(c, new Path2D('M10 -214l2 -6'), 29, O); };
  const fanions = c => { trait(c, new Path2D('M-290 -14C-150 34 150 34 290 -14'), 5, B); for (let i = 0; i < 11; i++) { const k = (i + .5) / 11, x = lerp(-280, 280, k), y = -14 + 36 * 4 * k * (1 - k); pose(c, x, y, (.5 - k) * .3, 1, () => { const P = poly([[-21, 0], [21, 0], [0, 44]]); c.fillStyle = [R, O, J, e(0, 0, .5)][i % 4]; c.fill(P); trait(c, P, 4, B); }); } };
  const seau = c => { const P = poly([[-42, 44], [42, 44], [56, -44], [-56, -44]]); c.fillStyle = J; c.fill(P); c.fillStyle = O; c.fillRect(-52, -10, 104, 16); trait(c, P, 5, B); trait(c, new Path2D('M-54 -42C-50 -110 50 -110 54 -42'), 6, B); trait(c, new Path2D('M20 -50L52 -140'), 12, R); c.fillStyle = R; c.fill(new Path2D('M34 -136l40 14l-2 -52q-30 -16 -44 10Z')); };
  const ballon = c => { c.fillStyle = O; c.fill(rond(0, 0, 58)); c.save(); c.clip(rond(0, 0, 58)); [R, J, e(0, 0, .8)].forEach((f, i) => { c.fillStyle = f; const a = i * TAU / 3 + .4, q = new Path2D(); q.moveTo(-12, -14); q.arc(-12, -14, 100, a, a + TAU / 6); q.closePath(); c.fill(q); }); plus(c, () => { c.fillStyle = deg(c, -40, -40, 50, 50, e(0, 0, 0), e(0, 0, 0), e(0, 0, .6)); c.fillRect(-60, -60, 120, 120); }); c.restore(); c.fillStyle = O; c.fill(rond(-12, -14, 9)); trait(c, rond(0, 0, 58), 5, B); };
  // ce qui se réveille sur la tête, et finira en haut du mât
  const etoile = (c, t) => { const P = [], n = 5; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + TAU * i / 10 + .06 * houle(t, 1.2), r = i % 2 ? 24 : 54; P.push([Math.cos(a) * r, Math.sin(a) * r]); } const p = lisse(P, true, .12); c.fillStyle = R; c.fill(p); trait(c, p, 5, B); c.fillStyle = O; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + TAU * i / 5; for (const r of [14, 27]) c.fill(rond(Math.cos(a) * r, Math.sin(a) * r, 3.6)); } };
  const algue = (c, t) => { for (let i = 0; i < 4; i++) { const P = [], a = -.25 + i * .2; for (let k = 0; k <= 8; k++) { const q = k / 8; P.push([Math.cos(a) * q * (112 - i * 10), Math.sin(a) * q * 100 + q * q * 26 + Math.sin(q * 6 - t * 5 + i) * 12 * q]); } const p = lisse(P, false); trait(c, p, 23 - i * 2, B); trait(c, p, 14 - i, G); } c.fillStyle = G; c.fill(rond(0, 0, 16)); trait(c, rond(0, 0, 16), 5, B); };
  const crabe = (c, t) => { for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) { const b = 6 * Math.sin(t * 16 + i * 2 + s); trait(c, new Path2D(`M${s * 30} ${4 + i * 7}l${s * 26} ${-6 + b}l${s * 9} ${20 - b}`), 7, B); } const w = .15 * Math.sin(t * 9); pose(c, s * 40, -10, s * (.2 + w), 1, () => { trait(c, new Path2D(`M0 0l${s * 18} -22`), 10, B); const P = new Path2D(`M${s * 18} -20C${s * -2} -44 ${s * 12} -66 ${s * 30} -62L${s * 26} -44L${s * 44} -54C${s * 50} -32 ${s * 38} -18 ${s * 18} -20Z`); c.fillStyle = R; c.fill(P); trait(c, P, 5, B); }); } c.fillStyle = R; c.fill(rond(0, 0, 46, 30)); trait(c, rond(0, 0, 46, 30), 5, B); for (const s of [-1, 1]) { trait(c, new Path2D(`M${s * 13} -26v-14`), 5, B); c.fillStyle = O; c.fill(rond(s * 13, -44, 10)); trait(c, rond(s * 13, -44, 10), 4, B); c.fillStyle = B; c.fill(rond(s * 13, -44, 4.5)); } trait(c, new Path2D('M-12 8Q0 18 12 8'), 5, B); };
  const mat = (c, haut = 160) => { trait(c, new Path2D(`M0 30V${-haut}`), 13, B); trait(c, new Path2D(`M0 30V${-haut}`), 5, O); };

  // ---------- trois cabanes, même plan : une porte, une fenêtre ronde, une cheminée, un mât ----------
  // une pièce : [dessin, x, y, angle, échelle, où elle dormait sur la plage (x, y, angle, échelle)]
  const HUTTES = (() => {
    const L = [[], [], []], r = alea(77), place = (n => () => { for (; ;) { n++; const x = 40 + 1000 * h(n, 1, 5), y = 1340 + 430 * h(n, 2, 5); if (!(x > 290 && x < 830 && y < 1490)) return [x, y, r(-2.6, 2.6)]; } })(3);
    const met = (k, f, x, y, a = 0, s = 1, d) => { const [X, Y, A] = d || place(); L[k].push({ f, x, y, a, s, X, Y, A: A ?? 0, S: d?.[3] ?? s }); };
    for (let l = 0, i = 0; l < 4; l++) for (let k = 0; k < 6; k++) { const x = 336 + k * 100 + (l % 2 ? 0 : -8), y = 1246 - l * 94; if (Math.abs(x - PX) < 96 && y > 960 || x > 870) continue; const v = [0, 1, 3, 2, 4][(i++ * 2 + l) % 5]; met(0, c => coquille(c, 58, v, 6), x + r(-5, 5), y, r(-.1, .1)); }
    met(0, arche, PX, 1034, 0, 1, [905, 1640, .9, .6]); met(0, tour, 772, 770, .1, 1, [230, 1420, 1.35]); met(0, c => coquille(c, 262, 0, 9, .82), 590, 730, Math.PI, 1, [170, 1650, .35, .62]); met(0, nautile, 738, 1040, 0, 1, [890, 1420, .4]);
    [330, 386, 640, 696, 752, 808, 846].forEach((x, i) => { const v = [0, 1, 2, 4, 3, 1, 0][i]; met(1, c => planche(c, 60, 384, v, 9 + i), x, 1100, r(-.03, .03), 1, i < 3 ? [90 + i * 70, 1430 + i * 95, 1.2 + i * .3] : undefined); });
    met(1, c => planche(c, 58, 580, 5, 31), 586, 936, Math.PI / 2 + .02, 1, [500, 1700, 1.5]); met(1, c => planche(c, 52, 236, 1, 33), PX - 1, 938, Math.PI / 2 - .05, 1, [980, 1390, .3]); met(1, tuyau, 780, 742, .05, 1, [930, 1520, 1.9]); met(1, coque, 588, 796, -.03, 1, [820, 1650, 2.9, .72]); met(1, filet, 352, 912, 0, 1, [120, 1390, .5, .8]); met(1, bouee, 738, 1064, 0, 1, [240, 1610, .4]);
    met(2, c => toileR(c, 108, 372, e(0, 0, .85)), 350, 1104, .02, 1, [110, 1470, 1.2]); met(2, c => toileR(c, 102, 372, J), 646, 1104, -.01, 1, [960, 1450, -1.1]); met(2, c => toileR(c, 104, 372, R), 750, 1104, .01, 1, [350, 1640, 1.7]); met(2, c => toileR(c, 60, 372, e(0, 0, .85), 3), 834, 1104, -.02, 1, [720, 1730, 1.4]);
    met(2, serviette, PX, 932, 0, 1, [560, 1560, .2]); met(2, tuba, 806, 700, .08, 1, [880, 1560, 1.9]); met(2, c => parasol(c, 460, 176, R, O), 404, 868, -.06, 1, [120, 1640, -2.2, .7]); met(2, c => parasol(c, 460, 176, e(0, 0, .85), O), 776, 862, .06, 1, [940, 1700, 2.3, .7]); met(2, c => parasol(c, 560, 236, J, O), 590, 748, 0, 1, [540, 1840, -.5, .8]);
    met(2, fanions, 588, 922, 0, 1, [620, 1640, .1, .7]); met(2, masque, 742, 1060, 0, 1, [250, 1420, .4]); met(2, seau, 238, 1262, 0, 1, [60, 1400, 2]); met(2, ballon, 936, 1252, 0, 1, [1010, 1560, 1]);
    for (const l of L) { const n = l.length; l.forEach((p, i) => { p.gros = p.S < .9; p.t = -1.75 + 1.375 * Math.round(11 * (i / (n - 1)) ** .9) / 11; }); }
    return L;
  })();
  const BOUT = [etoile, algue, crabe], CHEM = [[790, 548], [789, 520], [828, 478]], TOP = [510, 566, 502], MAT = [[590, 354], [598, 372], [590, 344]];

  // ---------- le décor ----------
  const bord = x => RIV + 12 * Math.sin(x / 150) + 7 * Math.sin(x / 61 + 1);
  function ciel(c, j, t) {
    c.fillStyle = [deg(c, 0, 0, 0, HOR, e(1, 0, 0), e(.8, 0, 0), e(.38, 0, 0)), deg(c, 0, 0, 0, HOR, e(0, .82, 0), e(0, .5, 0), e(.1, .16, 0)), deg(c, 0, 0, 0, HOR, e(0, 0, .74), e(0, 0, .4), e(.06, 0, .1))][j]; c.fillRect(0, 0, W, HOR + 4);
    const Y = 1190 - 600 * eo(seg(t, -3.7, -1.6)) + 640 * io(seg(t, .5, 1.9)), X = 590, Rr = 318;
    c.save(); c.beginPath(); c.rect(0, 0, W, HOR + 4); c.clip();
    for (let i = 0; i < 24; i++) { const a = TAU * i / 24 + t * .035, q = new Path2D(); q.moveTo(X + Math.cos(a) * 330, Y + Math.sin(a) * 330); q.lineTo(X + Math.cos(a - .05) * 1500, Y + Math.sin(a - .05) * 1500); q.lineTo(X + Math.cos(a + .08) * 1500, Y + Math.sin(a + .08) * 1500); q.closePath(); if (j === 0) { c.fillStyle = e(.42, 0, 0); c.fill(q); } }
    c.fillStyle = [deg(c, 0, Y - Rr, 0, Y + Rr, O, O, e(.75, 0, 0)), deg(c, 0, Y - Rr, 0, Y + Rr, J, J, e(.5, 0, 0)), deg(c, 0, Y - Rr, 0, Y + Rr, R, e(0, .9, 0), e(0, .35, 0))][j]; c.fill(rond(X, Y, Rr)); if (j === 0) trait(c, rond(X, Y, Rr), 7, J);
    if (j) for (const [x, y, s, v] of [[150, 330, 1, 14], [930, 230, .8, 9], [985, 610, 1.15, 18], [90, 640, .7, 12]]) pose(c, x + t * v, y, 0, s, () => { const P = new Path2D('M-130 30C-160 30 -160 -14 -122 -16C-118 -56 -62 -70 -40 -40C-20 -86 58 -82 66 -34C112 -44 150 -6 128 30Z'); c.fillStyle = O; c.fill(P); plus(c, () => { c.fillStyle = deg(c, 0, -60, 0, 34, e(0, 0, 0), e(0, 0, 0), e(0, 0, .3)); c.fill(P); }); });
    c.restore(); return Y;
  }
  function mer(c, j, t) {
    c.fillStyle = deg(c, 0, HOR, 0, RIV + 20, e(0, 0, .95), e(0, 0, .8), e(0, 0, .45)); c.fillRect(0, HOR, W, RIV - HOR + 30);
    for (let i = 0; i < 46; i++) { const k = h(i, 3), y = HOR + 14 + k * k * 205, x = (h(i, 4) * 1200 + t * (10 + 26 * k) + 2400) % 1200 - 60, l = 22 + 62 * k; trait(c, new Path2D(`M${x} ${y}q${l / 2} ${-9 * k - 3} ${l} 0`), 3 + 4 * k, i % 3 ? O : [J, J, R][j]); }
  }
  function sable(c, t) {
    const P = new Path2D(), m = 10 * houle(t, 2.7) + 4 * houle(t, 1.6); P.moveTo(-20, H + 20); for (let x = -20; x <= W + 20; x += 20) P.lineTo(x, bord(x) + m); P.lineTo(W + 20, H + 20); P.closePath();
    c.save(); c.translate(0, -16); c.fillStyle = O; c.fill(P); c.restore(); c.fillStyle = deg(c, 0, RIV, 0, H, e(.2, .05, 0), e(.42, .12, 0), e(.55, .2, 0), e(.8, .3, 0)); c.fill(P);
    c.save(); c.clip(P); for (let i = 0; i < 26; i++) { const y = 1130 + i * i * .9 + i * 10, x = h(i, 8) * 900 - 60, l = 120 + 260 * h(i, 9); trait(c, new Path2D(`M${x} ${y}q${l / 4} -12 ${l / 2} 0t${l / 2} 0`), 4, e(0, .55, 0)); } for (let i = 0; i < 90; i++) { c.fillStyle = i % 3 ? e(0, 0, .9) : O; c.fill(rond(h(i, 11) * W, 1120 + 790 * h(i, 12), 2 + 3 * h(i, 13))); } c.restore();
  }

  // ---------- la marée ----------
  const Yv = t => lerp(1010, 120, sm(seg(t, 1.85, 3.0))), haut = (x, t) => Yv(t) + 250 * ((x - 640) / 640) ** 2 * seg(t, 1.9, 2.8) + 16 * Math.sin(x / 74 + t * 5) + 9 * Math.sin(x / 31 - t * 7);
  function vague(c, t) {
    const ligne = (q, f = 1) => { const P = new Path2D(); for (let x = -40; x <= W + 40; x += 20) P[x > -40 ? 'lineTo' : 'moveTo'](x, lerp(haut(x, t), bord(x) - 10, q) + f * 26 * Math.sin(x / 210 + q * 5 + t * 1.4)); return P; }, P = ligne(0, 0); for (let x = W + 40; x >= -40; x -= 20) P.lineTo(x, bord(x) - 6); P.closePath(); c.fillStyle = deg(c, 0, Yv(t), 0, RIV, e(0, 0, .34), e(0, 0, .6), e(0, 0, .9)); c.fill(P); c.save(); c.clip(P);
    for (let i = 1; i < 9; i++) { const q = i / 9, d = 1 - .4 * q; trait(c, ligne(q), 13 * d, i % 2 ? O : B); } c.restore();
    const g = .35 + .65 * seg(t, 1.9, 2.8), B1 = []; for (let i = 0; i < 19; i++) { const x = -40 + i * 64; B1.push([x + 10 * Math.sin(t * 6 + i), haut(x, t) + 8 * Math.sin(t * 8 + i * 2), (34 + 30 * h(i, 21)) * g]); } mousse(c, B1, 14); mousse(c, B1.map(([x, , q], i) => [x + 20, bord(x) - 4 + 6 * Math.sin(t * 7 + i), (30 + q * .25) * g]), 9);
    return P;
  }
  function mousse(c, L, d) { c.fillStyle = e(0, 0, .85); for (const [x, y, r] of L) c.fill(rond(x + 2, y + d, r)); c.fillStyle = O; for (const [x, y, r] of L) c.fill(rond(x, y, r)); for (const [x, y, r] of L) { const q = new Path2D(); q.arc(x, y, r * .62, .5, 2.2); trait(c, q, 5, e(0, 0, .55)); } }
  // front d'écume : tombe de la crête, couvre tout, puis se retire jusqu'à la rive ; au-dessus, le papier est nu et l'encre revient point par point
  const front = t => t > 2.9 ? lerp(60, 2140, seg(t, 2.95, 3.42) ** 1.7) : lerp(2140, RIV, io(seg(t, -4.05, -2.95)));
  function ecume(c, t) {
    const Y = front(t), nu = t > 0 ? 1 : 1 - passes(sm(seg(t, -3.75, -2.95))), g = t > 0 ? 1 : 1 - .75 * seg(t, -3.5, -2.9), f = t > 0 ? 1 : 1 - seg(t, -2.98, -2.8); if (f <= 0) return;
    c.save(); c.globalAlpha = nu; c.fillStyle = O; c.beginPath(); c.moveTo(-10, -10); for (let x = -10; x <= W + 10; x += 30) c.lineTo(x, Y + 40 * Math.sin(x / 170 + 1) * g); c.lineTo(W + 10, -10); c.fill(); c.restore();
    const L = []; for (let i = 0; i < 17; i++) { const x = -30 + i * 72; L.push([x + 14 * Math.sin(t * 5 + i * 1.7), Y + 40 * Math.sin(x / 170 + 1) * g + 16 * Math.sin(t * 6 + i * 2.3), (62 + 54 * h(i, 31)) * g * f]); } mousse(c, L, 22 * g);
    const v = t > 0 ? t - 3 : t + 5; plus(c, () => { for (let i = 0; i < 46; i++) { const a = 1.7 * h(i, 41), k = seg(v, a * .5, a * .5 + .75); if (k <= 0 || k >= 1) continue; const x = 60 + 960 * h(i, 42), y = 160 + 1600 * h(i, 43) + (t > 0 ? 60 : -90) * k; if (y > Y - 90) continue; const r = (12 + 40 * h(i, 44)) * (.5 + .5 * k), q = new Path2D(); q.arc(x, y, r, .3 + i, 3.1 + i); trait(c, q, 6 * bell(k), e(0, 0, .85 * nu)); } });
  }

  // ---------- le carnet ----------
  // k : ouverture (0 fermé, 1 ouvert) ; a plat : 1 couché sur le sable, 0 face à nous
  function carnet(c, x, y, s, k, plat, rot) {
    if (plat > .75) plus(c, () => { c.fillStyle = e(0, 0, 2 * (plat - .75)); c.fill(poly([[x - 92 * s, y + 6], [x + 64 * s, y - 34 * s], [x + 118 * s, y + 22 * s], [x - 34 * s, y + 74 * s]])); });
    c.save(); c.translate(x, y); c.transform(1, 0, -.35 * plat, 1 - .4 * plat, 0, 0); c.rotate(rot); c.scale(s, s); const w = 64, l = 84;
    if (k < .05) { c.fillStyle = B; c.fill(new Path2D(`M${-w + 6} ${-l + 10}h${2 * w + 6}v${2 * l + 4}h${-2 * w - 6}Z`)); c.fillStyle = O; c.fillRect(-w + 8, -l + 10, 2 * w, 2 * l); for (let i = 0; i < 3; i++) trait(c, new Path2D(`M${-w + 10} ${l + 3 + i * 3}h${2 * w - 6}`), 1.5, B); c.fillStyle = ROUGE; c.beginPath(); c.roundRect(-w, -l, 2 * w, 2 * l, 9); c.fill(); c.fillStyle = e(1, 1, .55); c.fillRect(-w + 3, -l, 17, 2 * l); c.fillStyle = O; c.beginPath(); c.roundRect(-30, -56, 66, 46, 5); c.fill(); trait(c, new Path2D('M-20 -40q6 -9 12 0t12 0t12 0M-20 -24h32'), 4, B); trait(c, new Path2D(`M47 ${-l}V${l}`), 9, B); trait(c, new Path2D(`M${-w} ${-l}h${2 * w}v${2 * l}h${-2 * w}Z`), 4, B); }
    else { const a = w * 1.62 * k, d = 20 * k; for (const q of [-1, 1]) { const P = poly([[0, -l * .78], [q * a, -l * .78 - d], [q * a, l * .78 - d], [0, l * .78]]); c.fillStyle = B; c.fill(poly([[0, -l * .78 - 15], [q * (a - 6), -l * .78 - d - 15], [q * (a - 6), 0], [0, 0]])); c.fillStyle = O; c.fill(poly([[0, -l * .78 - 11], [q * (a - 10), -l * .78 - d - 11], [q * (a - 10), 0], [0, 0]])); c.fillStyle = ROUGE; c.fill(P); trait(c, P, 5, B); } c.fillStyle = e(1, 1, .55); c.fillRect(-9, -l * .78, 18, l * 1.56); c.fillStyle = O; c.fill(poly([[26 * k, -50 - 5 * k], [80 * k, -50 - 16 * k], [80 * k, -8 - 16 * k], [26 * k, -8 - 5 * k]])); trait(c, new Path2D(`M${34 * k} ${-34 - 6 * k}L${70 * k} ${-34 - 13 * k}M${34 * k} ${-20 - 6 * k}L${60 * k} ${-20 - 11 * k}`), 4, B); }
    c.restore();
  }
  const GENOUX = [PX + 4, SOL - 74];
  function ouCarnet(t) {                                      // [x, y, échelle, ouverture, à plat, rotation]
    if (t > 2.95 || t < -2.55) { const v = t > 0 ? t - 2.95 : t + 5.05, k = sm(seg(v, .12, .55)) * (1 - io(seg(v, 1.12, 1.85))); return [lerp(NX, 540, k), lerp(NY, 860, k) + 16 * k * houle(v, .8), lerp(1, 2.15, k), 0, 1 - k, -.22 + k * (.12 + .14 * houle(v, 1.5, .2))]; }
    if (t < -2.25 || t > .95 && t < 1.3) { const k = t < 0 ? sm(seg(t, -2.55, -2.25)) : 1 - sm(seg(t, .95, 1.3)); return [lerp(NX, GENOUX[0], k), lerp(NY, GENOUX[1], k) - 60 * bell(k), lerp(1, .92, k), 0, 1 - k, -.22 * (1 - k)]; }
    if (t <= .95) { const k = t < 0 ? eo(seg(t, -2.25, -1.98)) : 1 - sm(seg(t, .72, .95)); return [GENOUX[0], GENOUX[1] + 2 * houle(t, 2.6), .92, k, 0, 0]; }
    return [NX, NY, 1, 0, 1, -.22];
  }

  // ---------- la personne ----------
  const ik = (a, b, l1, l2, s) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.min(Math.hypot(dx, dy) || 1, l1 + l2 - .5), an = Math.atan2(dy, dx), k = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)); return [[a[0] + Math.cos(an + s * k) * l1, a[1] + Math.sin(an + s * k) * l1], [a[0] + Math.cos(an) * d, a[1] + Math.sin(an) * d]]; };
  const JEU = {
    couche: [[-2.98, 1], [-2.7, 0]],                         // 1 allongé, 0 assis
    tete: [[-3, 0], [-2.7, -6], [-2.5, 7], [-2.3, 10], [-2, 4], [-1.6, -5], [-1.1, 5], [-.6, -5], [-.1, 2], [.4, 5], [.8, 2], [1.15, 9], [1.45, 7], [1.7, -5], [1.95, 6], [2.2, 17], [2.6, 19]],
    tourne: [[-2.85, 0], [-2.68, -.9], [-2.56, -.8], [-2.42, .95], [-2.2, .8], [-2, .1], [-1.7, -.4], [-1.3, .7], [-.9, -.5], [-.5, .6], [-.15, .1], [.25, -.05], [.6, .1], [1, .8], [1.5, .75], [1.8, 0], [2.2, .25]],
    leve: [[-2.7, 0], [-2.2, .5], [-1.95, .6], [-1.6, -.7], [-1.1, -.9], [-.5, -1], [-.1, -.3], [.1, .7], [.6, .7], [.9, .3], [1.2, .7], [1.5, .5], [1.75, -.6], [2.1, .5]],
    penche: [[-2.6, 0], [-2.42, 9], [-2.2, 1], [-1.6, -3], [-1, 3], [-.4, -2], [.4, 1], [.95, 2], [1.2, 11], [1.55, 8], [1.8, -3], [2.2, -9]],
  };
  function personne(c, t, j) {
    const co = clamp(flow(t, JEU.couche)), dort = seg(t, 1.95, 2.15), souffle = houle(t, 2.4), a = (lerp(flow(t, JEU.penche) + 1.2 * houle(t, 3.7), -84, co)) * Math.PI / 180, hip = [lerp(PX, PX + 66, co), SOL - lerp(16, 22, co)], T = 160 + 2 * souffle;
    const loc = (x, y) => [hip[0] + x * Math.cos(a) - y * Math.sin(a), hip[1] + x * Math.sin(a) + y * Math.cos(a)], cou = loc(0, -T), book = ouCarnet(t), tient = t > -2.55 && t < 1.3;
    plus(c, () => { c.fillStyle = e(0, 0, .34); c.fill(rond(lerp(PX + 10, PX - 10, co), SOL + 20, lerp(150, 230, co), 26)); });
    for (const s of [-1, 1]) { const H0 = [hip[0] + s * 24 * (1 - co), hip[1] - (co ? 10 * s * co : 0)], F = [lerp(PX + s * 84, PX + 252, co), lerp(SOL + 26, SOL - 6 + s * 12, co)], [K, Z] = ik(H0, F, 98, 100, s > 0 ? -1 : lerp(1, -1, co) > 0 ? 1 : -1), P = new Path2D(`M${H0}L${K}L${Z}`); trait(c, P, 46, O); trait(c, P, 38, B); c.fillStyle = O; const f = rond(Z[0] + lerp(s * 15, 8, co), Z[1] + 4, lerp(31, 17, co), lerp(17, 27, co)); c.fill(f); trait(c, f, 5, B); }
    c.save(); c.translate(...hip); c.rotate(a); const tr = new Path2D(`M-56 12C-62 -50 -56 -110 -46 ${-T + 8}Q0 ${-T - 16} 46 ${-T + 8}C56 -110 62 -50 56 12Z`); c.fillStyle = O; c.fill(tr); c.save(); c.clip(tr); for (let i = 0; i < 7; i++) trait(c, new Path2D(`M-70 ${-T + 24 + i * 22}Q0 ${-T + 36 + i * 22} 70 ${-T + 24 + i * 22}`), 9, B); c.restore(); trait(c, tr, 5, B); c.restore();
    // la tête suit le buste avec un retard ; le regard part avant elle
    const pt = .42 * flow(t - .11, JEU.penche), ang = a * lerp(.55, 1, co) + (flow(t, JEU.tete) - pt + 1.5 * houle(t, 4.3)) * Math.PI / 180, yw = flow(t, JEU.tourne) * (1 - co), lv = flow(t, JEU.leve) * (1 - co), yo = flow(t + .1, JEU.tourne) * (1 - co), lo = flow(t + .1, JEU.leve) * (1 - co);
    const cli = Math.max(...[-2.72, -2.5, -2.12, -1.45, -.75, .12, .95, 1.42].map(b => t < b ? 0 : t < b + .1 ? (t - b) / .1 : t < b + .14 ? 1 : 1 - clamp((t - b - .14) / .19))), lid = Math.max(cli, co > .5 ? 1 : 0, dort, t > 1.62 && t < 1.95 ? .9 : 0), baille = bell(seg(t, 1.6, 2.0));
    c.save(); c.translate(...cou); c.rotate(ang); c.translate(0, -56); const r = 60;
    c.fillStyle = B; c.fill(new Path2D('M-70 -8C-74 40 -72 62 -58 70C-30 76 30 76 58 70C72 62 74 40 70 -8C64 -80 -64 -80 -70 -8Z')); c.fillStyle = O; c.fill(rond(yw * 4, 4, r - 5, r - 1));
    const ex = yw * 17, ey = lv * 9; plus(c, () => { c.fillStyle = e(0, .7, 0); for (const s of [-1, 1]) c.fill(rond(ex + s * 33, 25 + ey, 13, 10)); });
    for (const s of [-1, 1]) { const x = ex + s * 21, y = 5 + ey; if (lid > .75) trait(c, new Path2D(`M${x - 9} ${y}q9 ${co > .5 || dort > .5 ? 8 : 5} 18 0`), 5, N); else { c.fillStyle = N; c.fill(rond(x + yo * 3, y + lo * 2, 7.5, 11 * (1 - lid))); } }
    if (baille > .05) { c.fillStyle = V; c.fill(rond(ex, 36 + ey, 11, 16 * baille)); } else trait(c, new Path2D(co > .5 || dort > .5 ? `M${ex - 5} 32q5 5 10 0` : t > -2.75 && t < -2.45 ? `M${ex - 8} 33q8 -6 16 0` : `M${ex - 12} ${29 + ey}q12 13 24 0`), 5, N);
    c.fillStyle = B; c.fill(new Path2D(`M-62 -8C-50 -40 50 -40 62 -8C40 -22 ${ex * .8 + 10} -14 ${ex * .8} -26C${ex * .8 - 14} -14 -40 -20 -62 -8Z`));
    c.fillStyle = J; const bo = new Path2D('M-66 -22C-66 -92 66 -92 66 -22Z'); c.fill(bo); trait(c, bo, 5, B); c.beginPath(); c.roundRect(-72, -38, 144, 27, 13); c.fillStyle = J; c.fill(); c.lineWidth = 5; c.strokeStyle = B; c.stroke(); for (let i = -5; i < 6; i++) trait(c, new Path2D(`M${i * 12} -32v14`), 4, B); c.fillStyle = O; const pom = rond(-yw * 5, -80, 19); c.fill(pom); trait(c, pom, 5, B);
    if (t < -2.52) pose(c, -8, -70, .12, .8, () => BOUT[j](c, t)); c.restore();
    // le carnet passe devant les genoux, derrière les mains
    if (tient) carnet(c, ...book);
    const manche = (S, M, s) => { const [K, Z] = ik(S, M, 78, 76, s), P = new Path2D(`M${S}L${K}L${Z}`); trait(c, P, 39, B); trait(c, P, 30, O); c.save(); c.setLineDash([9, 13]); trait(c, P, 30, B, 'butt'); c.restore(); c.fillStyle = O; const m = rond(Z[0], Z[1], 17); c.fill(m); trait(c, m, 5, B); return Z; };
    const Sg = loc(-46, -T + 20), Sd = loc(46, -T + 20), repos = [[PX - 74, SOL - 66], [PX + 76, SOL - 66]];
    const mix2 = (p, q, k) => [lerp(p[0], q[0], k), lerp(p[1], q[1], k)];
    // main de droite : prend le carnet, le tient, le pose, le tapote
    let D2 = repos[1], G2 = repos[0]; const lisD = [book[0] + 72 * (.4 + .6 * book[3]), book[1] + 46], lisG = [book[0] - 72 * (.4 + .6 * book[3]), book[1] + 46];
    if (t > -2.72 && t < -2.5) D2 = mix2(repos[1], [NX - 20, NY - 30], sm(seg(t, -2.72, -2.53))); else if (t >= -2.5 && t < .95) D2 = book[3] > 0 || t > -2.25 ? lisD : [book[0], book[1] + 6]; else if (t >= .95 && t < 1.3) D2 = [book[0], book[1] + 6]; else if (t >= 1.3 && t < 1.62) D2 = [NX - 26, NY - 26 - 24 * Math.abs(Math.sin((t - 1.3) / .32 * TAU))]; else if (t >= 1.62) D2 = mix2([NX - 26, NY - 26], [PX + 62, SOL - 72], io(seg(t, 1.62, 1.98)));
    // main de gauche : crayon. Elle dessine, puis bat la mesure pour chaque pièce qui arrive
    const ecrit = [book[0] - 42 + 26 * Math.sin(t * 9) + 8 * Math.sin(t * 23), book[1] - 78 + 7 * Math.sin(t * 17)], bat = [PX - 116 + 22 * houle(t, 1), SOL - 268 - 34 * Math.abs(houle(t, .5))]; let crayon = false, coude = 1;
    // le bras monte par le côté, tendu au passage : le coude change de sens sans saut et ne croise jamais le visage
    const tourneBras = k => { const po = p => [Math.atan2(p[1] - Sg[1], p[0] - Sg[0]), Math.hypot(p[0] - Sg[0], p[1] - Sg[1])], [a0, r0] = po(lisG), [a1, r1] = po(bat), A = lerp(a0, a1 < 0 ? a1 + TAU : a1, k), Q = lerp(r0, r1, k) + 70 * bell(k); coude = A > Math.PI ? -1 : 1; return [Sg[0] + Math.cos(A) * Q, Sg[1] + Math.sin(A) * Q]; };
    if (t > -2.75 && t < -2.5) G2 = mix2(repos[0], [cou[0] - 78, cou[1] - 78 + 9 * Math.sin(t * 40)], bell(seg(t, -2.75, -2.45)) ** .5); else if (t >= -2.25 && t < .8) { crayon = t > -1.95; G2 = t < -1.95 ? mix2(repos[0], lisG, sm(seg(t, -2.25, -1.95))) : t < -.05 ? tourneBras(sm(seg(t, -1.95, -1.72)) * (1 - sm(seg(t, -.3, -.05)))) : mix2(lisG, ecrit, sm(seg(t, -.05, .1)) * (1 - sm(seg(t, .6, .8)))); } else if (t >= .8 && t < 1.05) G2 = mix2(lisG, repos[0], sm(seg(t, .8, 1.05))); else if (t > 1.6 && t < 2) G2 = mix2(repos[0], [cou[0] - 20, cou[1] - 26], bell(seg(t, 1.6, 2)) ** .6);
    if (co > 0) { G2 = mix2(G2, loc(-96, -T - 6), co); D2 = mix2(D2, loc(30, -30), co); }
    G2 = manche(Sg, G2, co > .5 ? -1 : coude); if (crayon) { const k = seg(t, -.1, .1), A = lerp(-2.2, 1.9, k), x = Math.cos(A), y = Math.sin(A), P = new Path2D(`M${G2[0] - x * 18} ${G2[1] - y * 18}l${x * 62} ${y * 62}`); trait(c, P, 17, B); trait(c, P, 9, J); c.fillStyle = O; c.fill(rond(G2[0], G2[1], 14)); } manche(Sd, D2, co > .5 ? 1 : -1);
  }

  // ---------- le plan sort du carnet ----------
  const PLAN = [['M500 1150C470 1070 380 1130 330 1215C312 1250 305 1270 305 1290V905H862V1290', 1650, 0], ['M262 918L590 520L918 918Z', 1740, .12], ['M405 1290V1034A95 95 0 0 1 595 1034V1290', 760, .2], ['M676 1050a62 62 0 1 0 124 0a62 62 0 1 0 -124 0M738 988V1112M676 1050H800', 640, .28], ['M752 712V566H806V778', 420, .34], ['M590 520V372L668 402L590 432', 330, .4], ['M780 540C750 500 820 480 786 440C764 412 800 392 812 372', 220, .46]].map(([d, l, a]) => [new Path2D(d), l, a]);
  function plan(c, t) { const f = 1 - seg(t, -.75, -.35); if (t < -2.1 || f <= 0) return; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; for (const [P, l, a] of PLAN) { const k = io(seg(t, -2.08 + a * .5, -1.82 + a * .7)); if (k <= 0) continue; c.setLineDash([l * k, l * 2]); for (const [w, s] of [[24 * f, O], [9 * f, B]]) { c.lineWidth = w; c.strokeStyle = s; c.stroke(P); } } c.restore(); }

  function hutte(c, j, t) {
    const L = HUTTES[j], k = eo(seg(t, -1.8, -.8)); if (t > -1.75) { c.fillStyle = V; c.fillRect(312, SOL - 384 * k, 544, 384 * k); }
    const vol = [], fini = []; for (const p of L) { const q = seg(t, p.t - .42, p.t); (q >= 1 ? fini : vol).push([p, q]); }
    if (t > -.9) pose(c, MAT[j][0], TOP[j] + 8, 0, 1, () => j === 1 ? rame(c) : mat(c, 160 * eo(seg(t, -.9, -.7))));
    for (const [p] of fini) { const s = seg(t, p.t, p.t + .22), q = 1 - (p.gros ? .06 : .15) * bell(s); pose(c, p.x, p.y + (1 - q) * 30, p.a, p.s, () => { const v = Math.abs(Math.sin(p.a)) > .7; c.scale(v ? q : 2 - q, v ? 2 - q : q); p.f(c, t); }); }
    // couché sur le sable, ou en l'air
    for (const [p, q] of vol.sort((a, b) => a[1] - b[1] || a[0].Y - b[0].Y)) { const g = Math.min(110, 60 * p.S + 20); if (q < .5) plus(c, () => { c.fillStyle = e(0, 0, .35 * (1 - q * 2)); c.fill(rond(p.X + 10, p.Y + 26, g, g * .3)); }); const K = sm(q), pr2 = q <= 0 ? Math.max(0, seg(t, p.t - .6, p.t - .42)) : 1; pose(c, lerp(p.X, p.x, K) + (q <= 0 ? 5 * Math.sin(t * 60) * bell(pr2) : 0), lerp(p.Y, p.y, K) - 250 * bell(q), lerp(p.A, p.a, K), lerp(p.S, p.s, K), () => p.f(c, t), lerp(p.S, p.s, K) * (q <= 0 ? .86 : 1)); }
    // de la fumée, seulement une fois la cheminée posée
    for (let i = 0; i < 6; i++) { const f = (t / 2.4 + i / 6 + 10) % 1; if (t - f * 2.4 < -.3) continue; const x = CHEM[j][0] + 46 * f + 14 * Math.sin(f * 7 + i), y = CHEM[j][1] - 14 - 200 * f, r = (13 + 30 * f) * (1 - f ** 4); c.fillStyle = O; c.fill(rond(x, y, r)); trait(c, rond(x, y, r), 5, B); plus(c, () => { c.fillStyle = e(0, 0, .3); c.fill(rond(x + r * .2, y + r * .3, r * .6)); }); }
  }
  function bout(c, j, t) {                                    // tombe de la tête, attend sur le sable, saute au bout du mât
    if (t < -2.52) return; const a = seg(t, -2.52, -2.22), b = seg(t, -.66, -.25), X = PX - 176, Y = SOL + 44; let x = lerp(PX - 14, X, a), y = lerp(1000, Y, a * a) - 70 * bell(a), r = -1.4 * a, s = .8;
    if (b > 0) { const K = sm(b); x = lerp(X, MAT[j][0], K); y = lerp(Y, MAT[j][1], K) - 120 * bell(b); r = lerp(-1.4, 0, K) + TAU * K * (j === 2 ? 0 : 1); s = 1; } if (j === 2 && b <= 0) r *= 1 - a;
    if (a >= 1 && b <= 0) { plus(c, () => { c.fillStyle = e(0, 0, .35); c.fill(rond(X, Y + 24, 52, 14)); }); if (j === 2) y -= 5 * Math.abs(Math.sin(t * 8)); } const sq = 1 - .25 * bell(seg(t, -.25, 0)) - .25 * bell(seg(t, -2.22, -2.05)); pose(c, x, y, r + (b >= 1 ? .06 * houle(t, 1.4) : 0), s * (2 - sq), () => BOUT[j](c, t), s * sq);
  }

  let pl;
  function draw(ctx, T) {
    pl = pl || (() => { const k = document.createElement('canvas'); k.width = W; k.height = H; return k.getContext('2d', { willReadFrequently: true }); })(); const c = pl; c.reset(); c.fillStyle = O; c.fillRect(0, 0, W, H);
    const u = ((T % 24) + 24) % 24, cy = Math.floor(u / 8 + 1e-9), v = u - cy * 8, t = v < 3.8 ? v : v - 8, j = v < 3.8 ? cy : (cy + 1) % 3, nuit = passes(sm(seg(t, .95, 1.95)));
    if (!(t > 3.45 || t < -4.05)) {
      ciel(c, j, t); let crete = null;
      if (nuit > 0) { c.save(); c.globalAlpha = nuit; c.fillStyle = deg(c, 0, 0, 0, HOR, e(0, 1, 1), e(0, .8, 1), e(0, .35, .85)); c.fillRect(0, 0, W, HOR + 4); c.restore(); }
      mer(c, j, t); sable(c, t); if (nuit > 0) { c.save(); c.globalAlpha = nuit * .88; c.fillStyle = deg(c, 0, RIV - 30, 0, H, e(0, .1, .5), e(0, .3, .72), e(0, .7, .95)); c.fillRect(0, HOR + 4, W, H); c.restore(); } if (t > 1.85) crete = vague(c, t);
      const mouille = t < 0 ? 1 - passes(seg(t, -3, -1.9)) : 0; if (mouille > 0) plus(c, () => { c.fillStyle = deg(c, 0, RIV, 0, 1750, e(0, 0, .45 * mouille), e(0, 0, .22 * mouille), e(0, 0, 0)); c.fillRect(0, RIV + 26, W, 720); });
      if (t > -1.7) plus(c, () => { c.fillStyle = e(0, 0, .32 * seg(t, -1.7, -.6)); c.fill(poly([[300, SOL - 2], [864, SOL - 2], [1010, SOL + 78], [420, SOL + 78]])); });
      if (t < 0) plan(c, t); hutte(c, j, t); if (t >= -2.52) bout(c, j, t);
      if (nuit > 0) { c.save(); if (crete) { const z = new Path2D(); z.rect(-60, -60, W + 120, H + 120); z.addPath(crete); c.clip(z, 'evenodd'); } c.fillStyle = O; for (let i = 0; i < 60; i++) { const x = W * h(i, 51), y = 700 * h(i, 52), r = (2 + 5 * h(i, 53)) * nuit * (.75 + .25 * Math.sin(t * 5 + i)); if (x > 250 && x < 930 && y > 330) continue; c.fill(poly([[x, y - r * 2], [x + r * .5, y - r * .5], [x + r * 2, y], [x + r * .5, y + r * .5], [x, y + r * 2], [x - r * .5, y + r * .5], [x - r * 2, y], [x - r * .5, y - r * .5]])); } const my = lerp(900, 250, eo(seg(t, 1, 2))); if (my < 620) { c.fill(rond(210, my, 84)); plus(c, () => { c.fillStyle = deg(c, 150, my - 60, 280, my + 70, e(0, 0, 0), e(0, 0, .08), e(0, 0, .6)); c.fill(rond(210, my, 84)); c.fillStyle = e(0, 0, .28); for (const [x, y, r] of [[-26, -18, 17], [22, 14, 23], [-14, 38, 11], [30, -34, 9]]) c.fill(rond(210 + x, my + y, r)); }); } c.restore(); }
      const feu = seg(t, 1.15, 1.35) * (1 - seg(t, 2.35, 2.42)); if (feu > 0) { const g = c.createRadialGradient(PX, 1060, 10, PX, 1060, 270); g.addColorStop(0, e(feu, 0, 0)); g.addColorStop(1, e(.3 * feu, 0, .7)); c.fillStyle = g; const P = new Path2D(`M${PX - 88} ${SOL}V1034A88 88 0 0 1 ${PX + 88} 1034V${SOL}Z`); c.globalAlpha = feu; c.fill(P); c.save(); c.translate(...[[738, 1040], [738, 1064], [742, 1060]][j]); c.fillStyle = J; if (j === 2) c.fill(new Path2D('M-76 -34C-76 -56 -58 -58 0 -58S76 -56 76 -34C76 20 62 44 34 44C18 44 14 18 0 18S-18 44 -34 44C-62 44 -76 20 -76 -34Z')); else { c.fill(rond(0, 0, j ? 40 : 50)); trait(c, new Path2D(j ? 'M-38 0H38M0 -38V38' : 'M-48 0H48M0 -48V48'), 8, B); } c.restore(); plus(c, () => { c.fillStyle = e(.6 * feu, 0, 0); c.fill(poly([[PX - 88, SOL + 4], [PX + 88, SOL + 4], [PX + 250, SOL + 170], [PX - 150, SOL + 170]])); }); c.globalAlpha = 1; }
      personne(c, t, j);
    }
    if (t > 2.95 || t < -2.8) ecume(c, t);
    if (!(t > -2.55 && t < 1.3)) carnet(c, ...ouCarnet(t));
    presse(ctx, c.getImageData(0, 0, W, H).data, j);
  }
  return { D: 24, draw };
})();
