// Planche de contrôle : quatre vues, expressions, poses. Sert à juger le personnage avant de l'animer.
import React from 'react';
import { AbsoluteFill, staticFile, useCurrentFrame } from 'remotion';
import { Pip, Pose } from '../character/Pip';
import { Filtres } from '../character/filtres';
import { EXPR } from '../character/visage';
import { NomPeau, PEAUX } from '../character/skins';
export const Motifs: React.FC = () => <defs>
  <pattern id="p-crasse" width="512" height="512" patternUnits="userSpaceOnUse"><image href={staticFile('tex/crasse.png')} width="512" height="512" /></pattern>
  <pattern id="p-usure" width="512" height="512" patternUnits="userSpaceOnUse"><image href={staticFile('tex/usure.png')} width="512" height="512" /></pattern></defs>;
const B: Partial<Pose> = { pousse: 'd', d: { x: 168, y: -190, rot: -62, pince: 'pince' }, g: { x: -128, y: -92, rot: 100, pince: 'ouverte' } };
export const Fiche: React.FC = () => {
  const vues: [string, Partial<Pose>][] = [['face', { yaw: 0, g: { x: -168, y: -92, rot: 100, pince: 'ouverte' }, d: { x: 172, y: -180, rot: -80, pince: 'pince' }, pousse: 'd' }], ['trois quarts', { ...B, yaw: 40 }], ['profil', { yaw: 80, g: { x: 60, y: -120, rot: 30, pince: 'ouverte' }, d: { x: 150, y: -180, rot: -30, pince: 'pince' }, pousse: 'd' }], ['dos', { yaw: 200, g: { x: 165, y: -90, rot: 80, pince: 'ouverte' }, d: { x: -168, y: -92, rot: 100, pince: 'ouverte' } }]];
  const nom: Record<string, string> = { excite: 'excité', determine: 'déterminé', blase: 'blasé', horrifie: 'horrifié', emerveille: 'émerveillé' };
  const ex = ['curieux', 'timide', 'excite', 'inquiet', 'determine', 'ravi', 'blase', 'horrifie', 'furieux', 'emerveille'];
  return <AbsoluteFill style={{ background: 'linear-gradient(#f3e6cb,#e2c99c)' }}><svg width="1920" height="1080"><Filtres /><Motifs />
    {vues.map(([n, o], i) => <g key={n}><Pip id={'v' + i} peau="doree" o={{ x: 250 + i * 470, y: 590, s: .86, f: EXPR.curieux, ant: [-14, 0], ...o }} /><text x={250 + i * 470} y={640} textAnchor="middle" fontFamily="Patrick Hand" fontSize="28" fill="#5a4632">{n}</text></g>)}
    {ex.map((n, i) => <g key={n}><g transform={`translate(${100 + i * 191} 1010)`}><Pip id={'e' + i} peau="doree" o={{ yaw: 22, s: .5, f: EXPR[n], ant: [n === 'inquiet' || n === 'blase' ? -46 : 0, n === 'inquiet' || n === 'blase' ? 40 : 0], ombre: 0, g: { x: -168, y: -20, rot: 90, pince: 'ouverte' }, d: { x: 168, y: -20, rot: 90, pince: 'ouverte' } }} /></g><text x={100 + i * 191} y={1050} textAnchor="middle" fontFamily="Patrick Hand" fontSize="26" fill="#5a4632">{nom[n] ?? n}</text></g>)}
  </svg></AbsoluteFill>;
};
export const Peaux: React.FC = () => { const f = useCurrentFrame(), N = Object.keys(PEAUX) as NomPeau[]; return <AbsoluteFill style={{ background: '#b9a88a' }}><svg width="1920" height="1080"><Filtres graine={1 + Math.floor(f / 3)} /><Motifs />{N.map((n, i) => <g key={n}><Pip id={'p' + i} peau={n} o={{ ...B, x: 200 + (i % 5) * 380, y: 500 + Math.floor(i / 5) * 520, s: .78, yaw: 40, f: EXPR.curieux, plots: n === 'brique' }} /><text x={200 + (i % 5) * 380} y={532 + Math.floor(i / 5) * 520} textAnchor="middle" fontFamily="Patrick Hand" fontSize="26" fill="#3a2c1c">{n}</text></g>)}</svg></AbsoluteFill>; };
