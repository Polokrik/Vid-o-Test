// Mondes : un seul zoom, sans coupe, à travers les vingt-quatre petites boucles. Chaque film est caché dans un détail du précédent.
var FILM = (() => {
  const T = 1.25, K = 6;                         // durée d'un monde, rapport de taille entre deux mondes
  // film, instant de départ, centre du passage, rayon de l'ouverture (ou [demi-largeur, demi-hauteur] pour une porte)
  const M = [['crayon', 8.0, 868, 1075, [62, 118]], ['ombres', 3.4, 729, 486, 112], ['popup', 6.4, 535, 445, 98], ['estampe', 7.0, 792, 373, 54], ['neon', 3.2, 472, 315, 70], ['azulejo', 7.4, 540, 495, 112], ['vitrail', 6.4, 585, 585, 80], ['tricot', 3.8, 562, 1525, 60],
    ['sapins', 1.2, 540, 261, 34], ['klimt', 6.4, 463, 1017, 40], ['sable', 5.8, 540, 837, 60], ['affiche', 7.0, 796, 328, 98], ['bille', 4.4, 536, 954, 58], ['cafe', 7.4, 540, 774, 70], ['gravure', 5.0, 369, 545, 40], ['egypte', 3.0, 540, 700, 80],
    ['grotte', 4.6, 427, 1332, 60], ['vase', 4.4, 540, 945, 70], ['persane', 6.6, 792, 666, [50, 120]], ['papel', 7.4, 270, 292, 50], ['points', 5.4, 922, 248, 80], ['cyanotype', 8.4, 850, 365, 84], ['rayonx', 5.4, 630, 972, 60], ['tangram', 2.4, 324, 463, 26]];
  const N = M.length, D = N * T; let SRC = null, F = {}, pret = {};
  const film = i => F[i] || (F[i] = new Function(SRC[0] + '\n' + SRC[i + 1] + '\nreturn FILM;')());
  const image = (i, f) => { const [, t0] = M[i], x = pret[i] || (pret[i] = { c: toile(), f: null }); if (x.f !== f) { const fl = film(i), t = ((t0 + f / FPS) % fl.D + fl.D) % fl.D; x.c.g.reset(); fl.draw(x.c.g, t); x.f = f; } return x.c; };
  const vit = k => { const e = .10; return e * k + (1 - e) * (k < .28 ? 0 : io((k - .28) / .72)); };            // regarder un instant, puis plonger
  function monde(c, i, f, prof, u) { // dessine le monde i dans le repère courant, puis le suivant dans son ouverture ; u : avancée vers l'ouverture
    c.drawImage(image(i, f), 0, 0); if (!prof) return; const [, , x, y, r] = M[i], j = (i + 1) % N, a = sm(clamp(u * 1.12)), R = Math.hypot(W, H) / 2 / K * 1.02; c.save(); const p = new Path2D();
    if (Array.isArray(r)) { const w = lerp(r[0], W / K / 2 + 2, a), hh = lerp(r[1], H / K / 2 + 2, a); p.rect(x - w, y - hh, 2 * w, 2 * hh); } else p.arc(x, y, lerp(r, R, a), 0, TAU);
    c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = 0; c.save(); c.globalAlpha = 1 - a; c.strokeStyle = 'rgba(0,0,0,.35)'; c.lineWidth = 7; c.stroke(p); c.strokeStyle = 'rgba(255,250,235,.95)'; c.lineWidth = 3.2; c.stroke(p); c.restore();
    c.clip(p); c.translate(x - W / K / 2, y - H / K / 2); c.scale(1 / K, 1 / K); monde(c, j, f - Math.round(T * FPS), prof - 1, 0); c.restore(); }
  return { D, besoins: ['../../petites-boucles/source/commun.js', ...M.map(m => `../../petites-boucles/source/${m[0]}.js`)], recoit(s) { SRC = s; },
    draw(c, t) { const f = Math.round(t * FPS), n = Math.round(T * FPS * 10) / 10, i = Math.floor((f + 1e-6) / n) % N, u = (f - i * n) / n, g = Math.round(f - i * n), [, , x, y] = M[i], s = K ** vit(u);
      for (const k in F) if (![0, 1, 2, 3].some(d => (i + d) % N == k)) { delete F[k]; delete pret[k]; }                           // libère les mondes déjà traversés
      const X = (x - W / K / 2) / (1 - 1 / K), Y = (y - H / K / 2) / (1 - 1 / K); c.imageSmoothingQuality = 'high'; c.save(); c.translate(X, Y); c.scale(s, s); c.translate(-X, -Y); monde(c, i, g, 2, u); c.restore(); } };
})();
