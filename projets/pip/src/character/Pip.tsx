// Pip, marionnette 2D dont chaque pièce est une petite boîte : elle tourne sans changer de dessin.
import React from 'react';
import { bruit, clamp, coude, deg, f1, lerp, lisse, mel, mul, PI, poly, rr, TAU } from '../lib/maths';
import { M } from './mesures';
import { PEAUX, NomPeau, Peau } from './skins';
import { Boite, cylindre, demi, eclaire, face, Manchon, Tube, vue, Vue } from './outils';
import { COEUR, NEUTRE, Visage, Visiere } from './visage';
import { Pousse } from './Pousse';

/** angles des trois doigts (degrés depuis l'axe du bras), et repli de la dernière phalange */
export const PINCES = {
  ouverte: [-46, 40, 6, 30, .9], fermee: [-15, 13, 0, 62, .8], pince: [-27, 25, 2, 44, .95], pointe: [-70, 66, 0, 74, 1.12], tape: [-62, 58, 4, 80, 1.1], accroche: [-24, 24, 0, 96, .9], salut: [-52, 48, 0, 12, 1.05],
} satisfies Record<string, number[]>;
export type Pince = keyof typeof PINCES | number[];
export const melPince = (a: Pince, b: Pince, k: number): number[] => { const x = Array.isArray(a) ? a : PINCES[a], y = Array.isArray(b) ? b : PINCES[b]; return x.map((v, i) => lerp(v, y[i], k)); };
export interface Bras { x: number; y: number; rot: number; pince: Pince; sens?: number; etire?: number } // etire : bras télescopique, 1 = longueur normale

export interface Pose {
  x: number; y: number; s: number;      // place des roues au sol, taille
  yaw: number; cou: number;             // corps et tête, en degrés : 0 face, 90 profil droit, 180 dos
  tete: number; leve: number;           // penche la tête (degrés) ; lève (+1) ou baisse (-1) le regard
  corps: number; penche: number; sq: number; // caisse sur ses suspensions, inclinaison, écrasement
  susp: number[]; dist: number;         // quatre suspensions, distance parcourue par les roues
  ant: [number, number]; vent: number; flotte: number; // bout de l'antenne, sens et force du drapeau
  g: Bras; d: Bras;                     // pinces, repère du corps ; g = son côté droit à lui, le plus proche quand il roule vers la droite
  f: Partial<Visage>;
  trappe: number; dansTrappe: number; pousse: 'g' | 'd' | null; pli: number; casque?: boolean;
  noeud: number; ombre: number; t: number; plots?: boolean; pompon?: number; dDevant?: boolean; // dDevant : le bras éloigné passe devant la caisse (quand il range la pousse)
}
export const REPOS: Pose = { x: 0, y: 0, s: 1, yaw: 38, cou: 0, tete: 0, leve: 0, corps: 0, penche: 0, sq: 1, susp: [0, 0, 0, 0], dist: 0, ant: [0, 0], vent: -1, flotte: .4, g: { x: -92, y: -96, rot: 80, pince: 'ouverte' }, d: { x: 150, y: -110, rot: 80, pince: 'ouverte' }, f: {}, trappe: 0, dansTrappe: 0, pousse: null, pli: 0, noeud: 0, ombre: 1, t: 0 };

const Roue: React.FC<{ s: number; z: number; v: Vue; p: Peau; dy: number; rot: number; loin: boolean; mode?: boolean }> = ({ s, z, v, p, dy, rot, loin }) => {
  const R = M.roue.r, L = M.roue.l / 2, prof = z * v.c - s * M.roue.x * v.s, cy = -R + dy + prof * .1, x1 = s * (M.roue.x - L) * v.c + z * v.s, x2 = s * (M.roue.x + L) * v.c + z * v.s, rx = Math.max(R * Math.abs(v.s), 11 * Math.abs(v.c)), dehorsVu = -s * v.s > .03;
  const xf = dehorsVu ? x2 : -s * v.s < -.03 ? x1 : null, sombre = (c: string) => (loin ? mel(c, mul(c, p.ombre), .8) : c), c = sombre(p.mat.caoutchouc), cr = p.mode === 'croquis', carre = p.mode === 'brique';
  const bandes = Array.from({ length: carre ? 10 : 16 }, (_, i) => { const a = (i / (carre ? 10 : 16)) * TAU + rot, u = Math.cos(a) * Math.sign(v.c || 1), y = cy + R * Math.sin(a), dx = R * Math.cos(a) * v.s; return u > .05 && Math.abs(v.c) > .12 ? <path key={i} d={`M${f1(x1 + dx)} ${f1(y)}L${f1(x2 + dx)} ${f1(y)}`} stroke={cr ? p.encre : mel(c, '#000000', .55)} strokeWidth={(carre ? 9 : 6) * Math.max(.25, Math.abs(Math.cos(a)))} opacity={cr ? .5 : 1} /> : null; });
  const kx = Math.max(Math.abs(v.s), .01), jaune = sombre(p.mat.jaune), T = xf === null ? '' : `translate(${f1(xf)} ${f1(cy)}) scale(${kx} 1) rotate(${f1((rot * 180) / PI * (v.s >= 0 ? 1 : -1))})`;
  const crans = Array.from({ length: carre ? 10 : 16 }, (_, i) => { const a = (i / (carre ? 10 : 16)) * TAU, q = .1; return poly([[Math.cos(a - q) * R * .9, Math.sin(a - q) * R * .9], [Math.cos(a - q) * R * 1.03, Math.sin(a - q) * R * 1.03], [Math.cos(a + q) * R * 1.03, Math.sin(a + q) * R * 1.03], [Math.cos(a + q) * R * .9, Math.sin(a + q) * R * .9]]); }).join('');
  return (
    <g filter={p.filtre}>
      <path d={cylindre(x1, x2, rx, R, cy)} fill={mel(c, p.cle, cr ? 0 : .1)} stroke={p.contour ? p.encre : 'none'} strokeWidth={p.contour} strokeLinejoin="round" />
      {bandes}
      {xf !== null && <g transform={T}>
        <circle r={R} fill={c} stroke={p.contour ? p.encre : mel(c, '#000000', .3)} strokeWidth={p.contour || 1.5} vectorEffect="non-scaling-stroke" />
        <path d={crans} fill={mel(c, '#000000', cr ? .1 : .4)} /><circle r={R * .82} fill="none" stroke={mel(c, p.cle, cr ? 0 : .28)} strokeWidth="2.5" />
        {dehorsVu ? <>
          <circle r={R * .6} fill={mel(jaune, '#5a3812', cr ? 0 : .42)} stroke={p.contour ? p.encre : 'none'} strokeWidth={p.contour * .7} />
          <circle r={R * .53} fill={jaune} /><path d={rr(0, 0, 9, R * .92, 3) + rr(0, 0, R * .92, 9, 3)} fill={mel(jaune, '#5a3812', cr ? .12 : .4)} transform="rotate(22)" />
          <circle r={R * .22} fill={sombre(p.mat.graphite)} /><circle r={R * .1} cx={-2} cy={-3} fill={mel(p.mat.graphite, '#ffffff', .5)} />
        </> : <circle r={R * .5} fill={mel(c, '#000000', .35)} />}
      </g>}
      {p.mode === 'doux' && !loin && xf !== null && <g transform={`translate(${f1(xf)} ${f1(cy)}) scale(${kx} 1)`}><path d={`M${-R * .92} -8A${R * .93} ${R * .93} 0 0 1 ${R * .3} ${-R * .88}`} fill="none" stroke={p.az > 0 ? p.liseré : 'none'} strokeWidth="4" opacity=".0" /><path d={`M${R * .25} ${-R * .9}A${R * .93} ${R * .93} 0 0 1 ${R * .92} -6`} fill="none" stroke={p.liseré} strokeWidth="5" opacity={.75 * clamp(p.liseréF)} strokeLinecap="round" /></g>}
      {p.crasse > .3 && xf !== null && <g transform={`translate(${f1(xf)} ${f1(cy)}) scale(${kx} 1)`}><circle r={R} fill="url(#p-crasse)" opacity={clamp(.8 * p.crasse)} /></g>}
    </g>);
};

const PinceDessin: React.FC<{ x: number; y: number; a: number; q: number[]; p: Peau; loin?: boolean }> = ({ x, y, a, q, p, loin }) => {
  const c = loin ? mel(p.mat.graphite, mul(p.mat.graphite, p.ombre), .7) : p.mat.graphite, clair = mel(c, p.cle, p.mode === 'croquis' ? 0 : .38), e = p.contour;
  const doigt = (ang: number, repli: number, l: number, i: number) => { const s = i === 2 ? 0 : Math.sign(ang) || 1, A = deg(ang), L = 27 * l, k = [13 + Math.cos(A) * L, Math.sin(A) * L], B = A - s * deg(repli), b = [k[0] + Math.cos(B) * L * .84, k[1] + Math.sin(B) * L * .84], d = poly([[10, Math.sin(A) * 8], k, b], false); return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">{e > 0 && <path d={d} stroke={p.encre} strokeWidth={13 + e * 2} />}<path d={d} stroke={c} strokeWidth="13" /><path d={d} stroke={clair} strokeWidth="3" opacity=".7" transform="translate(-1 -3)" /><circle cx={k[0]} cy={k[1]} r="5" fill={p.mat.jaune} stroke="none" /></g>; };
  return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1((a * 180) / PI)})`} filter={p.filtre}>
    {doigt(q[2], q[3] * .25, q[4] * .96, 2)}
    <circle r="15" cx="4" fill={c} stroke={e ? p.encre : 'none'} strokeWidth={e} />
    {doigt(q[0], q[3], q[4], 0)}{doigt(q[1], q[3], q[4], 1)}
  </g>;
};

const Brasse: React.FC<{ s: number; b: Bras; v: Vue; p: Peau; loin: boolean; dy: number }> = ({ s, b, v, p, loin, dy }) => {
  const S = [s * M.bras.x * v.c, M.bras.y + dy], T0 = [b.x, b.y], n = Math.hypot(T0[0] - S[0], T0[1] - S[1]), al = clamp(n / (M.bras.l1 + M.bras.l2 - 8), 1, b.etire ?? 1), l1 = M.bras.l1 * al, l2 = M.bras.l2 * al, k = Math.min(1, (l1 + l2 - 1) / n), T = [S[0] + (T0[0] - S[0]) * k, S[1] + (T0[1] - S[1]) * k];
  const E = coude(S, T, l1, l2, b.sens ?? (s < 0 ? 1 : -1)), a1 = Math.atan2(E[1] - S[1], E[0] - S[0]), a2 = Math.atan2(T[1] - E[1], T[0] - E[0]), q = Array.isArray(b.pince) ? b.pince : PINCES[b.pince];
  return <g>
    <Tube a={S} b={E} l={23} p={p} loin={loin} /><Tube a={E} b={T} l={20} p={p} loin={loin} />
    <g filter={p.filtre}><circle cx={S[0]} cy={S[1]} r="24" fill={loin ? mel(p.mat.jaune, mul(p.mat.jaune, p.ombre), .7) : p.mat.jaune} stroke={p.contour ? p.encre : 'none'} strokeWidth={p.contour} /><circle cx={S[0]} cy={S[1]} r="9" fill={p.mat.graphite} /></g>
    <Manchon x={E[0]} y={E[1]} a={(a1 + a2) / 2 + (Math.abs(a1 - a2) > PI ? PI : 0)} w={38} h={34} p={p} loin={loin} />
    <Manchon x={lerp(E[0], T[0], .86)} y={lerp(E[1], T[1], .86)} a={a2} w={22} h={29} p={p} loin={loin} />
    <PinceDessin x={T[0]} y={T[1]} a={deg(b.rot)} q={q} p={p} loin={loin} />
  </g>;
};

const Triangle: React.FC<{ x: number; y: number; r: number; p: Peau }> = ({ x, y, r, p }) => <g transform={`translate(${x} ${y})`}><path d={poly([[0, -r], [r * .95, r * .7], [-r * .95, r * .7]])} fill={p.mat.jaune} stroke={p.mode === 'croquis' ? p.encre : '#2c2823'} strokeWidth={r * .24} strokeLinejoin="round" /><path d={`M0 ${-r * .34}V${r * .18}`} stroke="#2c2823" strokeWidth={r * .22} strokeLinecap="round" /><circle cy={r * .46} r={r * .13} fill="#2c2823" /></g>;
const Rivets: React.FC<{ pts: number[][]; p: Peau }> = ({ pts, p }) => <g>{pts.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="5" fill={p.mode === 'croquis' ? '#fff' : mel(p.mat.creme, '#6a5642', .5)} stroke={p.mode === 'croquis' ? p.encre : 'none'} /><circle cx={x - 1.4} cy={y - 1.6} r="2" fill="#fff" opacity=".7" /></g>)}</g>;

export const Pip: React.FC<{ id: string; peau: NomPeau | Peau; o: Partial<Pose> }> = ({ id, peau, o }) => {
  const q: Pose = { ...REPOS, ...o }, p: Peau = typeof peau === 'string' ? PEAUX[peau] : peau, t = q.t, f: Visage = { ...NEUTRE, ...q.f };
  const v = vue(deg(q.yaw)), vt = vue(deg(q.yaw + q.cou)), rot = q.dist / M.roue.r, cr = p.mode === 'croquis', enc = { stroke: p.contour ? p.encre : 'none', strokeWidth: p.contour * .8 };
  const roues = [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([s, z], i) => ({ s, z: z * M.roue.z, i, prof: z * M.roue.z * v.c - s * M.roue.x * v.s })).sort((a, b) => a.prof - b.prof);
  const B = q.corps, T = M.torse, TT = M.tete, av = face(v, 'avant', T.w, T.d), ga = face(v, 'gauche', T.w, T.d), dr = face(v, 'droite', T.w, T.d), ar = face(v, 'arriere', T.w, T.d);
  const col = (c: string, a: number) => (p.mode === 'croquis' ? c : eclaire(p, c, a));
  const ty = T.y + B, hy = TT.y - M.cou.y, loinG = v.s < 0, Hc = demi(v, T.w, T.d, 26);
  const trappe = q.trappe, ouvre = Math.cos(trappe * 2.1), peluche = p.mode === 'peluche';

  const devant = av.vis && (
    <g transform={av.m}>
      <path d={rr(0, ty + 6, 104, 98, 16)} fill={col(mel(p.mat.creme, p.mat.brun, .34), av.a)} {...enc} />
      <defs><clipPath id={id + 'niche'}><path d={rr(0, ty + 6, 88, 82, 12)} /></clipPath><radialGradient id={id + 'nr'}><stop offset="0" stopColor={cr ? '#fff' : '#5b7a3a'} /><stop offset="1" stopColor={cr ? '#bbb' : '#1c1d16'} /></radialGradient></defs>
      {trappe > .02 && <g clipPath={`url(#${id}niche)`}><path d={rr(0, ty + 6, 88, 82, 12)} fill={`url(#${id}nr)`} />{q.dansTrappe > 0 && <g transform={`translate(0 ${ty + 40 + 10 * (1 - q.dansTrappe)}) scale(${.86 * q.dansTrappe})`}><Pousse p={p} t={t} lueur={2} /></g>}</g>}
      {trappe < .75 && <g transform={`translate(-44 0) scale(${f1(Math.max(ouvre, .05) * 100) / 100} 1) translate(44 0)`}><path d={rr(0, ty + 6, 88, 82, 12)} fill={col(p.mat.creme, av.a)} {...enc} /><path d={rr(0, ty + 6, 66, 60, 9)} fill="none" stroke={mel(p.mat.creme, p.mat.brun, .5)} strokeWidth="3" /><path d={rr(28, ty + 6, 9, 26, 4)} fill={p.mat.graphite} />{!cr && <path d="M0 14C-18 2 -20 -14 -4 -20C2 -10 2 2 0 14Z M0 14C2 0 12 -10 22 -10C22 4 12 14 0 14Z" transform={`translate(-6 ${ty + 8})`} fill={p.pousse} opacity=".8" />}</g>}
      {trappe >= .75 && <path d={rr(-60, ty + 6, 24, 84, 8)} fill={col(p.mat.creme, av.a - .8)} {...enc} />}
      <Triangle x={76} y={ty - 40} r={13} p={p} />
      <Rivets p={p} pts={[[-88, ty - 52], [88, ty + 44], [-88, ty + 44], [-74, ty + 6], [74, ty + 6]]} />
    </g>);
  const cote = (fc: typeof ga, miroir: boolean) => fc.vis && (
    <g transform={fc.m}>
      <g transform={`skewX(-18) translate(${(ty + 44) * .32} 0)`}>{[0, 1, 2].map(i => <path key={i} d={`M${(miroir ? -64 : -62) + i * 20} ${ty + 26}h11v24h-11z`} fill={p.mat.orange} opacity={cr ? .6 : .95} />)}</g>
      <text x="8" y={ty + 12} textAnchor="middle" fontFamily="Inter" fontWeight="900" fontSize="54" letterSpacing="-1" fill={cr ? 'none' : p.mat.graphite} stroke={cr ? p.encre : 'none'} strokeWidth="2">PIP</text>
      <path d={rr(20, ty + 38, 76, 20, 5)} fill="none" stroke={mel(p.mat.creme, p.mat.brun, .6)} strokeWidth="3" /><Rivets p={p} pts={[[-74, ty - 50], [74, ty - 50]]} />
    </g>);
  const dos = ar.vis && (
    <g transform={ar.m}>
      <path d={rr(-34, ty - 4, 100, 84, 10)} fill={col(mel(p.mat.creme, p.mat.brun, .2), ar.a)} {...enc} />{[0, 1, 2, 3].map(i => <path key={i} d={rr(-34, ty - 30 + i * 17, 78, 8, 4)} fill={p.mat.graphite} />)}
      <path d={rr(58, ty - 18, 58, 56, 8)} fill={col(p.mat.orange, ar.a)} {...enc} /><path d={rr(58, ty - 18, 30, 6, 3) + rr(58, ty - 6, 30, 6, 3)} fill="#000" opacity=".3" />
      <path d="M0 16C-16 4 -14 -14 6 -20C14 -4 10 10 0 16Z" transform={`translate(58 ${ty + 34})`} fill={p.pousse} {...enc} /><Rivets p={p} pts={[[-90, ty - 50], [90, ty + 44], [-90, ty + 44]]} />
    </g>);

  // antenne : la base est fixée au casque, le bout traîne derrière
  const A0 = [M.antenne.x * vt.c, TT.y + B - TT.h / 2 + 10], L = M.antenne.l, dx = q.ant[0], dy = q.ant[1], A2 = [A0[0] + dx, A0[1] - L + dy + Math.abs(dx) * .22], A1 = [A0[0] + dx * .18, A0[1] - L * .62 + dy * .3], tige = `M${f1(A0[0])} ${f1(A0[1])}Q${f1(A1[0])} ${f1(A1[1])} ${f1(A2[0])} ${f1(A2[1])}`;
  const drap = (): string => { const n = 7, Lf = 70, hf = 40, h: number[][] = [], b: number[][] = [], pd = (1 - Math.min(1, Math.abs(q.vent))) * .9; for (let i = 0; i <= n; i++) { const k = i / n, o1 = Math.sin(t * (.32 + .5 * q.flotte) - k * 4.2) * (3 + 15 * q.flotte) * k, X = A2[0] + Math.sign(q.vent || -1) * k * Lf * (1 - pd * .75), Y = A2[1] + 3 + o1 + k * k * 46 * pd; h.push([X, Y + k * hf * .28]); b.push([X, Y + hf - k * hf * .28]); } return lisse(h) + 'L' + lisse(b.reverse()).slice(1) + 'Z'; };
  const oreille = (s: number, avant: boolean) => { const vis = -s * vt.s > .05; if (vis !== avant) return null; const { r, l } = M.oreille, xo = s * (TT.w / 2 + l - 4) * vt.c, xi = s * (TT.w / 2 - 14) * vt.c, rx = Math.max(r * Math.abs(vt.s), 9), y = TT.y + B + 8; const c = col(p.mat.graphite, Math.atan2(s * vt.c, -s * vt.s)); return <g key={s} filter={p.filtre}><path d={cylindre(xi, xo, rx, r, y)} fill={mel(c, '#000000', cr ? 0 : .3)} {...enc} />{vis && <g transform={`translate(${f1(xo)} ${f1(y)}) scale(${Math.abs(vt.s)} 1)`}><circle r={r} fill={c} {...enc} /><circle r={r * .7} fill="none" stroke={p.mat.jaune} strokeWidth="5" /><circle r={r * .36} fill={mel(c, '#000000', .35)} /><path d={`M${-r * .8} -8A${r * .85} ${r * .85} 0 0 1 4 ${-r * .82}`} stroke={mel(c, p.cle, .6)} strokeWidth="3.5" fill="none" /></g>}</g>; };
  const casque = (
    <g transform={`rotate(${f1(q.tete)} 0 ${M.cou.y + B})`}>
      {oreille(-1, false)}{oreille(1, false)}
      {p.mode === 'brique' && [-78, 0, 78].map(x => <g key={x} filter={p.filtre}><path d={cylindre(x * (.4 + .6 * Math.abs(vt.c)) - 22, x * (.4 + .6 * Math.abs(vt.c)) + 22, 4, 13, TT.y + B - TT.h / 2 - 8)} fill={col(p.mat.creme, vt.th * .5)} /></g>)}
      {!peluche && <g fill="none" strokeLinecap="round" filter={p.filtre}><path d={`M${A0[0] - 30} ${A0[1]}v-9M${A0[0] + 30} ${A0[1]}v-9`} stroke={p.mat.graphite} strokeWidth="1" />{p.contour > 0 && <path d={tige} stroke={p.encre} strokeWidth={7 + p.contour * 1.7} />}<path d={tige} stroke={p.mat.graphite} strokeWidth="7" /></g>}
      {peluche && <g filter={p.filtre}><path d={`M${A0[0] - 30} ${A0[1]}v-9M${A0[0] + 30} ${A0[1]}v-9`} stroke={p.mat.graphite} strokeWidth="1" /><path d={tige} stroke={p.mat.graphite} strokeWidth="15" fill="none" strokeLinecap="round" /></g>}
      <g filter={p.filtre}><path d={drap()} fill={p.mat.orange} {...enc} strokeLinejoin="round" />{!cr && <path d={drap()} fill="url(#p-crasse)" opacity={clamp(.6 * p.crasse)} />}</g>
      <circle cx={A2[0]} cy={A2[1]} r={8 + (q.pompon ?? 0) * 18} fill={(q.pompon ?? 0) > .1 ? '#ffb3cf' : p.mat.jaune} {...enc} filter={p.filtre} />
      <Boite id={id + 'tete'} p={p} v={vt} w={TT.w} h={TT.h} d={TT.d} r={TT.r} rp={86} y={TT.y + B} c={p.mat.creme}>
        <path d={rr(0, TT.y + B - TT.h / 2 + 12, demi(vt, TT.w, TT.d, 86) * 1.1, 24, 10)} fill={col(p.mat.jaune, vt.th * .5)} opacity={cr ? .7 : 1} />
        {[-1, 1].map(s => { const fc = face(vt, s < 0 ? 'gauche' : 'droite', TT.w, TT.d); return fc.vis && <g key={s} transform={fc.m}><path d={`M-110 ${TT.y + B + 62}H110`} stroke={mel(p.mat.creme, p.mat.brun, .55)} strokeWidth="3" /><Rivets p={p} pts={[[-78, TT.y + B - 58], [78, TT.y + B - 58]]} /></g>; })}
        {(() => { const fc = face(vt, 'arriere', TT.w, TT.d); return fc.vis && <g transform={fc.m}><path d={rr(0, TT.y + B + 4, 150, 96, 18)} fill={col(mel(p.mat.creme, p.mat.brun, .16), fc.a)} {...enc} />{[-1, 0, 1].map(i => <path key={i} d={rr(0, TT.y + B + 4 + i * 24, 96, 10, 5)} fill={p.mat.graphite} />)}</g>; })()}
      </Boite>
      <g transform={`translate(${f1(A0[0])} ${f1(A0[1] - 2)})`} filter={p.filtre}><path d={rr(0, 0, 34, 20, 8)} fill={p.mat.graphite} {...enc} /></g>
      <Visiere id={id + 'vis'} p={p} v={vt} f={f} y={TT.y + B} haut={-q.leve * 24} t={t} cote={c => col(c, vt.th)} />
      {oreille(-1, true)}{oreille(1, true)}
      {q.noeud > .01 && <g transform={`translate(${f1(A0[0] + dx * .04)} ${f1(A0[1] - 26)}) scale(${q.noeud}) rotate(${3 * Math.sin(t * .2)})`} filter={p.filtre}><path d="M0 0C-24 -34 -62 -30 -58 0C-62 30 -24 34 0 0C24 -34 62 -30 58 0C62 30 24 34 0 0Z" fill="#ff7fa6" stroke={p.contour ? '#8a2f55' : 'none'} strokeWidth="4" strokeLinejoin="round" /><path d="M-14 -6C-28 -16 -40 -18 -48 -14M14 -6C28 -16 40 -18 48 -14" stroke="#ffd0de" strokeWidth="5" fill="none" strokeLinecap="round" /><circle r="13" fill="#ff9dbc" stroke={p.contour ? '#8a2f55' : 'none'} strokeWidth="4" /></g>}
    </g>);

  const bG = <Brasse key="g" s={-1} b={q.g} v={v} p={p} loin={loinG && Math.abs(v.s) > .25} dy={B} />, bD = <Brasse key="d" s={1} b={q.d} v={v} p={p} loin={!loinG && Math.abs(v.s) > .25} dy={B} />;
  const tenue = (b: Bras) => <g transform={`translate(${f1(b.x + Math.cos(deg(b.rot)) * 33)} ${f1(b.y + Math.sin(deg(b.rot)) * 33 - 6)}) rotate(${f1(q.pli * 3)})`}><Pousse p={p} t={t} pli={q.pli} s={1.12} casque={q.casque} /></g>;
  const surDos = Math.abs(((q.yaw % 360) + 540) % 360 - 180) > 100;
  return (
    <g transform={`translate(${f1(q.x)} ${f1(q.y)}) scale(${q.s})`}>
      {q.ombre > 0 && !cr && <g opacity={q.ombre}><ellipse cx={-Math.sin(p.az) * 60} cy="6" rx="215" ry="22" fill={mul(p.ombre, '#6a5560')} opacity=".42" filter="url(#f-flou16)" /><ellipse cx="0" cy="1" rx="150" ry="9" fill="#1a1020" opacity=".55" filter="url(#f-flou6)" /></g>}
      {q.ombre > 0 && cr && <ellipse cx="-20" cy="4" rx="200" ry="20" fill="url(#p-hachure)" />}
      <g transform={`rotate(${f1(q.penche)} 0 -52) scale(${f1((1 / q.sq ** .6) * 1000) / 1000} ${q.sq})`}>
        {roues.filter(r => r.prof < 0).map(r => <Roue key={r.i} {...r} v={v} p={p} dy={q.susp[r.i]} rot={rot} loin />)}
        {!surDos && !(q.dDevant && !loinG) && (loinG ? bG : bD)}
        {surDos && <>{bG}{bD}</>}
        {!surDos && !q.dDevant && q.pousse === (loinG ? 'g' : 'd') && tenue(loinG ? q.g : q.d)}
        <Boite id={id + 'ch'} p={p} v={v} w={M.chassis.w} h={M.chassis.h} d={M.chassis.d} r={14} y={M.chassis.y + B * .5} c={p.mat.graphite} />
        <Boite id={id + 'to'} p={p} v={v} w={T.w} h={T.h} d={T.d} r={T.r} rp={26} y={ty} c={p.mat.creme}>
          <path d={rr(0, ty - T.h / 2 + 11, Hc * 2.2, 22, 0)} fill={col(p.mat.jaune, v.th * .6)} /><path d={rr(0, ty + T.h / 2 - 12, Hc * 2.2, 26, 0)} fill={col(p.mat.jaune, v.th * .6)} />
          <path d={`M${-Hc} ${ty - T.h / 2 + 23}H${Hc}M${-Hc} ${ty + T.h / 2 - 25}H${Hc}`} stroke={cr ? p.encre : mel(p.mat.jaune, '#4a2c10', .6)} strokeWidth={p.mode === 'cel' ? 4.5 : 2.6} />
          {devant}{cote(ga, true)}{cote(dr, false)}{dos}
        </Boite>
        <g filter={p.filtre}><path d={rr(0, M.cou.y + B + 8, M.cou.w * (.85 + .15 * Math.abs(v.c)), 34, 8)} fill={p.mat.graphite} {...enc} />{[-5, 5].map(y => <path key={y} d={`M${-M.cou.w * .4} ${M.cou.y + B + 8 + y}H${M.cou.w * .4}`} stroke="#000" strokeWidth="3" opacity=".35" />)}</g>
        {roues.filter(r => r.prof >= 0).map(r => <Roue key={r.i} {...r} v={v} p={p} dy={q.susp[r.i]} rot={rot} loin={false} />)}
        {casque}
        {q.dDevant && !loinG && <>{q.pousse === 'd' && tenue(q.d)}{bD}</>}
        {!surDos && q.pousse === (loinG ? 'd' : 'g') && tenue(loinG ? q.d : q.g)}
        {!surDos && (loinG ? bD : bG)}
      </g>
    </g>);
};
export { COEUR, bruit };
