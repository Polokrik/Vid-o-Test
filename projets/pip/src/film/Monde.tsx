// Affiche un monde : ses couches se décalent selon leur profondeur. Pip se glisse entre le sol et l'avant-plan.
import React from 'react';
import { Img, staticFile } from 'remotion';
import { MONDES } from '../worlds';
export interface Cam { x: number; y: number; z: number; fx: number; fy: number; sx: number; sy: number; r: number } // défilement, montée, zoom, point fixe, secousse, rotation
export const CAM0: Cam = { x: 0, y: 0, z: 1, fx: 960, fy: 540, sx: 0, sy: 0, r: 0 };
export const plan = (c: Cam, p: number) => { const z = Math.pow(c.z, .55 + .45 * Math.min(p, 1.4)); return `translate(${c.fx + c.sx * p}px, ${c.fy + c.sy * p}px) rotate(${c.r * p}deg) scale(${z}) translate(${-c.fx}px, ${-c.fy + c.y * p}px)`; };
export const Calque: React.FC<{ c: Cam; p: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ c, p, children, style }) => <div style={{ position: 'absolute', inset: 0, transformOrigin: '0 0', transform: plan(c, p), ...style }}>{children}</div>;
export const Dessin: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, overflow: 'visible', ...style }}>{children}</svg>;
const BOUCLE = new Set(['passant', 'sol', 'avant']);
/** apres : ce qu'on glisse juste derrière une couche, par nom */
export const Monde: React.FC<{ m: string; cam: Cam; f: number; quoi: 'fond' | 'devant'; apres?: Record<string, React.ReactNode>; flouV?: boolean }> = ({ m, cam, f, quoi, apres, flouV }) => (
  <>{MONDES[m].filter(c => (c.p > 1) === (quoi === 'devant')).map(c => {
    const src = staticFile(`decors/${m}_${c.nom}${c.variantes ? '_' + (1 + (Math.floor(f / 3) % c.variantes)) : ''}.png`), b = BOUCLE.has(c.nom) && m !== 'atelier', dx = cam.x * c.p, x0 = b ? -(((dx % c.w) + c.w) % c.w) : -Math.min(dx, c.w - 1920);
    const im = (x: number, k: number) => x < 1980 && x + c.w > -60 && <Img key={k} src={src} style={{ position: 'absolute', left: x, top: c.y, width: c.w, height: c.h, maxWidth: 'none' }} />;
    return <React.Fragment key={c.nom}><Calque c={cam} p={c.p} style={c.p > 1 && flouV ? { filter: 'url(#file)' } : undefined}>{im(x0, 0)}{b && im(x0 + c.w - 1.5, 1)}</Calque>{apres?.[c.nom]}</React.Fragment>;
  })}</>);
