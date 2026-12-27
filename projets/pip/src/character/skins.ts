// Une « peau » change la matière de Pip, jamais son dessin.
import { P, Mat } from '../theme/palette';
export type Mode = 'doux' | 'cel' | 'argile' | 'brique' | 'croquis' | 'peluche';
export interface Peau {
  nom: string; mode: Mode; mat: Record<Mat, string>;
  contour: number; encre: string;            // trait extérieur
  az: number;                                // d'où vient la lumière (radians, 0 = caméra, + = droite)
  cle: string; ombre: string; force: number; // teinte de la lumière, teinte de l'ombre, contraste
  liseré: string; liseréF: number;           // contre-jour
  crasse: number; visiere: string; oeil: string; pupille: string; pousse: string; pousseC: string;
  filtre?: string;                           // filtre SVG posé sur les grandes pièces
}
const mat: Record<Mat, string> = { creme: P.creme, jaune: P.jaune, orange: P.orange, graphite: P.graphite, brun: P.brun, caoutchouc: P.caoutchouc, acier: '#8b8f92' };
const base: Peau = { nom: 'doree', mode: 'doux', mat, contour: 3.2, encre: '#3a2519', az: .95, cle: '#fff1d2', ombre: '#8a6f86', force: 1, liseré: '#ffd28a', liseréF: 1, crasse: 1, visiere: P.visiere, oeil: P.oeil, pupille: '#1c1a1c', pousse: P.pousse, pousseC: P.pousseClair };
export const PEAUX = {
  doree: base,
  anime: { ...base, nom: 'anime', mode: 'cel', contour: 6.5, encre: '#1b1533', az: .7, cle: '#ffffff', ombre: '#8f86d8', force: 1.15, liseré: '#ff9ed2', liseréF: 1, crasse: .12, mat: { ...mat, creme: '#fff4dc', jaune: '#ffc93c', orange: '#ff7a3a', graphite: '#4a4d6b', caoutchouc: '#34304f' }, pousse: '#4fd05a', pousseC: '#c2ff86' },
  argile: { ...base, nom: 'argile', mode: 'argile', contour: 0, az: .5, cle: '#fff0d6', ombre: '#a07a72', force: .85, liseréF: 0, crasse: 0, filtre: 'url(#f-argile)', mat: { ...mat, creme: '#ecd7ac', jaune: '#e8a636', orange: '#d9672d', graphite: '#5a5b63', caoutchouc: '#45414a', acier: '#9b9a98' }, visiere: '#1d1b20' },
  guerre: { ...base, nom: 'guerre', az: -.9, cle: '#f3e4cf', ombre: '#5d6478', force: 1.2, liseré: '#ff9b52', liseréF: 1, crasse: 2.1, encre: '#241b18' },
  brique: { ...base, nom: 'brique', mode: 'brique', contour: 0, encre: '#6d4d20', az: .6, cle: '#ffffff', ombre: '#b08a6a', force: .7, liseréF: .5, liseré: '#ffffff', crasse: 0, filtre: 'url(#f-plastique)', mat: { ...mat, creme: '#f0dcae', jaune: '#f6b51a', orange: '#ea5f17', graphite: '#50555c', caoutchouc: '#2a2b2f', acier: '#a9adb0' } },
  marine: { ...base, nom: 'marine', az: .15, cle: '#d3fff6', ombre: '#1d5c86', force: 1.15, liseré: '#a8fff0', liseréF: .9, crasse: .6, encre: '#0e2f47', mat: { ...mat, creme: '#cfe5d3', jaune: '#d8c56a', orange: '#cf7d58', graphite: '#33505f', caoutchouc: '#1f3a4a', brun: '#5c6f5f', acier: '#7fa3a8' }, visiere: '#07161f' },
  croquis: { ...base, nom: 'croquis', mode: 'croquis', contour: 3.4, encre: '#37363b', az: .9, cle: '#ffffff', ombre: '#c9c4bb', force: .5, liseréF: 0, crasse: 0, mat: { creme: '#faf6ea', jaune: '#f4ecd6', orange: '#e3dccd', graphite: '#a9a7a6', brun: '#d3ccc0', caoutchouc: '#8d8b8c', acier: '#cfccc6' }, visiere: '#4a494d', oeil: '#fffdf5', pupille: '#2d2c30', pousse: '#e9efdf', pousseC: '#f7faef' },
  cinema: { ...base, nom: 'cinema', az: 1.05, cle: '#ffdca0', ombre: '#2c6a7c', force: 1.45, liseré: '#ffb454', liseréF: 1.6, encre: '#1d1a1c' },
  pastel: { ...base, nom: 'pastel', contour: 3, encre: '#8a5a78', az: .5, cle: '#ffffff', ombre: '#d0a6dc', force: .7, liseré: '#fff2fb', liseréF: .8, crasse: 0, mat: { ...mat, creme: '#ffeef2', jaune: '#ffd98e', orange: '#ff9fb0', graphite: '#a59ac6', brun: '#e6bcc4', caoutchouc: '#c3a7dd', acier: '#d9d0ee' }, visiere: '#3b2750', oeil: '#fff6fb' },
  peluche: { ...base, nom: 'peluche', mode: 'peluche', contour: 0, encre: '#b07496', az: .5, cle: '#ffffff', ombre: '#d49ac0', force: .75, liseréF: 0, crasse: 0, filtre: 'url(#f-poils)', mat: { ...mat, creme: '#ffe3ea', jaune: '#ffd27a', orange: '#ff8fa8', graphite: '#b9a6d8', brun: '#e6bcc4', caoutchouc: '#d8b6ea', acier: '#e2d6f2' }, visiere: '#4a2a5c', oeil: '#ffffff' },
} satisfies Record<string, Peau>;
export type NomPeau = keyof typeof PEAUX;
