// Pavage : une seule famille de lignes. Au-dessus, elles dessinent des oies ; au-dessous, des poissons.
// Chaque bord appartient à deux animaux à la fois : les battements d'ailes des unes font onduler les autres.
var FILM = (() => {
  const D = 14, A = 186, B = 128;               // demi-diagonales du losange
  // bords de l'oie, dans le repère du losange : queue O (-1,0), bout d'aile N (0,1), bec E (1,0), aile basse S (0,-1)
  const ON = [[-1, 0], [-.86, .10], [-.70, .10], [-.58, .14], [-.50, .26], [-.45, .46], [-.39, .68], [-.32, .85], [-.26, .84], [-.20, .71], [-.13, .64], [-.06, .76], [0, 1]];
  const NE = [[0, 1], [.03, .84], [.10, .66], [.13, .50], [.16, .36], [.26, .25], [.42, .20], [.55, .20], [.66, .25], [.77, .22], [.84, .12], [.92, .05], [1, 0]];
  const OS = [[-1, 0], [-.90, -.07], [-.76, -.10], [-.64, -.12], [-.55, -.22], [-.48, -.44], [-.41, -.66], [-.33, -.84], [-.27, -.83], [-.20, -.70], [-.13, -.63], [-.06, -.75], [0, -1]];
  const SE = [[0, -1], [-.02, -.82], [.02, -.64], [.06, -.48], [.12, -.32], [.24, -.18], [.40, -.08], [.54, -.02], [.66, .02], [.78, .00], [.90, .00], [1, 0]];
  const fin = P => { const Q = [], n = P.length, q = i => P[clamp(i, 0, n - 1)]; for (let i = 0; i < n - 1; i++) for (let k = 0; k < 4; k++) { const u = k / 4, a = q(i - 1), b = q(i), c = q(i + 1), d = q(i + 2), f = j => .5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u ** 3); Q.push([f(0), f(1)]); } Q.push(P[n - 1]); return Q; };
  const C = { ON: fin(ON), NE: fin(NE), OS: fin(OS), SE: fin(SE) };
  const forme = y => sm(seg(Math.abs(y - 960), 30, 420));
  // point d'un bord : du segment droit (au milieu de l'écran) à la courbe ; l'aile bat autour du dos
  function bord(nom, cx, cy, t) { const P = C[nom], n = P.length, a = P[0], b = P[n - 1]; return P.map((p, i) => { const k = i / (n - 1), sx = lerp(a[0], b[0], k), sy = lerp(a[1], b[1], k), Y = cy - sy * B, m = forme(Y), bat = Math.sin(TAU * (t / 1.75) - cx / 540 * TAU * .5 + cy * .004) * m, v = p[1], pl = v > .18 ? (v - .18) * (1 - v) * 1.1 * bat : v < -.12 ? (v + .12) * (-1 - v) * -.7 * bat : 0; return [cx + lerp(sx, p[0] + pl * .35, m) * A, cy - lerp(sy, v + pl * .3, m) * B]; }); }
  const suite = L => { const p = new Path2D(); L.forEach((P, j) => P.forEach((q, i) => (j || i) && (i || !j) ? p.lineTo(q[0], q[1]) : j ? 0 : p.moveTo(q[0], q[1]))); p.closePath(); return p; };
  const CIEL = [[0, '#ffd9a0'], [.22, '#ffb98a'], [.45, '#f0879a']], EAU = [[.55, '#1d5b8f'], [.78, '#0f3a72'], [1, '#081f4a']];
  const rampe = (S, k) => { if (k <= S[0][0]) return S[0][1]; for (let i = 1; i < S.length; i++) if (k <= S[i][0]) return mix(S[i - 1][1], S[i][1], (k - S[i - 1][0]) / (S[i][0] - S[i - 1][0])); return S[S.length - 1][1]; };
  function oie(c, x, y, t, d) { // détails de l'oie : plumes, œil, joue
    c.save(); c.globalAlpha = d; c.lineCap = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(255,236,214,.85)'; const b = Math.sin(TAU * (t / 1.75) - x / 540 * TAU * .5 + y * .004);
    for (let i = 0; i < 6; i++) { const k = i / 6, u = .30 + .58 * k; c.beginPath(); c.moveTo(x + (-.33 + k * .27) * A, y - u * B); c.quadraticCurveTo(x + (-.18 + k * .14) * A, y - (u - .16) * B, x + (.10 - k * .06) * A, y - (u - .02) * B); c.stroke(); }
    for (let i = 0; i < 5; i++) { const k = i / 5, u = .26 + .52 * k; c.beginPath(); c.moveTo(x + (-.38 + k * .22) * A, y + u * B); c.quadraticCurveTo(x + (-.20 + k * .12) * A, y + (u - .16) * B, x + (.03 - k * .04) * A, y + (u - .05) * B); c.stroke(); }
    for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(x - (.92 - i * .02) * A, y - (.03 - i * .035) * B); c.lineTo(x - (.62) * A, y - (.055 - i * .05) * B); c.stroke(); }
    c.beginPath(); c.moveTo(x - .42 * A, y - .02 * B); c.bezierCurveTo(x - .1 * A, y - .16 * B, x + .2 * A, y - .1 * B, x + .46 * A, y - .10 * B); c.stroke();
    c.fillStyle = '#ffeedd'; c.fill(rond(x + .70 * A, y - .15 * B, 8)); c.fillStyle = '#20133a'; c.fill(rond(x + .705 * A, y - .15 * B, 4.4)); c.fillStyle = '#ff8a3c'; c.fill(poly([[x + .80 * A, y - .145 * B], [x + 1.0 * A, y], [x + .80 * A, y - .01 * B]])); c.restore();
  }
  function poisson(c, x, y, t, d) { // détails du poisson : tête à gauche ; écailles, œil, ouïe, nageoires
    c.save(); c.globalAlpha = d; c.lineCap = 'round'; c.strokeStyle = 'rgba(120,38,20,.75)'; c.lineWidth = 3;
    c.fillStyle = '#fff6e2'; c.fill(rond(x - .60 * A, y - .10 * B, 15)); c.fillStyle = '#1b1030'; c.fill(rond(x - .615 * A, y - .10 * B, 8.5)); c.fillStyle = '#fff'; c.fill(rond(x - .635 * A, y - .135 * B, 3));
    c.beginPath(); c.ellipse(x - .52 * A, y + .02 * B, 32, 46, 0, -1.1, 1.1); c.stroke(); c.beginPath(); c.moveTo(x - .93 * A, y + .10 * B); c.quadraticCurveTo(x - .84 * A, y + .20 * B, x - .74 * A, y + .16 * B); c.stroke();
    for (let i = 0; i < 5; i++) for (let j = -2; j <= 2; j++) { const u = -.20 + i * .15 + (j & 1) * .075, w = j * .155; if (Math.abs(w) > .42 - i * .055) continue; c.beginPath(); c.arc(x + u * A, y + w * B, 14, -1.25, 1.25); c.stroke(); }
    for (const v of [-1, 1]) for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(x + (.70 + i * .012) * A, y + v * (.03 + i * .015) * B); c.quadraticCurveTo(x + (.80 + i * .01) * A, y + v * (.06 + i * .05) * B, x + (.90 - i * .008) * A, y + v * (.07 + i * .075) * B); c.stroke(); }
    c.lineWidth = 2.4; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(x + (-.36 + i * .11) * A, y - (.80 - i * .02) * B); c.lineTo(x + (-.30 + i * .11) * A, y - .60 * B); c.stroke(); }
    c.fillStyle = 'rgba(255,240,190,.55)'; for (let i = 0; i < 3; i++) c.fill(rond(x + (-.74 + i * .055) * A, y + (.34 + (i & 1) * .07) * B, 4)); c.restore();
  }
  return { D, draw(c, t) {
    const g = c.createLinearGradient(0, 0, 0, H); for (const [k, v] of [...CIEL, ...EAU]) g.addColorStop(k, v); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.fillStyle = 'rgba(255,244,214,.75)'; c.fill(rond(770, 330, 150)); const dy = (t / D) * 8 * B;          // défile de quatre motifs par boucle
    const T = []; for (let j = -2; j < 11; j++) for (let i = -1; i < 5; i++) T.push([i * 2 * A - 60, H + 250 - j * 2 * B - dy % (2 * B)]);
    // oies aux centres (x, y), poissons aux centres décalés d'une demi-maille : ensemble ils couvrent tout, sans trou ni recouvrement
    const peint = (P, coul, s) => { c.fillStyle = coul; c.fill(P); c.strokeStyle = coul; c.lineWidth = 1.2; c.stroke(P); }, fond = y => rampe([...CIEL, ...EAU], clamp(y / H));
    for (const [x, y] of T) { const s = 1 - sm(seg(y, 760, 1420)); if (s < .004) continue; const P = suite([bord('ON', x, y, t), bord('NE', x, y, t), bord('SE', x, y, t).reverse(), bord('OS', x, y, t).reverse()]);
      peint(P, mix(fond(y), mix('#2a1f5e', '#6a2a6e', sm(seg(y, 200, 1000))), s)); const d = sm(seg(y, 860, 560)); if (d > 0) { c.save(); c.clip(P); oie(c, x, y, t, d); c.restore(); } }
    // contour du poisson : dos (dessous des deux oies du haut), queue, ventre (dessus des deux oies du bas)
    for (const [x0, y0] of T) { const x = x0 + A, y = y0 + B, s = sm(seg(y, 540, 1160)); if (s < .004) continue; const P = suite([bord('SE', x - A, y - B, t), bord('OS', x + A, y - B, t), bord('ON', x + A, y + B, t).reverse(), bord('NE', x - A, y + B, t).reverse()]);
      peint(P, mix(fond(y), mix('#ffd27a', '#ff6f3d', sm(seg(y, 900, 1750))), s)); const d = sm(seg(y, 1080, 1380)); if (d > 0) { c.save(); c.clip(P); poisson(c, x, y, t, d); c.restore(); } }
    grain(c, Math.floor(t * 24 + 1e-6) % 336, .05);
  } };
})();
