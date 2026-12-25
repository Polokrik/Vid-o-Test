// Fantôme : un cheval, une baleine, un oiseau et un danseur faits du même grésillement que le fond.
// Chaque image seule n'est que du bruit : l'animal n'existe que par son mouvement. Quand tout s'arrête, il disparaît.
var FILM = (() => {
  const D = 16, C = 9, GW = 120, GH = 214, CYCLE = 4, ARRET = 3.1;          // case de 9 px ; 3,1 s de mouvement puis 0,9 s d'arrêt
  const PAL = [[20, 24, 58], [255, 240, 214], [255, 92, 70], [20, 24, 58], [255, 240, 214]];
  const m = toile(GW, GH), q = m.getContext('2d', { willReadFrequently: true }), ptt = toile(GW, GH);
  const os = (g, P, w) => { g.lineCap = g.lineJoin = 'round'; for (let i = 0; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]], n = 8; for (let k = 0; k <= n; k++) { const r = lerp(w[i], w[i + 1], k / n) / 2; g.fill(rond(lerp(a[0], b[0], k / n), lerp(a[1], b[1], k / n), r)); } } };
  const bout = (x, y, a, l) => [x + Math.sin(a) * l, y + Math.cos(a) * l];
  function cheval(g, t) { const p = TAU * t / .62, sy = 100 + 3.2 * Math.sin(p + .6), tg = .07 * Math.sin(p); g.save(); g.translate(60, sy); g.rotate(tg); g.scale(1.08, 1.08);
    os(g, [[-24, -2], [-10, 1], [8, 1], [22, -4]], [23, 22, 21, 22]); os(g, [[20, -6], [31, -21], [36, -30]], [19, 13, 10]); os(g, [[35, -31], [43, -24], [49, -19]], [11, 8.5, 6.5]); g.fill(poly([[32, -34], [33, -43], [37, -35]]));
    for (let i = 0; i < 6; i++) os(g, [[33 - i * 3, -33 + i * 5], [24 - i * 3.2, -33 + i * 5.4 + 2 * Math.sin(p + i)]], [6, 1.5]);
    os(g, [[-33, -8], [-43, -14 + 3 * Math.sin(p)], [-53, -8 + 5 * Math.sin(p - .8)], [-58, 3 + 6 * Math.sin(p - 1.4)]], [6, 7, 6, 2]);
    const J = (x, y, ph, av) => { const a = .75 * Math.sin(p + ph) + (av ? .18 : -.10), pli = Math.max(0, Math.cos(p + ph)) * (av ? -1.5 : 1.0) + (av ? -.05 : .25), k = bout(x, y, a, 17), f = bout(k[0], k[1], a + pli * (av ? 1 : -1), 16), s = bout(f[0], f[1], a + pli * (av ? 1 : -1) * 1.1 + .5, 5); os(g, [[x, y], k, f, s], [11, 7, 4.2, 5]); };
    J(20, 3, 0, 1); J(17, 3, .75, 1); J(-26, 2, 2.6, 0); J(-23, 2, 3.4, 0); g.restore(); }
  function baleine(g, t) { const p = TAU * t / 2.07, v = Math.sin(p); g.save(); g.translate(62, 104 + 4 * v); g.rotate(-.06 * Math.cos(p)); const P = []; for (let i = 0; i <= 16; i++) { const k = i / 16; P.push([42 - k * 92, -2 + 15 * k * k * Math.sin(p - k * 2.4)]); }
    os(g, P, P.map((_, i) => { const k = i / 16; return 4 + 40 * Math.sin(Math.PI * Math.min(1, k * .86 + .12)) ** .9 * (1 - k * .55); })); os(g, [[40, 2], [20, 9], [-2, 10]], [22, 30, 22]);
    const e = P[16], a = .5 * Math.cos(p - 2.2); for (const s of [-1, 1]) os(g, [[e[0] + 3, e[1]], [e[0] - 7, e[1] + s * 9 + a * 8], [e[0] - 15, e[1] + s * 17 + a * 12]], [7, 8, 2]);
    os(g, [[14, 14], [4, 28 + 6 * Math.sin(p + .6)], [-8, 38 + 11 * Math.sin(p + .6)]], [12, 9, 2]); os(g, [[-20, -13], [-28, -21]], [9, 2]); g.restore();
    for (let i = 0; i < 9; i++) { const u = (t * .9 + i / 9) % 1, s = i % 2 ? 1 : -1; g.fill(rond(84 + s * 13 * u * (1 + (i % 3) * .3), 84 + 4 * v - 46 * u + 40 * u * u, 2.6 * (1 - u * .5))); } }
  function oiseau(g, t) { const p = TAU * t / 1.03, b = Math.sin(p), y = 104 - 6 * Math.cos(p); g.save(); g.translate(60, y); os(g, [[0, -18], [0, -6], [0, 12], [0, 26]], [9, 14, 13, 5]); g.fill(poly([[-3, -21], [0, -31], [3, -21]])); g.fill(poly([[-4, 20], [-12, 40], [0, 34], [12, 40], [4, 20]]));
    for (const s of [-1, 1]) { const a = [s * 4, -4], k = [s * 28, -4 - 16 * b], w = [s * lerp(54, 40, Math.abs(b)), 2 - 40 * Math.sin(p - .7)]; os(g, [a, k, w], [16, 14, 5]); for (let i = 0; i < 5; i++) { const u = i / 4, x = lerp(k[0], w[0], u), z = lerp(k[1], w[1], u); os(g, [[x, z], [x + s * 3 * u, z + 17 - 5 * u + 4 * b]], [8, 2.5]); } os(g, [[s * 8, 2], [s * 22, 6 - 11 * b]], [16, 16]); } g.restore(); }
  function danseur(g, t) { const p = TAU * t / 1.55, x = 60 + 7 * Math.sin(p), h = 5 * Math.abs(Math.sin(p)), b = [x, 112 - h], c = [x + 5 * Math.sin(p + .5), 78 - h], S = Math.sin(p), K = Math.cos(p);
    os(g, [b, c], [15, 19]); os(g, [[c[0], c[1] - 6], [c[0] + 3 * K, c[1] - 21]], [7, 7]); g.fill(rond(c[0] + 4 * K, c[1] - 25, 8.6, 10)); os(g, [[c[0] + 4 * K - 3, c[1] - 33], [c[0] - 9 * K, c[1] - 38 + 3 * S]], [8, 6]);
    const br = (s, q) => { const e = [c[0] + s * 17, c[1] - 6 + 13 * Math.sin(p * 1 + q)], m2 = [e[0] + s * 11 * Math.cos(p + q) + s * 4, e[1] - 15 - 6 * Math.sin(p + q)]; os(g, [[c[0] + s * 7, c[1] - 5], e, m2], [8, 6.5, 5.5]); }; br(-1, 0); br(1, Math.PI);
    const jb = (s, q) => { const l = Math.max(0, Math.sin(p + q)), k = [b[0] + s * (7 + 13 * l), b[1] + 21 - 9 * l], f = [lerp(60 + s * 14, k[0] + s * 3, l * .8), 150 - 17 * l]; os(g, [[b[0] + s * 4, b[1] + 1], k, f, [f[0] + s * 7, f[1] + 1]], [12, 9.5, 6.5, 5.5]); }; jb(-1, Math.PI); jb(1, 0);
    g.beginPath(); g.moveTo(b[0] - 9, b[1] - 6); for (let i = 0; i <= 8; i++) g.lineTo(b[0] + (i - 4) * 6.4 + 4 * Math.sin(p - 1 + i * .5), b[1] + 15 - 5 * Math.abs(S) + 3 * Math.sin(i * 2 + p)); g.lineTo(b[0] + 9, b[1] - 6); g.fill(); }
  const QUI = [cheval, baleine, oiseau, danseur], VIT = [[-2, 0], [-1, 0], [0, 1], [1, 0]];
  const img = ptt.g.createImageData(GW, GH), px = (x, y, s) => PAL[(h(x, y, s) * 3) | 0];
  return { D, draw(c, t) {
    const f = Math.round(t * FPS), n = Math.floor(f / FPS / CYCLE), loc = Math.min(f / FPS - n * CYCLE, ARRET), k = Math.round(loc * FPS), [vx, vy] = VIT[n % 4];
    q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, GW, GH); q.fillStyle = '#fff'; QUI[n % 4](q, loc); const M = q.getImageData(0, 0, GW, GH).data;
    // la dernière image d'un arrêt et la première du suivant diffèrent seulement là où l'animal change : tout le champ est retiré d'un coup
    for (let y = 0, i = 0; y < GH; y++) for (let x = 0; x < GW; x++, i += 4) { const p = M[i + 3] > 120 ? px(x, y, 11 + n % 4) : px(x - vx * k, y - vy * k, 51 + n % 4); img.data[i] = p[0]; img.data[i + 1] = p[1]; img.data[i + 2] = p[2]; img.data[i + 3] = 255; }
    ptt.g.putImageData(img, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(ptt, 0, 0, GW * C, GH * C);
  }, masque(c, t) { const n = Math.floor(t / CYCLE); q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, GW, GH); q.fillStyle = '#123'; QUI[n % 4](q, Math.min(t - n * CYCLE, ARRET)); c.fillStyle = '#fff'; c.fillRect(0, 0, W, H); c.imageSmoothingEnabled = false; c.drawImage(m, 0, 0, GW * C, GH * C); } };
})();
