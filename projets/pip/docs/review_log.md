# Journal de critique

Notes de 1 à 10, données par Claude sur des images fixes et des planches contact, jamais sur la vidéo en lecture ni sur le son écouté. Elles servent à trouver quoi corriger, pas à prouver que c'est bon. Elles sont données **par séquence**, et non par plan comme le prompt le demandait.

**« Fidèle à la référence » n'est pas noté** : la planche `pip_sheet.png` n'a pas été fournie, il n'y a rien à comparer.

## Tour 1 : images fixes, une par temps fort
| Séquence | Émotion | Gag sans son | Composition | Échelle | Profondeur | Lumière | Finition | Téléphone |
|---|---|---|---|---|---|---|---|---|
| Sept mondes | 7 | 7 | 7 | 6 | 7 | 7 | 6 | 7 |
| « Cinéma », explosions | 6 | 6 | 5 | 7 | 6 | 7 | 5 | 6 |
| « Mignon » | 6 | 7 | 6 | 7 | 6 | 7 | 6 | 7 |
| Colère, pousse | 7 | 7 | 7 | 7 | 7 | 7 | 6 | 7 |
| Escalade, clavier | 4 | 6 | 5 | 7 | 7 | 7 | 5 | 5 |
| Révélation, boucle | 8 | 8 | 7 | 8 | 7 | 8 | 7 | 7 |

**Trois pires problèmes :** la tête tournée trop loin cachait les yeux ; les explosions étaient des ronds plats ; la boîte était coupée par les bandes noires et le zoom.
**Corrigé :** rotation limitée, fumée en volumes éclairés, boîte dessinée hors du zoom. Aussi : pieds des géants qui glissaient, soleil caché par la ville, flaque redessinée.

## Tour 2 : images fixes, puis maquette 960 × 540 et une image par demi-seconde
| Séquence | Émotion | Gag sans son | Composition | Échelle | Profondeur | Lumière | Finition | Téléphone |
|---|---|---|---|---|---|---|---|---|
| Sept mondes | 8 | 8 | 8 | 8 | 8 | 8 | 7 | 8 |
| « Cinéma », explosions | 9 | 9 | 8 | 8 | 8 | 9 | 8 | 8 |
| « Mignon » | 6 | 6 | 7 | 7 | 7 | 8 | 7 | 6 |
| Colère, pousse | 8 | 8 | 8 | 8 | 7 | 8 | 7 | 8 |
| Escalade, clavier | 6 | 7 | 6 | 8 | 8 | 8 | 6 | 6 |
| Révélation, boucle | 9 | 9 | 8 | 9 | 8 | 9 | 8 | 8 |

**Trois pires problèmes :** les yeux géants ressemblaient à un ourson et cachaient les vrais yeux horrifiés, qui sont le gag ; la pince tapait à côté des touches ; les six régénérations se ressemblaient toutes.
**Corrigé :** reflets écartés et petits yeux cernés, visée calculée avec l'inclinaison du corps, une forme et une palette de bruit par monde. Aussi : bras devant le torse pour ranger la pousse, pierre du saut repeinte, boîte raccourcie pour garder son bouton à l'écran, bruit final moins envahissant.

## Tour 3 : mêmes contrôles, images 1080p, mesures
| Séquence | Émotion | Gag sans son | Composition | Échelle | Profondeur | Lumière | Finition | Téléphone |
|---|---|---|---|---|---|---|---|---|
| Sept mondes | 8 | 8 | 8 | 9 | 9 | 9 | 8 | 8 |
| « Cinéma », explosions | 9 | 9 | 9 | 8 | 8 | 9 | 8 | 9 |
| « Mignon » | 8 | 9 | 8 | 8 | 8 | 8 | 8 | 8 |
| Colère, pousse | 9 | 8 | 8 | 8 | 8 | 8 | 8 | 8 |
| Escalade, clavier | 8 | 9 | 9 | 8 | 8 | 8 | 8 | 8 |
| Révélation, boucle | 9 | 9 | 8 | 9 | 8 | 9 | 8 | 8 |

**Trois pires problèmes :** environ une image 1080p sur six sortait abîmée du navigateur (un coin répété en mosaïque, parfois un sol absent) ; le clavier et « let me out » étaient trop petits sur un téléphone ; « make the protagonist more adorable » passait sous le bouton.
**Corrigé :** autre moteur de navigateur, attente du chargement des décors et contrôle automatique de chaque image (`scripts/controle.py`) ; clavier agrandi d'un tiers et caméra resserrée pendant qu'il écrit ; texte long réduit. Aussi : pierre du saut repeinte, visière de profil arrondie sur la fiche.

**Limites de ces notes :** elles sont données par séquence, pas pour chacun des plans, et par celui qui a fait le film. « Fidèle à la référence » n'est pas noté, faute de référence. Le mouvement a été jugé sur des planches d'images et des mesures, pas en lecture.

## Mesures
- **Fluidité :** `scripts/sauts.mjs` compare chaque réglage de Pip d'une image à l'autre. Aucun à-coup hors des gestes voulus (protéger la pousse, frapper entrée, éclat du verre).
- **Son :** `scripts/mesures_son.py`. Premier mixage trop sourd, roues inaudibles, soupir blasé couvert par les explosions. Corrigé. −14 LUFS, crête à −1,5 dB, silence total pendant l'arrêt.
