// Le jeu de Pip : pour chaque image, sa pose complète. Les canaux s'enchaînent sans s'arrêter (flot),
// l'antenne, la caisse et les suspensions sont des ressorts simulés une fois pour tout le film.
import type { Bras, Pince, Pose } from '../character/Pip';
import { melPince } from '../character/Pip';
import { EXPR, NEUTRE, Visage } from '../character/visage';
import type { NomPeau } from '../character/skins';
import { bosse, bruit, clamp, cloche, Cles, dedans, dehors, flot, h1, lerp, ressort, seg, ss } from '../lib/maths';
import { DUREE, REGEN, T, TEXTES, texteA } from './temps';

export const SOL = 890, S = .82, V = 14, PX = 700, SW = 2; // SW : le décor change deux images après le temps fort
export const mondeA = (f: number) => { let m = 'doree'; for (const [t, n] of REGEN) if (f >= t + SW) m = n; return m; };
/** défilement de la caméra au niveau du sol */
export const defile = (f: number): number => {
  if (f < T.frein) return V * f;
  if (f < 353 + SW) { const k = seg(f, T.frein, T.frein + 16); return V * T.frein + V * 8 * (1 - (1 - k) ** 2); }
  if (f < T.fonce) return 420 + 60 * ss(seg(f, T.cine, 650)) - 60 * ss(seg(f, 700, 900));
  return 110 * ss(seg(f, 1050, 1078));
};
// ---- la boîte de texte, en coordonnées d'écran avant la montée de caméra
export const BOITE = { x: 1080, y: 215 }, BOITE2 = { x: 1400, y: 300 };
export const boiteX = (f: number) => (f < T.fonce ? BOITE.x - (defile(f) - 420) * .5 : BOITE2.x - defile(f));
export const HAUT = BOITE2.y - 93; // dessus de la boîte
export const KT = 1.36, XT = 1032; // taille du clavier (assez grand pour être lu sur un téléphone) et première touche
export const TOUCHES: Record<string, [number, number, number]> = (() => { const o: Record<string, [number, number, number]> = {}; [['l', 'e', 't', 'o', 'u'], ['m', '⌫', ' ']].forEach((r, j) => r.forEach((c, i) => { o[c] = [XT + (i * 54 + j * 12) * KT, HAUT - (104 - j * 58) * KT, 48]; })); o['↵'] = [XT + (3.55 * 54 + 12) * KT, HAUT - 46 * KT, 104]; return o; })();
// ---- trajectoire de Pip
const rampe = (x: number) => SOL - 96 * ss(seg(x, 520, 668));
const chemin = (f: number): [number, number] => {
  if (f < T.fonce) return [PX - (defile(f) - (f < 353 + SW ? defile(f) : 420)), SOL];
  if (f < 1052) return [240 - 44 * ss(seg(f, T.fonce, 1052)), SOL];
  if (f < T.saut) { const x = 196 + 452 * seg(f, 1052, T.saut) ** 1.75; return [x, rampe(x)]; }
  const bord = BOITE2.x - 620 - 110; // bord gauche une fois la caméra posée : 670
  if (f < T.prise) { const k = seg(f, T.saut, T.prise); return [lerp(648, bord - 66, k), lerp(SOL - 96, 446, k) - 150 * k * (1 - k) * 1.4]; }
  if (f < T.hisse) { const k = seg(f, T.prise, T.hisse); return [bord - 66 + 16 * Math.sin(k * 6.3) * (1 - k), 446 + 34 * ss(clamp(k * 1.6))]; }
  const k = seg(f, T.hisse, T.dessus - 3), a = ss(clamp(k * 1.45)), b = ss(clamp((k - .3) / .7));
  let x = lerp(bord - 66, 846, b), y = lerp(480, HAUT, a) - 60 * cloche(clamp((k - .35) / .65));
  if (f > 1200) y -= 58 * cloche(seg(f, 1200, T.coup - 1)); return [x, y];
};
export const montee = (f: number) => 470 * ss(seg(f, 1074, 1116));
// ---- roues : distance parcourue. Au freinage elles se bloquent et glissent.
const dist = (f: number) => { if (f < T.frein + 1) return V * f / S; const d0 = V * (T.frein + 1) / S; if (f < T.fonce) return d0; let d = d0; const e = Math.min(f, T.dessus); for (let i = T.fonce; i < e; i++) d += i < 1052 ? 34 : i < T.saut ? 46 : i < T.prise ? 40 : i < 1106 ? 52 : 12; return d; };

// ---- humeurs de l'antenne : décalage du bout [x, y]
const ANT: [number, number, number][] = [[0, -20, 0], [56, -20, 0], [60, 26, -14], [66, -6, -16], [104, -6, -16], [107, 20, -10], [113, -10, -14], [150, -10, -12], [154, 24, -6], [162, -16, -6], [196, -16, -6], [199, 22, -4], [207, 10, -6], [220, -18, -4], [241, -18, -4], [246, -26, 6], [284, -30, 10], [288, 20, 4], [296, -34, 16], [306, -34, 16], [309, 62, 20], [320, -46, 40], [338, -58, 58], [353, -58, 58], [356, 20, -8], [366, -14, 2], [376, 4, -20], [388, -4, -18], [448, 0, -18], [453, 30, -10], [462, -40, 4], [538, -30, 2], [545, 0, -20], [578, 2, -20], [583, -50, 8], [594, -34, 24], [606, -66, 72], [648, -66, 74], [651, 44, -20], [676, -40, 10], [690, -50, 44], [696, 0, -14], [742, 0, -18], [746, 34, 0], [756, -10, -10], [776, 12, -20], [798, 0, -20], [811, 30, 0], [822, -14, -4], [850, 0, -18], [866, 30, 0], [880, -20, 6], [926, -14, 0], [930, 0, -20], [948, 0, -24], [952, 8, -26], [984, 4, -22], [992, 10, 6], [1036, 16, 2], [1046, 0, -20], [1054, -84, 40], [1066, -86, 44], [1078, 30, -10], [1090, -40, 20], [1108, -30, 10], [1114, 0, -20], [1196, 0, -20], [1203, -40, 0], [1209, 40, 10], [1240, 0, -20]];
const interp = (f: number, i: 1 | 2) => { let a = ANT[0], b = ANT[ANT.length - 1]; for (let k = 0; k < ANT.length - 1; k++) if (f >= ANT[k][0] && f < ANT[k + 1][0]) { a = ANT[k]; b = ANT[k + 1]; break; } if (f >= b[0]) return b[i]; return lerp(a[i], b[i], ss(seg(f, a[0], a[0] + Math.min(5, b[0] - a[0])))); };
const roule = (f: number) => (f < T.frein ? 1 : 1 - seg(f, T.frein, T.frein + 12)) + (f > 1050 && f < T.saut ? 1.6 : 0);
const cahot = (x: number, g: number) => 5.5 * bruit(x / 95, g) + 3 * bruit(x / 37, g + 3);
const antX = ressort(f => interp(f, 1) + roule(f) * 9 * bruit(f * .23, 4) + 3 * Math.sin(f * .13), DUREE, 210, 8.5), antY = ressort(f => interp(f, 2) + roule(f) * 7 * bruit(f * .31, 8), DUREE, 260, 10);
// ---- caisse : hauteur et tangage
const PEN: Cles = [[0, 1], [56, 1], [62, -3], [70, 1], [150, 1], [240, 1], [262, -3], [284, 3], [T.frein, 2], [T.frein + 5, 11], [T.frein + 13, 7], [T.frein + 18, -4], [T.frein + 27, 0], [366, 0], [376, -4], [450, -4], [455, -7], [465, -5], [540, -3], [580, 0], [583, 3], [590, 0], [649, 0], [653, 9], [676, 7], [692, 0], [742, 0], [746, 5], [754, 0], [798, 0], [811, 4], [820, 0], [864, 0], [867, 5], [878, 0], [948, 0], [952, 5], [984, 2], [996, 4], [1034, 3], [1045, 0], [1052, -9], [1058, 8], [1065, -9], [1070, -14], [1078, 7], [1090, -4], [1100, 12], [1112, 5], [1118, 5], [1196, 6], [1203, -9], [1209, 14], [1216, 14]];
const penche = ressort(f => flot(f, PEN) + (f > 240 + SW && f < 285 ? 2.4 * Math.sin(f * .16) : 0), DUREE, 320, 16);
const CHOC = [[163, 12], [176, 12], [189, 11], [580, 9], [592, 9], [603, 12], [618, 8], [650, 26], [746, 10], [812, 10], [866, 14], [T.dessus - 3, 30], [T.coup, 24]];
const caisse = ressort(f => { let d = roule(f) * (cahot(dist(f), 1) + cahot(dist(f), 2)) * .5 + 1.8 * Math.sin(f * .115); for (const [t, a] of CHOC) if (f >= t && f < t + 3) d += a; if (f >= T.frein && f < T.frein + 9) d += 15; if (f >= 1046 && f < 1052) d += 10; if (f > T.saut && f < T.prise) d -= 12; return d; }, DUREE, 420, 13);

// ---- visage
type K = [number, Partial<Visage>, number?];
const mignon1 = { w: 1.3, h: 1.4, pup: 1.24, joues: 1, brillants: 2 }, mignon2 = { w: 1.62, h: 1.68, pup: 1.22, joues: 1, brillants: 3, iris: '#b06be0' }, mignon3 = { w: 1.86, h: 1.78, pup: 1.24, joues: 1, brillants: 3, dedans: 1, iris: '#ff6fb0' };
const VIS: K[] = [[0, { ...EXPR.curieux, px: .5, py: .05 }], [34, { ...EXPR.doux, px: .8, py: .3 }], [46, { ...EXPR.curieux, px: .5 }], [59, { w: 1.12, h: 1.2, pup: .62, px: .2 }, 2], [66, EXPR.ravi], [105, { w: 1.12, h: 1.2, pup: .7 }, 2], [111, EXPR.excite], [132, { ...EXPR.curieux, px: .6 }], [150, { w: 1.12, h: 1.2, pup: .7 }, 2], [157, { ...EXPR.curieux, px: .1, py: -.85 }], [176, { ...EXPR.curieux, px: .8, py: -.7 }], [186, { ...EXPR.curieux, px: .8, py: .45 }], [195, { w: 1.12, h: 1.2, pup: .7 }, 2], [202, { ...EXPR.curieux, px: -.6, h: .9, haut: .12 }], [218, { ...EXPR.curieux, px: .7, py: -.2 }], [240, { w: 1.12, h: 1.2, pup: .6 }, 2], [247, { ...EXPR.inquiet, px: .4, goutte: 0 }], [264, { ...EXPR.inquiet, px: -.7, goutte: 0 }], [285, { w: 1.16, h: 1.24, pup: .55 }, 2], [292, { ...EXPR.inquiet, px: .2 }], [T.frein, { forme: 'trait', w: 1.05 }, 1], [320, { ...EXPR.inquiet, px: 0 }], [328, { ...EXPR.inquiet, px: -1 }], [337, { ...EXPR.inquiet, px: 1 }], [346, { ...EXPR.inquiet, px: .1, py: .3 }], [360, { ...EXPR.curieux, px: .1, w: 1.05 }], [368, { ...EXPR.curieux, px: .5, py: -.7 }], [378, EXPR.emerveille], [395, { ...EXPR.emerveille, px: .1 }], [444, { ...EXPR.emerveille, px: .85 }, 40], [T.cine, { w: 1.2, h: 1.22, pup: .6, px: .4, py: -.4 }, 2], [462, { w: 1.05, h: .9, haut: .4, bas: .34, px: .55, py: 0 }], [512, { w: 1.05, h: .96, haut: .26, bas: .2, px: .55, py: -.1 }], [541, { h: .98, haut: .16, px: .95, py: -.85 }], [578, { w: 1.12, h: 1.12, pup: .8, px: .9, py: -.8 }, 2], [584, { h: .92, haut: .34, px: .55 }], [592, { ...EXPR.blase, px: .3 }], [606, EXPR.blase], [648, { ...EXPR.blase, haut: .56 }], [650, EXPR.horrifie, 1], [680, { ...EXPR.inquiet, px: .2 }], [694, { ...EXPR.inquiet, px: .7, py: -.9, goutte: 0 }], [742, { w: 1.2, h: 1.2, pup: .5 }, 2], [748, mignon1, 5], [762, { ...mignon1, py: .6, px: .3 }], [798, { ...mignon1, pup: .5, px: .5, py: -.8, tremble: .4 }], [811, mignon2, 5], [830, { ...mignon2, px: .4, py: -.5 }], [864, mignon3, 5], [T.vibre, { ...mignon3, tremble: 1 }], [T.eclat, EXPR.furieux, 1], [984, { ...EXPR.furieux, teinte: undefined, ang: 8, haut: .2 }], [992, { ...EXPR.doux, px: .6, py: .8 }], [1033, { ...EXPR.doux, px: .4, py: .8 }], [T.clic + 1, { ...EXPR.excite, joues: .8 }], [1044, { ...EXPR.determine, px: .7, py: -.3 }], [T.prise, { ...EXPR.determine, px: .8, py: -.8 }], [1091, { ...EXPR.determine, w: 1.16, h: 1.1, haut: .34, bas: .2, px: .6 }], [1112, { ...EXPR.determine, px: .75, py: .55 }], [T.arme - 6, { ...EXPR.furieux, px: .7, py: .3 }], [T.coup - 2, { ...EXPR.furieux, haut: .42, px: .7, py: .6 }]];
const NUM = ['w', 'h', 'haut', 'bas', 'ang', 'pup', 'px', 'py', 'lueur', 'joues', 'goutte', 'tremble', 'dedans'] as const;
const CLIGNE = [22, 88, 142, 170, 212, 258, 300, 352, 372, 420, 486, 530, 612, 632, 700, 736, 757, 822, 838, 900, 978, 1006, 1028, 1074, 1126, 1160, 1188];
const parasites = (g: number) => { const f = Math.floor(g); return REGEN.some(([t]) => f === t + 4 || f === t + 5) || f === 743 || f === 811 || f === 865; };
export const melVis = (L: K[], f: number, cl: number[], lent = 1): Partial<Visage> => {
  let i = 0; while (i < L.length - 1 && f >= L[i + 1][0]) i++; const b = { ...NEUTRE, ...L[i][1] }, a = { ...NEUTRE, ...(i ? L[i - 1][1] : L[i][1]) }, k = i ? ss(seg(f, L[i][0] - .01, L[i][0] + (L[i][2] ?? 5))) : 1, o: Visage = { ...(k < .5 ? a : b) };
  for (const n of NUM) o[n] = lerp(a[n], b[n], k); if (a.forme !== b.forme) o.cligne = Math.max(o.cligne, cloche(k) * .9);
  for (const c of cl) { const u = (f - c) / lent; if (u >= 0 && u < 6) o.cligne = Math.max(o.cligne, u < 2 ? (u + 1) / 2 : u < 3 ? 1 : 1 - (u - 2) / 4); } return o;
};
const visage = (f: number): Partial<Visage> => {
  const o = melVis(VIS, f, CLIGNE) as Visage; if (parasites(f)) o.forme = 'parasite';
  if (f >= T.eclat && f < 984) { o.teinte = h1(Math.floor(f / 2), 3) > .4 ? '#ff9a3d' : '#ff7a2a'; o.lueur = 1.1 + .5 * h1(f, 5); }
  if (f >= T.efface && f < T.arme) o.texte = texteA(TEXTES, f); return o;
};
// ---- tête
const COU: Cles = [[0, 2], [30, 6], [58, 2], [70, -16], [90, 4], [104, -6], [118, -20], [140, 2], [160, 4], [176, -14], [194, 4], [206, -32], [222, 6], [240, 0], [258, -38], [276, 4], [290, -4], [310, 0], [324, -10], [330, -56], [338, 12], [347, -6], [366, -4], [378, -2], [396, -8], [446, 5], [456, 0], [520, 4], [540, 2], [586, 3], [596, 0], [610, -40], [648, -40], [653, -22], [678, -26], [694, 2], [742, 0], [756, -24], [766, 0], [798, 2], [812, -14], [840, -30], [864, -8], [880, -38], [926, -38], [944, -24], [952, -6], [984, -6], [996, 0], [1036, -4], [1042, -34], [1046, 2], [1066, 4], [1112, -2], [1196, -4]];
const TETE: Cles = [[0, 0], [20, 3], [40, 7], [58, 0], [72, -6], [90, 6], [106, 0], [120, 8], [138, -6], [158, -10], [178, -8], [194, 0], [206, 13], [222, -9], [240, 0], [262, 7], [284, -6], [306, 4], [313, 11], [324, 3], [347, 6], [366, 0], [378, -9], [446, -6], [462, 3], [540, -4], [584, 0], [610, 5], [648, 6], [654, 12], [676, 9], [694, -8], [742, -4], [752, 9], [764, 4], [798, -7], [816, 8], [840, -8], [864, 0], [882, 9], [904, -9], [926, 6], [948, 0], [984, 3], [998, 9], [1034, 8], [1042, -6], [1046, 0], [1112, 6], [1196, 5], [1203, -8], [1209, 9]];
const LEVE: Cles = [[0, 0], [34, -.2], [58, 0], [70, .3], [104, 0], [156, .8], [182, .6], [194, 0], [240, 0], [306, -.4], [324, 0], [347, -.4], [366, .2], [378, .85], [448, .75], [470, .2], [538, .1], [545, .55], [578, .6], [596, 0], [648, 0], [653, -.7], [680, -.2], [696, .8], [742, .5], [760, -.6], [796, -.5], [800, .75], [812, 0], [850, .5], [866, 0], [948, 0], [984, 0], [996, -.8], [1034, -.7], [1044, .1], [1066, .7], [1090, .8], [1112, -.4], [1196, -.3], [1204, .5], [1209, -.7]];
// ---- bras. Chaque clé : [image, x, y, rotation, pince]
type KB = [number, number, number, number, Pince];
const brasA = (L: KB[], f: number): Bras => { let i = 0; while (i < L.length - 2 && f >= L[i + 1][0]) i++; const a = L[i], b = L[i + 1], k = ss(seg(f, a[0], b[0])), c = (j: 1 | 2 | 3) => flot(f, L.map(q => [q[0], q[j]] as [number, number])); return { x: c(1), y: c(2), rot: c(3), pince: melPince(a[4], b[4], k) }; };
const BD: KB[] = [[0, 168, -190, -62, 'pince'], [T.frein, 168, -190, -62, 'pince'], [T.frein + 5, 192, -214, -40, 'pince'], [324, 150, -176, -66, 'pince'], [448, 158, -184, -64, 'pince'], [470, 146, -176, -66, 'pince'], [648, 158, -178, -64, 'pince'], [652, 66, -150, -80, 'pince'], [682, 80, -156, -78, 'pince'], [698, 150, -178, -66, 'pince'], [742, 158, -186, -64, 'pince'], [748, 176, -214, -50, 'pince'], [762, 160, -184, -64, 'pince'], [926, 164, -200, -60, 'pince'], [948, 120, -160, -70, 'pince'], [956, 176, -206, -58, 'pince'], [986, 164, -196, -62, 'pince'], [996, 196, -196, -60, 'pince'], [1006, 128, -168, -84, 'pince'], [1014, 60, -140, -92, 'pince'], [1018, 64, -136, -90, 'ouverte'], [1026, 172, -140, 0, 'ouverte'], [1034, 150, -120, 40, 'ouverte'], [1046, 150, -110, 60, 'fermee'], [1054, -40, -150, 170, 'fermee'], [1064, -40, -170, 170, 'ouverte'], [1069, 150, -268, -30, 'ouverte']];
const BG: KB[] = [[0, -128, -92, 100, 'ouverte'], [28, -120, -98, 92, 'ouverte'], [58, -128, -92, 100, 'ouverte'], [72, -150, -190, -110, 'salut'], [92, -138, -150, 140, 'ouverte'], [110, -128, -96, 100, 'ouverte'], [120, -146, -230, -100, 'salut'], [138, -128, -96, 100, 'ouverte'], [178, -118, -110, 90, 'fermee'], [204, -60, -200, -60, 'pointe'], [222, -120, -100, 96, 'ouverte'], [262, -150, -140, 160, 'ouverte'], [T.frein, -126, -96, 100, 'ouverte'], [T.frein + 6, -176, -190, 200, 'ouverte'], [326, -118, -92, 96, 'fermee'], [366, -124, -92, 100, 'ouverte'], [380, -140, -140, 120, 'ouverte'], [452, -124, -100, 100, 'ouverte'], [466, 34, -432, -14, 'ouverte'], [510, 38, -436, -10, 'ouverte'], [526, -124, -92, 100, 'ouverte'], [648, -126, -88, 98, 'ouverte'], [652, 36, -196, -20, 'ouverte'], [682, 30, -188, -16, 'ouverte'], [698, -124, -92, 100, 'ouverte'], [742, -124, -92, 100, 'ouverte'], [750, 40, -486, -60, 'ouverte'], [757, 46, -478, -66, 'pince'], [768, -120, -110, 100, 'ouverte'], [798, -124, -100, 100, 'ouverte'], [814, -160, -200, -140, 'salut'], [830, -124, -120, 110, 'ouverte'], [864, -124, -100, 100, 'ouverte'], [874, -160, -210, -130, 'salut'], [926, -140, -140, 130, 'ouverte'], [946, -100, -150, 60, 'fermee'], [954, -168, -160, 140, 'fermee'], [986, -140, -110, 110, 'fermee'], [1000, -110, -110, 80, 'ouverte'], [1028, -100, -120, 60, 'ouverte'], [1036, 34, -160, -10, 'ouverte'], [1043, 30, -154, -6, 'ouverte'], [1048, -140, -110, 110, 'fermee'], [1056, -170, -170, 190, 'fermee'], [1066, -150, -190, 190, 'ouverte'], [1072, 40, -246, -20, 'ouverte']];
const protege = (f: number) => Math.max(...REGEN.map(([t]) => bosse(f, t - 1, t + 4, t + 9, t + 17)));
/** touche visée par la pince quand il écrit */
const FRAPPES = (() => { const L: { t: number; c: string }[] = [{ t: T.efface, c: '⌫' }, { t: T.efface + 20, c: '⌫' }]; let av = ''; for (const k of TEXTES) if (k.t >= T.frappe6 - 1) { if (k.txt.length) L.push({ t: k.t, c: k.txt[k.txt.length - 1] }); av = k.txt; } return L; })();
export const appui = (f: number, c: string) => (c === '⌫' ? (f >= T.efface && f < T.efface + 21 ? 1 : 0) : c === '↵' ? (f >= T.coup ? 1 : 0) : FRAPPES.some(k => k.c === c && f >= k.t && f < k.t + 3.5) ? 1 : 0);
const cibleTouche = (f: number): [number, number] => {
  let i = 0; while (i < FRAPPES.length - 1 && f >= FRAPPES[i + 1].t) i++; const a = TOUCHES[FRAPPES[i].c], n = FRAPPES[i + 1]; if (f < FRAPPES[0].t || !n) return [a[0], a[1] - 34 - 26 * ss(seg(f, FRAPPES[i].t + 2, FRAPPES[i].t + 7))];
  if (FRAPPES[i].c === '⌫' && n.c === '⌫') return [a[0], a[1] - 30]; const b = TOUCHES[n.c], k = seg(f, FRAPPES[i].t + 1.2, n.t), m = ss(k); return [lerp(a[0], b[0], m), lerp(a[1], b[1], m) - 32 - 40 * Math.sin(Math.PI * k ** 1.3)];
};
const PIC = { x: 0 };
export const peauA = (f: number): NomPeau => { // Pip a un temps de retard sur le décor
  if (f < 353 + 6) { let m: string = 'doree'; for (const [t, n] of REGEN) if (f >= t + 6) m = n; return m as NomPeau; }
  if (f >= T.cine + 5 && f < T.finCine) return 'cinema'; if (f >= 813 && f < 868) return 'pastel'; if (f >= 868 && f < T.eclat) return 'peluche'; return 'doree';
};
export const enTrain = (f: number) => REGEN.find(([t]) => f >= t && f < t + 9);

export const jeu = (f0: number): Pose => {
  const m = mondeA(f0), f = m === 'argile' ? Math.floor(f0 / 2) * 2 : f0, [x, y] = chemin(f0), D = dist(f), b = caisse(f), p = protege(f), on = f > T.fonce && f < T.dessus ? .3 : 1;
  const susp = [0, 1, 2, 3].map(i => roule(f) * cahot(D + (i % 2) * 90, 10 + i) * .8 + (f > T.saut && f < T.dessus - 3 ? 13 : 0));
  let d = brasA(BD, f), g = brasA(BG, f);
  d = { ...d, x: d.x + 4 * Math.sin(f * .09) * on, y: d.y + 5 * Math.sin(f * .12 + 1) * on - b * .4, rot: d.rot + 4 * Math.sin(f * .1 + 2) }; g = { ...g, x: g.x + 5 * Math.sin(f * .08 + 2) * on, y: g.y + 5 * Math.sin(f * .11) * on, rot: g.rot + 6 * Math.sin(f * .07), etire: 1.7 };
  if (p > 0) { d = { x: lerp(d.x, 92, p), y: lerp(d.y, -164, p), rot: lerp(d.rot, -76, p), pince: d.pince }; g = { x: lerp(g.x, 34, p), y: lerp(g.y, -186, p), rot: lerp(g.rot, -14, p), pince: melPince(g.pince, 'ouverte', p) }; }
  let sq = 1; for (const [t, a] of [[T.frein + 16, .05], [650, .16], [745, .12], [812, .12], [867, .14], [T.dessus - 3, .16], [T.coup, .12]]) { const u = f - t; if (u >= 0 && u < 22) sq -= a * Math.exp(-u * .2) * Math.cos(u * .62); } if (f >= 650 && f < 690) sq -= .1 * bosse(f, 650, 653, 672, 688); if (f > T.saut && f < T.prise) sq += .07; if (f > 1046 && f < 1053) sq -= .07; if (f >= T.arme && f < T.coup) sq += .08 * ss(seg(f, T.arme, T.arme + 6));
  const pa = (-penche(f) * Math.PI) / 180, loc = (wx: number, wy: number): [number, number] => { const X = (wx - x) / S, Y = (wy - y) / S + 52; return [(X * Math.cos(pa) - Y * Math.sin(pa)) * sq ** .6, (X * Math.sin(pa) + Y * Math.cos(pa) - 52) / sq]; }; // point du monde vers repère du corps
  if (f >= T.prise - 5 && f < 1110) { const k = ss(seg(f, T.prise - 5, T.prise)), q = 1 - ss(seg(f, 1101, 1109)), w = Math.min(k, q), A = loc(690, HAUT + 6), B = loc(742, HAUT + 6); g = { x: lerp(g.x, A[0], w), y: lerp(g.y, A[1], w), rot: lerp(g.rot, 10, w), pince: melPince('ouverte', 'accroche', w), etire: 1.7 }; d = { x: lerp(d.x, B[0], w), y: lerp(d.y, B[1], w), rot: lerp(d.rot, 10, w), pince: melPince('ouverte', 'accroche', w), etire: 1.7 }; }
  if (f >= 1106) { const k = ss(seg(f, 1108, T.efface - 1)), [tx, ty] = cibleTouche(f), A = loc(tx, ty); d = { x: lerp(d.x, A[0], k), y: lerp(d.y, A[1], k), rot: lerp(d.rot, 62, k), pince: melPince('ouverte', 'tape', k), etire: 2.1 }; const h = ss(seg(f, 1108, 1118)); g = { x: lerp(g.x, -112, h), y: lerp(g.y, -108, h) + 4 * Math.sin(f * .1), rot: lerp(g.rot, 60, h), pince: 'fermee' };
    if (f >= T.arme - 4) { const a = ss(seg(f, T.arme - 4, T.arme + 6)), z = dedans(seg(f, T.coup - 5, T.coup)), E = TOUCHES['↵'], B = loc(E[0] - 14, E[1] - 26), C = loc(E[0] + 22, E[1] - 26); d = { x: lerp(lerp(d.x, 110, a), C[0], z), y: lerp(lerp(d.y, -440, a), C[1], z), rot: lerp(lerp(62, -95, a), 80, z), pince: melPince('tape', 'fermee', a), etire: 2.3 }; g = { x: lerp(lerp(g.x, -60, a), B[0], z), y: lerp(lerp(g.y, -440, a), B[1], z), rot: lerp(lerp(60, -85, a), 80, z), pince: 'fermee', etire: 2.6 }; } }
  const tr = f >= T.vibre && f < T.eclat ? seg(f, T.vibre, T.eclat) : 0, vib = tr * 7 * (f0 % 2 ? 1 : -1);
  const mig = f >= 742 && f < T.eclat, ds = 1; PIC.x = 0;
  const flott = m === 'marine' && f < 290 ? 1 : 0;
  return {
    x: x + vib + (f >= 650 && f < 690 ? -14 * bosse(f, 650, 654, 672, 688) : 0), y: y + (flott ? -10 - 9 * Math.sin(f * .13) : 0) - (f > 150 && f < 196 ? 13 * [163, 176, 189].reduce((a, t) => a + cloche(seg(f, t, t + 7)), 0) : 0), s: S * ds,
    yaw: 40 + (f >= T.saut - 4 && f < T.dessus ? 10 * bosse(f, T.saut - 4, T.saut, T.hisse, T.dessus) : 0) + (f >= T.dessus ? 6 : 0) + 3 * Math.sin(f * .05) * on * (f < 20 ? f / 20 : 1), cou: flot(f, COU) + 2 * Math.sin(f * .06) * (f < 20 ? f / 20 : 1), tete: flot(f, TETE) + 1.5 * Math.sin(f * .075) * (f < 20 ? f / 20 : 1) - .35 * penche(Math.max(0, f - 3)), leve: flot(f, LEVE),
    corps: b, penche: penche(f), sq, susp, dist: D, ant: [antX(f), antY(f)], vent: f < 306 ? -1 : f < 353 ? -.35 : f >= T.cine && f < T.finCine ? -1 : f > 1046 && f < 1110 ? -1 : -.55, flotte: f < 306 ? (flott ? .25 : .7) : f >= T.cine && f < T.finCine ? 1.5 : f > 1046 && f < 1100 ? 1.6 : .22,
    g, d, f: visage(f), trappe: ss(seg(f, 990, 1000)) - dehors(seg(f, 1029, T.clic)), dansTrappe: f >= 1015 ? 1 : 0, pousse: f < 1015 ? 'd' : null, dDevant: f >= 996 && f < 1026, pli: clamp(p + bosse(f, 650, 653, 674, 690) + tr * .6), casque: m === 'guerre' && f < 200,
    noeud: mig ? rebondi(seg(f, 743, 752)) : 0, ombre: f > T.saut && f < T.dessus - 3 ? 0 : 1, t: f, plots: peauA(f) === 'brique', pompon: f >= 813 && f < T.eclat ? 1 : 0,
  };
};
const rebondi = (k: number) => { const u = k - 1; return 1 + u * u * (2.9 * u + 1.9); };
