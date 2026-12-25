# Petites boucles

Vingt-quatre mini-films muets, verticaux 1080×1920, 24 images/s, musique d'ambiance, aucun mot. Chacun reprend à son début sans coupure visible. Aperçus animés : [`demos/`](../../demos/).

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
| `tricot.mp4` | tricot jacquard | 14 s | un renne court sur un pull, un chat tire le fil, l'image se détricote puis se retricote |
| `estampe.mp4` | estampe japonaise | 14 s | chaque planche de bois imprime une couleur, il pleut, les passants courent sur le pont |
| `popup.mp4` | livre pop-up | 14 s | la page s'ouvre, une ville se déplie, la nuit tombe, tout se replie |
| `cyanotype.mp4` | cyanotype | 14 s | le soleil bleuit le papier autour des plantes, une empreinte de papillon s'envole |
| `egypte.mp4` | peinture de tombe égyptienne | 14 s | la barque solaire passe, un serpent avale le soleil, un chat le lui fait rendre |
| `sable.mp4` | mandala de sable | 14 s | quatre cornets versent un mandala, une coccinelle le traverse, un balai l'efface |
| `crayon.mp4` | dessin animé au crayon | 14 s | un personnage à peine dessiné vole le crayon et se dessine une porte |
| `rayonx.mp4` | rayons X d'aéroport | 14 s | dans sa valise, un chat vole le poisson de la valise voisine |
| `gravure.mp4` | gravure du XIXe siècle | 14 s | un ballon chatouille le nez de la Lune, elle éternue |
| `sapins.mp4` | vingt manières de peindre | 24 s | le même sapin change de peintre chaque seconde, puis les vingt tableaux s'accrochent au mur |
| `affiche.mp4` | affiche constructiviste | 14 s | des ouvriers en triangles assemblent une locomotive, elle part, la relève arrive |
| `klimt.mp4` | or et mosaïque | 14 s | deux manteaux se rejoignent et échangent leurs motifs |
| `persane.mp4` | miniature persane | 14 s | une huppe sort du jardin peint, cueille une fleur dans la marge et la rapporte |
| `papel.mp4` | papel picado | 14 s | un squelette découpé saute de feuille en feuille pour inviter sa belle à danser |
| `tangram.mp4` | tangram en bois | 14 s | un poisson, un chat, une hirondelle, une maison et une girouette avec deux jeux de sept pièces |

## Refaire ou modifier
Depuis `source/` (`commun.js` + un fichier par film) :
1. Images d'essai : `node rendu.mjs vase images 0,2,5 essai.png`
2. Film sans son : `node rendu.mjs vase video vase.mp4 3`
3. Musique et assemblage : `bash son.sh vase vase.mp4 final.mp4` (`CRF=copie` pour ne changer que la musique ; numpy requis)

Tout est dessiné en code, sans image ni police externe. Les partitions sont dans `musique.py`.
Couleurs et procédés d'après les fiches `05_gothic`, `34_shadowpuppet`, `29_seurat`, `03_greek`, `33_rubberhose`, `12_bauhaus` et `01_cave` de `huashu-art-motion` (MIT) ; les scènes sont originales. Les dix-sept autres films sont dessinés ici, sans suivre de fiche.

## Droits pour `sapins`
Un style de peintre n'est pas protégé, mais une œuvre précise peut l'être. Les vingt tableaux sont dessinés ici, sans nom, sans marque et sans copie d'un tableau. Plusieurs font tout de même penser à une œuvre connue. Parmi les manières évoquées, celles de Picasso, Dalí, Warhol, Kusama, Magritte, Miró, Basquiat, O'Keeffe et Duchamp viennent d'artistes encore protégés en Europe : ne pas mettre leur nom dans une publicité sans vérifier.

`grotte.mp4` commence et finit dans le noir : choisir une autre image comme couverture à la publication.
