// Tirage d'une couche de décor en PNG transparent (voir scripts/decors.mjs).
import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Filtres } from '../character/filtres';
import { MONDES } from './index';
export interface PropsCouche extends Record<string, unknown> { monde: string; nom: string; graine: number }
export const trouve = (p: PropsCouche) => MONDES[p.monde].find(c => c.nom === p.nom)!;
export const TirageCouche: React.FC<PropsCouche> = p => { const c = trouve(p); return <AbsoluteFill><svg width={c.w} height={c.h} viewBox={`0 ${c.y} ${c.w} ${c.h}`}><Filtres graine={p.graine} />{c.d(p.graine)}</svg></AbsoluteFill>; };
