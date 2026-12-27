// La boîte de texte : verre bleu menthe, coins ronds. Dessin original, aucune marque.
import React from 'react';
import { clamp, rr } from '../lib/maths';
export const TB = { w: 1240, h: 186 };
export const BoiteTexte: React.FC<{ x: number; y: number; txt: string; t: number; a: number; entree: number; w?: number; gros?: number; epais?: number; chaud?: number }> = ({ x, y, txt, t, a, entree, w = TB.w, gros = 1, epais = 0, chaud = 0 }) => {
  const h = TB.h, s = .92 + .08 * a - .025 * entree, b = Math.floor(t / 9) % 2 === 0 || t % 1000 < 0, L = 62 * gros;
  return <div style={{ position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, opacity: clamp(a), transform: `scale(${s})` }}>
    <div style={{ position: 'absolute', inset: -70, borderRadius: 150, background: 'radial-gradient(closest-side, rgba(120,255,232,.55), rgba(120,255,232,0))', opacity: .75 + .25 * Math.sin(t * .1) + entree * .6 }} />
    {epais > 0 && <div style={{ position: 'absolute', left: 14, right: 14, top: -epais, height: epais + 70, borderRadius: '46px 46px 0 0', background: 'linear-gradient(#d8fff7,#7fe6d6)', opacity: .95 }} />}
    <div style={{ position: 'absolute', inset: 0, borderRadius: 64, background: 'linear-gradient(178deg, rgba(214,255,247,.93), rgba(142,232,220,.9) 46%, rgba(98,205,198,.93))', border: '4px solid #f1fffc', boxShadow: `0 0 ${46 + entree * 60}px rgba(110,255,230,.9), 0 26px 50px rgba(20,60,70,.35), inset 0 0 44px rgba(255,255,255,.75)` }} />
    <div style={{ position: 'absolute', left: 40, right: 40, top: 11, height: 42, borderRadius: 40, background: 'linear-gradient(rgba(255,255,255,.85), rgba(255,255,255,0))' }} />
    <div style={{ position: 'absolute', left: 58, right: 170, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: 'Inter', fontWeight: 600, fontSize: L, letterSpacing: '-.02em', color: '#0d3a41', whiteSpace: 'pre' }}>
      <span>{txt}</span><span style={{ width: 7, height: L * 1.06, marginLeft: 8, borderRadius: 4, background: '#0d5f63', opacity: b ? 1 : .08 }} />
    </div>
    <div style={{ position: 'absolute', right: 28, top: h / 2 - 57, width: 114, height: 114, borderRadius: 57, background: entree > .05 ? '#fffbe2' : 'linear-gradient(#1f8f8c,#0f5f66)', transform: `scale(${1 - .16 * entree})`, boxShadow: '0 6px 0 rgba(8,60,66,.6), inset 0 4px 10px rgba(255,255,255,.4)' }}><svg width="114" height="114" viewBox="-57 -57 114 114"><path d="M0 26V-22M-22 0L0 -24L22 0" fill="none" stroke={entree > .05 ? '#0f5f66' : '#dffff8'} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
    {chaud > 0 && <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={w} height={h}><path d={rr(w / 2, h / 2, w, h, 64)} fill="#ff9a4a" opacity={chaud * .25} /></svg>}
  </div>;
};
