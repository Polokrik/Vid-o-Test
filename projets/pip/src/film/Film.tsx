// Le film. Univers = ce qui se passe dans la vidéo ; Film ajoute le recul qui montre que cette vidéo passe sur un téléphone.
import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { Pip, Pose } from '../character/Pip';
import { Filtres } from '../character/filtres';
import { EXPR } from '../character/visage';
import { TEL } from '../worlds/etabli';
import { bosse, bruit, clamp, Cles, dehors, f1, flot, h1, lerp, poly, ressort, rr, seg, ss } from '../lib/maths';
import { BoiteTexte, TB } from './Boite';
import { Air, Caustiques, Coeurs, coeur, Confettis, Eclats, etoile, Explosion, FeuDefs, Geant, Halo, Nuee, PAS_GEANT, Poissons, Poussiere, Signe, Tremplin, Vitesse } from './Effets';
import { Motifs } from './Fiche';
import { appui, BOITE, BOITE2, boiteX, defile, enTrain, HAUT, jeu, KT, melVis, mondeA, montee, peauA, PX, S, SOL, TOUCHES, XT } from './jeu';
import { CAM0, Cam, Calque, Dessin, Monde } from './Monde';
import { Bruit, N_REGEN } from './Regen';
import { usePret } from './pret';
import { DUREE, ENTREES, REGEN, T, TEXTE2, TEXTES, texteA } from './temps';

// ---- caméra
const Z: Cles = [[0, 1], [T.frein, 1], [T.frein + 12, 1.05], [340, 1.07], [353, 1.07], [355, 1.02], [450, 1], [470, 1.03], [538, 1.09], [580, 1.09], [592, 1.1], [606, 1.34], [648, 1.4], [651, 1.12], [690, 1.1], [742, 1.1], [761, 1.22], [797, 1.2], [798, 1.16], [812, 1.2], [864, 1.22], [868, 1.3], [884, 1.34], [902, 1.62], [926, 1.68], [947, 1.8], [949, 1.3], [984, 1.32], [985, 1.8], [1044, 1.95], [1045.9, 1.95], [1046, 1], [1108, 1], [1112, 1], [1132, 1.2], [1194, 1.3], [1203, 1.23], [1209, 1.34], [1242, 1.34]];
const CHOCS: [number, number][] = [[163, 9], [176, 11], [189, 9], [455, 12], [580, 20], [592, 18], [603, 24], [618, 14], [650, 46], [746, 9], [812, 10], [866, 26], [T.eclat, 24], [T.dessus - 3, 16], [T.coup, 34]];
const FX: Cles = [[0, 860], [448, 860], [580, 860], [606, 300], [650, 420], [742, 380], [864, 360], [902, 420], [947, 440], [984, 330], [985, 470], [1045.9, 470], [1046, 960], [1098, 960], [1112, 1700], [1242, 1700]], FY: Cles = [[0, 900], [450, 860], [606, 560], [650, 760], [742, 700], [864, 640], [902, 520], [947, 520], [984, 600], [985, 830], [1045.9, 830], [1046, 540], [1112, 620], [1242, 620]];
export const cam = (f: number): Cam => {
  let ch = 0; for (const [t, a] of CHOCS) if (f >= t) ch += a * Math.exp(-(f - t) * .17); if (f > 880 && f < T.eclat) ch += 3 + 5 * seg(f, T.vibre, T.eclat); const m = f < 10 ? f / 10 : f > 1200 ? 0 : 1;
  return { x: defile(f), y: montee(f), z: flot(f, Z), fx: flot(f, FX), fy: flot(f, FY), sx: 2.6 * bruit(f * .07, 21) * m + ch * bruit(f * .9, 22), sy: 2.2 * bruit(f * .06, 23) * m + ch * bruit(f * .83, 24), r: (.12 * bruit(f * .05, 25) * m + ch * .018 * bruit(f * .7, 26)) };
};
const entree = (f: number, L: number[]) => Math.max(0, ...L.map(t => (f >= t && f < t + 9 ? 1 - ss(seg(f, t + 2, t + 9)) : 0)));
const boiteA = (f: number) => (f < T.fonce ? Math.max(bosse(f, T.boite, T.boite + 9, 462, 476), bosse(f, 528, 537, 584, 598), bosse(f, 684, 694, 749, 757), bosse(f, 792, 797, 818, 828), bosse(f, 844, 849, 874, 886), ss(seg(f, 1020, 1030)) * .0) : 1);

const Clavier: React.FC<{ f: number }> = ({ f }) => { const k = dehors(seg(f, 1096, 1108)); if (k <= 0) return null; const w = 308 * KT, h = 148 * KT, xc = XT + (308 / 2 - 38 + 6) * KT; return <g transform={`translate(0 ${f1((1 - k) * 150)})`} opacity={clamp(k * 2)}>
  <path d={rr(xc, HAUT - h / 2, w, h, 34)} fill="#0f5f66" opacity=".55" transform="translate(0 9)" /><path d={rr(xc, HAUT - h / 2, w, h, 34)} fill="#b5f3e8" stroke="#f1fffc" strokeWidth="4" />
  {Object.entries(TOUCHES).map(([c, [x, y, w]]) => { const a = appui(f, c), g = c === '↵'; return <g key={c} transform={`translate(${f1(x)} ${f1(y + 9 * a * KT)}) scale(${KT})`}><path d={rr(0, 6, w, 48, 12)} fill="#0c4f57" /><path d={rr(0, -4 + 5 * a, w, 46, 12)} fill={a ? '#fffbe0' : g ? '#ffb84a' : '#f4fffc'} stroke={g ? '#fff0cf' : '#8fe0d4'} strokeWidth="2.5" /><text y={12 + 5 * a} textAnchor="middle" fontFamily="Inter" fontWeight="600" fontSize="32" fill="#0d3a41">{c === ' ' ? '' : c === '⌫' ? '' : c === '↵' ? '' : c}</text>{c === '⌫' && <path d="M-17 0L-7 -11H17V11H-7ZM-1 -5L9 5M9 -5L-1 5" transform={`translate(0 ${-3 + 5 * a})`} fill="none" stroke="#0d3a41" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />}{g && <path d="M24 -11V3H-22M-11 -8L-23 3L-11 14" transform={`translate(0 ${-4 + 5 * a})`} fill="none" stroke="#5a2c0c" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />}{c === ' ' && <path d="M-12 -2v7h24v-7" transform={`translate(0 ${-2 + 5 * a})`} fill="none" stroke="#0d3a41" strokeWidth="4" />}</g>; })}
</g>; };

/** Pip avec son temps de retard : moitié ancien, moitié nouveau pendant la régénération */
const PipFilm: React.FC<{ f: number; o: Pose; id: string }> = ({ f, o, id }) => {
  const r = enTrain(f), vers = r && r[1], av = r ? (REGEN[REGEN.findIndex(q => q[0] === r[0]) - 1]?.[1] ?? 'doree') : null;
  if (r && f >= r[0] + 3 && f < r[0] + 9) { const k = seg(f, r[0] + 2.5, r[0] + 9), n = REGEN.findIndex(q => q[0] === r[0]), a = n * 1.1 + .4, c = Math.cos(a), s = Math.sin(a), d = (k - .5) * 660, cx = o.x, cy = o.y - 200, L = 900, bord = Array.from({ length: 15 }, (_, i) => { const u = -420 + i * 60, w = d + 34 * (h1(i, f + n) - .5) * 2; return [[cx + c * w - s * u, cy + s * w + c * u], [cx + c * w - s * (u + 60), cy + s * w + c * (u + 60)]]; }).flat(); const ferme = (S: number) => poly([...bord, [cx + c * S * L - s * 480, cy + s * S * L + c * 480], [cx + c * S * L + s * 420, cy + s * S * L - c * 420]]);
    return <><clipPath id={id + 'n'}><path d={ferme(-1)} /></clipPath><clipPath id={id + 'v'}><path d={ferme(1)} /></clipPath><g clipPath={`url(#${id}v)`}><Pip id={id + 'a'} peau={av as never} o={{ ...o, casque: av === 'guerre', plots: av === 'brique' }} /></g><g clipPath={`url(#${id}n)`}><Pip id={id + 'b'} peau={vers as never} o={{ ...o, casque: vers === 'guerre', plots: vers === 'brique' }} /></g>{bord.flatMap(([X, Y], i) => [0, 1, 2].map(j => { const h = 8 + 16 * h1(i * 3 + j, f), u = (h1(i * 5 + j, f + 3) - .5) * 70, w = (h1(i * 7 + j, f + 7) - .5) * 70; return <rect key={i + '_' + j} x={f1(X + u)} y={f1(Y + w)} width={f1(h)} height={f1(h)} fill={['#7ff0dc', '#ff7fa8', '#ffe27a', '#8fb4ff', '#fff'][(i + j + f) % 5]} opacity=".85" />; }))}</>; }
  return <Pip id={id} peau={peauA(f)} o={o} />;
};

// ---- insert : il se voit dans une flaque
const Flaque: React.FC<{ f: number }> = ({ f }) => { const t = f - T.flaque, choc = ss(seg(t, 14, 18)), g1 = { w: 1.32, h: 1.42, pup: lerp(1.24, .3, choc), joues: 1, brillants: 2, tremble: choc, px: .1 * Math.sin(t * .4) * (1 - choc), cligne: t === 7 || t === 9 ? .6 : t === 8 ? 1 : 0 }, o: Partial<Pose> = { x: 960, y: 1360 - 26 * choc, s: 2.05 + .16 * choc + t * .002, yaw: 4, cou: -4 + 7 * Math.sin(t * .12) * (1 - choc), tete: (t < 14 ? 8 * Math.sin(t * .22) : 0) - 3 * choc, leve: -.1, f: g1, ant: [t < 14 ? 10 : 0, t < 14 ? 0 : -20], noeud: 1, ombre: 0, vent: -.4, flotte: .3, t: f, g: { x: -150, y: lerp(-96, -300, choc), rot: lerp(90, -60, choc), pince: 'ouverte' }, d: { x: 150, y: lerp(-96, -300, choc), rot: lerp(90, -120, choc), pince: 'ouverte' } };
  return <AbsoluteFill style={{ background: '#e6c78e' }}><Dessin style={{ width: 0, height: 0 }}><Filtres /><Motifs /><defs><filter id="onde" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".0016 .011" numOctaves={1} seed={3 + Math.floor(t / 400)} result="n" /><feOffset in="n" dx={0} dy={t * 2.4 - 60} result="m" /><feDisplacementMap in="SourceGraphic" in2="n" scale={34 + 60 * Math.exp(-Math.max(0, t - 14) * .16) * (t > 13 ? 1 : 0) + 8 * Math.sin(t * .35)} xChannelSelector="R" yChannelSelector="G" /></filter></defs></Dessin>
    <div style={{ position: 'absolute', inset: 0, filter: 'url(#onde)' }}><div style={{ position: 'absolute', inset: -40, background: 'radial-gradient(circle at 62% 26%, #fff3c4, #f3c983 34%, #a48f86 74%, #5d7480)' }} /><Img src={staticFile('decors/doree_ville.png')} style={{ position: 'absolute', left: -330, top: -260, width: 3080, height: 1400, maxWidth: 'none', opacity: .5, filter: 'blur(9px)' }} /><Dessin><Pip id="refl" peau="doree" o={o} /></Dessin><div style={{ position: 'absolute', inset: -40, background: 'linear-gradient(rgba(255,226,160,.16), rgba(52,120,134,.42))' }} /></div>
    <Dessin style={{ mixBlendMode: 'screen' }}>{[0, 1, 2].map(i => { const k = seg(t, i * 9 - 4, i * 9 + 24); return k > 0 && k < 1 && <ellipse key={i} cx="960" cy="860" rx={900 * k} ry={360 * k} fill="none" stroke="#fff7da" strokeWidth={11 * (1 - k)} opacity={.6 * (1 - k)} />; })}{[[430, 250, 300], [1330, 190, 240], [1500, 760, 210], [330, 720, 170]].map(([x, y, w], i) => <path key={i} d={`M${x + 14 * Math.sin(t * .12 + i)} ${y}q${w / 2} -26 ${w} 0q${-w / 2} -12 ${-w} 0Z`} fill="#fffbe6" opacity=".5" />)}</Dessin>
    <Img src={staticFile('decors/flaque_bord.png')} style={{ position: 'absolute', inset: 0 }} /><div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(1300px 860px at 50% 48%, rgba(0,0,0,0) 62%, rgba(24,10,26,.5) 115%)' }} />
  </AbsoluteFill>; };

const Ciel9: React.FC<{ f: number; c: Cam }> = ({ f, c }) => { const k = ss(seg(f, 456, 474)) * (1 - ss(seg(f, 684, 698))); if (k <= 0) return null; const x = 1110, y = lerp(860, 540, dehors(seg(f, 456, 480)));
  return <Calque c={c} p={.1} style={{ opacity: k }}><div style={{ position: 'absolute', inset: -80, background: `radial-gradient(circle at ${x + 80}px ${y + 80}px, #fffef2 0 236px, #fff0b4 246px, #ffc861 330px, rgba(255,140,56,.82) 520px, rgba(226,84,48,.6) 800px, rgba(20,70,84,.5) 1500px)` }} /></Calque>; };
const Rais: React.FC<{ f: number; o: number }> = ({ f, o }) => <Dessin style={{ mixBlendMode: 'screen', opacity: o }}><defs><radialGradient id="grr" gradientUnits="userSpaceOnUse" cx="1150" cy="510" r="1300"><stop offset="0" stopColor="#ffe9b0" stopOpacity=".9" /><stop offset=".5" stopColor="#ffb45c" stopOpacity=".35" /><stop offset="1" stopColor="#ff9a4a" stopOpacity="0" /></radialGradient></defs>{Array.from({ length: 13 }, (_, i) => { const a = i * .4833 + .16 * Math.sin(f * .03 + i) + f * .004, w = .035 + .05 * h1(i, 4); return <path key={i} d={poly([[1150, 510], [1150 + Math.cos(a - w) * 1500, 510 + Math.sin(a - w) * 1500], [1150 + Math.cos(a + w) * 1500, 510 + Math.sin(a + w) * 1500]])} fill="url(#grr)" opacity={.35 + .35 * h1(i, 7)} />; })}</Dessin>;
const Reflets: React.FC<{ f: number; o: number }> = ({ f, o }) => { const b = f * .9; return <Dessin style={{ mixBlendMode: 'screen', opacity: o }}><defs><linearGradient id="ana" x1="0" x2="1"><stop offset="0" stopColor="#58c8ff" stopOpacity="0" /><stop offset=".5" stopColor="#dff6ff" stopOpacity=".95" /><stop offset="1" stopColor="#58c8ff" stopOpacity="0" /></linearGradient></defs><rect x={-100 + b * .2} y="500" width="2300" height="13" fill="url(#ana)" /><rect x="300" y="494" width="1700" height="26" fill="url(#ana)" opacity=".35" filter="url(#f-flou16)" />{[[.35, 46, '#ffb45c'], [.62, 84, '#5cc8d8'], [.95, 30, '#ff8a5c'], [1.3, 128, '#6fd0b8'], [1.62, 58, '#ffd27a']].map(([k, r, c], i) => <g key={i}><circle cx={1150 - (k as number) * (560 - b * .35 + 170)} cy={510 + (k as number) * 190} r={r as number} fill={c as string} opacity=".17" /><circle cx={1150 - (k as number) * (560 - b * .35 + 170)} cy={510 + (k as number) * 190} r={r as number} fill="none" stroke={c as string} strokeWidth="3" opacity=".4" /></g>)}<path d={etoile(1150, 510, 330 + 26 * Math.sin(f * .2), 4, .05)} fill="#fff6d8" opacity=".8" /></Dessin>; };
const Feuille: React.FC<{ f: number }> = ({ f }) => { const k = seg(f, 470, 545); if (k <= 0 || k >= 1) return null; const x = 2060 - k * 2300, y = 250 + 420 * k + 90 * Math.sin(k * 7); return <g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(-30 + 70 * Math.sin(k * 6))}) scale(${f1((2.3 + .4 * Math.sin(k * 5)) * 100) / 100} ${f1(2.3 * Math.cos(k * 5.4) * 100) / 100})`} filter="url(#f-flou6)"><path d="M-46 0C-24 -34 22 -32 50 0C22 30 -24 32 -46 0Z" fill="#c9742e" /><path d="M-62 4L50 0M-16 0l16 -17M-4 1l18 15M12 0l14 -12" stroke="#7d3a1c" strokeWidth="4" fill="none" /><path d="M-40 -5C-20 -28 18 -27 42 -3" stroke="#ffd58a" strokeWidth="4" fill="none" /></g>; };

export const Univers: React.FC<{ f: number }> = ({ f }) => {
  if (f >= T.flaque && f < T.frappe4 - 1) return <Flaque f={f} />;
  const m = mondeA(f), c = cam(f), o = jeu(f), X = c.x, r = REGEN.map((q, i) => ({ t: q[0], n: q[1], i })).find(q => f >= q.t - 5 && f < q.t - 5 + N_REGEN), ty = o.y - 470 * S * o.sq + 6, haute = f >= T.fonce, by = haute ? BOITE2.y : BOITE.y + 7 * Math.sin(f * .07) + (f > 500 && f < 600 ? 84 : 0) + (f >= 684 && f < 1000 ? 14 : 0);
  const cine = ss(seg(f, 455, 468)) * (1 - ss(seg(f, 684, 698))), bandes = dehors(seg(f, 454, 460)) * (1 - ss(seg(f, 686, 698))), pas = ss(seg(f, 812, 824)) * (1 - seg(f, T.eclat, T.eclat + 3)), max = ss(seg(f, 864, 872)) * (1 - seg(f, T.eclat, T.eclat + 3)), roule = f < T.frein || (f > 1048 && f < T.saut), pous = { anime: '#ffffff', argile: '#d9b284', guerre: '#a88468', brique: '#cfd4d9', marine: '#e6e0b4', croquis: '#a39c92' }[m as string] ?? '#ead0a4';
  const boum: [number, number, number, number, number][] = [[580, 1240, 640, .95, 3], [592, 330, 600, .8, 7], [603, 1000, 520, 1.35, 11], [618, 1560, 560, 1.0, 17], [632, 180, 640, .9, 23], [640, 1330, 480, 1.1, 29]];
  return <AbsoluteFill style={{ background: '#d9b184' }}>
    <Dessin style={{ width: 0, height: 0 }}><Filtres graine={1 + Math.floor(f / 3) % 4} /><Motifs /><FeuDefs /></Dessin>
    <Monde m={m} cam={c} f={f} quoi="fond" flouV={roule} apres={{
      lointain: <Ciel9 f={f} c={c} />, ville: <>{m === 'marine' && <Calque c={c} p={.3}><Dessin><Caustiques f={f} /></Dessin></Calque>}<Calque c={c} p={.5}><Dessin>{boum.map(([t, x, y, s, g]) => <Explosion key={t} x={x} y={y} s={s} t={f - t} g={g} />)}<Air m={m} f={f} x={X} devant={false} /></Dessin></Calque></>,
      passant: <Calque c={c} p={.85}><Dessin>{f < 285 && PAS_GEANT.map(t => <Geant key={t} f={f} t0={t} m={m} x={(defile(f) - defile(t)) * .85} />)}</Dessin></Calque>,
    }} />
    {m === 'anime' && <Dessin><Vitesse f={f} o={.55 * (1 - seg(f, 72, 90))} /></Dessin>}
    <Dessin style={{ opacity: pas * .62, mixBlendMode: 'soft-light' }}><rect width="1920" height="1080" fill="#ff8fd0" /></Dessin><Dessin style={{ opacity: pas * .34, mixBlendMode: 'screen' }}><rect width="1920" height="1080" fill="#ffa8dc" /></Dessin>
    {(cine > 0 || m === 'doree') && <Rais f={f} o={Math.max(cine * .8, .26)} />}
    <Calque c={c} p={1}><Dessin>
      {max > 0 && <Halo x={o.x} y={o.y - 280} f={f} o={max} />}
      {haute && <Tremplin x={490 - X} />}{haute && f > 1088 && <Clavier f={f} />}
      {f >= T.frein && f < 353 && <g opacity=".8">{[0, 26].map(d => <path key={d} d={`M${f1(o.x - 130 - (defile(f) - defile(T.frein)))} ${SOL - 12 + d}H${f1(o.x - 40)}`} stroke="#4a484d" strokeWidth="13" strokeDasharray="26 7" strokeLinecap="round" />)}</g>}
      {roule && <Poussiere x={o.x - 96} y={SOL} t={f} force={f > 1040 ? 1.7 : .72} g={3} c={pous} />}{f >= T.frein && f < T.frein + 17 && <Poussiere x={o.x + 60} y={SOL} t={f} force={1.6} g={5} c={pous} sens={1} />}{f > 1045 && f < 1056 && <Poussiere x={o.x - 90} y={SOL} t={f} force={2.2} g={9} />}
      {m === 'marine' && <g opacity=".5"><circle cx={o.x + 100} cy={o.y - 160} r="2" /></g>}
      {f >= 813 && f < T.eclat && [-1, 1].map(s => <g key={s} />)}
    </Dessin></Calque>
    {boiteA(f) > 0 && <Calque c={haute ? c : { ...c, z: 1, y: 0 }} p={1}><BoiteTexte x={haute ? boiteX(f) - 110 : f < 500 ? BOITE.x : 1030} y={by} txt={texteA(TEXTES, f)} t={f} a={boiteA(f)} entree={entree(f, ENTREES)} epais={haute ? 10 : 0} gros={f > 690 && f < T.frappe4 - 4 ? .95 : 1.28} w={haute ? TB.w - 220 : TB.w} /></Calque>}
    <Calque c={c} p={1}><Dessin>{f >= T.eclat && f < T.eclat + 25 && <Eclats t={f - T.eclat} x={o.x} y={650} />}<PipFilm f={f} o={o} id="pip" />
      <Nuee x={o.x} y={HAUT} t={f - (T.dessus - 3)} g={4} c="#d8fff6" s={.9} /><Nuee x={640 - X} y={SOL - 90} t={f - T.saut} g={6} s={.8} /><Nuee x={TOUCHES['↵'][0]} y={HAUT - 30} t={f - T.coup} g={8} c="#fff3c4" s={.7} />
      <Signe x={o.x + 40} y={ty - 20} txt="?" t={f - 160} d={26} c="#ffb35c" /><Signe x={o.x + 60} y={ty - 20} txt="?" t={f - 206} d={26} c="#ffd21f" o="#c2261f" a={-9} /><Signe x={o.x + 20} y={ty - 16} txt="!" t={f - 453} d={18} /><Signe x={o.x + 30} y={ty} txt="!!" t={f - 652} d={30} c="#ff6a4a" s={1.15} /><Signe x={o.x + 60} y={ty - 10} txt="!" t={f - 368} d={9} s={.8} />
      {f >= 742 && f < 762 && <Coeurs f={f} x={o.x} y={o.y - 360} n={7} o={ss(seg(f, 742, 748))} large={240} />}{pas > 0 && <Coeurs f={f} x={o.x} y={o.y - 160} n={16} o={pas} large={520} />}
      {[742, 811, 865].map(t => f >= t && f < t + 14 && <g key={t}>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.283, k = dehors((f - t) / 14), d = 160 + 330 * k; return <path key={i} d={i % 2 ? etoile(o.x + Math.cos(a) * d, o.y - 270 + Math.sin(a) * d, 40 * (1 - k)) : coeur(o.x + Math.cos(a) * d, o.y - 270 + Math.sin(a) * d, 26 * (1 - k))} fill={i % 2 ? '#fff6c8' : '#ff7fa8'} />; })}</g>)}
      {f >= 650 && <Explosion x={o.x + 800} y={760} s={1.8} t={(f - 650) * 1.25} g={41} />}
      {f >= T.clic && f < T.clic + 12 && <g>{[0, 1, 2, 3, 4].map(i => { const a = -2.6 + i * .5, k = dehors((f - T.clic) / 12); return <path key={i} d={`M${o.x + 52 + Math.cos(a) * (70 + 50 * k)} ${o.y - 142 + Math.sin(a) * (70 + 50 * k)}l${Math.cos(a) * 26 * (1 - k)} ${Math.sin(a) * 26 * (1 - k)}`} stroke="#fff3c0" strokeWidth="7" strokeLinecap="round" />; })}</g>}
    </Dessin></Calque>
    {m === 'marine' && <Calque c={c} p={1.2}><Dessin><Poissons f={f} /></Dessin></Calque>}
    <Monde m={m} cam={c} f={f} quoi="devant" flouV={roule} />
    <Calque c={c} p={1.3}><Dessin><Air m={m} f={f} x={X} devant />{f >= 866 && f < T.eclat + 20 && <Confettis f={f} t0={866} />}<Feuille f={f} /></Dessin></Calque>
    <Lumiere m={m} f={f} cine={cine} />
    {cine > 0 && <Reflets f={f} o={cine * .85} />}
    {f >= 650 && f < 664 && <AbsoluteFill style={{ background: '#ffd9a0', opacity: .62 * (1 - seg(f, 650, 664)) ** 1.6 }} />}
    {bandes > 0 && <><div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 104 * bandes, background: '#07080a' }} /><div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 104 * bandes, background: '#07080a' }} /></>}
    {r && <Bruit k={(f - (r.t - 5)) / N_REGEN} vers={r.n} g={r.i + 1} f={f} cx={o.x} cy={o.y - 220} />}
  </AbsoluteFill>;
};
const Lumiere: React.FC<{ m: string; f: number; cine: number }> = ({ m, f, cine }) => { const L: Record<string, string> = { doree: 'radial-gradient(1100px 800px at 60% 48%, rgba(255,214,130,.34), rgba(255,190,110,0) 70%), linear-gradient(rgba(60,30,60,.0) 55%, rgba(50,24,54,.34))', anime: 'linear-gradient(rgba(120,60,255,.08), rgba(255,120,190,.12))', argile: 'radial-gradient(1200px 900px at 58% 40%, rgba(255,224,150,.28), rgba(90,40,30,.32))', guerre: 'radial-gradient(1000px 700px at 58% 60%, rgba(255,150,70,.24), rgba(14,14,28,.46))', brique: 'linear-gradient(rgba(255,255,255,.06), rgba(20,30,70,.10))', marine: 'linear-gradient(rgba(190,255,240,.10), rgba(4,40,80,.40))', croquis: 'radial-gradient(1300px 900px at 50% 45%, rgba(255,250,235,.10), rgba(120,96,60,.22))' };
  return <><div style={{ position: 'absolute', inset: 0, background: L[m] }} />{cine > 0 && <div style={{ position: 'absolute', inset: 0, opacity: cine, mixBlendMode: 'soft-light', background: 'linear-gradient(100deg, #0e7f98 0%, #1b8aa0 28%, #ff9a3c 68%, #ff7a2a 100%)' }} />}<div style={{ position: 'absolute', inset: 0, background: `radial-gradient(1500px 1000px at 50% 50%, rgba(0,0,0,0) 60%, rgba(24,10,26,${m === 'anime' || m === 'brique' ? .16 : .36 + .16 * cine}) 115%)` }} /></>; };

// ---- l'autre Pip, celui qui regarde
const ant2 = ressort(f => (f < 1348 ? -8 : f < 1386 ? -52 : f < 1392 ? 6 : 2), DUREE, 190, 8), ant2y = ressort(f => (f < 1348 ? 0 : f < 1386 ? 52 : -20), DUREE, 200, 10);
const VIS2: [number, object, number?][] = [[1200, { ...EXPR.curieux, px: .85, py: -.05, w: 1.06, h: 1.12 }], [1346, { ...EXPR.curieux, px: .75, py: .12, haut: .22, ang: -9, w: .98, h: .98 }, 9], [1372, { ...EXPR.curieux, px: .5, py: -.2, haut: .1 }], [1386, { ...EXPR.curieux, px: .5, py: -1, w: 1.05, h: 1.12 }, 14], [1430, { w: 1.16, h: 1.22, pup: .55, px: .5, py: -.75 }, 4]];
const Pip2: React.FC<{ f: number }> = ({ f }) => { const q = ss(seg(f, 1428, 1439)), o: Partial<Pose> = { x: PX, y: SOL, s: S, yaw: 40, cou: lerp(flot(f, [[1240, 14], [1340, 12], [1352, 6], [1384, 8], [1404, 14]]), 4, q), tete: lerp(flot(f, [[1240, -2], [1340, 0], [1354, 8], [1382, 6], [1402, -7]]), 0, q), leve: flot(f, [[1240, .1], [1340, 0], [1354, -.35], [1384, -.2], [1404, .75], [1439, .6]]), corps: 2 * Math.sin(f * .11) + 3 * seg(f, 1346, 1356) * (1 - seg(f, 1384, 1394)), penche: flot(f, [[1240, 1], [1346, 1], [1358, 4], [1384, 3], [1400, -2], [1439, 0]]), dist: 0, ant: [ant2(f), ant2y(f)], vent: -.4, flotte: .16, f: melVis(VIS2 as never, f, [1300, 1376], 1.2), pousse: 'd', d: { x: 168 + 2 * Math.sin(f * .09), y: -190 + 3 * Math.sin(f * .12) + 14 * seg(f, 1346, 1358) * (1 - seg(f, 1384, 1396)), rot: -62, pince: 'pince' }, g: { x: -128, y: -92 + 3 * Math.sin(f * .1), rot: 100, pince: 'ouverte' }, t: f };
  if (f >= T.cligne && f < T.cligne + 13) (o.f as { cligne: number }).cligne = Math.sin(seg(f, T.cligne, T.cligne + 13) * Math.PI) ** .6; return <Pip id="pip2" peau="doree" o={o} />; };

/** Pâte à modeler et briques : animées image par deux images, comme un vrai film en volume. */
const enVolume = (f: number) => ((f >= 114 && f < 145) || (f >= 204 && f < 235) ? Math.floor(f / 2) * 2 : f);
/** flou : la composition compte 8 instants par image, sur un peu moins d'une demi-image de pose ; scripts/rendu.mjs calcule les passages rapides, scripts/assemble.py les fond en une. */
export const Film: React.FC<{ flou?: boolean }> = ({ flou = false }) => {
  const n = useCurrentFrame(), f = enVolume(flou ? Math.floor(n / 8) + (n % 8) * .07 : n); usePret(n); if (f < T.recul - 1) return <Univers f={Math.min(f, T.gel)} />;
  // recul : zoom régulier en échelle logarithmique, du plein écran au téléphone
  const k = seg(f, T.recul, T.finRecul), e = k < .5 ? 4 * k ** 3 * .5 + .5 * ss(k) : 1 - (4 * (1 - k) ** 3 * .5 + .5 * ss(1 - k)), z = Math.exp(Math.log(1920 / TEL.w) * (1 - e)), fx = (TEL.x - 960 / (1920 / TEL.w)) / (1 - TEL.w / 1920), fy = (TEL.y - 540 / (1920 / TEL.w)) / (1 - TEL.w / 1920), leg = f > T.finRecul ? 1 : e;
  const c: Cam = { ...CAM0, z, fx, fy, sx: 2 * bruit(f * .05, 31) * leg * (f > 1420 ? 1 - seg(f, 1420, 1438) : 1), sy: 2 * bruit(f * .045, 32) * leg * (f > 1420 ? 1 - seg(f, 1420, 1438) : 1) }, b2 = ss(seg(f, T.boite2, T.boite2 + 10)), pause = ss(seg(f, 1262, 1276));
  return <AbsoluteFill style={{ background: '#2f2230' }}><Dessin style={{ width: 0, height: 0 }}><Filtres /><Motifs /></Dessin>
    <Monde m="atelier" cam={c} f={f} quoi="fond" />
    <Calque c={c} p={1}>
      <div style={{ position: 'absolute', left: TEL.x - TEL.w / 2 - 34, top: TEL.y - TEL.h / 2 - 28, width: TEL.w + 68, height: TEL.h + 56, borderRadius: 58, background: 'linear-gradient(100deg,#3a3d47,#15161b 30%,#0c0d11 70%,#4b4640)', boxShadow: '0 0 0 4px #6d6a68, -24px 20px 40px rgba(30,10,14,.55), 0 0 90px rgba(255,214,140,.35)' }} />
      <div style={{ position: 'absolute', left: TEL.x - TEL.w / 2, top: TEL.y - TEL.h / 2, width: TEL.w, height: TEL.h, borderRadius: 34 * ss(seg(k, .0, .25)), overflow: 'hidden', background: '#000' }}><div style={{ width: 1920, height: 1080, transformOrigin: '0 0', transform: `scale(${TEL.w / 1920})`, position: 'absolute' }}><Univers f={T.gel} /></div>
        <div style={{ position: 'absolute', inset: 0, opacity: pause, background: 'linear-gradient(rgba(0,0,0,0) 62%, rgba(0,0,0,.62))' }} /><svg width={TEL.w} height={TEL.h} style={{ position: 'absolute', inset: 0, opacity: pause }}><path d={rr(400, 416, 712, 8, 4)} fill="#fff" opacity=".4" /><path d={rr(44 + 300, 416, 600, 8, 4)} fill="#7ff0dc" /><circle cx="644" cy="416" r="10" fill="#fff" /><path d="M46 372h9v26h-9zM64 372h9v26h-9z" fill="#fff" /></svg>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(255,255,255,.20) 0%, rgba(255,255,255,.05) 24%, rgba(255,255,255,0) 25%)', opacity: seg(k, .25, .7) }} /></div>
      <Dessin><path d={rr(TEL.x + TEL.w / 2 + 17, TEL.y, 8, 60, 4)} fill="#23252b" /><ellipse cx={TEL.x} cy={SOL + 4} rx="450" ry="14" fill="#2a1418" opacity=".5" /></Dessin>
      <div style={{ position: 'absolute', left: PX - 60, top: 470, width: 420, height: 380, background: 'radial-gradient(closest-side, rgba(150,240,220,.30), rgba(150,240,220,0))', mixBlendMode: 'screen' }} />
      <Dessin><Pip2 f={f} /></Dessin>
      {b2 > 0 && <BoiteTexte x={BOITE.x} y={BOITE.y + 7 * Math.sin(f * .07)} txt={texteA([{ t: 0, txt: '' }, ...TEXTE2], f)} t={f} a={b2} entree={entree(f, [T.entree7])} gros={1.28} />}
    </Calque>
    <Monde m="atelier" cam={c} f={f} quoi="devant" />
    <AbsoluteFill style={{ background: 'radial-gradient(1200px 860px at 56% 44%, rgba(255,214,130,.10), rgba(26,10,28,.42))', opacity: leg }} />
    {f >= 1430 && <Bruit k={.03 + (f - 1430) * .021} vers="doree" g={8} f={f} cx={PX} cy={SOL - 220} />}
  </AbsoluteFill>;
};
/** peluche détourée, pour les tessons */
export const Peluche: React.FC = () => <Dessin><Filtres /><Motifs /><Pip id="pl" peau="peluche" o={{ ...jeu(T.eclat - 2), x: 480, y: 720, ombre: 0 }} /></Dessin>;
