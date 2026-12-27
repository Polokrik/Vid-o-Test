# Un film par skill

Six films muets, verticaux 1080×1920, 24 images/s, musique d'ambiance. Chacun part d'un skill de la bibliothèque et reprend à son début sans coupure visible. Aperçus animés : [`demos/`](../../demos/).

![Aperçu](../../apercus/un-film-par-skill.jpg)

| Film | Durée | Ce qu'on voit | Skill | Ce que le skill apporte |
| --- | --- | --- | --- | --- |
| `carnet.mp4` | 24 s | chaque nuit la marée emporte une cabane et ne laisse qu'un carnet ; chaque matin quelqu'un l'ouvre et reconstruit | [`take-one`](../../skills/video/take-one/) (style « riso pop ») | trois encres et des trames d'impression : la vague efface l'encre jusqu'au papier. Règle : le rouge est réservé au carnet |
| `myxo.mp4` | 14 s | des fils vivants dessinent un loup, le défont et en font un cerf | [`algorithmic-art`](../../skills/design/algorithmic-art/) | une règle simple répétée par 520 000 cellules ; personne ne dessine les traits. Page à manipuler : [`page.html`](source/myxo/page.html) |
| `dominos.mp4` | 13 s | une mer calme bascule domino par domino, une pieuvre apparaît, puis tout se relève | `blender-agent-skills` (plugin du compte) et Rapier ([catalogue](../../skills/design/ressources-design/references/catalogue.md)) | 6 944 dominos qui se bousculent vraiment, éclairés et filmés comme des objets |
| `flamant.mp4` | 14 s | un flamant blanc aspire le tableau, devient rose, éternue et le repeint | [`paint`](../../skills/design/paint/) | la couleur est un pigment posé sur du papier : on peut l'aspirer, la doser, la faire éclore |
| `poilu.mp4` | 14 s | une bête poilue frappe un ballon, l'attend et le reçoit sur la tête | [`rossark-motion-skill`](../../skills/video/rossark-motion-skill/) | des poses qui s'enchaînent sans arrêt, un corps qui se penche, une tête et des poils en retard |
| `descente.mp4` | 25 s | un sous-marin descend jusqu'au point le plus profond, puis la caméra recule | [`infographie-brute`](../../skills/video/infographie-brute/) et [`huashu-motion`](../../skills/video/huashu-motion/) | un seul grand dessin parcouru par une caméra. Seul film avec quelques mots |

## Refaire ou modifier
Tout est dans `source/`. Une fois l'image rendue, `bash finir.sh <film> <vidéo ou dossier d'images> [qualité]` ajoute la musique de `partitions.py` et range le film ici.

**`carnet`** : une journée de 8 s jouée trois fois. Pour une autre cabane, ajouter une liste de pièces dans `HUTTES`. `CRF=4` garde les points nets avant la compression finale (33).
```
node ../../petites-boucles/source/rendu.mjs ./carnet images 0,2.9,3.9,6.6 essai.png
CRF=4 node ../../petites-boucles/source/rendu.mjs ./carnet video carnet.mp4 4
```
**`poilu`** : le jeu tient dans la table `JEU`, une ligne par articulation.
```
node ../../petites-boucles/source/rendu.mjs ./poilu images 1,3.7,7.1 essai.png
node ../../petites-boucles/source/rendu.mjs ./poilu video poilu.mp4 3
```
**`flamant`** : `pip install numpy opencv-python-headless`, puis (environ 3,5 s par image)
```
python flamant.py images 2.4,6,8.35 essai.jpg
python flamant.py rendu images/ 0 1
```
**`myxo`** : le dessin à nourrir d'abord, les cellules ensuite. `page.py` refait la page à manipuler avec le même code.
```
node ../../petites-boucles/source/rendu.mjs ./myxo-nourriture video nourriture.mp4 2
node myxo/film.mjs nourriture.mp4 essai.png 1,9.6
node myxo/film.mjs nourriture.mp4 myxo.mp4
```
**`dominos`** : `npm i @dimforge/rapier3d-compat` et `pip install bpy`. Les deux images, la chute, puis le rendu (8 à 16 s par image sans carte graphique ; il reprend où il s'est arrêté).
```
node ../../petites-boucles/source/rendu.mjs ./dominos-images images 0 images.png
node dominos-physique.mjs
CHUTE=chute2.bin IMAGES=images.png python dominos.py rendu images/ 810 10
```
**`descente`** : projet `huashu-motion`. Le dossier contient des liens vers le kit et le moteur : le copier avec `cp -rL` avant de le rendre.
```
cp -rL descente /tmp/descente && om render /tmp/descente --silent --fps 24
```

## Sources des chiffres de `descente`
| Profondeur | Quoi | Source |
| --- | --- | --- |
| 332 m | record de plongée avec bouteilles (332,35 m), Ahmed Gabr, 2014 | [Guinness](https://www.guinnessworldrecords.com/world-records/deepest-scuba-dive-male) |
| 564 m | manchot empereur | [Guinness](https://www.guinnessworldrecords.com/world-records/deepest-dive-by-a-bird) |
| 1 000 m | la lumière du soleil ne va pas plus bas | [NOAA](https://oceanexplorer.noaa.gov/facts/light-distributed.html) |
| 2 992 m | baleine à bec de Cuvier | [Guinness](https://www.guinnessworldrecords.com/world-records/70515-deepest-dive-by-a-mammal) |
| environ 3 800 m | épave du Titanic | [NOAA](https://oceanexplorer.noaa.gov/?p=13754) |
| 8 336 m | poisson-limace, le plus profond jamais filmé | [Natural History Museum](https://nhm.ac.uk/discover/news/2023/april/deepest-ever-fish-filmed-depth-8336-metres.html) |
| 10 935 m (± 6 m) | Challenger Deep, fosse des Mariannes | [NOAA](https://repository.library.noaa.gov/view/noaa/33477) |
| 8 849 m | Everest (8 848,86 m) | [Al Jazeera](https://www.aljazeera.com/news/2020/12/8/mt-everest-nepal-china-announce-revised-height-at-8848-metres) |

Les profondeurs sont à l'échelle (1 m = 1,6 px). Les animaux, l'épave et la largeur de la fosse et de l'Everest ne le sont pas.
