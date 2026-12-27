// Les six couleurs de la planche. Valeurs proposées d'après leurs noms : à recaler avec
// `python scripts/palette.py reference/pip_sheet.png` quand la planche sera là.
export const P = {
  creme: '#efe2c4', jaune: '#f0bd52', orange: '#d9793b', graphite: '#3b3f46', brun: '#86654a', menthe: '#8fded2',
  // dérivées, communes à tout le film
  visiere: '#0d1013', caoutchouc: '#2b2a2c', oeil: '#fff0cf', pousse: '#6fc04a', pousseClair: '#b6ea78',
} as const;
export type Mat = 'creme' | 'jaune' | 'orange' | 'graphite' | 'brun' | 'caoutchouc' | 'acier';
