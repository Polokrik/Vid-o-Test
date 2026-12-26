import type React from 'react';
/** Une couche de décor, dessinée une fois en grand puis déplacée selon sa profondeur. */
export interface Couche {
  nom: string; w: number; h: number; y: number; // taille du dessin, haut de la couche dans le cadre
  p: number;                                    // parallaxe : 0 = infini, 1 = sol, > 1 = devant Pip
  d: (graine: number) => React.ReactNode;       // repère : x de 0 à w, y du cadre (0 = haut de l'image)
  fini?: string;                                // « peint:taille » repasse la couche au pinceau, « flou:n » la rend floue
  variantes?: number;                           // croquis : plusieurs tirages pour faire trembler le trait
}
export const SOL = 890;                         // hauteur des roues dans le cadre
