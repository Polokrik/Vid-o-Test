// Le visage : deux yeux de lumière dessinés sur l'écran noir de la visière.
import React from 'react';
import { clamp, f1, lisse, mel, PI, poly, rr, TAU } from '../lib/maths';
import { M } from './mesures';
import type { Peau } from './skins';
import type { Vue } from './outils';

export type Forme = 'oeil' | 'etoile' | 'arc' | 'trait' | 'coeur' | 'spirale' | 'parasite';
export interface Visage {
  w: number; h: number;            // taille des yeux
  haut: number; bas: number;       // paupières, 0 ouvert, 1 fermé
  ang: number;                     // inclinaison des paupières : + colère, - tristesse
  pup: number; px: number; py: number; // pupille : taille, regard (-1..1)
  cligne: number; forme: Forme; lueur: number;
  teinte?: string;                 // couleur de l'écran quand il s'énerve
  joues: number; goutte: number; tremble: number;
  brillants: number;               // 1 = normal, 3 = triple reflet « adorable »
  dedans: number;                  // minuscules vrais yeux horrifiés dans les yeux géants
  texte?: string;                  // texte de la boîte reflété dans la visière
  iris?: string;
}
export const NEUTRE: Visage = { w: 1, h: 1, haut: 0, bas: 0, ang: 0, pup: 1, px: 0, py: 0, cligne: 0, forme: 'oeil', lueur: 1, joues: 0, goutte: 0, tremble: 0, brillants: 1, dedans: 0 };
export const EXPR: Record<string, Partial<Visage>> = {
  curieux: { w: 1, h: 1.05, px: .3, py: -.1 },
  timide: { h: .82, w: .92, haut: .22, py: .75, px: -.7, joues: 1, pup: .95 },
  excite: { forme: 'arc', w: 1.12, joues: .35 },
  inquiet: { w: .76, h: .76, haut: .14, ang: -13, pup: .86, py: .1, goutte: 1 },
  determine: { w: 1.04, h: .92, haut: .3, ang: 17, pup: 1, py: -.1 },
  ravi: { forme: 'etoile', w: 1.18, h: 1.12, joues: .4 },
  blase: { w: 1.08, h: .9, haut: .5, pup: .92, py: .12 },
  horrifie: { w: 1.22, h: 1.24, pup: .34, tremble: 1 },
  furieux: { w: 1.08, h: .94, haut: .33, ang: 21, bas: .1, pup: .95, teinte: '#ff9a3d' },
  emerveille: { w: 1.14, h: 1.18, pup: 1.22, py: -.6, brillants: 2 },
  doux: { h: .95, haut: .2, py: .62, pup: 1.1, joues: .5, ang: -5 },
};

/** la visière est bombée : place un point de sa surface sur l'écran, et dit combien il est écrasé */
const Z0 = M.tete.d / 2 + 7, C = 42 / (M.visiere.w / 2) ** 2;
export const surVisiere = (X: number, v: Vue): [number, number] => {
  const pli = Math.abs(v.s) < 1e-4 ? (v.s < 0 ? -1e9 : 1e9) : v.c / (2 * C * v.s), x = v.s >= 0 ? Math.min(X, pli) : Math.max(X, pli);
  return [x * v.c + (Z0 - C * x * x) * v.s, clamp(v.c - 2 * C * X * v.s, 0, 1.2)];
};
const contourVisiere = (w: number, h: number, r: number, v: Vue, y: number) => {
  const pts: number[][] = [], n = 14, X = w / 2, Y = h / 2;
  const coin = (cx: number, cy: number, a0: number) => { for (let i = 0; i <= n; i++) { const a = a0 + (i / n) * PI / 2, k = .86; pts.push([cx + Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** k * r, cy + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** k * r]); } };
  const bord = (x0: number, x1: number, yy: number) => { for (let i = 1; i < 8; i++) pts.push([x0 + ((x1 - x0) * i) / 8, yy]); };
  coin(X - r, Y - r, 0); bord(X - r, -X + r, Y); coin(-X + r, Y - r, PI / 2); coin(-X + r, -Y + r, PI); bord(-X + r, X - r, -Y); coin(X - r, -Y + r, 1.5 * PI);
  const pli = Math.abs(v.s) < 1e-4 ? 1e9 : Math.abs(v.c / (2 * C * v.s)), sg = Math.sign(v.s); // vue de profil : le bord caché suit l'arrondi du casque au lieu d'être droit
  const xm = sg * surVisiere(sg * pli, v)[0]; return poly(pts.map(([a, b]) => { const x = surVisiere(a, v)[0]; return [pli < X ? sg * Math.min(sg * x, xm - 30 * Math.abs(b / Y) ** 3) : x, b + y]; }));
};
const etoile = (R: number, r: number, n = 5, a0 = -PI / 2) => { const p: number[][] = []; for (let i = 0; i < n * 2; i++) { const a = a0 + (i * PI) / n, q = i % 2 ? r : R; p.push([Math.cos(a) * q, Math.sin(a) * q]); } return poly(p); };
export const COEUR = 'M0 34C-46 4 -40 -34 -16 -32C-6 -31 0 -22 0 -16C0 -22 6 -31 16 -32C40 -34 46 4 0 34Z';

export const Visiere: React.FC<{ id: string; p: Peau; v: Vue; f: Visage; y: number; haut: number; t: number; cote: (c: string) => string }> = ({ id, p, v, f, y, haut, t, cote }) => {
  if (Math.abs(v.th) > 2.1) return null;
  const { w, h, r } = M.visiere, Y = y + M.visiere.dy + haut, vit = contourVisiere(w, h, r, v, Y), cadre = contourVisiere(w + 40, h + 40, r + 18, v, Y);
  const dos = `translate(${f1(-9 * v.s)} 1.5)`, encre = p.contour, croquis = p.mode === 'croquis', col = f.teinte ?? p.oeil, tr = f.tremble;
  const oeil = (s: number) => {
    const [x, k] = surVisiere(s * 58 * (1 + (f.w - 1) * .28), v), W = 66 * f.w, H = 80 * f.h * (1 - .94 * f.cligne), cy = Y + 2;
    if (k < .08) return null;
    const jx = tr * 3 * Math.sin(t * 2.9 + s), jy = tr * 2.4 * Math.sin(t * 3.7 + 2 * s), T = `translate(${f1(x + jx - 4 * v.s)} ${f1(cy + jy)}) scale(${f1(k * 100) / 100} 1)`;
    if (f.forme === 'etoile') { const z = 1 + .06 * Math.sin(t * .5 + s); return <g key={s} transform={T}><path d={etoile(46 * f.w * z, 21 * f.w * z, 5, -PI / 2 + .1 * Math.sin(t * .21 + s))} fill="#ffe08a" stroke="#ffe08a" strokeWidth="9" strokeLinejoin="round" /><circle cx="-9" cy="-9" r="8" fill="#fff" /></g>; }
    if (f.forme === 'arc') return <path key={s} transform={T} d={`M${-30 * f.w} 15Q0 ${-46} ${30 * f.w} 15`} fill="none" stroke={col} strokeWidth="16" strokeLinecap="round" />;
    if (f.forme === 'trait') return <path key={s} transform={T} d={rr(0, 0, 70 * f.w, 14, 7)} fill={col} />;
    if (f.forme === 'coeur') return <path key={s} transform={T + ` scale(${1.2 * f.w + .06 * Math.sin(t * .6)})`} d={COEUR} fill="#ff7d9c" />;
    if (f.forme === 'spirale') { const q: number[][] = []; for (let i = 0; i < 40; i++) { const a = i * .42 + t * .25 * s; q.push([Math.cos(a) * i * .9, Math.sin(a) * i * .9]); } return <path key={s} transform={T} d={lisse(q)} fill="none" stroke={col} strokeWidth="8" strokeLinecap="round" />; }
    if (f.forme === 'parasite') return <g key={s} transform={T}>{[0, 1, 2, 3, 4].map(i => <rect key={i} x={-34 + 16 * Math.sin(i * 7.3 + t * 5 + s)} y={-40 + i * 17} width="68" height="13" fill={['#8ff', '#fff', '#f8a', '#fff', '#8ff'][i]} />)}</g>;
    // l'œil ordinaire : forme pleine, coupée par les deux paupières
    const Rr = Math.min(W, H) * .47, yh = -H / 2 + H * f.haut, yb = H / 2 - H * f.bas, pente = Math.tan((f.ang * PI) / 180) * W * .5 * -s, q = H < 14 ? 0 : 1;
    const R = Math.min(W, H) * .33 * f.pup, gx = f.px * (W / 2 - R * .72), gy = f.py * (H / 2 - R * .72), cid = id + 'o' + (s > 0 ? 'd' : 'g');
    return (
      <g key={s} transform={T}>
        <defs><clipPath id={cid}><path d={poly([[-W, yh - pente * 2], [W, yh + pente * 2], [W, yb], [-W, yb]])} /></clipPath><clipPath id={cid + 'f'}><path d={rr(0, 0, W, H, Rr)} /></clipPath>
          <radialGradient id={cid + 'g'} cx=".42" cy=".36" r=".75"><stop offset="0" stopColor="#ffffff" /><stop offset=".55" stopColor={col} /><stop offset="1" stopColor={mel(col, '#e09a3e', croquis ? 0 : .42)} /></radialGradient></defs>
        <g clipPath={`url(#${cid})`}>
          <path d={rr(0, 0, W, H, Rr)} fill={`url(#${cid}g)`} />
          {q > 0 && <g clipPath={`url(#${cid}f)`}>
            {f.iris && <><ellipse cx={gx} cy={gy} rx={R * 1.28} ry={R * 1.36} fill={f.iris} /><ellipse cx={gx} cy={gy + R * .5} rx={R * .9} ry={R * .7} fill="#fff" opacity=".35" /></>}
            <ellipse cx={gx} cy={gy} rx={R} ry={R * 1.06} fill={p.pupille} />
            <circle cx={gx + R * .4 - R * .82 * f.dedans} cy={gy - R * .4 - R * .16 * f.dedans} r={R * .34 * (1 - .22 * f.dedans)} fill="#fff" /><circle cx={gx - R * .4} cy={gy + R * .42} r={R * .16} fill="#fff" opacity={.85 * (1 - f.dedans)} />
            {f.brillants > 1 && f.dedans < .5 && <circle cx={gx - R * .34} cy={gy - R * .46} r={R * .2 * (f.brillants - 1)} fill="#fff" />}
            {f.brillants > 2 && <path transform={`translate(${gx + R * (.3 + .16 * f.dedans)} ${gy + R * (.3 - .86 * f.dedans)})`} d={etoile(R * .34, R * .1, 4, t * .06)} fill="#fff" />}
            {f.dedans > 0 && <g opacity={f.dedans} transform={`translate(${gx + 2.2 * Math.sin(t * 3.1)} ${gy + R * .3})`}><ellipse rx={R * .47} ry={R * .52} fill="#17141a" /><ellipse rx={R * .4} ry={R * .45} fill={P_OEIL} /><circle cx={0} cy={R * .03} r={R * .11} fill="#17141a" /></g>}
          </g>}
        </g>
      </g>);
  };
  const joue = (s: number) => { const [x, k] = surVisiere(s * 100, v); return k > .1 && <ellipse key={'j' + s} cx={x} cy={Y + 46} rx={20 * k} ry={10} fill="#ff8f86" opacity={.75 * f.joues} />; };
  const [gx] = surVisiere(104, v);
  return (
    <g>
      <defs>
        <clipPath id={id + 'v'}><path d={vit} /></clipPath>
        <linearGradient id={id + 'n'} x1="0" x2=".35" y1="0" y2="1"><stop offset="0" stopColor={mel(p.visiere, '#5d6b78', .38)} /><stop offset=".45" stopColor={p.visiere} /><stop offset="1" stopColor={mel(p.visiere, '#000000', .3)} /></linearGradient>
      </defs>
      <g filter={p.filtre}>
        <path d={cadre} transform={dos} fill={cote(mel(p.mat.jaune, '#6a4218', croquis ? 0 : .45))} stroke={encre ? p.encre : 'none'} strokeWidth={encre} />
        <path d={cadre} fill={cote(p.mat.jaune)} stroke={encre ? p.encre : 'none'} strokeWidth={encre} strokeLinejoin="round" />
        {p.mode !== 'croquis' && <path d={contourVisiere(w + 30, h + 30, r + 13, v, Y)} fill="none" stroke={mel(p.mat.jaune, '#ffffff', .6)} strokeWidth="3.5" opacity=".75" />}
        {p.crasse > 0 && p.mode === 'doux' && <path d={cadre} fill="url(#p-crasse)" opacity={clamp(.8 * p.crasse)} />}
      </g>
      <path d={vit} fill={`url(#${id}n)`} stroke={encre ? p.encre : '#000'} strokeWidth={Math.max(encre, 3)} />
      <g clipPath={`url(#${id}v)`}>
        {!croquis && <g opacity={.3 * f.lueur} filter="url(#f-flou16)">{oeil(-1)}{oeil(1)}</g>}
        <g filter={croquis ? undefined : 'url(#f-lueur)'}>{oeil(-1)}{oeil(1)}{f.joues > 0 && [joue(-1), joue(1)]}</g>
        {f.goutte > 0 && <path d="M0 -20C12 -4 13 6 0 12C-13 6 -12 -4 0 -20Z" transform={`translate(${gx - 4} ${Y - 40 + 26 * ((t * .035) % 1)}) scale(${.9 * f.goutte})`} fill="#9fe6ee" opacity=".95" />}
        {f.texte !== undefined && <text x={0} y={Y + 62} textAnchor="middle" fontFamily="Inter" fontWeight="600" fontSize="24" fill="#a8fff0" opacity=".5" transform={`translate(${v.s * 60} 0) scale(-1 1)`}>{f.texte}</text>}
        {!croquis && <path d={vit} fill="url(#p-balayage)" />}
        <path d={poly([[-190, Y - 90], [-96, Y - 90], [-168, Y + 90], [-262, Y + 90]].map(q => [q[0] + 90 + v.s * 40, q[1]]))} fill="#fff" opacity={p.mode === 'cel' ? .2 : .075} />
        <path d={poly([[-78, Y - 90], [-58, Y - 90], [-130, Y + 90], [-150, Y + 90]].map(q => [q[0] + 90 + v.s * 40, q[1]]))} fill="#fff" opacity={p.mode === 'cel' ? .2 : .075} />
      </g>
      {!croquis && <path d={contourVisiere(w - 16, h - 16, r - 6, v, Y)} fill="none" stroke="#fff" strokeWidth="2" opacity=".1" />}
    </g>
  );
};
const P_OEIL = '#fff0cf';
export const nombreTours = TAU;
