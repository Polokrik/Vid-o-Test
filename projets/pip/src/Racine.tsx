import React from 'react';
import { Composition, continueRender, delayRender, staticFile } from 'remotion';
import { Fiche, Peaux } from './film/Fiche';
import { Film, Peluche } from './film/Film';
import { TirageCouche, trouve } from './worlds/Atelier';
const polices = [['Inter', 'inter-400.woff2', '400'], ['Inter', 'inter-600.woff2', '600'], ['Inter', 'inter-900.woff2', '900'], ['Patrick Hand', 'patrick.woff2', '400']];
if (typeof document !== 'undefined') { const h = delayRender('polices'); Promise.all(polices.map(([n, f, w]) => new FontFace(n, `url(${staticFile('polices/' + f)})`, { weight: w }).load().then(x => (document.fonts as unknown as { add(f: FontFace): void }).add(x)))).then(() => continueRender(h)); }
const C = { width: 1920, height: 1080, fps: 30 };
export const Racine: React.FC = () => <>
  <Composition id="Film" component={Film} durationInFrames={1440} {...C} />
  <Composition id="FilmFlou" component={Film} durationInFrames={11520} {...C} defaultProps={{ flou: true }} />
  <Composition id="Peluche" component={Peluche} durationInFrames={1} width={960} height={960} fps={30} />
  <Composition id="Fiche" component={Fiche} durationInFrames={1} {...C} />
  <Composition id="Peaux" component={Peaux} durationInFrames={90} {...C} />
  <Composition id="Couche" component={TirageCouche} durationInFrames={1} {...C} defaultProps={{ monde: 'doree', nom: 'ciel', graine: 1 }} calculateMetadata={({ props }) => { const c = trouve(props); return { width: c.w, height: c.h }; }} />
</>;
