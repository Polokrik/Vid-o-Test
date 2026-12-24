# Papier ciseaux

![exemple](sample.png)

Collage de papiers imprimés, découpés aux ciseaux ou déchirés : aplats vifs, un motif par papier, ombres étagées, lettres taillées en facettes. Plus graphique et plus net que `cut-paper` (crayon, personnages, tons chauds).

## Règles
- **Un papier = un aplat + un motif.** Motifs : `chevrons`, `ecailles`, `damier`, `pois`, `rayures`, `cercles`, `triangles`, `terrazzo`, `croix`, `vagues`, `feuilles`, `fenetres`, `etoiles`, `tuiles`, à combiner avec `M.plus`.
- **La couleur porte le sens.** Une famille par idée, tenue du début à la fin.
- **Rien ne se déforme.** Les papiers glissent, tombent, pivotent, se déchirent ; mouvement toutes les deux images.
- **La hauteur se lit dans l'ombre** : `z` 3 à 8 pour un détail, 12 à 20 pour un objet, 25 et plus pour ce qui passe devant.
- **Bord déchiré** (`bord: 'dechire'`) pour les étiquettes et les vagues ; ciseaux pour tout le reste.
- **Pas de voile transparent** sur un motif : il vire au gris. Un faisceau de lumière est un papier opaque à motif.

## Outils du kit
`papier`, `poser`, `vignette` (autocollant à bord blanc à partir d'une image), `mot` et `largeurMot` (lettres découpées), `bande` (étiquette imprimée), `calque` et `morceau` (déchirer une scène entière), `M.*`.

Le `piece.json` doit ajouter `"styles/papier-ciseaux/lettres.js"` avant `"style"` dans `"build"`. Lettres disponibles : A à Z, `? ! ' ’ - .`, sans accents ; pour en ajouter, relancer `lettres.py` avec la police.

## Exemple et limites
Pièce complète : `projets/garage-plage/source/`. Elle n'utilise que des coupes franches : les morphs du moteur (`window`, `blob`) ne sont pas testés avec ce style, et il n'a pas de héros.

Contours des lettres dérivés de Bowlby One (SIL OFL 1.1, `OFL-BowlbyOne.txt`).
