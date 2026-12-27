// Bord de la flaque, vu d'en dessous : pierres et mousse, avec un trou au milieu.
import React from 'react';
import { Couche } from './types';
import { Degrade, hasard, lisse, mel, rond } from './decor';
export const TROU = 'M250 90C120 200 70 420 110 640C140 860 330 1000 640 1000C900 1040 1300 1030 1560 960C1780 880 1850 640 1810 430C1780 200 1600 74 1240 78C900 30 480 26 250 90Z';
const Bord = () => { const r = hasard(12); return <g><defs><Degrade id="fb" user={[0, 0, 300, 1080]} s={[[0, '#a98b6e'], [1, '#54403f']]} /><mask id="tr"><rect width="1920" height="1080" fill="#fff" /><path d={TROU} fill="#000" /></mask></defs>
  <g mask="url(#tr)"><rect width="1920" height="1080" fill="url(#fb)" />
    {Array.from({ length: 58 }, (_, i) => { const a = (i / 58) * 6.283 + r() * .1, k = 1.02 + r() * .5, x = 960 + Math.cos(a) * 900 * k, y = 540 + Math.sin(a) * 500 * k, s = 50 + r() * 90, c = ['#b0967a', '#8c7362', '#9d8168', '#75605a'][i % 4]; return <g key={i}><path d={rond([[x - s, y + s * .5], [x - s * .8, y - s * .5], [x + s * .3, y - s * .75], [x + s, y - s * .1], [x + s * .7, y + s * .7]], s * .5)} fill="#33262b" transform="translate(5 9)" /><path d={rond([[x - s, y + s * .5], [x - s * .8, y - s * .5], [x + s * .3, y - s * .75], [x + s, y - s * .1], [x + s * .7, y + s * .7]], s * .5)} fill={c} /><path d={`M${x - s * .7} ${y - s * .4}L${x + s * .3} ${y - s * .62}`} stroke={mel(c, '#ffe6b0', .6)} strokeWidth={s * .13} strokeLinecap="round" /></g>; })}
    {[[200, 110], [1740, 930], [130, 830], [1560, 60], [820, 1050]].map(([x, y], j) => <g key={j}>{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={x + 170 * (r() - .5) * 2} cy={y + 70 * (r() - .5) * 2} r={14 + r() * 26} fill={['#43542b', '#6c7734', '#8d8c39', '#b9a94c'][Math.min(3, Math.floor(i / 7))]} />)}</g>)}</g>
  <path d={TROU} fill="none" stroke="#2d2026" strokeWidth="24" opacity=".7" /><path d={lisse([[130, 700], [250, 900], [640, 990], [1200, 1012], [1560, 950]])} fill="none" stroke="#ffe7b4" strokeWidth="8" opacity=".6" /></g>; };
const Tremplin = () => { const r = hasard(4); return <g transform="translate(40 20)">
  <path d="M-24 162C10 150 38 142 62 128C92 110 118 74 156 48C176 38 206 34 222 44C246 60 262 104 280 162Z" fill="#6a5659" stroke="#3b2f38" strokeWidth="7" strokeLinejoin="round" />
  <path d="M-24 162C10 150 38 142 62 128C92 110 118 74 156 48L176 92L150 130L166 162Z" fill="#5f4f5a" />
  <path d="M156 48C176 38 206 34 222 44C246 60 262 104 280 162H166L150 130L176 92Z" fill="#7f6569" />
  <path d="M222 44C246 60 262 104 280 162H236L214 112Z" fill="#9b7a70" />
  <path d="M176 92L156 48M176 92L214 112L222 44M176 92L150 130L166 162M96 116L112 140L104 160" stroke="#43353c" strokeWidth="4" fill="none" strokeLinejoin="round" />
  <path d="M70 122C98 104 122 70 158 46C178 37 204 34 220 43" stroke="#ffe0ac" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".9" />
  {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={-14 + r() * 296} cy={150 + r() * 18} r={5 + r() * 9} fill={['#37482a', '#566630', '#7c8138', '#a89b46'][Math.min(3, Math.floor(i / 15))]} />)}</g>; };
export const FLAQUE: Couche[] = [{ nom: 'tremplin', w: 360, h: 220, y: 0, p: 1, d: Tremplin, fini: 'peint:8' }, { nom: 'bord', w: 1920, h: 1080, y: 0, p: 1, d: Bord, fini: 'peint:14' }];
