// Briques de dessin : une boîte aux coins doux vue sous n'importe quel angle, un cylindre, un tube articulé.
import React from 'react';
import { clamp, f1, mel, mul, PI, poly, rr } from '../lib/maths';
import type { Peau } from './skins';

/** couleur d'une matière quand sa surface regarde vers l'azimut a (0 = caméra, + = droite) */
export const eclaire = (p: Peau, c: string, a: number, haut = 0) => {
  let L = .5 + .5 * Math.cos(a - p.az) + haut;
  if (p.mode === 'cel') return L > .52 ? c : mel(c, mul(c, p.ombre), .85);
  if (p.mode === 'croquis') return L > .6 ? c : mel(c, '#d9d5cc', .55);
  L = clamp(.5 + (L - .56) * p.force, 0, 1);
  return L < .5 ? mel(mel(c, mul(c, p.ombre), .95), c, L / .5) : mel(c, mel(c, p.cle, .62), (L - .5) / .5);
};

export interface Vue { th: number; c: number; s: number }
export const vue = (th: number): Vue => ({ th, c: Math.cos(th), s: Math.sin(th) });
/** repère d'une face de boîte : les dessins posés dessus tournent avec elle */
export const face = (v: Vue, f: 'avant' | 'droite' | 'gauche' | 'arriere', w: number, d: number): { m: string; vis: boolean; a: number } => {
  const g = { avant: [v.c, (d / 2) * v.s, v.s, v.c], droite: [-v.s, (w / 2) * v.c, v.c, -v.s], gauche: [v.s, (-w / 2) * v.c, -v.c, v.s], arriere: [-v.c, (-d / 2) * v.s, -v.s, -v.c] }[f];
  return { m: `matrix(${f1(g[0] * 1000) / 1000} 0 0 1 ${f1(g[1])} 0)`, vis: g[0] > .06, a: Math.atan2(g[2], g[3]) };
};
/** demi-largeur visible d'une boîte w × d dont les coins sont arrondis (vue de dessus) */
export const demi = (v: Vue, w: number, d: number, rp: number) => (w / 2 - rp) * Math.abs(v.c) + (d / 2 - rp) * Math.abs(v.s) + rp;

export const Boite: React.FC<{ id: string; p: Peau; v: Vue; w: number; h: number; d: number; r: number; rp?: number; y: number; c: string; crasse?: number; children?: React.ReactNode; coins?: [number, number, number, number]; contour?: number }> = ({ id, p, v, w, h, d, r, rp = r, y, c, crasse = 1, children, coins, contour }) => {
  const H = demi(v, w, d, rp), trace = rr(0, y, H * 2, h, coins ?? r), arrets: [number, number][] = [[-H, -PI / 2]];
  const faces: [number, number, number, number, number][] = [ // nx, nz, x au centre, demi-longueur plate projetée
    [v.s, v.c, (d / 2) * v.s, (w / 2 - rp) * v.c, 0], [v.c, -v.s, (w / 2) * v.c, (d / 2 - rp) * -v.s, 0], [-v.c, v.s, (-w / 2) * v.c, (d / 2 - rp) * v.s, 0], [-v.s, -v.c, (-d / 2) * v.s, (w / 2 - rp) * -v.c, 0]];
  faces.filter(f => f[1] > .03).sort((a, b) => a[2] - b[2]).forEach(f => { const a = Math.atan2(f[0], f[1]), l = Math.abs(f[3]); arrets.push([f[2] - l, a], [f[2] + l, a]); });
  arrets.push([H, PI / 2]);
  const dur = p.mode === 'cel', st: React.ReactElement[] = [];
  arrets.forEach(([x, a], i) => { const o = clamp((x + H) / (2 * H)), col = eclaire(p, c, a); if (dur && i && i % 2 === 1 && i < arrets.length - 1) { const m = clamp((arrets[i - 1][0] + x) / 2 / (2 * H) + .5); st.push(<stop key={'a' + i} offset={m} stopColor={eclaire(p, c, arrets[i - 1][1])} />, <stop key={'b' + i} offset={m} stopColor={col} />); } st.push(<stop key={i} offset={o} stopColor={col} />); });
  const trait = contour ?? p.contour, doux = p.mode === 'doux';
  return (
    <g filter={p.filtre}>
      <defs>
        <linearGradient id={id + 'g'} gradientUnits="userSpaceOnUse" x1={-H} x2={H} y1={0} y2={0}>{st}</linearGradient>
        <linearGradient id={id + 'v'} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={p.cle} stopOpacity={.5} /><stop offset=".3" stopColor={p.cle} stopOpacity={0} /><stop offset=".55" stopColor={mul(p.ombre, '#8a7a8a')} stopOpacity={0} /><stop offset="1" stopColor={mul(p.ombre, '#7a6a7c')} stopOpacity={.62} /></linearGradient>
        <linearGradient id={id + 'l'} x1={p.az > 0 ? 0 : 1} x2={p.az > 0 ? 1 : 0} y1="1" y2="0"><stop offset=".5" stopColor={p.liseré} stopOpacity={0} /><stop offset=".78" stopColor={p.liseré} stopOpacity={clamp(.85 * p.liseréF)} /><stop offset="1" stopColor={mel(p.liseré, '#ffffff', .4)} stopOpacity={clamp(p.liseréF)} /></linearGradient>
        <clipPath id={id + 'c'}><path d={trace} /></clipPath>
      </defs>
      <path d={trace} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        {doux && <path d={trace} fill={`url(#${id}v)`} />}
        {p.mode === 'cel' && <path d={rr(0, y + h * .5, H * 2.2, h * .34, 0)} fill={p.ombre} opacity=".28" />}
        {p.mode === 'croquis' && <><rect x={-H} y={y - h / 2} width={H * (1.05 - Math.sin(v.th) * .5)} height={h} fill="url(#p-hachure)" opacity=".75" /><rect x={-H} y={y + h * .16} width={H * 2} height={h} fill="url(#p-hachure2)" opacity=".55" /></>}
        {children}
        {doux && crasse * p.crasse > 0 && <><path d={trace} fill="url(#p-crasse)" opacity={clamp(.75 * crasse * p.crasse)} /><path d={trace} fill="none" stroke="url(#p-usure)" strokeWidth={h > 120 ? 40 : 22} opacity={clamp(.9 * crasse * p.crasse)} /></>}
        {p.mode === 'peluche' && <path d={rr(0, y, H * 2 - 24, h - 24, r)} fill="none" stroke="#d77fa6" strokeWidth="4" strokeDasharray="13 11" strokeLinecap="round" />}
        {(doux || dur) && p.liseréF > 0 && <path d={trace} fill="none" stroke={`url(#${id}l)`} strokeWidth={dur ? 12 : 9} />}
      </g>
      {trait > 0 && <path d={trace} fill="none" stroke={p.encre} strokeWidth={trait} strokeLinejoin="round" />}
      {p.mode === 'croquis' && <path d={trace} fill="none" stroke={p.encre} strokeWidth={1.6} opacity=".55" transform={`translate(3 -2) rotate(.7 0 ${y})`} />}
    </g>
  );
};

/** cylindre d'axe horizontal vu de trois quarts : enveloppe de deux ellipses */
export const cylindre = (x1: number, x2: number, rx: number, ry: number, y: number) => { const a = Math.min(x1, x2), b = Math.max(x1, x2); rx = Math.max(rx, .01); return `M${f1(a)} ${f1(y - ry)}H${f1(b)}A${f1(rx)} ${ry} 0 0 1 ${f1(b)} ${f1(y + ry)}H${f1(a)}A${f1(rx)} ${ry} 0 0 1 ${f1(a)} ${f1(y - ry)}Z`; };

/** segment de bras : tube de graphite annelé */
export const Tube: React.FC<{ a: number[]; b: number[]; l: number; p: Peau; loin?: boolean }> = ({ a, b, l, p, loin }) => {
  const c = loin ? mel(p.mat.graphite, mul(p.mat.graphite, p.ombre), .7) : p.mat.graphite, d = poly([a, b], false), n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ox = (-(b[1] - a[1]) / n) * l * .24, oy = ((b[0] - a[0]) / n) * l * .24, sg = oy > 0 || (oy === 0 && ox > 0) ? -1 : 1;
  return (
    <g strokeLinecap="round" fill="none" filter={p.filtre}>
      {p.contour > 0 && <path d={d} stroke={p.encre} strokeWidth={l + p.contour * 2} />}
      <path d={d} stroke={c} strokeWidth={l} />
      <path d={d} stroke={mel(c, '#000000', p.mode === 'croquis' ? .25 : .42)} strokeWidth={l} strokeDasharray="4 11" strokeLinecap="butt" />
      {p.mode !== 'croquis' && <path d={d} stroke={mel(c, p.cle, p.mode === 'cel' ? .5 : .42)} strokeWidth={l * .2} opacity={loin ? .35 : .85} transform={`translate(${f1(ox * sg)} ${f1(oy * sg)})`} />}
    </g>
  );
};
/** manchon jaune d'articulation, tourné selon le bras */
export const Manchon: React.FC<{ x: number; y: number; a: number; w: number; h: number; p: Peau; c?: string; loin?: boolean }> = ({ x, y, a, w, h, p, c = p.mat.jaune, loin }) => {
  const k = loin ? mel(c, mul(c, p.ombre), .7) : c;
  return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((a * 180) / PI)})`} filter={p.filtre}>
    <path d={rr(0, 0, w, h, 8)} fill={k} stroke={p.contour ? p.encre : 'none'} strokeWidth={p.contour * .85} />
    {p.mode !== 'croquis' && <path d={rr(0, (Math.cos(a) >= 0 ? -1 : 1) * h * .26, w * .7, h * .16, 3)} fill={mel(k, '#ffffff', .5)} opacity=".7" />}
    <path d={`M${-w * .16} ${-h * .4}V${h * .4}M${w * .16} ${-h * .4}V${h * .4}`} stroke={mel(k, '#000000', .4)} strokeWidth="2" opacity=".55" />
  </g>;
};
