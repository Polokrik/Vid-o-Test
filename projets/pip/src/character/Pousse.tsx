// La pousse : une tige, deux feuilles, une capsule de bouteille en guise de pot. Elle change de matière avec le monde.
import React from 'react';
import { mel, mul } from '../lib/maths';
import type { Peau } from './skins';
export const Pousse: React.FC<{ p: Peau; t: number; pli?: number; s?: number; casque?: boolean; pot?: boolean; lueur?: number }> = ({ p, t, pli = 0, s = 1, casque, pot = true, lueur = 1 }) => {
  const v = p.pousse, c = p.pousseC, o = mul(v, '#7aa08a'), k = p.contour ? p.contour * .8 : 0, a = pli * 9 + 2.5 * Math.sin(t * .09), tr = { stroke: k ? p.encre : 'none', strokeWidth: k, strokeLinejoin: 'round' as const };
  const croquis = p.mode === 'croquis', bout = a * .9;
  return (
    <g transform={`scale(${s})`}>
      {lueur > 0 && !croquis && <circle cx={bout * .5} cy="-52" r="46" fill={c} opacity={.34 * lueur} filter="url(#f-flou16)" />}
      <g filter={p.filtre}>
        <path d={`M0 -12C${a * .1} -30 ${a * .5} -44 ${bout} -58`} fill="none" stroke={k ? p.encre : 'none'} strokeWidth={8 + k * 2} strokeLinecap="round" />
        <path d={`M0 -12C${a * .1} -30 ${a * .5} -44 ${bout} -58`} fill="none" stroke={o} strokeWidth="8" strokeLinecap="round" />
        <g transform={`translate(${bout} -57) rotate(${a * 1.3 - 6})`}>
          <path d="M0 2C-10 -22 -34 -30 -50 -22C-46 -2 -22 12 0 2Z" fill={v} {...tr} /><path d="M-3 0C-16 -10 -28 -16 -42 -18" stroke={c} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
        <g transform={`translate(${bout} -57) rotate(${a * 1.7 + 8})`}>
          <path d="M0 2C6 -26 30 -40 50 -34C50 -10 24 12 0 2Z" fill={c} {...tr} /><path d="M4 -2C14 -14 28 -24 42 -29" stroke={v} strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
        {pot && <><path d="M-24 -16H24L20 12Q0 18 -20 12Z" fill={casque ? '#8d9298' : p.mat.orange} {...tr} /><path d="M-24 -16H24V-6H-24Z" fill={mel(casque ? '#8d9298' : p.mat.orange, '#ffffff', .28)} {...tr} />{!croquis && [-15, -5, 5, 15].map(x => <path key={x} d={`M${x} -4L${x * .86} 11`} stroke="#000" strokeWidth="2.4" opacity=".25" />)}<ellipse cx="0" cy="-16" rx="22" ry="5" fill={mel(p.mat.brun, '#000000', croquis ? 0 : .35)} /></>}
      </g>
    </g>);
};
