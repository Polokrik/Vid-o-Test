// La partition du film, en images (30 par seconde). Tout le reste (jeu, caméra, son) lit ces repères.
export const DUREE = 1440;
export const REGEN: [number, string][] = [[60, 'anime'], [105, 'argile'], [150, 'guerre'], [195, 'brique'], [240, 'marine'], [285, 'croquis'], [353, 'doree']];
export const T = {
  frein: 306, regard: 368, boite: 376, frappe1: 392, entree1: 450,
  cine: 452, frappe2: 540, entree2: 576, boum: [580, 592, 603, 618], tourne: 590, tient: 612, pres: 650,
  finCine: 690, frappe3: 692, entree3: 742, flaque: 762, frappe4: 798, entree4: 810, frappe5: 850, entree5: 864,
  vibre: 926, eclat: 948, furieux: 952, trappe: 986, clic: 1036, fonce: 1046, saut: 1066, prise: 1078, hisse: 1090, dessus: 1112,
  efface: 1120, frappe6: 1146, arme: 1196, coup: 1209, gel: 1212, recul: 1242, finRecul: 1330, cligne: 1336, soupir: 1350,
  boite2: 1368, frappe7: 1380, leve: 1388, entree7: 1432, fin: 1440,
} as const;
/** frappe humaine : renvoie, pour chaque image, le texte affiché. Rythme irrégulier, à graine. */
export const VIT = 1; // une touche toutes les ~1,7 image en moyenne : voir frappe()
const h = (i: number, s: number) => { const x = Math.sin(i * 91.7 + s * 47.3) * 43758.5; return x - Math.floor(x); };
export interface Touche { t: number; txt: string }
/** touches : '<' efface une lettre. durée totale répartie entre a et b */
export const frappe = (depart: string, touches: string, a: number, b: number, g: number): Touche[] => {
  const n = touches.length, d = [...touches].map((c, i) => (c === ' ' ? 1.5 : c === '<' ? .8 : 1) * (.6 + .9 * h(i, g)) + (touches[i - 1] === ' ' ? .5 : 0) + (c === '<' && touches[i - 1] !== '<' ? 3 : 0)), s = d.reduce((x, y) => x + y, 0); let t = a, txt = depart; const o: Touche[] = [];
  for (let i = 0; i < n; i++) { t += (d[i] / s) * (b - a); txt = touches[i] === '<' ? txt.slice(0, -1) : txt + touches[i]; o.push({ t, txt }); } return o;
};
const LONG = 'make the protagonist more adorable';
export const TEXTES: { t: number; txt: string }[] = [
  { t: 0, txt: '' }, ...frappe('', 'make it more cinam<<ematic', T.frappe1, T.entree1 - 6, 1),
  { t: T.frappe2 - 8, txt: '' }, ...frappe('', 'add explosions', T.frappe2, T.entree2 - 5, 2),
  { t: T.frappe3 - 2, txt: '' }, ...frappe('', LONG, T.frappe3, T.entree3 - 5, 3),
  { t: T.frappe4 - 3, txt: '' }, ...frappe('', 'more.', T.frappe4, T.entree4 - 3, 4),
  { t: T.frappe5 - 3, txt: '' }, ...frappe('', 'MORE.', T.frappe5, T.entree5 - 3, 5),
  ...Array.from({ length: 5 }, (_, i) => ({ t: T.efface + 2 + i * 4, txt: 'MORE.'.slice(0, 4 - i) })),
  ...frappe('', 'let me out', T.frappe6, T.arme - 4, 6),
];
export const TEXTE2 = frappe('', 'make it more cinematic', T.frappe7, T.entree7 - 4, 7);
export const texteA = (L: Touche[], t: number) => { let r = ''; for (const k of L) if (k.t <= t) r = k.txt; else break; return r; };
export const ENTREES = [T.entree1, T.entree2, T.entree3, T.entree4, T.entree5, T.coup];
