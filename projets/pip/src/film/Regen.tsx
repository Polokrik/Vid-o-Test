// La régénération : du bruit coloré mord les bords, prend les couleurs du monde suivant, puis s'affine jusqu'au détail.
import React, { useLayoutEffect, useRef } from 'react';
import { bruit, clamp, h1, lerp, seg, ss } from '../lib/maths';
import V from './vignettes.json';
export const N_REGEN = 15;                      // durée en images, dont 5 avant le temps fort
const W = 1920, H = 1080;
/** k : 0 → 1 pendant la régénération ; vers : monde suivant ; cx, cy : Pip, épargné jusqu'au bout */
export const Bruit: React.FC<{ k: number; vers: string; g: number; f: number; cx: number; cy: number }> = ({ k, vers, g, f, cx, cy }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!, x = c.getContext('2d')!; x.clearRect(0, 0, W, H); const v = (V as Record<string, number[]>)[vers];
    const cel = k < .3 ? 24 : k < .5 ? 40 : k < .64 ? 30 : k < .78 ? 20 : 12, nx = Math.ceil(W / cel), ny = Math.ceil(H / cel), struct = clamp((k - .18) / .55), dirx = Math.cos(g * 2.4), diry = Math.sin(g * 2.4);
    const im = x.createImageData(nx, ny), d = im.data; let i = 0;
    for (let b = 0; b < ny; b++) for (let a = 0; a < nx; a++, i += 4) {
      const X = (a + .5) * cel, Y = (b + .5) * cel, n = h1(a * 3.1 + b * 57.7, f * 1.7 + g), n2 = h1(a * 9.7 + b * 31.3, f * 2.3 + g + 5), gros = .5 + .5 * bruit(a * cel * .006 + bruit(b * cel * .008, g + 2) * 2 + g * 9, g + b * 0);
      // distance au bord, tordue par du bruit et par une direction qui change à chaque fois
      const bord = Math.min(X, W - X, (Y * W) / H, W - (Y * W) / H) / (W / 2) + .22 * (gros - .5) + .16 * (((X / W - .5) * dirx) + ((Y / H - .5) * diry)), pip = Math.hypot((X - cx) / 330, (Y - cy) / 360);
      let al = k < .42 ? clamp((k * 3.1 - bord) * 6 + (n - .5)) : 1; al = k > .5 ? clamp(1.05 - (k - .5) * 2.3 + (n - .5) * 1.3 - (1 - bord) * .25) : al; al *= clamp((pip - lerp(.95, .55, seg(k, .2, .45))) * 4);
      const u = clamp((X / W) * 48 - .5, 0, 46.99), w = clamp((Y / H) * 27 - .5, 0, 25.99), ui = Math.floor(u), wi = Math.floor(w), fu = u - ui, fw = w - wi, q = (r: number, o: number) => v[((wi + r) * 48 + ui + o)*3 + ch]; let ch = 0;
      const alea = [n, n2, h1(a * 5.3 + b * 17.9, f * 3.1 + g + 9)], sat = .75;
      for (ch = 0; ch < 3; ch++) { const base = lerp(lerp(q(0, 0), q(0, 1), fu), lerp(q(1, 0), q(1, 1), fu), fw), brt = 128 + (alea[ch] - .5) * 330 * sat + (n - .5) * 90; d[i + ch] = clamp(lerp(brt, base + (alea[ch] - .5) * 150 * (1 - struct * .72), ss(struct)), 0, 255); }
      d[i + 3] = al * 255;
    }
    const o = document.createElement('canvas'); o.width = nx; o.height = ny; o.getContext('2d')!.putImageData(im, 0, 0); x.imageSmoothingEnabled = k > .3 && k < .62; x.drawImage(o, 0, 0, nx * cel, ny * cel);
  });
  return <canvas ref={ref} width={W} height={H} style={{ position: 'absolute', inset: 0 }} />;
};
