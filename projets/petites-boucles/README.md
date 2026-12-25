# Petites boucles

Neuf mini-films muets, verticaux 1080×1920, 24 images/s, musique d'ambiance, aucun mot. Chacun reprend à son début sans coupure visible.

![Aperçu](../../apercus/petites-boucles.jpg)

| Film | Style | Durée | Scénario |
| --- | --- | --- | --- |
| `vitrail.mp4` | vitrail gothique | 14 s | le jour se lève derrière la vitre, un oiseau de verre s'envole et fait le tour de la fenêtre |
| `ombres.mp4` | théâtre d'ombres | 14 s | un pêcheur attrape la lune, le ciel s'éteint, il la rend |
| `points.mp4` | pointillisme | 16 s | un banc, deux inconnus, quatre saisons |
| `vase.mp4` | figures noires grecques | 12 s | le chasseur lance sa lance, le lièvre la ramasse, la poursuite s'inverse |
| `cafe.mp4` | dessin animé de 1930 | 14 s | une tasse de café réveille le soleil |
| `bille.mp4` | affiche Bauhaus | 13 s | une bille descend l'affiche, puis l'affiche se retourne |
| `neon.mp4` | enseigne au néon | 14 s | un chat de tubes lumineux poursuit une souris, elle coupe le courant, s'ennuie et le rallume |
| `azulejo.mp4` | carreaux de faïence portugais | 14 s | un bateau laisse la tempête derrière lui, une baleine crève les nuages ; seuls les carreaux bougent |
| `grotte.mp4` | peinture préhistorique | 14 s | une torche s'approche, les bêtes peintes s'enfuient, une main laisse son empreinte, la flamme meurt |

## Refaire ou modifier
Depuis `source/` (`commun.js` + un fichier par film) :
1. Images d'essai : `node rendu.mjs vase images 0,2,5 essai.png`
2. Film sans son : `node rendu.mjs vase video vase.mp4 3`
3. Musique et assemblage : `bash son.sh vase vase.mp4 final.mp4` (`CRF=copie` pour ne changer que la musique ; numpy requis)

Tout est dessiné en code, sans image ni police externe. Les partitions sont dans `musique.py`.
Couleurs et procédés d'après les fiches `05_gothic`, `34_shadowpuppet`, `29_seurat`, `03_greek`, `33_rubberhose`, `12_bauhaus` et `01_cave` de `huashu-art-motion` (MIT) ; les scènes sont originales. `neon` et `azulejo` ne suivent aucune fiche.

`grotte.mp4` commence et finit dans le noir : choisir une autre image comme couverture à la publication.
