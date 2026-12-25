// L'escargot le plus rapide du monde ne bouge pas. Seuls ses contours changent de clarté, un quart de cycle après le fond : l'œil y lit
// un déplacement (principe du « losange perpétuel » de Flynn et Shapiro). Deux battements doux par seconde, jamais de flash.
var FILM = (() => {
  const D = 15, W2 = TAU * 2, E = 13, TR = 1500;          // E : largeur du liseré, TR : hauteur de la route
  const lisse = (P, ferme = true, pas = 7) => { const n = P.length, o = [], q = i => ferme ? P[(i + n) % n] : P[clamp(i, 0, n - 1)]; for (let i = 0; i < n - (ferme ? 0 : 1); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)], m = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / pas)); for (let j = 0; j < m; j++) { const u = j / m; o.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3))); } } return o; };
  const rond = (x, y, r, n = 150) => [...Array(n).keys()].map(i => [x + r * Math.cos(i * TAU / n), y + r * Math.sin(i * TAU / n)]);
  const CORPS = lisse([[96, 1492], [190, 1420], [330, 1352], [520, 1330], [690, 1330], [765, 1270], [790, 1130], [812, 985], [872, 915], [960, 930], [1002, 1010], [992, 1110], [950, 1200], [930, 1310], [900, 1420], [830, 1484], [700, 1496], [400, 1497]]);
  const COQ = lisse([...Array(26).keys()].map(i => { const w = i * TAU / 26; return [468 + 318 * Math.cos(w), 1062 + 318 * Math.sin(w) * .98]; }));
  const TOURS = [226, 142, 66].map((r, i) => rond(468 - 14 * i, 1062 + 12 * i, r)), CORNES = [[[868, 930], [846, 830], [858, 742]], [[944, 936], [972, 842], [992, 762]]].map(P => lisse(P, false)), YEUX = [[858, 716, 52], [994, 736, 46]];
  // ce que l'escargot semble faire : [début, type, force]
  const ACTES = [[0, 'droite', 1], [3, 'gauche', 1], [5, 'grand', 1], [6.5, 'petit', 1], [8, 'droite', 1], [10.5, 'rien', 1], [12.5, 'grand', 1], [13.5, 'droite', 1]];
  const acte = t => { let a = ACTES[0], n = null; for (let i = 0; i < ACTES.length; i++) if (t >= ACTES[i][0]) { a = ACTES[i]; n = ACTES[i + 1] || [D, 'droite']; } return [a, n]; };
  const CX = 540, CY = 1110, champ = (k, x, y) => k === 'droite' ? [1, 0] : k === 'gauche' ? [-1, 0] : k === 'grand' ? [(x - CX) / 330, (y - CY) / 330] : k === 'petit' ? [(CX - x) / 330, (CY - y) / 330] : [0, 0];
  const NUIT = '#123a5a', JOUR = '#8fd3e0', MOY = '#4d8aa0', teinte = u => mix(NUIT, JOUR, clamp(.5 + .5 * u));
  const chemin = (c, P, f = true) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (f) c.closePath(); };
  // liseré : chaque segment s'éclaire selon sa normale et le mouvement simulé
  function lisere(c, P, k, amp, t, e = E, sens = 1) { const n = P.length; for (let i = 0; i < n; i++) { const a = P[(i - 1 + n) % n], b = P[i], d = P[(i + 1) % n], z = P[(i + 2) % n], N = (p, q) => { const x = q[1] - p[1], y = p[0] - q[0], l = Math.hypot(x, y) || 1; return [x / l * sens, y / l * sens]; }, n1 = N(a, d), n2 = N(b, z), v = champ(k, b[0], b[1]), u = clamp((v[0] * n1[0] + v[1] * n1[1]) * 1.5, -1, 1) * amp;
      c.fillStyle = c.strokeStyle = teinte(-u * Math.sin(W2 * t) * 1.25); c.lineWidth = 1; c.beginPath(); c.moveTo(b[0] + n1[0] * e / 2, b[1] + n1[1] * e / 2); c.lineTo(d[0] + n2[0] * e / 2, d[1] + n2[1] * e / 2); c.lineTo(d[0] - n2[0] * e / 2, d[1] - n2[1] * e / 2); c.lineTo(b[0] - n1[0] * e / 2, b[1] - n1[1] * e / 2); c.closePath(); c.fill(); c.stroke(); } }
  const aire = P => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0), SENS = new Map([CORPS, COQ, ...TOURS].map(P => [P, aire(P) > 0 ? 1 : -1]));
  // au repos, l'escargot reprend ses vraies couleurs : v de 0 à 1
  function vrai(c, v) { if (v <= 0) return; c.save(); c.globalAlpha = v; const trait = (P, l, f = true) => { chemin(c, P, f); c.lineWidth = l; c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#123a5a'; c.stroke(); };
    c.save(); c.beginPath(); c.rect(0, 0, W, TR); c.clip(); c.fillStyle = '#fbe3c0'; c.fillRect(0, 331, W, TR - 331); c.fillStyle = '#fff3dc'; c.beginPath(); c.arc(540, 1100, 600, 0, TAU); c.fill(); c.fillStyle = '#fbe3c0'; c.fillRect(0, 0, W, 325); c.restore(); ['#e8483b', '#f2b233', '#2f9c95'].forEach((q, j) => { c.fillStyle = q; for (let i = j; i < 9; i += 3) { const x = i * 135 - 5; c.beginPath(); c.moveTo(x, 331); c.lineTo(x + 120, 331); c.lineTo(x + 60, 470); c.closePath(); c.fill(); } });
    chemin(c, CORPS); c.fillStyle = '#a8cf6b'; c.fill(); c.save(); c.clip(); c.fillStyle = '#c9e48f'; c.beginPath(); c.ellipse(500, 1500, 460, 62, 0, 0, TAU); c.fill(); c.fillStyle = '#8bb851'; for (let i = 0; i < 14; i++) { c.beginPath(); c.arc(800 + 150 * h(i, 3), 960 + 420 * h(i, 5), 9 + 9 * h(i, 7), 0, TAU); c.fill(); } c.fillStyle = 'rgba(240,110,90,.5)'; c.beginPath(); c.arc(890, 1062, 30, 0, TAU); c.fill(); c.restore(); trait(CORPS, 13);
    for (const P of CORNES) { trait(P, 44, false); chemin(c, P, false); c.lineWidth = 22; c.strokeStyle = '#a8cf6b'; c.stroke(); }
    [[COQ, '#e8703b'], [TOURS[0], '#f6b04a'], [TOURS[1], '#e8703b'], [TOURS[2], '#fbd98a']].forEach(([P, q], i) => { chemin(c, P); c.fillStyle = q; c.fill(); if (i < 2) { c.save(); c.clip(); c.strokeStyle = i ? '#fbd08a' : '#f0935a'; c.lineWidth = 12; for (let j = 0; j < 30; j++) { const w = j * TAU / 30, a = i ? 150 : 236, b = i ? 214 : 304; c.beginPath(); c.moveTo(468 - 14 * i + a * Math.cos(w), 1062 + 12 * i + a * Math.sin(w)); c.lineTo(468 - 14 * i + b * Math.cos(w), 1062 + 12 * i + b * Math.sin(w)); c.stroke(); } c.restore(); } trait(P, 13); });
    c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 16; c.beginPath(); c.arc(468, 1062, 278, 3.6, 4.4); c.stroke(); c.restore(); }
  return { D, draw(c, t) { const [a, n] = acte(t), k = a[1], bat = k === 'rien' ? 0 : 1, calme = k === 'rien' ? Math.max(1 - sm(seg(t, a[0], a[0] + .3)), sm(seg(t, n[0] - .3, n[0]))) : 1, co = Math.cos(W2 * t) * calme * .62, amp = calme;
    const fond = teinte(co), chair = teinte(-co); c.fillStyle = fond; c.fillRect(0, 0, W, H);
    // piste : tribunes, bandes et damier, eux aussi immobiles
    c.fillStyle = MOY; for (let i = 0; i < 9; i++) { c.beginPath(); const x = i * 135 - 5; c.moveTo(x, 330); c.lineTo(x + 120, 330); c.lineTo(x + 60, 470); c.closePath(); c.fill(); } c.strokeStyle = '#123a5a'; c.lineWidth = 7; c.beginPath(); c.moveTo(0, 328); c.lineTo(W, 328); c.stroke();
    c.fillStyle = '#123a5a'; c.fillRect(0, TR, W, H - TR); c.fillStyle = '#f7efe0'; for (let i = 0; i < 18; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) c.fillRect(i * 60, TR + 18 + j * 60, 60, 60);
    const v = k === 'droite' ? 1 : k === 'gauche' ? -1 : 0;
    chemin(c, CORPS); c.fillStyle = chair; c.fill(); lisere(c, CORPS, k, amp, t, E, SENS.get(CORPS));
    for (const P of CORNES) { chemin(c, P, false); c.lineCap = 'round'; c.lineWidth = 34; c.strokeStyle = chair; c.stroke(); }
    chemin(c, COQ); c.fillStyle = chair; c.fill(); lisere(c, COQ, k, amp, t, E + 5, SENS.get(COQ)); TOURS.forEach((P, i) => { chemin(c, P); c.fillStyle = i % 2 ? chair : fond; c.fill(); lisere(c, P, k, i % 2 ? amp : -amp, t, E, SENS.get(P)); });
    vrai(c, 1 - calme);
    // yeux, bouche : fixes, seul le regard change
    const cligne = [2.6, 7.4, 11.1, 14.4].reduce((s, q) => Math.max(s, 1 - Math.abs(t - q) / .12), 0), rx = v * 15, ry = k === 'grand' ? -12 : k === 'petit' ? 12 : k === 'rien' ? 6 : 0;
    YEUX.forEach(([x, y, r], i) => { const g = [rx, ry]; c.fillStyle = '#f7efe0'; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); c.lineWidth = 6; c.strokeStyle = '#123a5a'; c.stroke(); c.save(); c.clip(); c.fillStyle = '#e8483b'; c.beginPath(); c.arc(x + g[0], y + g[1], r * .52, 0, TAU); c.fill(); c.fillStyle = '#123a5a'; c.beginPath(); c.arc(x + g[0], y + g[1], r * .3, 0, TAU); c.fill(); if (cligne > 0) { c.fillStyle = k === 'rien' ? '#a8cf6b' : chair; c.fillRect(x - r, y - r, 2 * r, 2 * r * cligne); } c.restore(); });
    c.strokeStyle = '#123a5a'; c.lineWidth = 9; c.beginPath(); k === 'rien' ? c.arc(935, 1066, 17, 0, TAU) : c.arc(915, 1030, 48, .25, 1.35); c.stroke();
    // la preuve : deux fils à plomb descendent, un mètre se tend entre eux
    const f = io(seg(t, 7.6, 8.6)) * (1 - io(seg(t, 13, 13.8))), m = io(seg(t, 10.7, 11.4)) * (1 - io(seg(t, 12.4, 12.9)));
    if (f > 0) for (const x of [147, 1009]) { const y = -60 + f * (TR - 40); c.strokeStyle = '#e8483b'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, y); c.stroke(); c.fillStyle = '#e8483b'; c.beginPath(); c.moveTo(x - 22, y); c.lineTo(x + 22, y); c.lineTo(x, y + 62); c.closePath(); c.fill(); }
    if (m > 0) { const x1 = lerp(147, 1009, m); c.fillStyle = '#f2b233'; c.fillRect(147, 604, x1 - 147, 54); c.strokeStyle = '#123a5a'; c.lineWidth = 4; for (let x = 147, i = 0; x < x1; x += 28.7, i++) { c.beginPath(); c.moveTo(x, 604); c.lineTo(x, 604 + (i % 5 ? 20 : 38)); c.stroke(); } c.strokeRect(147, 604, x1 - 147, 54); }
  } };
})();
