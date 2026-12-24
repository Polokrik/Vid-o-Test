// L'Effet Papillon — scénario. Le mur est unique, de gauche à droite : Titre · EBX · Data Platform · Business Views (+ Sifflet) · Data Manager · Tableau de bord · Final
'use strict';
const C = { royal: hex('#2B4FCF'), royalD: hex('#1B37A6'), royalL: hex('#4A72E8'), navy: hex('#14246B'), clair: hex('#A9D6F5'), clairL: hex('#CFE8FB'), clairD: hex('#7FBBEA'), blanc: hex('#F6FAFF'), tang: hex('#F28500'), tangD: hex('#C96400'), tangL: hex('#FFB04D') };
const css = { royal: '#2B4FCF', navy: '#14246B', blanc: '#F6FAFF', clair: '#A9D6F5', tang: '#F28500', gris: '#5470B8' };
const EN = VOIX.langue === 'en', X_ = (fr, en) => EN ? en : fr;   // X_ : texte à l'écran, REP : mots-repères de la voix
const REP = { mise: 'bulk', vide: 'empty', quarante: 'forty', apres: 'after', cette: 'this', controle: 'checks', detecte: 'detects', alerte: 'alerts', clics: 'clicks', isole: 'isolates', remonte: 'traces', corriger: 'fixed', valide: 'passes', carburant: 'fuel', sante: 'health', retardees: 'delayed', fausses: 'skewed', fiable: 'trust', protocole: 'protocol', sources: 'source', tableau: 'dashboard' };
const L = {}; VOIX.lignes.forEach(l => L[l.id] = l);
const nrm = s => s.normalize('NFD').replace(/[^A-Za-z0-9]/g, '').toLowerCase();
const M = (id, mot, n = 0) => { if (EN) mot = id === 'voyage' ? 'blank' : REP[mot] || mot; const w = L[id].mots.filter(x => nrm(x.m).includes(nrm(mot))); if (!w[n]) throw new Error('mot absent : ' + id + '/' + mot); return w[n].t; };
const XT = -2400, XA = 0, XG = 1390, XB = 2720, XS = 4520, XC = 6400, XD = 8320;
// ---------- horloge
const T = {
  envolTitre: 3.35, table: 4.7, masse: M('ebx', 'mise'), vide: M('ebx', 'vide'), n45: M('apres_tout', 'quarante'), apres: M('apres_tout', 'apres'),
  envol: L.isole.t0 + .15, nuit: L.nuit.t0 - .1, arrB: M('voyage', 'vide') + .1, inf1: L.voyage.t1 - .55, dep: L.voyage.t1 + .25, imp: L.jourj.t0 - .55,
  r0: L.rembobine.t1 + .1, r1: L.meme_nuit.t0 - .15, sB: L.apres_tout.t1 + .35,
  n2: L.meme_nuit.t0 + .1, envol2: M('meme_nuit', 'cette') - .1, siff: M('meme_nuit', 'sifflet') - .75, scan0: M('scan', 'controle'), det: M('scan', 'detecte'), alerte: M('scan', 'alerte'),
  clic: M('dm', 'clics'), isole: M('dm', 'isole'), remonte: M('dm', 'remonte'), corr: M('dm', 'corriger') + X_(.55, .25), dom: L.source.t0 + .1, aube: L.passe.t0 - .5, pass: M('passe', 'valide') - .15,
  carb: M('carburant', 'carburant') - .25, sante: M('carburant', 'sante'), gard: L.gardiens.t0, dm: M('gardiens', 'data', 0), dow: M('gardiens', 'data', 1), fin: L.bienvenue.t0 - .15, titre: Math.max(M('bienvenue', 'data') - .5, L.bienvenue.t0 + .5), clicF: L.bienvenue.t1 + 1.25, end: VOIX.duree
};
T.arrC = L.passe.t1 + 1.05;
const DUR = T.end;

// ---------- figures (dessins vectoriels mosaïqués)
const P2 = s => new Path2D(s);
const aile = { h: P2('M0,-6 C16,-62 62,-98 94,-84 C110,-66 94,-26 62,-8 C40,3 15,3 0,-1Z'), b: P2('M0,2 C30,1 66,3 74,24 C79,48 60,80 41,73 C22,65 7,30 0,9Z') };
function dessAile(c, p, k, fin) {
  c.save(); c.scale(k, k); c.lineJoin = 'round';
  for (const [w, o] of [[aile.h, 0], [aile.b, 1]]) { c.fillStyle = o ? p[1] : p[0]; c.fill(w); c.save(); c.clip(w); c.strokeStyle = p[2]; c.lineWidth = fin ? 15 : 17; c.stroke(w); if (fin) { c.fillStyle = p[3]; for (const [x, y, r] of o ? [[62, 40, 4], [55, 57, 4], [42, 63, 3.6]] : [[90, -70, 4.6], [92, -54, 4.2], [83, -38, 3.8], [76, -84, 4], [60, -83, 3.6]]) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); } c.strokeStyle = p[4]; c.lineWidth = 3.2; c.beginPath(); if (!o) { c.moveTo(4, -6); c.quadraticCurveTo(30, -40, 66, -66); c.moveTo(6, -5); c.quadraticCurveTo(40, -20, 74, -34); } else { c.moveTo(6, 8); c.quadraticCurveTo(30, 24, 44, 50); } c.stroke(); } c.restore(); }
  c.restore();
}
const PO = ['#F28500', '#F58F12', '#C75F00', '#FFF3E0', '#FFB04D'], PB = ['#2B4FCF', '#5B86EE', '#14246B', '#F6FAFF', '#A9D6F5'];
function modele(k, pitch, fin) {   // aile droite, charnière en x=0 ; deux palettes sur la même géométrie
  const w = 112 * k, h = 190 * k, f = p => mosaic(w, h, pitch, c => { c.translate(-w / 2, 0); if (fin) { c.save(); } dessAile(c, p, k, fin); }, { min: fin ? .45 : .5 });
  const a = f(PO), b = f(PB); a.forEach((t, i) => { t.x += w / 2; t.c2 = b[i].c; }); a.k = k; a.fin = fin; return a;
}
const petit = modele(1, 15.5, false), grand = modele(4.7, 19, true);
const OEIL = [52 * 4.7, -46 * 4.7]; for (let i = grand.length - 1; i >= 0; i--) if (Math.hypot(grand[i].x - OEIL[0], grand[i].y - OEIL[1]) < 47) grand.splice(i, 1);
const txtFig = (s, w, h, px, pitch, col, wt = 800) => mosaic(w, h, pitch, c => { c.font = FT(px, wt); c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, px * .04); }, { min: .4, jitter: .06 });
const fTitre = EN ? txtFig('THE BUTTERFLY EFFECT', 1780, 200, 158, 10.5, css.royal) : txtFig('L’EFFET PAPILLON', 1720, 210, 196, 11.5, css.royal), fDQ = txtFig('DATA QUALITY', 1560, 230, 216, 12, css.royal);
const fEBX = txtFig('EBX', 420, 170, 168, 11, css.royal), f45 = txtFig('45', 260, 190, 190, 12, css.tang);
const fOK = mosaic(230, 200, 12, c => { c.strokeStyle = css.royal; c.lineWidth = 42; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-75, 5); c.lineTo(-22, 58); c.lineTo(78, -58); c.stroke(); });
const fSif = mosaic(680, 470, 15, c => {   // sifflet blanc
  const rr = (x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  c.lineCap = 'round'; c.strokeStyle = '#7FBBEA'; c.lineWidth = 17; c.beginPath(); c.moveTo(-205, -105); c.bezierCurveTo(-330, -190, -300, -225, -190, -215); c.bezierCurveTo(-60, -205, 120, -225, 300, -195); c.stroke();
  c.fillStyle = '#F6FAFF'; c.beginPath(); c.arc(-85, 45, 158, 0, 7); c.fill(); rr(-90, -113, 400, 128, 20); c.fill();
  c.fillStyle = '#A9D6F5'; c.beginPath(); c.arc(-85, 45, 158, .25, 2.4); c.arc(-60, 12, 150, 2.2, .45, true); c.fill(); rr(120, -15, 190, 30, 8); c.fill();
  c.fillStyle = '#14246B'; c.beginPath(); c.moveTo(18, -113); c.lineTo(108, -113); c.lineTo(56, -40); c.lineTo(24, -40); c.fill(); rr(286, -92, 24, 84, 4); c.fill();
  c.fillStyle = '#2B4FCF'; c.beginPath(); c.arc(-85, 45, 78, 0, 7); c.fill(); c.fillStyle = '#A9D6F5'; c.beginPath(); c.arc(-85, 45, 56, 0, 7); c.fill(); c.fillStyle = '#F6FAFF'; c.beginPath(); c.arc(-103, 27, 22, 0, 7); c.fill();
  c.strokeStyle = '#F6FAFF'; c.lineWidth = 16; c.beginPath(); c.arc(-205, -92, 30, 0, 7); c.stroke();
});
const fCoeur = mosaic(620, 560, 17, c => { const h = P2('M0,235 C-90,150 -270,60 -270,-85 C-270,-190 -190,-245 -115,-245 C-60,-245 -20,-212 0,-170 C20,-212 60,-245 115,-245 C190,-245 270,-190 270,-85 C270,60 90,150 0,235Z'); c.fillStyle = '#2B4FCF'; c.fill(h); c.save(); c.clip(h); c.strokeStyle = '#14246B'; c.lineWidth = 34; c.stroke(h); c.fillStyle = '#4A72E8'; c.beginPath(); c.ellipse(-125, -115, 105, 90, -.5, 0, 7); c.fill(); c.fillStyle = '#A9D6F5'; c.beginPath(); c.ellipse(-150, -150, 50, 34, -.6, 0, 7); c.fill(); c.restore(); c.fillStyle = '#F6FAFF'; c.beginPath(); c.roundRect(-26, -82, 52, 176, 6); c.roundRect(-88, -20, 176, 52, 6); c.fill(); });
function buste(femme) {
  return mosaic(430, 520, 9.6, c => {
    const peau = '#FBE3CF', peau2 = '#EFC7A8', chv = femme ? '#14246B' : '#1B37A6';
    if (femme) { c.fillStyle = chv; c.beginPath(); c.ellipse(0, -85, 122, 138, 0, 0, 7); c.fill(); c.beginPath(); c.roundRect(-122, -90, 244, 190, 50); c.fill(); }
    c.fillStyle = peau2; c.beginPath(); c.roundRect(-38, 10, 76, 110, 20); c.fill();
    c.fillStyle = femme ? '#4A72E8' : '#2B4FCF'; c.beginPath(); c.moveTo(-205, 260); c.bezierCurveTo(-205, 130, -120, 98, -46, 84); c.lineTo(0, 150); c.lineTo(46, 84); c.bezierCurveTo(120, 98, 205, 130, 205, 260); c.fill();
    c.fillStyle = '#F6FAFF'; c.beginPath(); c.moveTo(-50, 80); c.lineTo(0, 178); c.lineTo(50, 80); c.lineTo(34, 66); c.lineTo(0, 112); c.lineTo(-34, 66); c.fill();
    c.fillStyle = peau; c.beginPath(); c.ellipse(0, -62, 86, 104, 0, 0, 7); c.fill();
    c.fillStyle = chv; if (femme) { c.fill(P2('M-100,-40 C-118,-215 118,-215 100,-40 L84,-40 C78,-92 40,-118 -6,-124 C-34,-108 -70,-92 -84,-40Z')); }
    else { c.fill(P2('M-92,-40 C-100,-60 -106,-92 -98,-122 C-90,-190 -20,-222 44,-204 C92,-196 112,-150 98,-96 L92,-40 L80,-44 C82,-78 74,-100 56,-112 C20,-104 -22,-108 -52,-132 C-60,-112 -78,-92 -80,-44Z')); c.fillStyle = '#4A72E8'; c.fill(P2('M-46,-158 C-10,-190 50,-190 74,-150 C40,-168 0,-168 -46,-158Z')); c.fillStyle = chv; }
    c.fillStyle = '#14246B'; for (const s of [-1, 1]) { c.beginPath(); c.roundRect(s * 37 - 10, -74, 20, 25, 5); c.fill(); }
    c.strokeStyle = chv; c.lineWidth = 10; c.lineCap = 'round'; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * 22, -92); c.lineTo(s * 52, -94); c.stroke(); } c.fillStyle = '#F4C3A4'; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * 52, -24, 15, 0, 7); c.fill(); } c.fillStyle = peau2; c.fillRect(-6, -58, 12, 30);
    c.strokeStyle = '#A8552F'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath(); c.moveTo(-25, -8); c.quadraticCurveTo(0, 15, 25, -8); c.stroke();
    c.fillStyle = '#F6FAFF'; c.beginPath(); c.roundRect(72, 176, 62, 40, 4); c.fill();   // badge
  }, { jitter: .07 });
}
const fDM = buste(false), fDO = buste(true), fMed = polaire(24, 292, 23, r => r > 278 ? C.royalL : r > 252 ? C.blanc : r > 230 ? C.clairD : C.clairL);
const fCur = mosaic(74, 104, 8, c => { c.translate(-34, -48); const p = P2('M4,4 L4,82 L24,64 L38,96 L54,88 L40,58 L66,56Z'); c.fillStyle = '#F6FAFF'; c.fill(p); c.strokeStyle = '#14246B'; c.lineWidth = 9; c.lineJoin = 'round'; c.stroke(p); }, { jitter: .02, min: .35 });
const fRew = mosaic(520, 280, 22, c => { c.fillStyle = '#F6FAFF'; for (const x of [-10, 230]) { c.beginPath(); c.moveTo(x, -125); c.lineTo(x - 220, 0); c.lineTo(x, 125); c.fill(); } }, { jitter: .03 });
function polaire(r0, r1, pitch, colf) { const o = []; let n = 0; for (let r = r0; r <= r1 + 1e-6; r += pitch) { const k = Math.round(2 * Math.PI * r / pitch); for (let i = 0; i < k; i++) { const a = (i + (n % 2) * .5) / k * 2 * Math.PI, c = colf(r, a); if (!c) continue; const v = 1 + (hash(o.length, 41) - .5) * .16; o.push({ x: Math.cos(a) * r, y: Math.sin(a) * r, a, rad: r, c: c.map(q => q * v), s: .93, r: a + (hash(o.length, 5) - .5) * .06, h: hash(o.length, 11) }); } n++; } o.pitch = pitch; return o; }
const engr = (R, dents) => polaire(R * .34, R * 1.16, 21, (r, a) => r > R * .97 && Math.cos(a * dents) < .1 ? null : r < R * .46 ? C.royalL : r > R * .8 ? C.blanc : r > R * .7 ? C.clair : C.blanc);
const fE1 = engr(250, 10), fE2 = engr(135, 7);
// donut : secteur « Blank » tourné vers la gauche (d'où arrivent les données)
const SEC = [2.35, 3.95];
const fDon = polaire(150, 318, 21, (r, a) => { const e = 21 / r * .55; for (const b of [SEC[0], SEC[1], 5.7, .75]) if (Math.abs(((a - b + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) < e) return C.blanc; return a > SEC[0] && a < SEC[1] ? C.royalL : a >= SEC[1] && a < 5.7 ? C.royal : (a >= 5.7 || a < .75) ? C.clairD : C.navy; });
fDon.forEach(t => t.sec = t.a > SEC[0] && t.a < SEC[1]);

// ---------- libellés
const lb = (s, w, h, o = {}) => ({ w, h, bg: o.bg || C.blanc, uv: txt(s, w, h, o.f || FT(o.px || h * .5, o.wt || 700), o.c || css.royal, o.al || 'center', o.pad || 18, o.k || 2) });
const plein = (w, h, bg) => ({ w, h, bg, uv: NOUV });
const colW = [236, 400, 190, 292], colX = []; { let x = -770; for (const w of colW) { colX.push(x + w / 2); x += w + 10; } }
const RY = r => -262 + r * 74, NR = 8, HR = 3, HC = 1;
const tete = ['study_id', 'study_protocol_code', 'phase', 'site_opening'].map((s, i) => lb(s, colW[i], 62, { bg: C.royal, c: css.blanc, f: FM(i === 1 ? 27 : 25, 700), al: 'left', k: 2.4 }));
const PRT = r => 'PRT-' + (88213 + r * 137 + (r * r * 31) % 90), rows = [], prtOK = [];
for (let r = 0; r < NR; r++) { rows.push([`CL-20${41 + r}`, PRT(r), ['Phase I', 'Phase II', 'Phase III'][(r * 2 + 1) % 3], X_(`${String(3 + (r * 5) % 24).padStart(2, '0')}/0${1 + r % 8}/2026`, `2026-0${1 + r % 8}-${String(3 + (r * 5) % 24).padStart(2, '0')}`)].map((s, i) => lb(s, colW[i], 62, { f: FM(27, 600), al: 'left', c: i === 0 ? css.navy : css.royal, k: 2.4 }))); prtOK.push(lb(PRT(r), colW[1], 62, { f: FM(27, 700), al: 'left', bg: C.royal, c: css.blanc, k: 2.4 })); }
const orange = lb(X_('(vide)', '(empty)'), colW[1], 62, { f: FM(27, 600), al: 'left', bg: C.tang, c: css.navy, k: 2.4 });
const pRef = lb(X_('Référentiel des études', 'Study master data'), 480, 64, { px: 33 }), pFict = lb(X_('Données fictives', 'Fictitious data'), 236, 44, { px: 23, wt: 600, bg: C.clairL, c: css.navy });
const cpt = []; for (let i = 0; i <= 45; i++) cpt.push(lb(String(i), 250, 190, { f: FT(165, 800), bg: i ? C.tang : C.royal, c: i ? css.navy : css.blanc, k: i % 45 ? .7 : 1.3 }));
const pSans = lb(X_('études sans protocole', 'studies without protocol'), 330, 58, { px: X_(28, 25) }), pDP = lb('Data Platform', 470, 92, { px: 54, wt: 800 });
const pBV = X_(['Études', 'Sites', 'Rapports'], ['Studies', 'Sites', 'Reports']).map(s => lb('Business View · ' + s, 500, 62, { px: 31, bg: C.royalL, c: css.blanc }));
const barres = []; for (let i = 0; i < 6; i++) barres.push(label(92, 44, (c, w, h) => { c.fillStyle = i % 2 ? '#7FBBEA' : '#4A72E8'; c.beginPath(); c.roundRect(14, h / 2 - 6, 24 + i * 8, 12, 6); c.fill(); }, 1.6));
const pTB = lb(X_('Tableau de bord stratégique', 'Strategic dashboard'), 700, 78, { px: 44, wt: 800, bg: C.royal, c: css.blanc });
const pBlank = lb(X_('Protocol : (Blank)', 'Protocol: (Blank)'), 400, 72, { f: FM(33, 700), bg: C.tang, c: css.navy }), pLeg = X_(['Protocole A', 'Protocole B', 'Protocole C'], ['Protocol A', 'Protocol B', 'Protocol C']).map((s, i) => lb(s, 212, 48, { px: 25, bg: [C.royal, C.clairD, C.navy][i], c: i === 1 ? css.navy : css.blanc }));
const pan = X_([['Décisions cliniques', 'Validées', 'Retardées'], ['Rapports réglementaires', 'Conformes', 'Faussés'], ['Modèle d’IA', 'Fiable', 'Biaisé']], [['Clinical decisions', 'Approved', 'Delayed'], ['Regulatory reports', 'Compliant', 'Skewed'], ['AI model', 'Reliable', 'Biased']]).map(a => ({ t: lb(a[0], 470, 62, { px: 34, al: 'left', bg: C.clairL }), ok: lb(a[1], 260, 62, { px: 33, bg: C.royal, c: css.blanc }), ko: lb(a[2], 260, 62, { px: 33, bg: C.tang, c: css.navy }) }));
const carte = { w: 900, h: 250, bg: C.blanc, uv: label(900, 250, (c) => { c.fillStyle = css.royal; c.fillRect(0, 0, 900, 70); c.fillStyle = css.blanc; c.font = FT(33, 700); c.textBaseline = 'middle'; c.fillText(X_('Teams  ·  Alerte Sifflet', 'Teams  ·  Sifflet alert'), 34, 37); c.fillStyle = css.navy; c.font = FM(34, 700); c.fillText('[SOD] [NULLS]', 34, 122); c.font = FM(34, 600); c.fillText('study_protocol_code', 34, 178); c.fillStyle = css.gris; c.font = FT(24, 600); c.fillText(X_('Business View · Études', 'Business View · Studies'), 34, 222); }, 2) };
const pFail = lb('FAILING', 300, 96, { f: FT(54, 800), bg: C.tang, c: css.navy }), pPass = lb('PASSING', 300, 96, { f: FT(54, 800), bg: C.royal, c: css.blanc });
const pBtn = lb('Show failing rows', 420, 76, { px: 38, bg: C.royal, c: css.blanc }), pEch = lb(X_('45 lignes en échec', '45 failing rows'), 400, 76, { px: 36, bg: C.clairL, c: css.navy });
const fail = []; for (let r = 0; r < 4; r++) fail.push([lb(`CL-20${41 + r}`, 230, 60, { f: FM(28, 600), c: css.navy }), lb(X_('(vide)', '(empty)'), 400, 60, { f: FM(28, 600), bg: C.tang, c: css.navy }), lb('EBX', 170, 60, { f: FM(28, 700), bg: C.clairL, c: css.royal })]);
const failOK = [0, 1, 2, 3].map(r => lb(PRT(r), 400, 60, { f: FM(28, 700), bg: C.royal, c: css.blanc })), pEch0 = lb(X_('0 ligne en échec', '0 failing rows'), 400, 76, { px: 36, bg: C.royal, c: css.blanc });
const pDM = lb('Data Manager', 340, 72, { px: 41, wt: 800, bg: C.royal, c: css.blanc }), pDO = lb('Data Owner', 340, 72, { px: 41, wt: 800, bg: C.royal, c: css.blanc });
const pSous = lb(X_('Du système source à la décision stratégique', 'From source system to strategic decision'), 860, 66, { px: 35, wt: 600 }), pCom = lb(X_('Servier · Data Platform · SharePoint de la communauté Data Quality', 'Servier · Data Platform · Data Quality community SharePoint'), 1180, 66, { px: 35, wt: 600 }), pSiff = lb('Sifflet', 230, 72, { px: 44, wt: 800, c: css.navy });
uploadAtlas();

// ---------- état du récit : u = horloge de la 1re version, v = horloge de la 2de (ou -1)
let u = 0, v = -1, cam = null, VR = null; const near = (x, r = 1100) => x + r > VR[0] && x - r < VR[2];
const DT = (t0, d) => prog(v >= 0 ? v : u, t0, d);
function plaque(p, x, y, z, o = {}) { const q = o.q || Q0, b = o.back || { bg: o.bg2 || [p.bg[0] * .82, p.bg[1] * .82, p.bg[2] * .82], uv: NOUV }, s = o.s === undefined ? 1 : o.s; if (s <= .01) return; put(x, y, z, p.w * s, p.h * s, o.d || 13, q, p.bg, b.bg, p.uv, b.uv, o.gl === undefined ? .7 : o.gl, o.em || 0, hash(x | 0, y | 0)); }
// retourne une plaque de A vers B (axe horizontal)
function flip2(a, b, x, y, z, p, o = {}) { if (p <= 0) return plaque(a, x, y, z, o); if (p >= 1) return plaque(b, x, y, z, o); const e = ios(p); plaque(a, x, y, z + Math.sin(e * Math.PI) * (a.h * .5 + 22), { ...o, q: qx(-Math.PI * e), back: b }); }
function fig(f, x, y, z, o = {}) {   // o: s échelle, q rotation de groupe, p apparition 0..1 (stagger), col(tile), src(i)->[x,y,z]
  const s = o.s || 1, q = o.q || Q0, pt = f.pitch * s * .96, N = f.length;
  for (let i = 0; i < N; i++) {
    const t = f[i]; let e = 1; if (o.p !== undefined) { e = clamp(o.p * 1.7 - t.h * .7); if (e <= 0) continue; }
    let a = qrot(q, [t.x * s, t.y * s, 0]), X = x + a[0], Y = y + a[1], Z = z + a[2], Q = qmul(q, qz(t.r)), k = 1;
    if (e < 1) { const g = o.src ? o.src(i, t) : [X + (hash(i, 21) - .5) * 700, Y + (hash(i, 22) - .7) * 600, 420]; const m = io(e), hp = Math.sin(m * Math.PI); X = lerp(g[0], X, m) + hp * (hash(i, 23) - .5) * 120; Y = lerp(g[1], Y, m) - hp * 60; Z = lerp(g[2], Z, inC(e) * .5 + m * .5) + hp * 120; const w = (1 - m) * (5 + hash(i, 24) * 6); Q = qmul(qa(Math.cos(i), Math.sin(i), w), Q); k = Math.min(1, e * 5); if (o.shrink) k = lerp(.6, 1, m); }
    let c = t.c, em = 0; if (o.col) { const r = o.col(t, i); if (!r) continue; if (r.q) Q = qmul(r.q, Q); if (r.z) Z += r.z; if (r.k !== undefined) k *= r.k; if (r.em) em = r.em; c = r.c || c; if (k <= .01) continue; }
    put(X, Y, Z, pt * t.s * k, pt * t.s * k, o.d || 10, Q, c, c, NOUV, NOUV, .8, em, t.h);
  }
}
function papillon(m, x, y, z, k, ang, flap, heal = 0, o = {}) {
  const Qb = qmul(qz(ang), o.tilt ? qx(o.tilt) : Q0), pt = (m.fin ? 19 : 15.5) * k * .95, cs = Math.cos(flap), sn = Math.sin(flap), dd = Math.max(1.6, (m.fin ? 9 : 5) * k);
  for (const sg of [-1, 1]) { const qw = qmul(Qb, qy(-sg * flap)); for (let i = 0; i < m.length; i++) { const t = m[i]; if (o.skip && o.skip(i, sg)) continue; const p = qrot(Qb, [sg * t.x * cs * k, t.y * k, t.x * sn * k]), c = heal > t.h * .98 ? t.c2 : t.c; put(x + p[0], y + p[1], z + p[2], pt * t.s, pt * t.s, dd, qmul(qw, qz(sg * t.r)), c, c, NOUV, NOUV, .8, (1 - heal) * (o.em || 0), t.h); } }
  const n = m.fin ? 13 : 4, bl = m.fin ? 330 : 78, body = m.fin ? C.navy : mixc([.62, .28, 0], C.navy, heal);
  for (let i = 0; i < n; i++) { const f = (i + .5) / n, w = (m.fin ? 34 : 15) * k * (1 - Math.abs(f - .35) * .8), p = qrot(Qb, [0, (f - .45) * bl * k, 5 * k]); put(x + p[0], y + p[1], z + p[2], w, bl / n * k * .94, dd * 2, Qb, body, body, NOUV, NOUV, .9, 0, f); }
  if (m.fin) for (const sg of [-1, 1]) for (let i = 0; i < 6; i++) { const f = i / 5, p = qrot(Qb, [sg * (8 + f * f * 78) * k, (-160 - f * 105) * k, 8 * k]); put(x + p[0], y + p[1], z + p[2], (i === 5 ? 20 : 12) * k, 19 * k, dd, qmul(Qb, qz(sg * (.25 + f * .5))), body, body, NOUV, NOUV, .9, 0, f); }
}

// ---------- mur
const U = 24, MC = new Map(), REG = [[-806, -335, 412, 340, 0], [XB - 895, -205, XB + 895, 300, 0], [XC - 900, -405, XC - 55, 445, 1], [XC - 20, -405, XC + 900, -140, 1], [XC - 20, -112, XC + 900, 152, 1], [XC - 20, 180, XC + 900, 445, 1]];
function cell(i, j) {
  const key = i * 4096 + j; let c = MC.get(key); if (c) return c;
  const x0 = i * U, y0 = j * U, h = hash(i, j), g = hash(i + 991, j - 77), dr = .5 + .5 * Math.sin(x0 * .0031 + Math.sin(y0 * .004) * 1.7) * Math.cos(y0 * .0043 + x0 * .0011);
  let pan = false, d = mixc(C.clairL, C.clairD, clamp(dr * .55 + h * .5)), n = mixc(C.royalD, C.royalL, clamp(dr * .4 + h * .5 - .05)), em = 0;
  if (g < .035) d = C.blanc; else if (g > .982 && !(EN && Math.abs(x0 - XT) < 900 && y0 > 195 && y0 < 430)) d = C.royalL;   // pas de carreau bleu autour du titre anglais : on lisait « BÜTTERFLY »
  if (g < .02) { n = C.clairL; em = .35; } else if (g > .97) n = C.navy;
  for (const r of REG) if (x0 > r[0] && x0 < r[2] && y0 > r[1] && y0 < r[3]) { const a = .93 + h * .07; d = r[4] ? [.955 * a, .98 * a, 1.0 * a] : mixc(C.royal, C.royalD, h * .7); n = mixc(C.navy, C.royalD, h * .45); em = 0; if (!r[4]) d = mixc(d, C.clairD, .12); pan = true; }
  c = { pan, x: x0 + 5 * Math.sin(y0 * .008 + x0 * .0021), y: y0 + 7 * Math.sin(x0 * .0061 + 1) + 3 * Math.sin(x0 * .017), d, n, em, s: U * (.86 + g * .09), r: (hash(i, j + 501) - .5) * .11, h, tx: (hash(i + 7, j) - .5) * .09, ty: (hash(i, j + 7) - .5) * .09 };
  MC.set(key, c); return c;
}
const HX = XA + colX[HC], HY = RY(HR + 1);
const W1 = [{ x: 500, y: -200, t: T.nuit, v: 2500, to: 1 }, { x: XC - 300, y: 0, t: T.imp - .75, v: 3400, to: 0 }], W2 = [{ x: HX, y: HY, t: T.n2, v: 1500, to: 1 }, { x: XA - 300, y: 0, t: T.aube, v: 2450, to: 0 }];
const ond = (x, y, t, a, sp = 1500, r = 1500) => ({ x, y, t, a, v: sp, r });
const O1 = [ond(XT, -120, T.envolTitre, 46), ond(HX, HY, T.vide, 30, 1100, 700), ond(HX, HY, T.envol, 26, 1000, 900), ond(XC - 560, 30, T.imp, 95, 1900, 2600), ond(XC + 780, -330, M('degats', 'retardees'), 30, 1300, 800), ond(XC + 780, -40, M('degats', 'fausses'), 30, 1300, 800), ond(XC + 780, 250, M('degats', 'fiable') - .3, 30, 1300, 800)];
const O2 = [ond(XB, -500, T.siff + .95, 34, 1500, 1400), ...[0, .28, .56].map(d => ond(XB + 250, -560, T.det + d, 42, 2100, 2600)), ond(XS - 230, -250, T.alerte + .38, 16), ond(XS - 470, -20, T.isole - .35, 20, 1000, 700), ond(HX, HY, T.corr, 70, 1700, 1800), ond(XC - 480, 30, T.arrC + .25, 60, 1900, 2200), ond(XD, 0, T.fin + .05, 60, 2200, 2400), ond(XD + 250, -350, T.clicF, 70, 1500, 2600)];
const batt = [], BT = (T.fin - T.carb) / 14; for (let k = 0; k < 6; k++) { const t = T.carb + BT * (4 + 2 * k); if (t < T.fin - .3) { batt.push(t); O2.push(ond(XD, -20, t, 26, 1300, 1300)); } }
let tr = null;     // impulsion lumineuse qui court sur la ligne (remontée à la source)
function mur() {
  const t = v >= 0 ? v : u, wv = v >= 0 ? W2 : W1, os = (v >= 0 ? O2 : O1).filter(o => t > o.t && t < o.t + o.r / o.v + .5);
  const i0 = Math.floor(VR[0] / U), i1 = Math.ceil(VR[2] / U), j0 = Math.floor(VR[1] / U), j1 = Math.ceil(VR[3] / U);
  const ecg = v > T.carb + 1 && v < T.fin + .4, e0 = XD - 1500 + (v - T.carb - 1) * 900;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const c = cell(i, j); let f = 0, p = 0, to = 0, dx = 1, dy = 0;
    for (const w of wv) { const ddx = c.x - w.x, ddy = c.y - w.y, ds = Math.hypot(ddx, ddy), q = (t - w.t - ds / w.v + (c.h - .5) * .1) / .52; if (q >= 1) f = w.to; else if (q > 0 && w.to !== f) { p = q; to = w.to; dx = ddx / (ds + 1); dy = ddy / (ds + 1); } }
    let z = c.h * 2.2, q = qmul(qz(c.r), qa(c.tx, c.ty, 1)), cf = f ? c.n : c.d, cb = cf, em = f ? c.em * (.6 + .4 * Math.sin(t * 2.4 + c.h * 40)) : 0;
    if (f && Math.abs(c.y) < 200 && !em) { // flux nocturne
      const ln = Math.round(c.y / U); if ((ln % 4 + 4) % 4 === 0 && ((c.x > 860 && c.x < XB - 910) || (c.x > XB + 910 && c.x < XC - 910))) { const ph = (((c.x - t * 780) / 330 + hash(ln, 9) * 7) % 1 + 1) % 1, a = (ph > .62 ? (ph - .62) / .38 : 0) * (v >= 0 && c.x > XB ? 1 - prog(v, T.det, .5) : 1); if (a > 0) { cf = mixc(cf, C.clair, a * .9); z += a * 7; em = a * .22; } }
    }
    let gx = 0, gy = 0; for (const o of os) { const ddx = c.x - o.x, ddy = c.y - o.y, ds = Math.hypot(ddx, ddy), k = (ds - (t - o.t) * o.v) / 110; if (k > -3 && k < 3) { const a = o.a * Math.exp(-k * k) * Math.max(0, 1 - ds / o.r); const A = a * (c.pan ? .1 : 1); z += A; const g = A * k * .012; gx += g * ddx / (ds + 1); gy += g * ddy / (ds + 1); } }
    if (gx || gy) q = qmul(qa(-gy, gx, 1), q);
    if (tr) { const k = (c.x - tr[0]) / 170, r = Math.exp(-(c.y - tr[1]) * (c.y - tr[1]) / 1400), a = (k > 0 ? Math.exp(-k * .9) : Math.exp(-k * k * 14)) * r; if (a > .03) { z += a * 26; cf = mixc(cf, C.blanc, a); em += a * .5; } }
    if (ecg && Math.abs(c.x - XD) > 250) { const w = c.x - e0, ph = ((c.x / 640) % 1 + 1) % 1, y = -20 + (ph > .42 && ph < .46 ? -(ph - .42) * 1200 * 2 : ph >= .46 && ph < .54 ? -96 + (ph - .46) * 2900 : ph >= .54 && ph < .58 ? 136 - (ph - .54) * 3400 : 0); if (w < 0 && w > -1700 && Math.abs(c.y - y) < (ph > .4 && ph < .6 ? 26 : 13)) { const a = 1 + w / 1700; cf = mixc(cf, C.royal, a); z += 9 * a; } }
    if (p > 0) { cb = to ? c.n : c.d; const a = Math.PI * ios(p); q = qmul(qa(-dy, dx, a), q); z -= Math.sin(a) * 9; }
    put(c.x, c.y, z - 5, c.s, c.s, 9, q, cf, cb, NOUV, NOUV, .75, em, c.h);
  }
}

// ---------- décors
function sTitre() {
  if (!near(XT, 1500) || v >= 0 || u > 7) return;
  const p = prog(u, T.envolTitre + .1, 1.3);
  fig(fTitre, XT, 318, 10, { col: (t) => { const k = clamp(p * 2.2 - (t.x / 1720 + .5) * .9 - t.h * .3); return k > 0 ? { z: k * 420, q: qa(.7, .7, k * 7), k: 1 - k } : { z: 5 * Math.max(0, Math.sin((u - .6) * 2.6 - t.x * .004)) }; } });
  plaque(pSous, XT, 460 , 12 + inC(p) * 300, { q: qx(p * 2), s: 1 - inC(p) });
}
function grandPap() {
  if (v >= 0 || u > 8) return; const f = .16 + .15 * Math.sin(u * 2.1), e = prog(u, T.envolTitre, 3.1); let x = XT, y = -128, z = 30, k = .78, a = 0, fl = f;
  if (e > 0) { const m = e * e * (1.6 - .6 * e); x = lerp(XT, XA + 1500, m); y = -128 - Math.sin(e * Math.PI) * 60 - inC(e) * 560; z = 30 + 260 * ios(clamp(e * 3)); k = lerp(.78, .4, ios(e)); a = lerp(0, 1.1, ios(clamp(e * 2.2))); fl = lerp(f, .55 + .75 * Math.sin((u - T.envolTitre) * 13), clamp(e * 7)); }
  papillon(grand, x, y, z, k, a, fl); for (const s of [-1, 1]) { const Qb = qz(a), q = qrot(Qb, [s * OEIL[0] * Math.cos(fl) * k, OEIL[1] * k, OEIL[0] * Math.sin(fl) * k]); put(x + q[0], y + q[1], z + q[2] + 2, 66 * k, 66 * k, 12 * k, qmul(qmul(Qb, qy(-s * fl)), qz(.785)), C.blanc, C.blanc, NOUV, NOUV, .9, 0, .3); }
}
// moment où la ligne r se vide / se répare
const tV = r => r === HR ? T.vide + .1 : T.n45 - .55 + ((r * 5) % 8) * .13 + (r > HR ? .1 : 0);
const tR = r => r === HR ? T.corr - .1 : T.dom + .1 + Math.abs(r - HR) * .26 + (r > HR ? .12 : 0);
function sEBX() {
  if (!near(XA)) return; const nt = u;
  const nE = nuitA(-580, -418); fig(fEBX, -580, -418, 10, { p: prog(u, 4.75, 1.1), col: nE > 0 ? q => ({ c: mixc(q.c, C.blanc, nE) }) : undefined }); const ap = i => { const p = prog(u, T.table + i, .55); return { s: p > 0 ? 1 : 0, z: (1 - outC(p)) * 520, a: (1 - outC(p)) * 1.6 }; };
  let a = ap(.5); if (a.s) plaque(pRef, -96, -430, 14 + a.z, { q: qx(a.a) }); a = ap(.9); if (a.s) plaque(pFict, -218, -372, 12 + a.z, { q: qx(a.a) });
  for (let c = 0; c < 4; c++) { a = ap(c * .05); if (a.s) plaque(tete[c], colX[c], RY(0), 16 + a.z, { q: qa(.8, .6, a.a) }); }
  for (let r = 0; r < NR; r++) for (let c = 0; c < 4; c++) {
    a = ap(.1 + r * .055 + c * .05); if (!a.s) continue; const x = colX[c], y = RY(r + 1); let z = 14 + a.z, q = qa(.8, .6, a.a);
    // mise à jour en masse : une vague de retournements
    const mt = T.masse + .1 + r * .13 + c * .05, mp = prog(u, mt, .5); if (mp > 0 && mp < 1) { q = qx(-2 * Math.PI * ios(mp)); z += Math.sin(mp * Math.PI) * 62; }
    if (c !== HC) { plaque(rows[r][c], x, y, z, { q, back: rows[r][c] }); continue; }
    const vp = prog(u, tV(r), .42), rp = v >= 0 ? prog(v, tR(r), .45) : 0;
    if (r === HR) { // la tuile qui manque : elle devient le papillon
      if (rp > 0) { const e = outC(rp); plaque(prtOK[r], x, y, 14 + (1 - e) * 560, { q: qa(.6, .8, (1 - e) * 5), em: .25 * Math.exp(-(v - T.corr) * 2) }); }
      else if (vp < 1) flip2(rows[r][c], orange, x, y, z, vp);
      else { const br = prog(u, T.apres - .35, .5); if (br <= 0) plaque(orange, x, y, z, { em: .06 }); else for (let k = 0; k < 10; k++) { const e = clamp(br * 1.5 - hash(k, 3) * .4), px = x - 180 + k * 40; if (e < 1) put(lerp(px, x, inC(e)), lerp(y, y, e), 14 + Math.sin(e * Math.PI) * 40, 37 * (1 - e * .6), 58 * (1 - e * .7), 11, qa(.3, 1, e * 3), C.tang, C.tangD, NOUV, NOUV, .7, .08, k / 10); } }
      put(x, y, 3, 400, 62, 3, Q0, C.navy, C.navy, NOUV, NOUV, .1, 0, .5); continue;
    }
    if (rp > 0) flip2(orange, prtOK[r], x, y, 14, rp, { em: .2 * Math.exp(-Math.max(0, v - tR(r) - .45) * 2.5) * (rp >= 1 ? 1 : 0) }); else if (mp > 0 && mp < 1) plaque(rows[r][c], x, y, z, { q, back: rows[r][c] }); else flip2(rows[r][c], orange, x, y, z, vp, { q: vp > 0 ? undefined : q, em: vp >= 1 ? .05 : 0 });
  }
  // compteur
  const cp = prog(u, tV(HR) + .35, .5); if (cp > 0) { let n = Math.max(1, Math.round(lerp(1, 45, ios(prog(u, T.n45 - .7, 1.25))))), q = Q0, em = .04; if (v >= 0) { n = Math.round(45 * (1 - ios(prog(v, T.corr, T.dom + 2.1 - T.corr)))); } const z = (1 - outC(cp)) * 480, pu = Math.exp(-Math.max(0, u - T.n45 - .5) * 5) * (u > T.n45 + .5 && v < 0 ? 1 : 0); plaque(cpt[n], 690, -60, 20 + z + pu * 40, { d: 20, q: qx((1 - outC(cp)) * 2), em, s: 1 + pu * .08 }); plaque(pSans, 690, 78, 16 + z, { q: qx((1 - outC(cp)) * 2) }); }
  // curseur
  if (v < 0) { const cur = K3(u, [[5.6, 620, 520], [T.masse - .1, 300, 120], [T.masse + 1.2, 180, 330], [T.vide - .5, HX + 90, HY + 40], [T.vide + .35, HX + 90, HY + 40], [T.vide + 1.5, 560, 470], [T.apres, 900, 900]]); const pr = Math.exp(-Math.pow((u - T.vide) / .07, 2)); if (u > 5.6 && u < T.apres) fig(fCur, cur[0] + 24, cur[1] + 38, 66 - pr * 34, { d: 6 }); }
  else if (v > T.remonte + .8 && v < T.dom + 1) { const cur = K3(v, [[T.remonte + .8, 700, 560], [T.corr - .5, HX + 130, HY + 44], [T.corr + .5, HX + 130, HY + 44], [T.dom + 1, 640, 640]]), pr = Math.exp(-Math.pow((v - T.corr + .1) / .08, 2)); fig(fCur, cur[0] + 24, cur[1] + 38, 70 - pr * 34, { d: 6 }); }
}
function K3(t, k) { if (t <= k[0][0]) return k[0].slice(1); for (let i = 1; i < k.length; i++) if (t < k[i][0]) { const p = io((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0])); return k[i].slice(1).map((b, n) => lerp(k[i - 1][n + 1], b, p)); } return k[k.length - 1].slice(1); }
function sPlat() {
  if (!near(XG, 800)) return; const t = v >= 0 ? v : u, a = t * .75; fig(fE1, XG, -70, 34, { q: qz(a), d: 14 }); fig(fE2, XG - 352, -262, 30, { q: qz(-a * 10 / 7 + .22), d: 14 }); plaque(pDP, XG, 330, 24, { d: 18 });
}
const nuitA = (x, y) => { const t = v >= 0 ? v : u; let n = 0; for (const w of v >= 0 ? W2 : W1) n = lerp(n, w.to, clamp((t - w.t - Math.hypot(x - w.x, y - w.y) / w.v) / .5)); return n; };
function paquets(x0, x1, n, sd) { if (VR[2] < x0 || VR[0] > x1) return; const t = v >= 0 ? v : u, d = x1 - x0; for (let i = 0; i < n; i++) { const ph = (((hash(i, sd) + t * (330 + hash(i, sd + 1) * 170) / d) % 1) + 1) % 1, x = x0 + ph * d, y = [-96, 0, 96][i % 3] + Math.sin(ph * 9 + i) * 10, k = clamp(ph * 12) * clamp((1 - ph) * 12) * nuitA(x, y) * (v >= 0 && x > XB ? 1 - prog(v, T.det, .5) : 1); if (k > .02) put(x, y, 26 + 10 * Math.sin(ph * 20 + i), 92 * k * .72, 44 * k * .72, 9, qa(.2, 1, Math.sin(ph * 14 + i) * .25), C.blanc, C.clair, barres[i % 6], NOUV, .8, .05, hash(i, 4)); } }

// Business Views : 3 tables, 45 cases contaminées
const BX = k => XB + (k - 1) * 600, bcell = (k, i, j) => [BX(k) - 200 + i * 100, -72 + j * 52], INF = [];
{ const pris = new Set(); let n = 0; for (const [k, q] of [[0, 5], [1, 15], [2, 25]]) for (let m = 0; m < q; m++) { let s = 0, i, j; do { i = Math.floor(hash(n, 60 + s) * 5); j = Math.floor(hash(n, 160 + s) * 7); s++; } while (pris.has(k * 100 + i * 10 + j)); if (n === 0) { i = 0; j = 3; } pris.add(k * 100 + i * 10 + j); const par = n === 0 ? -1 : k === 0 ? 0 : k === 1 ? n % 5 : 5 + n % 15; INF.push({ k, i, j, p: par, r: n === 0 ? 0 : k === 0 ? .06 + m * .035 : k === 1 ? .3 + m * .018 : .62 + m * .0145 }); n++; } }
const mapI = new Map(INF.map((c, n) => [c.k * 100 + c.i * 10 + c.j, n]));
const tI = n => v >= 0 ? lerp(T.envol2 + 1.75, T.scan0 + .3, INF[n].r) : lerp(T.arrB, T.inf1, INF[n].r);
const xScan = () => lerp(XB - 1000, XB + 1000, ios(prog(v, T.scan0, T.det + .25 - T.scan0))), tScan = x => { let a = 0, b = 1; for (let i = 0; i < 18; i++) { const m = (a + b) / 2; if (lerp(XB - 1000, XB + 1000, ios(m)) < x) a = m; else b = m; } return T.scan0 + a * (T.det + .25 - T.scan0); };
const tAube = (x, y) => T.aube + Math.hypot(x - XA + 300, y) / 2450;
function sBV() {
  if (!near(XB, 1300)) return; const t = v >= 0 ? v : u, sx = v >= 0 && v > T.scan0 && v < T.det + .4 ? xScan() : null;
  for (let k = 0; k < 3; k++) {
    plaque(pBV[k], BX(k), -150, 16);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) {
      const [x, y] = bcell(k, i, j), n = mapI.get(k * 100 + i * 10 + j), h = hash(k * 50 + i, j); let z = 14, q = Q0, em = 0; const A = { w: 92, h: 44, bg: h > .8 ? C.clairL : C.blanc, uv: barres[Math.floor(h * 6)] };
      if (sx !== null) { const g = Math.exp(-Math.pow((x - sx) / 90, 2)); z += g * 60; q = qy(-(x - sx) / 90 * g * .8); em += g * .35; }
      if (n === undefined) { plaque(A, x, y, z, { q, em }); continue; }
      const B = { w: 92, h: 44, bg: C.tang, uv: NOUV }, p = prog(t, tI(n), .3); let e2 = p >= 1 ? .1 : 0;
      if (v >= 0) { const ts = tScan(x); if (v > ts) { const d = v - ts; z += 26 * outB(clamp(d / .35)); e2 += .35 * Math.exp(-d * 1.2) + .1 * (.5 + .5 * Math.sin(v * 7 + n)); } const hp = prog(v, tAube(x, y) + .1, .4); if (hp > 0) { flip2(B, { ...A, bg: C.royalL }, x, y, lerp(z, 14, ios(hp)), hp, { em: hp >= 1 ? .1 : 0 }); continue; } }
      flip2(A, B, x, y, z, p, { q: p > 0 && p < 1 ? undefined : q, em: em + e2 });
    }
  }
  if (sx !== null) for (let j = 0; j < 26; j++) put(sx, -250 + j * 24, 96 + Math.sin(j * .6 + v * 6) * 8, 13, 21, 8, qy(v * 5 + j * .3), C.blanc, C.clair, NOUV, NOUV, 1, .7, .3);
}
function sSif() {
  if (v < T.siff || !near(XB, 1300)) return; const p = prog(v, T.siff, 1.15); let r = 0, k = 1; for (const d of [0, .28, .56]) { const e = v - T.det - d; if (e > 0 && e < .5) { r += Math.sin(e * 40) * .09 * Math.exp(-e * 7); k += .1 * Math.exp(-e * 9); } }
  fig(fSif, XB, -478, 78 + 8 * Math.sin(v * 1.6), { p, q: qmul(qz(-.08 + r), qa(.3, 1, .12 * Math.sin(v * 1.1))), s: k, d: 13 });
  const q = prog(v, T.siff + .75, .5); if (q > 0) plaque(pSiff, XB + 330, -330, 78 + (1 - outC(q)) * 300, { q: qx((1 - outC(q)) * 1.6) });
}
function sDM() {
  if (v < 0 || !near(XS, 1200)) return;
  fig(fMed, XS + 560, 0, 8, { p: prog(v, T.alerte - .75, 1.2) });
  fig(fDM, XS + 560, 0, 46, { p: prog(v, T.alerte - .55, 1.35), q: qy(.1 * Math.sin(v * .9)) }); let p = prog(v, T.alerte + .75, .45); if (p > 0) plaque(pDM, XS + 560, 306, 56 + (1 - outC(p)) * 320, { q: qx((1 - outC(p)) * 1.8) });
  p = prog(v, T.alerte, .45); if (p > 0) { const e = outC(p), z = (1 - e) * 700, q = qa(.9, .3, (1 - e) * 1.4); plaque(carte, XS - 300, -300, 22 + z, { q, d: 18 }); const o = prog(v, T.pass, .45), pu = v < T.pass ? .12 + .12 * Math.sin(v * 8) : .35 * Math.exp(-(v - T.pass - .45) * 2.5) * (o >= 1 ? 1 : 0); const f = prog(v, T.alerte + .28, .4); if (f > 0) flip2(pFail, pPass, XS - 30, -274, 46 + (1 - outC(f)) * 500, o, { em: pu, d: 18, q: f < 1 ? qx((1 - outC(f)) * 2) : undefined }); }
  p = prog(v, T.clic - .9, .4); if (p > 0) { const e = outC(p), cl = Math.exp(-Math.pow((v - T.isole + .35) / .09, 2)); plaque(pBtn, XS - 540, -112, 26 + (1 - e) * 500 - cl * 14, { q: qx((1 - e) * 2), em: cl * .5 }); }
  const L0 = T.isole - .2; p = prog(v, L0, .4); if (p > 0) flip2(pEch, pEch0, XS - 100, -112, 18 + (1 - outC(p)) * 400, prog(v, T.pass - .1, .4), { q: p < 1 ? qx((1 - outC(p)) * 2) : undefined });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const a = prog(v, L0 + .12 + r * .13 + c * .05, .45); if (a <= 0) continue; const e = outC(a), x = XS + [-635, -310, -15][c], y = -12 + r * 70; const ok = c === 1 ? prog(v, T.pass - .55 + r * .11, .4) : 0; if (ok > 0) flip2(fail[r][c], failOK[r], x, y, 16, ok, { em: ok >= 1 ? .1 : 0 }); else plaque(fail[r][c], lerp(XS - 540, x, e), lerp(-112, y, e), 16 + Math.sin(a * Math.PI) * 170, { q: qx((1 - e) * 6.28), em: c === 1 ? .08 + .06 * Math.sin(v * 6 + r) : 0 }); }
  if (v < T.remonte + .7) { const cur = K3(v, [[T.clic - .9, XS + 300, 560], [T.isole - .4, XS - 430, -86], [T.isole + .1, XS - 430, -86], [T.remonte - .5, XS + 110, 240], [T.remonte + .5, XS + 110, 260]]); if (v > T.clic - .9) fig(fCur, cur[0] + 24, cur[1] + 38, 80 - 30 * Math.exp(-Math.pow((v - T.isole + .35) / .08, 2)), { d: 6 }); }
}
function chip(P, x, y, t0) { const p = v >= 0 ? 0 : prog(u, t0, .4); flip2(P.ok, P.ko, x, y, 18, p, { em: p >= 1 ? .08 : 0 }); }
const secI = fDon.map((t, i) => i);
function sDash() {
  if (!near(XC, 1200)) return; const t = v >= 0 ? v : u, X = XC - 470, Y = 20, part = v >= 0 ? prog(v, T.carb, 1) : 0;
  plaque(pTB, XC, -470, 18, { d: 16 });
  if (v < T.carb) fig(fDon, X, Y, 12, { col: (q, i) => {
    if (!q.sec) return v >= 0 ? 1 && { c: q.c } : { c: q.c };
    if (v >= 0) { const e = clamp((v - T.arrC - q.h * .55 - .05) / .4); return e <= 0 ? null : { c: q.c, z: (1 - outC(e)) * 260, q: qa(1, .4, (1 - outC(e)) * 6), em: .25 * Math.exp(-Math.max(0, v - T.arrC - .6) * 2) }; }
    const d = Math.hypot(q.x + 250, q.y), e = clamp((u - T.imp - d * .0011) / .38); if (e <= 0) return { c: q.c }; const pop = u > T.imp + .5 ? 10 + 5 * Math.sin(u * 3 + q.h * 6) : 0; return e < 1 ? { c: e > .5 ? C.tang : q.c, q: qa(q.x / 300, q.y / 300, ios(e) * Math.PI), z: Math.sin(e * Math.PI) * 90 } : { c: mixc(C.tang, C.tangL, q.h * .35), z: pop, em: .12 };
  } });
  for (let i = 0; i < 3; i++) plaque(pLeg[i], X - 232 + i * 232, 405, 16);
  if (v < 0) { fig(f45, X, Y, 14, { p: prog(u, M('dash', 'quarante') - .35, .8) }); const p = prog(u, M('dash', 'protocole') - .5, .45); if (p > 0) plaque(pBlank, X - 175, -330, 40 + (1 - outC(p)) * 500, { q: qx((1 - outC(p)) * 2), em: .05, d: 16 }); }
  else if (v < T.carb) fig(fOK, X, Y, 14, { p: prog(v, T.arrC + .35, .7) });
  const PX = XC + 440, y0 = [-272, 20, 312];
  const tk = [M('degats', 'retardees'), M('degats', 'fausses'), M('degats', 'fiable') - .3];
  for (let k = 0; k < 3; k++) { plaque(pan[k].t, PX - 190, y0[k] - 82, 15); chip(pan[k], PX + 300, y0[k] - 82, tk[k]); }
  const ko = k => v >= 0 ? 0 : io(prog(u, tk[k], .9));
  // calendrier qui glisse
  { const e = ko(0), x = PX - 370 + (1.5 + 6 * e) * 82; for (let i = 0; i < 10; i++) plaque(plein(70, 70, i < 2 ? C.clairD : C.clairL), PX - 370 + i * 82, y0[0] + 38, 12, { d: 9 }); plaque(plein(82, 82, e > .5 ? C.tang : C.royal), x, y0[0] + 38, 34 + Math.sin(e * Math.PI) * 60, { q: qz(e * Math.PI * 2), em: e * .1 }); }
  // histogramme
  { const e = ko(1), A = [2, 3, 3, 4, 5, 5, 6, 6], B = [5, 1, 6, 2, 1, 6, 1, 3]; for (let i = 0; i < 8; i++) { const h = lerp(A[i], B[i], v < 0 ? clamp(outB(prog(u, tk[1] + i * .03, .6)), 0, 1.15) : 0); for (let j = 0; j < 6; j++) { const f = clamp(h - j); if (f <= 0) continue; plaque(plein(76, 19 * Math.min(1, f + .2), i % 2 === (e > .5 ? 0 : 5) ? C.tang : mixc(C.royal, C.clairD, i / 11)), PX - 360 + i * 102, y0[1] + 98 - j * 24, 13, { d: 10, q: qz(e * (hash(i, j) - .5) * .5) }); } } }
  // réseau de neurones
  { const e = ko(2), LY = [3, 4, 4, 2], pos = (l, n) => [PX - 330 + l * 220, y0[2] + 38 + (n - (LY[l] - 1) / 2) * (l === 0 ? 44 : 34)]; for (let l = 0; l < 3; l++) for (let a = 0; a < LY[l]; a++) for (let b = 0; b < LY[l + 1]; b++) { const p = pos(l, a), q = pos(l + 1, b), dx = q[0] - p[0], dy = q[1] - p[1], bad = clamp(e * 4.2 - l * 1.1) * (hash(l * 9 + a, b) > .35 ? 1 : 0); put((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 8, Math.hypot(dx, dy) - 24, 4.5, 4, qz(Math.atan2(dy, dx)), bad > .5 ? C.tang : C.clairD, C.clair, NOUV, NOUV, .3, bad * .1, .5); } for (let l = 0; l < 4; l++) for (let a = 0; a < LY[l]; a++) { const p = pos(l, a), bad = clamp(e * 4.2 - l * 1.1), t2 = v >= 0 ? v : u; plaque(plein(29, 29, bad > .5 ? C.tang : C.royal), p[0], p[1], 16 + 6 * Math.max(0, Math.sin(t2 * 4 - l * 1.3)), { q: qz(.785 + bad * Math.sin(t2 * 9 + a * 2) * .3), em: bad * .12 }); } }
}
// ---------- final
const GK = .8;
const tri = f => f.map((t, i) => [t, i]).sort((a, b) => a[0].x - b[0].x || a[0].y - b[0].y);
function morph(A, ax0, ay0, B, bx, by, p, o = {}) { // tesselles de A vers B
  const sa = A._s || (A._s = tri(A)), sb = B._s || (B._s = tri(B)), n = Math.max(sa.length, sb.length), pt = lerp(A.pitch, B.pitch, clamp(p)) * .96;
  for (let i = 0; i < n; i++) { const a = sa[Math.floor(i * sa.length / n)][0], b = sb[Math.floor(i * sb.length / n)][0], e = clamp(p * 1.55 - hash(i, 71) * .55), m = io(e), hp = Math.sin(m * Math.PI); const x = lerp(ax0 + a.x, bx + b.x, m) + hp * (hash(i, 72) - .5) * 260, y = lerp(ay0 + a.y, by + b.y, m) + hp * ((hash(i, 73) - .5) * 260 - (o.arc || 0)), z = 14 + hp * (180 + hash(i, 74) * 260); put(x, y, z, pt * b.s, pt * b.s, 10, qmul(qa(Math.cos(i), Math.sin(i), hp * (4 + hash(i, 75) * 4) * (i % 2 ? 1 : -1) * (1 - m) * 2), qz(lerp(a.r, b.r, m))), mixc(a.c, b.c, ios(e)), C.clair, NOUV, NOUV, .8, 0, a.h); }
}
const bigFlat = []; for (const s of [-1, 1]) for (const t of grand) bigFlat.push({ x: s * t.x * Math.cos(.2) * GK, y: t.y * GK, c: t.c2, s: t.s, r: s * t.r, h: t.h }); bigFlat.pitch = 19 * GK;
const dbl = fDM.map(t => ({ ...t, x: t.x - 640 })).concat(fDO.map(t => ({ ...t, x: t.x + 640 }))); dbl.pitch = 9.6;
function sFinal() {
  if (v < T.carb || !near(XD, 3200)) return; const pc = prog(v, T.carb, 1.75);
  if (pc < 1) morph(fDon, XC - 470, 20, fCoeur, XD, -20, pc, { arc: 200 });
  else if (v < T.fin) { let k = 1; for (const t of batt) { const e = v - t; if (e > 0) k += .075 * Math.exp(-e * 9) * Math.min(1, e * 30) + .04 * (e > .2 ? Math.exp(-(e - .2) * 9) : 0); } fig(fCoeur, XD, -20, 20, { s: k, d: 14 }); }
  if (v > T.dm - .6 && v < T.fin) { for (const [s, t0] of [[-1, T.dm], [1, T.dow]]) { const o = prog(v, T.fin - .35, .35); fig(fMed, XD + s * 640, -20, 8, { p: prog(v, t0 - .8, 1.05), s: 1 - inC(o) * .98 }); } fig(fDM, XD - 640, -20, 44, { p: prog(v, T.dm - .6, 1.1), q: qy(.1) }); fig(fDO, XD + 640, -20, 44, { p: prog(v, T.dow - .6, 1.1), q: qy(-.1) }); }
  for (const [pl, x, t0] of [[pDM, XD - 640, T.dm + .1], [pDO, XD + 640, T.dow + .1]]) { const p = prog(v, t0, .45), o = prog(v, T.fin, .5); if (p > 0 && o < 1) plaque(pl, x, 288, 56 + (1 - outC(p)) * 320 + inC(o) * 500, { q: qx((1 - outC(p)) * 1.8 + o * 3), s: 1 - inC(o) }); }
  if (v >= T.fin) {
    const p = prog(v, T.fin, 1.5), BY = -152; if (p < 1) morph(fCoeur, XD, -20, bigFlat, XD, BY, p, { arc: 40 });
    else { const e = v - T.fin - 1.5, fl = .2 + (.2 * Math.sin(e * 2.2)) * clamp(e * 1.5), z = 16 + 30 * clamp(e); papillon(grand, XD, BY, z, GK, 0, fl, 1);
      for (const s of [-1, 1]) { const q = [s * OEIL[0] * Math.cos(fl) * GK, OEIL[1] * GK, OEIL[0] * Math.sin(fl) * GK], qq = qmul(qy(-s * fl), qz(.785)); if (s < 0) { const a = outC(prog(e, 0, .35)); put(XD + q[0], BY + q[1], z + q[2] + 2 + (1 - a) * 200, 55 * a, 55 * a, 14, qq, C.blanc, C.blanc, NOUV, NOUV, .9, 0, .3); } else { // la dernière tuile
          const l = prog(v, T.clicF - 1.9, 1.9), m = ios(l), w = 1 - m, x = lerp(XD + 1250, XD + q[0], m) + Math.sin(l * 11) * 120 * w, y = lerp(-900, BY + q[1], m) + Math.cos(l * 9) * 60 * w, zz = lerp(420, z + q[2] + 2, inC(l)); if (l > 0) { const h = clamp((v - T.clicF + .02) / .25), k = lerp(1.7, 1, m); put(x, y, zz, 55 * k, 55 * k, 14, qmul(qmul(qa(.6, .8, w * 9), qq), qx(ios(h) * Math.PI)), C.tang, C.blanc, NOUV, NOUV, .95, .25 * (1 - h), .3); } } } }
    const pt = prog(v, T.titre, 1.35); if (pt < 1) morph(dbl, XD, -20, fDQ, XD, 305, pt, { arc: -60 }); else fig(fDQ, XD, 305, 14, { col: q => ({ z: 26 * Math.exp(-Math.pow((q.x + 900 - (v - T.clicF) * 1500) / 120, 2)) * (v > T.clicF ? 1 : 0) }) });
    const c = prog(v, T.titre + 1.5, .5); if (c > 0) plaque(pCom, XD, 455, 16 + (1 - outC(c)) * 320, { q: qx((1 - outC(c)) * 1.8) });
  }
}
// ---------- papillons
const vol = (a, b, p, n, h = 170) => { const m = p, s = Math.sin(m * Math.PI), w = hash(n, 81) * 6.28; return [lerp(a[0], b[0], m) + Math.sin(m * 9 + w) * 60 * s, lerp(a[1], b[1], m) + (Math.cos(m * 7 + w) * 110 + (hash(n, 82) - .5) * 520) * s, lerp(a[2], b[2], m) + s * (h + hash(n, 83) * 130)]; };
const angV = (f, p) => { const a = f(Math.max(0, p - .012)), b = f(Math.min(1, p + .012)); return Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2; };
const batF = (t, n) => .35 + .85 * Math.sin(t * 17 + hash(n, 84) * 6.28);
const secT = INF.map((_, n) => { const a = lerp(SEC[0] + .12, SEC[1] - .12, hash(n, 91)), r = 165 + hash(n, 92) * 140; return [XC - 470 + Math.cos(a) * r, 20 + Math.sin(a) * r, 34]; });
function chef() { // la tuile qui s'envole (n = 0)
  const t = v >= 0 ? v : u, t0 = v >= 0 ? T.envol2 : T.envol, t1 = tI(0), na = prog(u, T.apres + .1, .7); if (na <= 0 && v < 0) return; const home = [HX, HY, 24];
  if (v >= 0 && v > T.corr - .5) return; if (t < t0) { const e = v >= 0 ? 1 : outC(na), w = u - T.apres, fl = 1.32 - e * .75 + .34 * Math.sin(w * 2.3) * e + (Math.sin(w * 1.1) > .82 ? .3 * Math.sin(w * 32) : 0); papillon(petit, home[0], home[1], home[2], .42 * e, .12 * Math.sin(w * 1.3), fl, 0, { em: .06 }); return; }
  if (t < t1) { const f = p => { const q = vol(home, [...bcell(0, 0, 3), 40], ios(p), 3, 230); q[1] += -150 * Math.sin(ios(p) * Math.PI); return q; }, p = (t - t0) / (t1 - t0), q = f(p); papillon(petit, q[0], q[1], q[2], lerp(.42, .95, ios(clamp(p * 5))) - .3 * ios(clamp(p * 4 - 3)), lerp(.1, angV(f, p), clamp(p * 9)), batF(t, 0) * lerp(1, .9, p), 0, { em: .1 }); }
}
const PF = [[-905, -395], [-640, -430], [-770, -205], [-520, -25], [-930, 20], [-700, 135], [560, -20], [735, 120], [925, -40], [690, -235], [900, -330], [610, -440]];
function essaim() {
  const t = v >= 0 ? v : u;
  for (let n = 0; n < 45; n++) {
    const c = INF[n], [x, y] = bcell(c.k, c.i, c.j), ti = tI(n); let P = [x, y, 34], k = .62, a = (hash(n, 85) - .5) * 1.2, f, heal = 0, em = .08;
    if (n > 0 && t < ti) { const s = INF[c.p], hop = v >= 0 ? .4 : .62, p = prog(t, ti - hop, hop); if (p <= 0) continue; const [sx, sy] = bcell(s.k, s.i, s.j), g = q => vol([sx, sy, 34], [x, y, 34], ios(q), n, 90); P = g(p); a = angV(g, p); f = batF(t, n); k = .62 * Math.min(1, p * 3); }
    else if (t < ti) continue;
    else if (v < 0) {
      const td = T.dep + hash(n, 86) * .55, ta = T.imp - .16 + hash(n, 87) * .5; f = .55 + .4 * Math.sin(t * 2.6 + n) + (Math.sin(t * 1.3 + n * 2) > .7 ? .3 * Math.sin(t * 28) : 0);
      if (t > td) { const g = q => vol([x, y, 34], secT[n], q * q * (2.1 - 1.1 * q), n, 260), p = prog(t, td, ta - td); if (p >= 1) { const e = prog(t, ta, .3); if (e >= 1) continue; k = .85 * (1 - e); P = secT[n]; } else { P = g(p); a = angV(g, p); f = batF(t, n); k = lerp(.62, 1.05, clamp(p * 4)); } }
    } else {
      const ts = tScan(x), th = tAube(x, y) + .15; f = t > ts ? 1.42 : .55 + .5 * Math.sin(t * 3 + n); if (t > ts) P[2] += 26;
      if (t > th) { // guéris : ils repartent, bleus, vers le tableau de bord puis le final
        heal = ios(clamp((t - th) / .5)); em = 0; const td = Math.max(th, T.pass + .45) + hash(n, 86) * .3, ta = T.arrC + .15 + hash(n, 88) * .45, g = q => vol([x, y, 34], [secT[n][0], secT[n][1], 120], ios(q), n, 300), p = prog(t, td, ta - td); f = t < td ? .5 + .4 * Math.sin(t * 3 + n) : batF(t, n); k = lerp(.62, .9, clamp(p * 3)); P = g(p); a = lerp((hash(n, 85) - .5) * 1.2, angV(g, p), clamp(p * 12));
        if (t > ta && n % 45 >= 12) { const e = (t - ta) / .35; if (e >= 1) continue; P = [secT[n][0], secT[n][1], lerp(120, 40, e)]; k = .9 * (1 - e); }
        else if (t > ta) {
          const s = n % 2 ? 1 : -1, w1 = hash(n, 90) * 6.28, dv = (tt, r) => [Math.sin(tt * 1.3 + w1) * r, Math.cos(tt * 1.7 + w1 * 2) * r * .8, 40 * Math.sin(tt * 2 + n)];
          const S = [secT[n][0], secT[n][1], 120], a0 = n / 12 * 6.283, aS = 1.8 + n / 11 * 2.7, FP = PF[n], E = [
            [ta, S], [ta + .8, [XC - 470 + Math.cos(aS) * 420, 20 + Math.sin(aS) * 420, 110]],
            [T.carb + .1 + hash(n, 89) * .3, [XC - 470 + Math.cos(aS + .12) * 420, 20 + Math.sin(aS + .12) * 420, 110]],
            [T.carb + 2 + hash(n, 91) * .4, [XD + Math.cos(a0 + 1) * 520, -20 + Math.sin(a0 + 1) * 400, 150]],
            [T.dm - .75, [XD + Math.cos(a0 + 1.6) * 520, -20 + Math.sin(a0 + 1.6) * 400, 150]],
            [T.dm + .35, [XD + (n - 5.5) * 178, -455 + 40 * Math.sin(n * 2.1), 130]], [T.fin, [XD + (n - 5.5) * 178, -455 + 40 * Math.sin(n * 2.1), 130]],
            [T.fin + 1.5, [XD + FP[0], FP[1], 130]], [T.end + 9, [XD + FP[0] * 1.03, FP[1] - 14, 130]]];
          const pos = tt => { let i = 1; while (i < E.length - 1 && tt >= E[i][0]) i++; const p = clamp((tt - E[i - 1][0]) / (E[i][0] - E[i - 1][0])), q = ios(p), A = E[i - 1][1], B = E[i][1], arc = Math.sin(p * Math.PI) * Math.min(140, Math.hypot(B[0] - A[0], B[1] - A[1]) * .12), d = dv(tt, 34 * clamp((tt - ta) * 2)); return [lerp(A[0], B[0], q) + d[0], lerp(A[1], B[1], q) + d[1] - arc, lerp(A[2], B[2], q) + d[2]]; };
          P = pos(t); const Q = pos(t + .04), dx = Q[0] - P[0], dy = Q[1] - P[1], vv = Math.hypot(dx, dy) / .04; a = lerp(s * .35 + .25 * Math.sin(t * 1.1 + n), Math.atan2(dy, dx) + Math.PI / 2 > Math.PI ? Math.atan2(dy, dx) - 1.5 * Math.PI : Math.atan2(dy, dx) + Math.PI / 2, clamp((vv - 90) / 400)); k = .66 + hash(n, 97) * .2;
        }
      }
    }
    if (P[0] < VR[0] - 100 || P[0] > VR[2] + 100) continue; papillon(petit, P[0], P[1], P[2], k, a, f, heal, { em });
  }
}
// ---------- caméra
function camK(t, K) { let i = 1; while (i < K.length - 1 && t >= K[i][0]) i++; const a = K[i - 1], b = K[i], p = clamp((t - a[0]) / (b[0] - a[0])), e = b[6] === 'l' ? p : b[6] === 'o' ? outC(p) : b[6] === 's' ? ios(p) : io(p); const z = Math.exp(lerp(Math.log(a[3]), Math.log(b[3]), e)); return { x: lerp(a[1], b[1], e), y: lerp(a[2], b[2], e), zoom: z, rx: lerp(a[4], b[4], e), ry: lerp(a[5], b[5], e), rz: 0 }; }
const KA = [[0, XT, 20, .97, 0, 0], [3.2, XT, 5, 1.03, 0, 0, 's'], [5.75, XA - 40, 0, .86, 0, 0], [T.masse, XA - 30, 5, .9, 0, 0, 's'], [T.vide - .7, XA - 60, 10, .98, -.05, .05, 's'], [T.vide + .5, HX + 70, HY - 10, 1.55, -.09, .07], [T.n45 - .9, HX + 80, HY - 10, 1.62, -.09, .07, 'l'], [T.n45 + .15, XA - 10, 15, .97, 0, -.03], [T.apres - .25, XA - 10, 15, 1.0, 0, -.03, 'l'], [T.apres + 1.35, HX, HY + 6, 3.7, -.2, .13], [T.envol + .1, HX + 6, HY - 2, 4.1, -.24, .16, 'l'], [T.envol + 2.4, XA + 640, -40, .92, .05, -.1], [M('nuit', 'data') + .1, XG - 60, -20, .84, .03, -.06, 's'], [M('nuit', 'sources') - .1, XG + 170, 10, .86, .03, -.06, 'l'], [T.arrB - .3, XB - 180, 20, .84, 0, .02], [T.inf1 + .1, XB + 80, 40, .93, .07, .0, 's'], [T.dep + .35, XB + 330, 40, .88, .05, -.05, 's'], [T.imp + .02, XC - 260, 10, .8, .02, -.05], [T.imp + 1.0, XC - 40, 5, .87, 0, 0, 'o'], [M('dash', 'tableau'), XC - 60, 5, .89, 0, 0, 's'], [M('dash', 'quarante') + .1, XC - 440, 10, 1.22, 0, .05], [L.dash.t1 + .1, XC - 450, 10, 1.27, 0, .06, 'l'], [M('degats', 'retardees') + .15, XC + 330, -15, 1.13, 0, -.05], [M('degats', 'fiable') + .5, XC + 345, 22, 1.18, 0, -.07, 's'], [L.degats.t1 + .75, XC - 20, 0, .87, 0, 0], [L.cause.t0 + 1.0, XC - 25, 0, .89, 0, 0, 'l'], [L.cause.t1 + .2, XC - 700, 10, 2.1, -.12, .1], [T.r0, XC - 705, 10, 2.2, -.12, .1, 'l'], [99, XC - 705, 10, 2.2, -.12, .1]];
const sB = camK(T.sB, KA), KB = [[T.r1, sB.x, sB.y, sB.zoom, sB.rx, sB.ry], [T.envol2 + .1, HX + 4, HY - 2, 3.5, -.2, .14, 's'], [T.envol2 + 1.75, XB, -140, 0.67, .04, 0], [T.scan0, XB, -140, 0.70, .04, 0, 'l'], [T.det - .1, XB + 60, -140, 0.75, .03, -.02, 's'], [T.alerte - .25, XB + 160, -140, 0.77, .03, -.04, 'l'], [T.alerte + .85, XS - 20, -20, .92, 0, 0], [T.clic + .1, XS - 40, -20, .97, 0, .02, 'l'], [T.isole + .7, XS - 190, -20, 1.08, 0, .04], [T.remonte - .1, XS - 200, -20, 1.12, 0, .04, 'l'], [T.remonte + 1.55, XA - 30, 5, .95, 0, .0], [T.corr - .25, HX + 70, HY - 5, 1.75, -.1, .07], [T.dom - .1, HX + 60, HY - 5, 1.7, -.1, .07, 'l'], [T.dom + 1.3, XA - 10, 15, .92, 0, 0], [T.aube, XA + 10, 15, .9, 0, 0, 'l'], [T.pass - .12, XS - 60, -70, 1.06, 0, .03], [L.passe.t1 + .12, XS - 50, -72, 1.09, 0, .03, 'l'], [T.arrC + .05, XC - 60, 5, .84, .02, -.03], [T.carb - .1, XC - 30, 5, .9, 0, 0, 'o'], [T.carb + 1.7, XD, -15, .9, 0, 0], [T.gard - .1, XD, -10, 1.02, 0, 0, 's'], [T.gard + 1.6, XD, 10, .88, 0, 0, 's'], [T.fin, XD, 10, .9, 0, 0, 'l'], [T.fin + 1.7, XD, 0, .9, 0, 0], [T.end, XD, 0, .945, 0, 0, 's']];
const uRew = t => { const p = prog(t, T.r0, T.r1 - T.r0); return lerp(T.r0, T.sB, p < .5 ? 2 * p * p * (1.0) : 1 - Math.pow(-2 * p + 2, 2) / 2); };
function scene(t) {
  const rew = t > T.r0 && t < T.r1; if (t <= T.r0) { u = t; v = -1; } else if (rew) { u = uRew(t); v = -1; } else { u = T.sB; v = t; }
  cam = v >= 0 ? camK(v, KB) : camK(u, KA); const tt = t, dr = 1 / cam.zoom; cam.x += Math.sin(tt * .7) * 5 * dr; cam.y += Math.cos(tt * .55) * 4 * dr;
  if (v < 0 && u > T.imp && !rew) { const e = u - T.imp, a = 16 * Math.exp(-e * 5); cam.x += Math.sin(e * 70) * a; cam.y += Math.cos(e * 57) * a; } if (rew) cam.rz = .03 * Math.sin(t * 9) * Math.sin(prog(t, T.r0, T.r1 - T.r0) * Math.PI);
  VR = viewRect(cam); tr = null; if (v > T.remonte - .15 && v < T.remonte + 1.9) tr = [lerp(XS - 200, XA - 1200, io(prog(v, T.remonte - .15, 1.95))), 0];
  mur(); sTitre(); sEBX(); sPlat(); paquets(860, XB - 900, 30, 5); paquets(XB + 900, XC - 920, 50, 15); sBV(); sSif(); sDM(); sDash(); sFinal(); grandPap(); chef(); essaim();
  if (rew) { const p = prog(t, T.r0, .3) * (1 - prog(t, T.r1 - .75, .35)), z = 1 / cam.zoom; if (p > 0) for (const q of fRew) { const X = cam.x + (q.x - Math.sin(t * 14) * 16) * z, Y = cam.y + q.y * z; put(X, Y, 300 * z, 21 * z * p, 21 * z * p, 9 * z, qa(.2, 1, (1 - p) * 6 + Math.sin(t * 14 + q.x * .02) * .4), C.blanc, C.clair, NOUV, NOUV, .9, .25, q.h); } }
  // lumière
  const wv = v >= 0 ? W2 : W1, wt = v >= 0 ? v : u, waves = new Float32Array(24).fill(-1); wv.forEach((w, i) => { if (wt > w.t) waves.set([w.x, w.y, (wt - w.t) * w.v, w.to], i * 4); });
  let nuit = 0; for (const w of wv) nuit = lerp(nuit, w.to, clamp(((wt - w.t) * w.v - Math.hypot(cam.x - w.x, cam.y - w.y) + 500) / 1000));
  let sw = [.93, .37, -1e6, 0]; const bal = (a, d, k) => { const p = prog(t, a, d); if (p > 0 && p < 1) sw = [.93, .37, .93 * cam.x + .37 * cam.y + lerp(-1500, 1500, p) / cam.zoom, k]; }; bal(.5, 2.4, .8); bal(T.clicF + .1, 1.8, .9); bal(T.arrC + .5, 1.5, .6); bal(5.6, 1.4, .4);
  return { cam, env: { waves, gd: [.93, .965, 1], gn: [.055, .1, .34], amb: [lerp(.60, .52, nuit), lerp(.625, .565, nuit), lerp(.68, .665, nuit)], sun: lerp(.60, .52, nuit), sweep: sw, glow: lerp(.10, .5, nuit), vig: lerp(.16, .42, nuit), fade: clamp(t / .35 + .25) * (1 - ios(prog(t, T.end - .7, .65))), fc: [.93, .965, 1] } };
}
const flou = t => (t > T.r0 && t < T.r1) ? 5 : ([[T.envolTitre + .6, 5.4], [T.dep + .7, T.imp], [T.envol2 + .5, T.envol2 + 1.5], [T.alerte, T.alerte + .6], [T.remonte + .2, T.remonte + 1.4], [T.aube + .4, T.pass - .3], [L.passe.t1 + .3, T.arrC - .2], [T.carb + .5, T.carb + 1.3]].some(([a, b]) => t > a && t < b) ? 3 : 1);
window.rendre = (t, K) => renderFrame(t, scene, K || flou(t));
window.INFO = { DUR, T, tV: [...Array(NR).keys()].map(tV), tR: [...Array(NR).keys()].map(tR), tk: [M('degats', 'retardees'), M('degats', 'fausses'), M('degats', 'fiable') - .3], batt };
{ v = -1; INFO.inf1 = INF.map((_, n) => tI(n)); v = 1; INFO.inf2 = INF.map((_, n) => tI(n)); v = -1; }
