// Petites fonctions communes. Tout est déterministe : aucune image ne dépend du hasard du navigateur.
export const PI = Math.PI, TAU = PI * 2;
export const clamp = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const ss = (k: number) => k * k * (3 - 2 * k);                    // entrée et sortie douces
export const dehors = (k: number) => 1 - (1 - k) ** 3;                   // arrive vite, se pose
export const dedans = (k: number) => k ** 3;                             // part lentement
export const rebond = (k: number, a = 1.7) => { const u = k - 1; return 1 + u * u * ((a + 1) * u + a); };
export const cloche = (k: number) => Math.sin(clamp(k) * PI);
export const bosse = (t: number, a: number, b: number, c: number, d: number) => ss(seg(t, a, b)) * (1 - ss(seg(t, c, d)));
export const deg = (d: number) => (d * PI) / 180;

/** hasard à graine : même graine, même suite */
export const hasard = (g: number) => { let a = (g * 2654435761) >>> 0 || 1; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
export const h1 = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
/** bruit lisse à une dimension, entre -1 et 1 */
export const bruit = (x: number, s = 0) => { const i = Math.floor(x), f = x - i; return lerp(h1(i, s), h1(i + 1, s), ss(f)) * 2 - 1; };

/** Suite de poses qui s'enchaînent sans s'arrêter (Hermite monotone) : [image, valeur] */
export type Cles = [number, number][];
export const flot = (t: number, c: Cles): number => {
  const n = c.length; if (t <= c[0][0]) return c[0][1]; if (t >= c[n - 1][0]) return c[n - 1][1];
  let i = 0; while (t > c[i + 1][0]) i++;
  const p = (j: number) => (c[j + 1][1] - c[j][1]) / (c[j + 1][0] - c[j][0]);
  const m = (j: number) => { if (j === 0 || j === n - 1) return 0; const a = p(j - 1), b = p(j); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const h = c[i + 1][0] - c[i][0], k = (t - c[i][0]) / h, k2 = k * k, k3 = k2 * k;
  return (2 * k3 - 3 * k2 + 1) * c[i][1] + (k3 - 2 * k2 + k) * h * m(i) + (-2 * k3 + 3 * k2) * c[i + 1][1] + (k3 - k2) * h * m(i + 1);
};

/** Ressort amorti qui poursuit une cible ; simulé une fois pour tout le film à 120 pas par seconde. */
export const ressort = (cible: (t: number) => number, n: number, raideur: number, amorti: number, ips = 30): ((t: number) => number) => {
  const pas = 4, dt = 1 / (ips * pas), v: number[] = [cible(0)]; let x = v[0], u = 0;
  for (let i = 1; i <= n * pas; i++) { const a = raideur * (cible(i / pas) - x) - amorti * u; u += a * dt; x += u * dt; v.push(x); }
  return t => { const k = clamp(t, 0, n) * pas, i = Math.min(v.length - 2, Math.floor(k)); return lerp(v[i], v[i + 1], k - i); };
};

// ---- couleurs
export const rvb = (h: string) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const hex = (c: number[]) => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
export const mel = (a: string, b: string, k: number) => { const x = rvb(a), y = rvb(b); return hex(x.map((v, i) => lerp(v, y[i], k))); };
/** multiplie deux couleurs : la lumière teinte la matière */
export const mul = (a: string, b: string) => { const x = rvb(a), y = rvb(b); return hex(x.map((v, i) => (v * y[i]) / 255)); };

// ---- tracés
export const f1 = (v: number) => Math.round(v * 10) / 10;
/** rectangle arrondi centré ; n > 1 donne des coins plus « superellipse » */
export const rr = (cx: number, cy: number, w: number, h: number, r: number | [number, number, number, number]) => {
  const [a, b, c, d] = (Array.isArray(r) ? r : [r, r, r, r]).map(v => Math.min(v, w / 2, h / 2)), x = cx - w / 2, y = cy - h / 2, k = .45;
  return `M${f1(x + a)} ${f1(y)}H${f1(x + w - b)}C${f1(x + w - b * k)} ${f1(y)} ${f1(x + w)} ${f1(y + b * k)} ${f1(x + w)} ${f1(y + b)}V${f1(y + h - c)}C${f1(x + w)} ${f1(y + h - c * k)} ${f1(x + w - c * k)} ${f1(y + h)} ${f1(x + w - c)} ${f1(y + h)}H${f1(x + d)}C${f1(x + d * k)} ${f1(y + h)} ${f1(x)} ${f1(y + h - d * k)} ${f1(x)} ${f1(y + h - d)}V${f1(y + a)}C${f1(x)} ${f1(y + a * k)} ${f1(x + a * k)} ${f1(y)} ${f1(x + a)} ${f1(y)}Z`;
};
export const poly = (p: number[][], ferme = true) => 'M' + p.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') + (ferme ? 'Z' : '');
/** courbe lisse passant par des points */
export const lisse = (p: number[][], ferme = false) => {
  const n = p.length, g = (i: number) => (ferme ? p[(i + n) % n] : p[clamp(i, 0, n - 1)]); let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (ferme ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (ferme ? 'Z' : '');
};
/** Bras à deux segments : renvoie le coude. sens = 1 ou -1 */
export const coude = (a: number[], b: number[], l1: number, l2: number, sens: number): number[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - .5), c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), t = Math.atan2(dy, dx) + sens * Math.acos(c);
  return [a[0] + Math.cos(t) * l1, a[1] + Math.sin(t) * l1];
};
