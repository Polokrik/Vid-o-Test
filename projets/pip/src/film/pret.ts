// Retient la capture tant que les images de décor, y compris celles placées dans les dessins SVG, ne sont pas décodées et peintes.
import { useLayoutEffect } from 'react';
import { continueRender, delayRender } from 'remotion';
const vues = new Map<string, Promise<unknown>>();
const charge = (u: string) => { let p = vues.get(u); if (!p) { const i = new Image(); i.src = u; p = i.decode().catch(() => undefined).then(() => i); vues.set(u, p); } return p; };
export const usePret = (n: number) => useLayoutEffect(() => {
  const h = delayRender('décors ' + n), A = Array.from(document.images).map(i => i.decode().catch(() => undefined)), B = Array.from(document.querySelectorAll('image')).map(i => charge(i.href.baseVal));
  let fini = false; const fin = () => { if (!fini) { fini = true; continueRender(h); } };
  Promise.all([...A, ...B]).then(() => requestAnimationFrame(() => requestAnimationFrame(fin))); return fin;
}, [n]);
