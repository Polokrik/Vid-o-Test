// Trois caméléons du même beige, au pixel près. Les rayures qui passent DEVANT chacun font croire qu'il est rose, vert ou violet.
// (illusion de Munker et White : l'œil mélange une couleur avec les traits fins qui la recouvrent)
var FILM = (() => {
  const D = 15, BEIGE = '#f6cf9c', OMBRE = '#e3b178', E = 12, RAY = ['#ff2436', '#12c24e', '#2b4bff'], ENCRE = '#1a1030';
  const ouvert = t => sm(seg(t, 4.3, 5.5)) * (1 - sm(seg(t, 9.3, 10.5)));                       // 1 : rayures rentrées
  const balai = (t, a) => lerp(-250, H + 250, seg(t, a, a + 1.15));                              // une vague descend et change la rayure de devant
  const tour_ = (y, t) => (y < balai(t, 1.2) ? 1 : 0) + (y < balai(t, 2.7) ? 1 : 0) + (y < balai(t, 11.9) ? 1 : 0);
  const os = (c, P, w) => { for (let i = 0; i < P.length - 1; i++) for (let k = 0; k <= 10; k++) c.fill(rond(lerp(P[i][0], P[i + 1][0], k / 10), lerp(P[i][1], P[i + 1][1], k / 10), lerp(w[i], w[i + 1], k / 10))); };
  const CORPS = lisse([[322, 18], [312, -14], [272, -52], [238, -92], [196, -146], [160, -168], [140, -132], [112, -104], [62, -132], [0, -150], [-70, -146], [-140, -112], [-204, -58], [-246, -8], [-232, 34], [-170, 58], [-90, 84], [0, 92], [90, 78], [150, 58], [210, 60], [276, 52]]);
  function corps(c, b) { // b : respiration ; tout est du même beige
    c.fillStyle = BEIGE; const S = []; for (let i = 0; i <= 54; i++) { const a = -.45 + i * .185, r = 118 * Math.exp(-i * .030); S.push([-268 + 8 * b + r * Math.cos(-a - 1.35) - 8, 88 + r * Math.sin(-a - 1.35)]); }
    os(c, [[-215, -8], ...S], [42, ...S.map((_, i) => 25 * (1 - i / 54) ** .7 + 7)]);
    for (const [x, y, k, f] of [[128, 62, 156, 178], [-128, 60, -150, -118]]) { os(c, [[x, y], [k, 104], [f, 152]], [32, 23, 18]); os(c, [[f, 150], [f - 22, 176]], [15, 12]); os(c, [[f, 150], [f + 24, 176]], [15, 12]); }
    c.save(); c.scale(1, 1 + .018 * b); c.fill(CORPS); for (let i = 0; i < 13; i++) { const k = i / 12, x = lerp(108, -228, k), y = -122 - 34 * Math.sin(Math.PI * Math.min(1, k * 1.05 + .08)) + 112 * k ** 2.6; c.save(); c.translate(x, y); c.rotate(-.75 * k * k - .05); c.fill(poly([[-15, 14], [0, -21], [15, 14]])); c.restore(); }
    c.strokeStyle = OMBRE; c.lineCap = 'round'; c.lineWidth = 11; for (let i = 0; i < 6; i++) { const x = 84 - i * 52; c.beginPath(); c.moveTo(x, -98 + i * i * 2.0); c.quadraticCurveTo(x - 30, -20 + i * 3, x - 4, 46 - i * 2); c.stroke(); }
    c.lineWidth = 9; c.beginPath(); c.moveTo(196, -128); c.quadraticCurveTo(176, -66, 214, -26); c.stroke(); c.fillStyle = OMBRE; for (const [x, y, r] of [[34, -56, 12], [-20, -72, 9], [-72, -66, 12], [-122, -52, 8], [6, 22, 9], [-96, 14, 11], [-46, 34, 7]]) c.fill(rond(x, y, r)); c.restore();
    c.strokeStyle = ENCRE; c.lineWidth = 6; c.beginPath(); c.moveTo(314, 20); c.quadraticCurveTo(262, 34, 196, 16 - 5 * b); c.stroke(); c.fillStyle = ENCRE; c.fill(rond(300, -10, 5)); }
  const oeil = (c, dx, dy, g, cl) => { c.fillStyle = BEIGE; c.fill(rond(212, -34, 45 * g)); c.strokeStyle = OMBRE; c.lineWidth = 5; for (const r of [41, 31]) c.stroke(rond(212, -34, r * g)); c.fillStyle = '#fff'; c.fill(rond(212 + dx * 11, -34 + dy * 11, 22 * g, 22 * g * cl)); c.fillStyle = ENCRE; c.fill(rond(212 + dx * 19, -34 + dy * 19, 11.5 * (g > 1.1 ? .72 : 1), 11.5 * cl * (g > 1.1 ? .72 : 1))); c.fillStyle = '#fff'; if (cl > .5) c.fill(rond(216 + dx * 19, -39 + dy * 19, 3.6)); };
  const Q = [{ x: 510, y: 450, s: 1.18, f: 1 }, { x: 560, y: 985, s: 1.18, f: -1 }, { x: 510, y: 1510, s: 1.18, f: 1 }];
  const mouche = t => t < 6.9 ? [560 + 430 * Math.sin(t * 1.25 + .4) + 18 * Math.sin(t * 9), lerp(250, 700, seg(t, 0, 5)) + 90 * Math.sin(t * 2.3) + 14 * Math.cos(t * 11)] : null;
  const nez = (q, x = 322, y = -24) => [q.x + q.f * x * q.s, q.y + y * q.s];
  function vole(t) { const a = nez(Q[1]); if (t < 5.6) return mouche(t); if (t < 6.7) { const p = mouche(5.6), k = sm(seg(t, 5.6, 6.7)); return [lerp(p[0], a[0], k) + 30 * Math.sin(k * 9) * (1 - k), lerp(p[1], a[1], k) - 60 * Math.sin(Math.PI * k)]; } if (t < 8.45) return a; if (t < 8.62) { const b = nez(Q[2], 300, 20), k = seg(t, 8.45, 8.62); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; } return t < 13.4 ? null : [lerp(-60, mouche(0)[0], sm(seg(t, 13.4, 15))), lerp(120, mouche(0)[1], sm(seg(t, 13.4, 15)))]; }
  function regard(i, t, v) { const q = Q[i]; let dx, dy, g = 1; // vers la mouche, puis les uns vers les autres
    const vers = (X, Y) => { const [ox, oy] = [q.x + q.f * 212 * q.s, q.y - 34 * q.s], l = Math.hypot(X - ox, Y - oy) || 1; return [q.f * (X - ox) / l, (Y - oy) / l]; };
    const A = v ? vers(...v) : [Math.cos(t * 1.7 + i * 2), .5 * Math.sin(t * 1.3 + i)], o = i === 0 ? Q[1] : i === 2 ? Q[1] : Q[Math.sin((t - 5.5) * 3.2) > 0 ? 0 : 2], B = vers(o.x, o.y), k = sm(seg(t, 5.2 + i * .12, 5.5 + i * .12)) * (1 - sm(seg(t, i === 2 ? 7.5 : 8.1, i === 2 ? 7.8 : 8.6)));
    dx = lerp(A[0], B[0], k); dy = lerp(A[1], B[1], k); g = 1 + .32 * k; return [dx, dy, g]; }
  const cligne = (t, i) => { const u = (t * .43 + i * .37) % 1; return u < .045 ? Math.abs(u / .0225 - 1) * .9 + .1 : 1; };
  const calque = toile(), av = toile();
  return { D, draw(c, t) {
    const o = ouvert(t), v = vole(t); c.fillStyle = '#fbf3e6'; c.fillRect(0, 0, W, H); c.fillStyle = '#e9efe6'; for (const [x, y, r] of [[180, 220, 240], [920, 700, 300], [150, 1230, 280], [900, 1760, 300]]) c.fill(rond(x, y, r));
    const raie = (g, y, j, k) => { // rentre en glissant, une fois à gauche, une fois à droite
      const w = W * (1 - sm(clamp(o * 1.7 - .7 * h(j, k, 5)))); if (w > .5) { g.fillStyle = RAY[k]; g.fillRect(j % 2 ? 0 : W - w, y, w, E); } };
    for (let j = 0; j * E < H; j++) raie(c, j * E, j, j % 3);                                       // fond : les trois couleurs
    const g = calque.g; g.reset();
    Q.forEach((q, i) => { const b = Math.sin(TAU * t / 2.5 + i), r = .02 * Math.sin(TAU * t / 5 + i * 2);
      g.save(); g.translate(q.x, q.y); g.scale(q.f * q.s, q.s); g.rotate(r * .5); corps(g, b); g.restore(); });
    c.drawImage(calque, 0, 0);
    // devant : une seule des trois couleurs, découpée sur les corps
    const d = av.g; d.reset(); for (let j = 0; j * E < H; j++) { const y = j * E, rang = y < 720 ? 0 : y < 1255 ? 1 : 2, k = j % 3; if (k === (rang + tour_(y, t)) % 3) raie(d, y, j, k); }
    d.globalCompositeOperation = 'destination-in'; d.drawImage(calque, 0, 0); c.drawImage(av, 0, 0);
    // branches, yeux, langue et mouche : par-dessus, sans rayures
    c.fillStyle = ENCRE; Q.forEach((q, i) => { const y = q.y + 176 * q.s, L = []; for (let k = 0; k <= 12; k++) L.push([k * 95 - 30, y + 12 + 16 * Math.sin(k * .7 + i * 2)]); os(c, L, L.map((_, k) => 21 + 4 * Math.sin(k * 1.9 + i)));
      for (const [k, a] of [[1, -.5], [9, .4], [11, -.3], [4, 2.9]]) { const [x, y2] = L[k]; c.save(); c.translate(x, y2); c.rotate(a + .04 * Math.sin(t * TAU / 5 + k)); os(c, [[0, 0], [0, -48]], [7, 5]); c.fill(lisse([[0, -40], [34, -86], [22, -146], [0, -172], [-22, -146], [-34, -86]])); c.restore(); } });
    Q.forEach((q, i) => { const [dx, dy, G] = regard(i, t, v); c.save(); c.translate(q.x, q.y); c.scale(q.f * q.s, q.s); c.rotate(.01 * Math.sin(TAU * t / 5 + i * 2)); oeil(c, dx, dy, G, cligne(t, i));
      if (i === 2 && t > 8.6 && t < 10.2) { c.fillStyle = ENCRE; } c.restore(); });
    const l = t < 8.45 ? eo(seg(t, 8.28, 8.45)) : 1 - eo(seg(t, 8.45, 8.72)); if (l > .01 && t > 8.28 && t < 8.72) { const a = nez(Q[2], 300, 20), b = nez(Q[1]); c.strokeStyle = '#d81f4d'; c.lineCap = 'round'; c.lineWidth = 17; const p = [lerp(a[0], b[0], l), lerp(a[1], b[1], l)]; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo((a[0] + p[0]) / 2 + 30 * (1 - l), (a[1] + p[1]) / 2, ...p); c.stroke(); c.fillStyle = '#d81f4d'; c.fill(rond(...p, 25)); }
    if (v) { const pos = t > 6.7 && t < 8.45, w = pos ? .5 : Math.sin(t * 95); c.save(); c.translate(...v); c.rotate(pos ? 0 : .25 * Math.sin(t * 5)); c.fillStyle = 'rgba(255,255,255,.85)'; c.strokeStyle = ENCRE; c.lineWidth = 3; for (const s of [-1, 1]) { c.save(); c.rotate(s * (.7 + .35 * w)); const e = rond(0, -26, 11, 21); c.fill(e); c.stroke(e); c.restore(); } c.fillStyle = ENCRE; c.fill(rond(0, 0, 19, 15)); c.fill(rond(17, -3, 11)); c.fillStyle = '#ff2436'; c.fill(rond(21, -6, 5)); c.restore(); }
  } };
})();
