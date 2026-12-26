// Outils de décor : herbe, feuillage, pierres, immeubles, nuages. Tout est à graine.
import React from 'react';
import { clamp, f1, hasard, lerp, lisse, mel, PI, poly, rr, TAU } from '../lib/maths';

export const herbe = (x0: number, x1: number, y: number, n: number, h: number, g: number, pli = .35, l = 5) => { const r = hasard(g); let d = ''; for (let i = 0; i < n; i++) { const x = lerp(x0, x1, r()), H = h * (.45 + .75 * r()), b = (r() - .5) * 2 * pli * H + pli * H * .3, w = l * (.6 + r() * .7); d += `M${f1(x - w / 2)} ${f1(y)}Q${f1(x + b * .25)} ${f1(y - H * .6)} ${f1(x + b)} ${f1(y - H)}Q${f1(x + b * .25 + w * .7)} ${f1(y - H * .5)} ${f1(x + w / 2)} ${f1(y)}Z`; } return d; };
export const feuille = (x: number, y: number, s: number, a: number) => { const c = Math.cos(a), q = Math.sin(a), P = (u: number, v: number) => `${f1(x + (u * c - v * q) * s)} ${f1(y + (u * q + v * c) * s)}`; return `M${P(0, 0)}C${P(.3, -.5)} ${P(.8, -.4)} ${P(1, 0)}C${P(.8, .4)} ${P(.3, .5)} ${P(0, 0)}Z`; };
/** masse de feuilles : sombres dessous, claires du côté de la lumière */
export const Feuillage: React.FC<{ cx: number; cy: number; rx: number; ry: number; n: number; s: number; g: number; c: string[]; lx?: number; ly?: number }> = ({ cx, cy, rx, ry, n, s, g, c, lx = .6, ly = -.7 }) => {
  const r = hasard(g), T = c.map(() => ''); const m = c.length;
  for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) { const a = r() * TAU, q = Math.sqrt(r()) * (1 - k * .1), x = Math.cos(a) * q + (k / m) * lx * .45, y = Math.sin(a) * q + (k / m) * ly * .45; if (k && x * lx + y * ly < (k / m) * .55 - .45 + r() * .35) continue; T[k] += feuille(cx + x * rx, cy + y * ry, s * (.6 + .7 * r()), r() * TAU); }
  return <g>{T.map((d, k) => <path key={k} d={d} fill={c[k]} />)}</g>;
};
export const Nuage: React.FC<{ x: number; y: number; w: number; h: number; g: number; c: string; o?: number }> = ({ x, y, w, h, g, c, o = 1 }) => { const r = hasard(g); return <g opacity={o}>{Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={x + (r() - .5) * w} cy={y + (r() - .5) * h * .5} rx={w * (.1 + .16 * r())} ry={h * (.16 + .26 * r())} fill={c} />)}</g>; };
/** pierres taillées, posées en rangs */
export const Pierres: React.FC<{ x0: number; x1: number; y0: number; rangs: number[]; l: [number, number]; g: number; c: string[]; joint: string; clair: string; r?: number }> = ({ x0, x1, y0, rangs, l, g, c, joint, clair, r: ray = 12 }) => {
  const r = hasard(g), o: React.ReactNode[] = []; let y = y0;
  o.push(<rect key="j" x={x0} y={y0} width={x1 - x0} height={rangs.reduce((a, b) => a + b, 0)} fill={joint} />);
  rangs.forEach((h, j) => { let x = x0 - r() * l[1]; while (x < x1) { const w = lerp(l[0], l[1], r()), col = mel(c[Math.floor(r() * c.length)], '#000000', r() * .12), pts = [[x + 5, y + 5], [x + w - 5, y + 5], [x + w - 5, y + h - 4], [x + 5, y + h - 4]].map(p => [p[0] + (r() - .5) * 8, p[1] + (r() - .5) * 7]); const d = rond(pts, ray);
    o.push(<g key={j + '_' + x}><path d={d} fill={col} /><path d={`M${pts[0][0] + ray} ${pts[0][1] + 3}L${pts[1][0] - ray} ${pts[1][1] + 3}`} stroke={clair} strokeWidth="6" opacity=".55" strokeLinecap="round" /><path d={`M${pts[3][0] + ray} ${pts[3][1] - 4}L${pts[2][0] - ray} ${pts[2][1] - 4}`} stroke="#000" strokeWidth="9" opacity=".16" strokeLinecap="round" />{r() > .55 && <path d={lisse([[x + w * r(), y + 6], [x + w * (.3 + .4 * r()), y + h * .4], [x + w * (.2 + .6 * r()), y + h * .8]])} fill="none" stroke={joint} strokeWidth="2.6" opacity=".7" />}{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x + r() * w} cy={y + 8 + r() * (h - 16)} r={1.5 + r() * 5} fill={r() > .5 ? clair : '#000'} opacity=".13" />)}</g>); x += w; } y += h; });
  return <g>{o}</g>;
};
/** polygone aux coins arrondis */
export const rond = (p: number[][], r: number) => { const n = p.length; let d = ''; for (let i = 0; i < n; i++) { const a = p[(i + n - 1) % n], b = p[i], c = p[(i + 1) % n], q = (u: number[], v: number[]) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, k = Math.min(r, l / 2) / l; return [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k]; }, s = q(b, a), e = q(b, c); d += `${i ? 'L' : 'M'}${f1(s[0])} ${f1(s[1])}Q${f1(b[0])} ${f1(b[1])} ${f1(e[0])} ${f1(e[1])}`; } return d + 'Z'; };
export const cable = (x0: number, y0: number, x1: number, y1: number, creux: number) => `M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + creux * 2} ${x1} ${y1}`;
export const Degrade: React.FC<{ id: string; s: [number, string, number?][]; h?: boolean; user?: number[] }> = ({ id, s, h, user }) => <linearGradient id={id} {...(user ? { gradientUnits: 'userSpaceOnUse', x1: user[0], y1: user[1], x2: user[2], y2: user[3] } : h ? { x1: 0, x2: 1, y1: 0, y2: 0 } : { x1: 0, x2: 0, y1: 0, y2: 1 })}>{s.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>;
export { clamp, f1, hasard, lerp, lisse, mel, PI, poly, rr, TAU };
