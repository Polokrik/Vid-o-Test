# Pip

Court métrage d'animation de 48 secondes, sans un mot, entièrement dessiné, animé et sonorisé en code. 1920 × 1080, 30 images/s, en boucle.

![Pip dans tous les mondes](out/lineup.png)

Pip, un robot de 28 cm, se promène avec une pousse dans une pince. Son monde se met à changer de matière autour de lui. Il lève la tête : quelqu'un écrit des consignes dans le ciel. Il finit par grimper sur la boîte de texte pour répondre.

| Fichier | Contenu |
| --- | --- |
| `out/pip_final_1080p.mp4` | le film, allégé pour le dépôt et la vidéothèque |
| `out/pip_maitre_1080p.mp4` | la version maître, moins compressée, à utiliser pour publier |
| `out/pip_loop_check.mp4` | deux passages d'affilée, en petit, pour vérifier la boucle |
| `out/poster_frame.png` | l'image pour une publication |
| `out/lineup.png` | Pip dans tous les mondes |
| `out/fiche.png` | vues, expressions |
| `docs/` | [plans](docs/shotlist.md), [personnage](docs/character_bible.md), [style](docs/style_guide.md), [critiques](docs/review_log.md) |
| `audio/stems/` | musique, voix de Pip, corps, effets, ambiance : cinq pistes à remplacer au besoin |

## Ce qui manque
- **La planche de référence `reference/pip_sheet.png` n'a pas été fournie.** Pip est dessiné d'après la description écrite. Pour le rapprocher de la planche : `python scripts/palette.py reference/pip_sheet.png`, puis `src/theme/palette.ts` (couleurs) et `src/character/mesures.ts` (proportions). Tout le film suit.
- La musique et les bruitages ont été mesurés, pas écoutés.
- **Le téléphone est géant.** Un robot de 28 cm devrait dépasser un téléphone de 15 cm. Le prompt demandait les deux : l'échelle est trichée pour que l'image finale se lise.

## Refaire le film
Il faut Node 20+, ffmpeg, Python 3.10+ et `chrome-headless-shell` (Remotion le télécharge seul ; sinon, chemin dans `NAVIGATEUR`).
```
npm install
pip install numpy pillow opencv-python-headless      # ou un environnement dédié, à indiquer dans PYTHON
node scripts/decors.mjs                              # décors, une à deux minutes (public/decors, non versionné)
node scripts/reperes.mjs && python scripts/son.py    # bande-son, 10 secondes
sh scripts/rendu_complet.sh images                   # images, passages rapides, contrôle : 30 à 40 minutes sur 4 cœurs
python scripts/assemble.py images                    # flou de mouvement, grain, son, encodage (ajouter 16 pour la version maître)
python scripts/lineup.py images                      # Pip dans tous les mondes
```
Ne pas utiliser un Chrome complet : en parallèle, il a raté une image sur six (mosaïque, couche absente). `scripts/controle.py` repère la mosaïque et le script refait les images touchées.

Le rendu reprend là où il s'est arrêté. Après une modification, effacer les images concernées. `COEURS=2` si la machine manque de mémoire.

Contrôles : `node scripts/images.mjs Film 620,905 essai .5` (images fixes), `python scripts/planche.py images planche.jpg 0 1440 15` (planche contact), `node scripts/sauts.mjs` (à-coups), `python scripts/mesures_son.py` (son).

## Où changer quoi
| Pour changer | Fichier |
| --- | --- |
| le rythme, les textes tapés | `src/film/temps.ts` (relancer `reperes.mjs` et `son.py` : le son suit) |
| le jeu de Pip | `src/film/jeu.ts` |
| la caméra, l'ordre des plans | `src/film/Film.tsx` |
| la matière de Pip dans un monde | `src/character/skins.ts` |
| un décor | `src/worlds/<monde>.tsx`, puis `node scripts/decors.mjs <monde>` |
| les transitions | `src/film/Regen.tsx` |
| la musique, les sons | `scripts/son.py` |

## Skills et droits
- Skills de la bibliothèque : `take-one` (fiche « court métrage d'animation », zoom continu de la révélation) et `rossark-motion-skill` (retard des membres, tenues vivantes, clignement quand la tête tourne).
- Dessins, animation, musique et sons originaux, aucun échantillon. Polices Inter et Patrick Hand (SIL OFL 1.1).
- **Remotion est gratuit pour une personne ou une entreprise de trois employés au plus.** Au-delà, il faut une licence : [remotion.dev/license](https://www.remotion.dev/license).
- Le scénario et le personnage viennent d'un prompt transmis pour ce projet. S'il a été publié par quelqu'un d'autre, vérifier ses droits et le citer avant de diffuser le film.
