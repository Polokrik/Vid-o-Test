# Broderie

![exemple](sample.png)

Laine sur lin, d'après la tapisserie de Bayeux (qui est une broderie) : formes remplies de fils couchés, contours au point de tige, lettres cousues à un seul fil, frises de bêtes en haut et en bas. Drôle et solennel à la fois.

## Règles
- **Tout est du fil.** Pas d'aplat, pas de dégradé, pas de transparence. Une forme = `couche` puis `tige`, ou `forme` pour les deux.
- **Une seule bande.** La caméra glisse d'une scène à l'autre, sans coupe. Laisser 300 px de lin entre deux scènes, avec un arbre, et masquer chaque scène à sa zone : sinon ses personnages débordent dans la précédente.
- **Le texte se coud** : `brode(..., { f })` avec `f` de 0 à 1, et l'`aiguille` suit la pointe du fil. `f` qui redescend découd le mot.
- **La couleur porte le sens.** `c2` ajoute un second brin : une corde bicolore veut dire « les deux ».
- **Les figures bougent 8 fois par seconde** (`saccade`), la caméra 24.
- **Pattes du fond d'une autre couleur**, visages en lin nu, grandes mains, doigt pointé : c'est ce qui fait Bayeux.
- Lettres : hauteur d'au moins 54 px sur 1920, épaisseur 0,115 à 0,13 fois la hauteur.

## Outils
- `kit.js` : `lin`, `couche`, `tige`, `forme`, `brode`, `largeur`, `hPour` (hauteur de lettre pour une largeur donnée), `aiguille`, palette `LA`. Appeler `lin` en premier dans l'image.
- `figures.js` : `homme` (debout, assis, en selle, casqué, couronné, mitré), `cheval`, `bateau`, `mer`, `arbre`, `tour`, `arche`, `ecu`, `lance`, `frise`, `DRAGON`.

Dans `piece.json` : `"style": "broderie"`, puis `"styles/broderie/figures.js"` juste après `"style"` dans `"build"`. Lettres disponibles : A à Z, Œ, chiffres, `: . , ' - ! ?`, sans accents ; elles sont dessinées dans `LET`, sans police externe.

## Exemple et limites
Pièce complète : `projets/anglais-1066/source/`. Compter environ 80 ms par image. Les morphs du moteur (`window`, `blob`) ne sont pas testés avec ce style, et il n'a pas de héros.
