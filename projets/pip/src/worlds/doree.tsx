// La ville dorée : heure du couchant, pierre moussue, immeubles envahis par le lierre. Le « vrai » monde de Pip.
import React from 'react';
import { Couche, SOL } from './types';
import { cable, clamp, Degrade, feuille, Feuillage, hasard, herbe, lerp, lisse, mel, Nuage, Pierres, poly, rond, rr } from './decor';
const VERT = ['#2b3a2c', '#45582f', '#6c7734', '#9c913b', '#dcb452'];

const Ciel = () => <g>
  <defs><Degrade id="ci" s={[[0, '#6f9fa6'], [.22, '#a8b99f'], [.45, '#efc98a'], [.66, '#ffd998'], [1, '#ffe9bb']]} /><radialGradient id="so" gradientUnits="userSpaceOnUse" cx="1130" cy="610" r="980"><stop offset="0" stopColor="#fffbe6" /><stop offset=".07" stopColor="#fff3c6" /><stop offset=".16" stopColor="#ffe39a" stopOpacity=".85" /><stop offset=".5" stopColor="#ffc877" stopOpacity=".35" /><stop offset="1" stopColor="#ffb866" stopOpacity="0" /></radialGradient>
    <filter id="fn" x="-10%" y="-40%" width="120%" height="180%"><feTurbulence type="fractalNoise" baseFrequency=".008 .018" numOctaves={5} seed={4} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={110} xChannelSelector="R" yChannelSelector="G" /><feGaussianBlur stdDeviation={5} /></filter></defs>
  <rect x="0" y="-400" width="2400" height="1700" fill="url(#ci)" />
  <g filter="url(#fn)">
    {[[300, -210, 900, 120, 1], [1500, -260, 1100, 130, 2], [700, 20, 760, 100, 3], [1700, 60, 900, 90, 4], [220, 170, 620, 80, 5], [1200, 250, 700, 60, 6], [2100, 220, 600, 70, 7]].map(([x, y, w, h, g]) => <g key={g}><Nuage x={x} y={y + 22} w={w} h={h} g={g} c="#c08f86" o={.55} /><Nuage x={x + 26} y={y} w={w * .96} h={h * .8} g={g} c="#ffe6bd" o={.9} /></g>)}
  </g>
  <rect x="0" y="-400" width="2400" height="1700" fill="url(#so)" />
  <circle cx="1130" cy="610" r="66" fill="#fffef4" />
</g>;

const tour = (x: number, w: number, h: number, b: number, c: string, g: number) => {
  const r = hasard(g), y = b - h, k = r(), haut = k < .3 ? [[x, y + 40], [x + w * .3, y], [x + w * .55, y + 26], [x + w * .8, y - 14], [x + w, y + 60]] : k < .6 ? [[x, y], [x + w * .22, y], [x + w * .22, y - 46], [x + w * .74, y - 46], [x + w * .74, y], [x + w, y]] : [[x, y], [x + w, y]], n = Math.floor(w / 26), m = Math.floor(h / 40); let f = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (r() > .3) f += rr(x + 14 + i * 26, y + 74 + j * 40, 11, 20, 2);
  return <g key={g}><path d={poly([...haut, [x + w, b], [x, b]])} fill={c} /><path d={f} fill={mel(c, '#5a3f4e', .3)} /><path d={`M${x + w - 3} ${haut[haut.length - 1][1] + 2}V${b}`} stroke="#ffe2a8" strokeWidth="6" opacity=".7" />{k > .7 && <path d={`M${x + w * .4} ${y}v-90M${x + w * .4 - 16} ${y - 58}h32`} stroke={c} strokeWidth="5" />}{r() > .5 && <Feuillage cx={x + w * .3} cy={y + 30} rx={w * .3} ry={42} n={50} s={20} g={g + 3} c={[mel(c, '#5d6a3a', .5), mel(c, '#8f9a4a', .6)]} />}</g>;
};
const Lointain = () => { const r = hasard(11), A: React.ReactNode[] = [], B: React.ReactNode[] = []; for (let x = -60, i = 0; x < 2700; i++) { const w = 90 + r() * 150; A.push(tour(x, w, 330 + r() * 420, 900, mel('#eec795', '#e2ab84', r()), 100 + i)); x += w * (.8 + r() * .5); } for (let x = -40, i = 0; x < 2700; i++) { const w = 130 + r() * 170; if (x < 760 || x > 1330) B.push(tour(x, w, 250 + r() * 330, 900, mel('#cf9270', '#b87f74', r()), 200 + i)); x += w * (.95 + r() * .6); }
  return <g><defs><Degrade id="br" user={[0, 480, 0, 900]} s={[[0, '#ffdc9c', 0], [1, '#ffe2ab', .92]]} /></defs>{A}<rect x="0" y="200" width="2700" height="700" fill="#ffd793" opacity=".22" />{B}<rect x="0" y="480" width="2700" height="420" fill="url(#br)" /></g>; };

const Fenetre: React.FC<{ x: number; y: number; w: number; h: number; r: () => number; mur: string; arc?: boolean }> = ({ x, y, w, h, r, mur, arc }) => {
  const d = arc ? `M${x} ${y + h}V${y + w * .4}Q${x + w / 2} ${y - w * .22} ${x + w} ${y + w * .4}V${y + h}Z` : `M${x} ${y}H${x + w}V${y + h}H${x}Z`, o = '#3d2b37', k = r();
  return <g><path d={d} fill={mel(mur, '#ffe3b0', .3)} stroke={mel(mur, '#ffe3b0', .35)} strokeWidth="17" strokeLinejoin="round" /><path d={d} fill={o} /><path d={d} fill={k > .55 ? '#ffb964' : '#6d6f82'} opacity={k > .55 ? .55 : .35} /><path d={poly([[x + 6, y + h * .75], [x + w * .5, y + h * .2], [x + w * .8, y + h * .2], [x + 6, y + h]])} fill="#ffe9bd" opacity=".35" /><path d={`M${x + w / 2} ${y}V${y + h}M${x} ${y + h * .45}H${x + w}`} stroke={mel(mur, '#4a2f2a', .55)} strokeWidth="8" /><path d={`M${x - 16} ${y + h + 8}H${x + w + 16}`} stroke={mel(mur, '#fff0c8', .5)} strokeWidth="16" /><path d={`M${x - 12} ${y + h + 20}H${x + w + 12}`} stroke="#3a2430" strokeWidth="9" opacity=".4" /></g>;
};
const Immeuble: React.FC<{ x: number; w: number; h: number; c: string; g: number; arc?: boolean; lierre?: number; brique?: boolean }> = ({ x, w, h, c, g, arc, lierre = 1, brique }) => {
  const r = hasard(g), y = SOL + 20 - h, n = Math.max(2, Math.round(w / 190)), pas = w / n, et = Math.floor((h - 250) / 235); let j = '';
  if (brique) for (let k = 0; k < h / 26; k++) for (let i = 0; i < w / 58; i++) if (r() > .45) j += rr(x + i * 58 + (k % 2) * 29 + 26, y + 60 + k * 26, 50, 19, 3); const id = 'im' + g;
  return <g>
    <defs><Degrade id={id} h s={[[0, mel(c, '#4d3348', .42)], [.7, c], [.94, mel(c, '#ffcf86', .3)], [1, '#ffe0a0']]} /><Degrade id={id + 'b'} s={[[0, '#ffdca0', .28], [.4, '#ffdca0', 0], [1, '#3a2436', .5]]} /><clipPath id={id + 'c'}><rect x={x} y={y} width={w} height={h} /></clipPath></defs>
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} /><g clipPath={`url(#${id}c)`}><path d={j} fill={mel(c, '#3f2027', .5)} opacity=".28" />{Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={x + r() * w} cy={y + r() * h} rx={30 + r() * 90} ry={18 + r() * 50} fill={r() > .5 ? '#ffe2ac' : '#40253a'} opacity=".09" />)}</g>
    <path d={rr(x + w / 2, y + 12, w + 44, 42, 6)} fill={mel(c, '#ffe3b0', .28)} /><path d={`M${x - 20} ${y + 38}H${x + w + 20}`} stroke="#3a2232" strokeWidth="12" opacity=".4" />
    {Array.from({ length: et }, (_, k) => Array.from({ length: n }, (_, i) => <Fenetre key={k + '_' + i} x={x + i * pas + pas * .27} y={y + 96 + k * 235} w={pas * .46} h={142} r={r} mur={c} arc={arc && k === 0} />))}
    <rect x={x} y={SOL - 170} width={w} height="24" fill={mel(c, '#ffe3b0', .3)} /><rect x={x} y={SOL - 146} width={w} height="8" fill="#3a2232" opacity=".4" />
    <rect x={x} y={y} width={w} height={h} fill={`url(#${id}b)`} />
    {lierre > 0 && <g>{Array.from({ length: Math.round(5 * lierre) }, (_, i) => { const lx = x + (i % 2 ? w * (.02 + r() * .2) : w * (.7 + r() * .3)), ly = y + r() * h * .3; return <g key={i}>{Array.from({ length: 5 }, (_, k) => <Feuillage key={k} cx={lx + Math.sin(k * 1.4 + i) * 26} cy={ly + k * 70} rx={74 - k * 9} ry={62} n={70} s={26} g={g * 10 + i * 7 + k} c={VERT.slice(0, 4)} />)}</g>; })}<Feuillage cx={x + w * .5} cy={y - 6} rx={w * .5} ry={26} n={150} s={27} g={g + 77} c={VERT} /></g>}
  </g>;
};
const Ville = () => <g>
  <Immeuble x={-60} w={560} h={1130} c="#a9694b" g={31} brique lierre={1.4} />
  <Immeuble x={500} w={430} h={820} c="#c39a68" g={32} arc />
  <Immeuble x={1500} w={520} h={960} c="#b17a55" g={33} brique lierre={1.2} />
  <Immeuble x={2020} w={620} h={1180} c="#9b6a5a" g={34} arc lierre={1.3} />
  <Immeuble x={2640} w={420} h={760} c="#c09061" g={35} />
  <g fill="none" stroke="#43303a" strokeWidth="6">{[[500, -40, 1500, 60, 70], [880, 200, 1510, 130, 60], [940, 330, 1500, 300, 55]].map((q, i) => <path key={i} d={cable(q[0], q[1], q[2], q[3], q[4])} />)}</g>
  {[1010, 1090, 1180, 1260, 1350].map((x, i) => <path key={x} d={poly([[x, 218 + 40 * Math.sin((i + 1) / 6 * 3.1)], [x + 52, 218 + 40 * Math.sin((i + 1.5) / 6 * 3.1)], [x + 26, 282 + 40 * Math.sin((i + 1.2) / 6 * 3.1)]])} fill={['#d9793b', '#f0bd52', '#8fb7a4', '#d9793b', '#efe2c4'][i]} />)}
  <defs><Degrade id="bv" user={[0, 620, 0, 910]} s={[[0, '#ffd48c', 0], [1, '#ffdf9f', .72]]} /></defs><rect x="0" y="600" width="3100" height="320" fill="url(#bv)" />
</g>;
export const Lampadaire: React.FC<{ x: number }> = ({ x }) => <g><defs><Degrade id="la" h s={[[0, '#2a2c33'], [.6, '#4a4a4c'], [.86, '#8a7455'], [1, '#ffd994']]} /></defs>
  <path d={`M${x - 26} ${SOL + 40}V-420H${x + 26}V${SOL + 40}Z`} fill="url(#la)" /><path d={rr(x, SOL - 60, 116, 230, 22) + rr(x, SOL - 190, 84, 36, 10) + rr(x, SOL - 420, 70, 24, 10) + rr(x, SOL - 452, 88, 18, 8)} fill="url(#la)" /><path d={`M${x - 36} ${SOL - 150}V${SOL}M${x - 8} ${SOL - 150}V${SOL}M${x + 22} ${SOL - 150}V${SOL}`} stroke="#17181d" strokeWidth="8" opacity=".6" />
  <path d={poly([[x - 26, 330], [x - 150, 330], [x - 150, 440], [x - 26, 440]])} fill="#8b9a6d" stroke="#3a3f3a" strokeWidth="10" /><path d={`M${x - 124} 372h70M${x - 124} 398h46`} stroke="#efe2c4" strokeWidth="11" strokeLinecap="round" /></g>;
const Passant = () => { const r = hasard(5); return <g>
  <Lampadaire x={1500} />
  {[[180, 120, 100], [430, 80, 70], [980, 90, 80], [1330, 70, 60], [1720, 130, 105], [2360, 120, 90], [2720, 150, 120], [3250, 130, 100]].map(([x, rx, ry], i) => <Feuillage key={i} cx={x} cy={SOL - 10} rx={rx} ry={ry} n={190} s={30} g={60 + i} c={VERT} />)}
  {Array.from({ length: 14 }, (_, i) => { const x = r() * 3500, s = 24 + r() * 46; return <g key={i}><path d={rond([[x, SOL + 20], [x + s * .2, SOL - s * .8], [x + s * 1.1, SOL - s], [x + s * 1.7, SOL - s * .3], [x + s * 1.9, SOL + 20]], s * .4)} fill={mel('#8d7568', '#6b5560', r())} /><path d={`M${x + s * .5} ${SOL - s * .88}L${x + s * 1.3} ${SOL - s * .8}`} stroke="#ffe1a6" strokeWidth={s * .16} strokeLinecap="round" opacity=".85" /></g>; })}
  <path d={herbe(0, 3500, SOL + 16, 420, 80, 8)} fill="#45582f" /><path d={herbe(0, 3500, SOL + 16, 260, 66, 9)} fill="#a1953c" />
</g>; };
const Sol = () => { const r = hasard(21), W = 5200; return <g>
  <defs><Degrade id="ds" user={[0, SOL - 34, 0, SOL + 26]} s={[[0, '#d9b483'], [.4, '#b28d6a'], [1, '#8a6a5a']]} /><Degrade id="om" user={[0, SOL + 20, 0, 1200]} s={[[0, '#2a1a2c', .1], [1, '#2a1a2c', .72]]} /></defs>
  <Pierres x0={0} x1={W} y0={SOL + 14} rangs={[118, 124, 120]} l={[190, 380]} g={3} c={['#a58468', '#977862', '#b39372', '#8c7067']} joint="#4d3a3a" clair="#e8c795" />
  <path d={lisse([[0, SOL - 30], ...Array.from({ length: 60 }, (_, i) => [90 + i * 87, SOL - 32 + r() * 9]), [W, SOL - 30]]) + `V${SOL + 26}H0Z`} fill="url(#ds)" />
  {Array.from({ length: 34 }, (_, i) => { const x = i * 155 + r() * 60; return <path key={i} d={`M${x} ${SOL - 28}L${x - 26 + r() * 20} ${SOL + 24}`} stroke="#5f4744" strokeWidth="5" opacity=".6" />; })}
  <path d={`M0 ${SOL + 24}H${W}`} stroke="#3f2c30" strokeWidth="7" opacity=".6" /><path d={`M0 ${SOL - 27}H${W}`} stroke="#ffe5ad" strokeWidth="6" opacity=".55" />
  {Array.from({ length: 30 }, (_, i) => { const x = r() * W, w = 60 + r() * 210, dessus = r() > .35; return dessus ? <g key={i}><path d={lisse([[x, SOL - 22], [x + w * .2, SOL - 36 - r() * 8], [x + w * .6, SOL - 34 - r() * 10], [x + w, SOL - 22], [x + w * .92, SOL + 14], [x + w * .78, SOL + 30 + r() * 26], [x + w * .6, SOL + 24 + r() * 12], [x + w * .42, SOL + 40 + r() * 34], [x + w * .25, SOL + 26], [x + w * .1, SOL + 30 + r() * 18]], true)} fill="#43542b" /><path d={lisse([[x + 10, SOL - 24], [x + w * .3, SOL - 37], [x + w * .7, SOL - 35], [x + w - 10, SOL - 22], [x + w * .5, SOL - 8]], true)} fill="#8d8c39" /><path d={herbe(x, x + w, SOL - 18, Math.round(w / 9), 34, 300 + i, .4, 4)} fill="#74803a" /><path d={herbe(x, x + w, SOL - 22, Math.round(w / 16), 28, 400 + i, .4, 4)} fill="#dcd267" />{r() > .5 && [0, 1, 2].map(k => { const fx = x + w * (.2 + k * .28), fy = SOL - 50 - r() * 22; return <g key={k}><path d={`M${fx} ${SOL - 26}L${fx + 3} ${fy}`} stroke="#5f7d33" strokeWidth="3" />{[0, 1, 2, 3, 4].map(q => <circle key={q} cx={fx + 3 + Math.cos(q * 1.257) * 6} cy={fy + Math.sin(q * 1.257) * 6} r="5" fill="#fff3dc" />)}<circle cx={fx + 3} cy={fy} r="4" fill="#f0a93c" /></g>; })}</g> : <Feuillage key={i} cx={x} cy={SOL + 70 + r() * 120} rx={60 + r() * 60} ry={50 + r() * 40} n={90} s={24} g={500 + i} c={VERT.slice(0, 4)} />; })}
  <rect x="0" y={SOL + 14} width={W} height="380" fill="url(#om)" />
</g>; };
const Avant = () => <g>{[[120, 1], [900, 2], [1750, 3], [2550, 4], [3400, 5], [4300, 6], [5200, 7]].map(([x, g]) => <g key={g}><path d={herbe(x - 190, x + 190, 1230, 60, 330, g * 13, .5, 26)} fill="#33451f" /><path d={herbe(x - 150, x + 170, 1230, 34, 280, g * 17, .5, 20)} fill="#7d8a30" /><path d={herbe(x - 120, x + 150, 1230, 10, 300, g * 19, .5, 16)} fill="#f0cf6c" /></g>)}{[520, 1380, 2200, 3000, 3900, 4800].map((x, i) => <g key={x}><path d={rond([[x, 1200], [x + 30, 1040 - i * 5], [x + 180, 1010], [x + 300, 1070], [x + 330, 1200]], 60)} fill="#4b4034" /><path d={`M${x + 60} 1040Q${x + 160} 1006 ${x + 260} 1052`} stroke="#ffd793" strokeWidth="13" fill="none" opacity=".8" strokeLinecap="round" /></g>)}</g>;
export const DOREE: Couche[] = [
  { nom: 'ciel', w: 2400, h: 1560, y: -380, p: .02, d: Ciel, fini: 'peint:34' },
  { nom: 'lointain', w: 2700, h: 1240, y: -260, p: .08, d: Lointain, fini: 'peint:16' },
  { nom: 'ville', w: 3080, h: 1400, y: -420, p: .24, d: Ville, fini: 'peint:14' },
  { nom: 'passant', w: 3500, h: 1330, y: -380, p: .6, d: Passant, fini: 'peint:11' },
  { nom: 'sol', w: 5200, h: 380, y: 810, p: 1, d: Sol, fini: 'peint:11' },
  { nom: 'avant', w: 5600, h: 460, y: 760, p: 1.55, d: Avant, fini: 'flou:11' },
];
export { clamp, feuille, lerp };
