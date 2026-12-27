// Les deux images portées par les dominos : 0 = debout (mer calme), 1 = tombés (ce qu'il y a dessous). Lues case par case par dominos.py.
window.FILM = (() => {
  const mer = 330;
  function barque(c, x, y, a, peur) { pose(c, x, y, a, 1.25, () => {
    c.fillStyle = '#5a2d1c'; c.fillRect(-6, -190, 13, 190); c.fillStyle = '#fff6e3'; c.fill(poly([[14, -186], [14, -34], [128, -34]])); c.fillStyle = '#ffc23c'; c.fill(poly([[-14, -160], [-14, -34], [-88, -34]]));
    c.fillStyle = '#d8372b'; c.fill(lisse([[-150, -26], [150, -26], [108, 44], [-104, 44]], true, .1)); c.fillStyle = '#fff6e3'; c.fillRect(-142, -26, 284, 15); }); }
  function calme(c) {
    const g = ['#ffe3b3', '#ffd296', '#ffc07f']; g.forEach((k, i) => { c.fillStyle = k; c.fillRect(0, i * 112, W, 130); }); c.fillStyle = '#ff7f4d'; c.fill(rond(845, 170, 92));
    const m = ['#6fd6cf', '#55c8c6', '#3fb6bd', '#36a6b5', '#2f97ac', '#2a89a3', '#267c99', '#236f8e']; m.forEach((k, i) => { c.fillStyle = k; const y = mer + i * 200; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + (i ? 34 : 10) * Math.sin(x / (i ? 172 : 120) + i * 1.7)); c.lineTo(W, H); c.fill(); });
    c.fillStyle = '#d8f6ec'; for (const [x, y, l] of [[90, 470, 130], [760, 520, 170], [330, 700, 150], [840, 860, 130], [120, 980, 170], [560, 1160, 150], [860, 1330, 120], [220, 1460, 150], [640, 1640, 170]]) c.fill(lisse([[x, y], [x + l / 2, y - 17], [x + l, y], [x + l / 2, y + 5]]));
    barque(c, 430, mer + 10, 0); }
  function dessous(c) {
    ['#1b1440', '#231a52', '#2b2163'].forEach((k, i) => { c.fillStyle = k; c.fillRect(0, i * 112, W, 130); }); c.fillStyle = '#f7efd0'; c.fill(rond(845, 170, 80)); c.fillStyle = '#1b1440'; c.fill(rond(805, 146, 72));
    ['#14376a', '#112e5e', '#0f2752', '#0d2046', '#0b1a3b', '#0a1531'].forEach((k, i) => { c.fillStyle = k; const y = mer + i * 250; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + (i ? 30 : 24) * Math.sin(x / (i ? 160 : 74) + i)); c.lineTo(W, H); c.fill(); });
    const O = '#ff6a2b', O2 = '#d9431d', R = '#ffb27a';
    const bras = (P, r, col, v) => { const n = 90, L = [], D = []; const q = u => { const f = u * (P.length - 1), i = Math.min(P.length - 2, f | 0), k = f - i, a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; return [0, 1].map(z => .5 * (2 * b[z] + (d[z] - a[z]) * k + (2 * a[z] - 5 * b[z] + 4 * d[z] - e[z]) * k * k + (3 * b[z] - a[z] - 3 * d[z] + e[z]) * k ** 3)); };
      const pts = []; for (let i = 0; i <= n; i++) { const u = i / n, a = q(Math.max(0, u - .01)), b = q(Math.min(1, u + .01)), p = q(u), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l, w = r * (1 - u) ** .8 + 13; L.push([p[0] + nx * w, p[1] + ny * w]); D.unshift([p[0] - nx * w, p[1] - ny * w]); pts.push([p, nx, ny, w]); }
      c.fillStyle = col; c.fill(poly([...L, ...D])); c.fillStyle = R; for (let i = 5; i < n - 2; i += 7) { const [p, nx, ny, w] = pts[i]; c.fill(rond(p[0] + nx * w * .55 * v, p[1] + ny * w * .55 * v, w * .27 + 3)); } };
    bras([[330, 1400], [120, 1330], [60, 1050], [190, 880], [110, 640], [150, 420], [280, 330], [330, 430]], 66, O2, 1); bras([[750, 1400], [970, 1330], [1020, 1060], [880, 880], [980, 660], [930, 430], [760, 300], [650, 380]], 66, O2, -1);
    bras([[380, 1500], [170, 1600], [70, 1450], [60, 1260]], 60, O, 1); bras([[700, 1500], [910, 1600], [1010, 1470], [1020, 1290]], 60, O, -1);
    bras([[430, 1560], [310, 1760], [130, 1770], [90, 1660]], 62, O, 1); bras([[650, 1560], [770, 1760], [950, 1780], [1000, 1660]], 62, O, -1); bras([[500, 1600], [440, 1800], [470, 1960]], 58, O, -1); bras([[590, 1600], [650, 1800], [610, 1960]], 58, O, 1);
    c.fillStyle = O; c.fill(lisse([[540, 700], [730, 780], [820, 990], [800, 1230], [740, 1390], [700, 1560], [540, 1620], [380, 1560], [340, 1390], [280, 1230], [260, 990], [350, 780]]));
    c.fillStyle = R; for (const [x, y, r] of [[420, 850, 32], [520, 800, 22], [640, 860, 36], [540, 930, 26], [700, 980, 24], [370, 990, 26]]) c.fill(rond(x, y, r));
    for (const s of [-1, 1]) { const x = 540 + s * 122; c.fillStyle = O2; c.fill(rond(x, 1170, 112, 122)); c.fillStyle = '#fff6c9'; c.fill(rond(x, 1176, 92, 100)); c.fillStyle = '#ffc23c'; c.fill(rond(x, 1150, 66, 72)); c.fillStyle = '#0a1024'; c.fill(rond(x, 1128, 40, 50)); c.fillStyle = '#ffffff'; c.fill(rond(x + 20, 1106, 17)); }
    c.fillStyle = '#7c1a16'; c.fill(rond(540, 1390, 62, 52)); barque(c, 430, mer - 4, -.13); }
  return { D: 2, draw(c, t) { (t < 1 ? calme : dessous)(c); } };
})();
