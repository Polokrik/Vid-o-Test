// La régénération : du bruit coloré mord les bords, prend les couleurs du monde suivant, puis s'affine jusqu'au détail.
import React, { useLayoutEffect, useRef } from 'react';
import { bruit, clamp, h1, lerp, seg, ss } from '../lib/maths';
import V from './vignettes.json';
export const N_REGEN = 15;                      // durée en images, dont 5 avant le temps fort
const W = 1920, H = 1080;
// Chaque régénération a sa forme : largeur et hauteur des cases, douceur, côté d'où vient le bruit, part des couleurs du monde suivant
type Forme = { mx: number; my: number; doux?: boolean; gris?: boolean; coul: number; bord: (x: number, y: number, f: number) => number };
const cadre = (x: number, y: number) => 2 * Math.min(x, 1 - x, y, 1 - y);
const FORMES: Forme[] = [
  { mx: 1, my: 1, coul: .45, bord: cadre },                                                                      // Tokyo : pixels nets, par les bords
  { mx: 2.3, my: 2.3, doux: true, coul: .7, bord: (x, y) => 1.5 * Math.min(1, Math.hypot(x - 1, y - .1)) - .1 },   // argile : grosses taches molles
  { mx: 5, my: .7, coul: .6, bord: x => 2 * Math.min(x, 1 - x) },                                                 // bataille : bandes, par les côtés
  { mx: 3.4, my: 1.7, coul: .8, bord: (x, y) => y * 1.1 },                                                        // briques : pavés qui tombent du ciel
  { mx: 1.5, my: 1, doux: true, coul: .75, bord: (x, y, f) => 1.1 - y * 1.1 + .07 * Math.sin(x * 16 + f * .6) },  // eau : une vague qui monte
  { mx: .7, my: 2.4, gris: true, coul: .5, bord: (x, y) => .75 * (1 - x) + .3 * y },                               // croquis : traits gris en diagonale
  { mx: .8, my: .8, coul: .6, bord: (x, y) => .6 * (1 - x) + .5 * cadre(x, y) },                                  // retour : grain fin
];
/** k : 0 → 1 pendant la régénération ; vers : monde suivant ; cx, cy : Pip, épargné jusqu'au bout */
export const Bruit: React.FC<{ k: number; vers: string; g: number; f: number; cx: number; cy: number }> = ({ k, vers, g, f, cx, cy }) => {
  const ref = useRef<HTMLCanvasElement>(null), fb = Math.floor(f / 2); // le bruit change une image sur deux : moins agressif pour l'œil
  useLayoutEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!; x.clearRect(0, 0, W, H); const v = (V as Record<string, number[]>)[vers];
    const F = FORMES[(g - 1) % 7], fin = k > .5 ? 1 - .55 * seg(k, .5, .8) : 1, cel = k < .3 ? 24 : k < .5 ? 40 : k < .64 ? 30 : k < .78 ? 20 : 12, cx_ = cel * lerp(1, F.mx, fin), cy_ = cel * lerp(1, F.my, fin), nx = Math.ceil(W / cx_), ny = Math.ceil(H / cy_), struct = clamp((k - .18) / .55);
    const im = x.createImageData(nx, ny), d = im.data; let i = 0;
    for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++, i += 4) {
      const X = (a + .5) * cx_, Y = (b + .5) * cy_, n = h1(a * 3.1 + b * 57.7, fb * 1.7 + g), n2 = h1(a * 9.7 + b * 31.3, fb * 2.3 + g + 5), gros = .5 + .5 * bruit(X * .006 + bruit(Y * .008, g + 2) * 2 + g * 9, g);
      // distance au bord, tordue par du bruit et par une direction qui change à chaque fois
      const bord = F.bord(X / W, Y / H, f) + .22 * (gros - .5), pip = Math.hypot((X - cx) / 330, (Y - cy) / 360);
      let al = k < .42 ? clamp((k * 3.1 - bord) * 6 + (n - .5)) : 1; al = k > .5 ? clamp(1.05 - (k - .5) * 2.3 + (n - .5) * 1.3 - (1 - clamp(bord)) * .25) : al; al *= clamp((pip - lerp(.95, .55, seg(k, .2, .45))) * 4);
      const u = clamp((X / W) * 48 - .5, 0, 46.99), w = clamp((Y / H) * 27 - .5, 0, 25.99), ui = Math.floor(u), wi = Math.floor(w), fu = u - ui, fw = w - wi, q = (r: number, o: number) => v[((wi + r) * 48 + ui + o)*3 + ch]; let ch = 0;
      const alea2 = h1(a * 2.7 + b * 83.1, fb * 1.3 + g + 3), alea = F.gris ? [n, n, n] : [n, n2, h1(a * 5.3 + b * 17.9, fb * 3.1 + g + 9)], tire = Math.floor(alea2 * 1295) * 3;
      for (ch = 0; ch < 3; ch++) { const base = lerp(lerp(q(0, 0), q(0, 1), fu), lerp(q(1, 0), q(1, 1), fu), fw), arc = 128 + (alea[ch] - .5) * 190 + (n - .5) * 90, brt = lerp(arc, 128 + (v[tire + ch] - 118) * 1.35 + (n - .5) * 70, F.coul); d[i + ch] = clamp(lerp(brt, base + (alea[ch] - .5) * 130 * (1 - struct * .72), ss(struct)), 0, 255); }
      d[i + 3] = al * 255;
    }
    const o = document.createElement('canvas'); o.width = nx; o.height = ny; o.getContext('2d')!.putImageData(im, 0, 0); x.imageSmoothingEnabled = !!F.doux || (k > .3 && k < .62); x.drawImage(o, 0, 0, nx * cx_, ny * cy_);
  });
  return <canvas ref={ref} width={W} height={H} style={{ position: 'absolute', inset: 0 }} />;
};
