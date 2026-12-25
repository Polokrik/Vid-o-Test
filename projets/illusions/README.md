# Illusions

Onze films muets qui trompent l'œil, verticaux 1080×1920, 24 images/s, musique d'ambiance, aucun mot. Chacun reprend à son début sans coupure visible. Aperçus animés : [`demos/`](../../demos/).

![Aperçu](../../apercus/illusions.jpg)

| Film | Durée | Ce qu'on voit | Ce qui trompe |
| --- | --- | --- | --- |
| `miroir.mp4` | 14 s | un chat en céramique devant un miroir, où se reflète un poisson | l'objet est un seul volume : son contour dessine un chat vu d'un côté et un poisson vu de l'autre. Il tourne pour le prouver |
| `zootrope.mp4` | 16,5 s | un gâteau tourne, et à une certaine vitesse ses lapins courent, ses poissons sautent et sa fleur s'ouvre | les figures sont immobiles sur le manège : à chaque image, il a tourné d'une case et la suivante remplace la précédente. Dix-sept lapins pour seize cases, donc ils avancent |
| `escalier.mp4` | 16 s | six promeneurs montent un escalier qui ne finit jamais | la dernière marche ne touche pas la première. La caméra se décale, le trou apparaît, les promeneurs s'arrêtent au bord |
| `profils.mp4` | 12,5 s | un vase tourné sur un tour, puis deux visages qui se parlent, rient et s'embrassent | les visages sont le vide de chaque côté du vase. Leur baiser pince le col et tout s'effondre |
| `escargot.mp4` | 15 s | un escargot fonce à toute vitesse, recule, gonfle et rapetisse | aucun contour ne se déplace. Seule leur clarté change, un quart de cycle après celle du fond, et l'œil y lit un mouvement |
| `perles.mp4` | 16 s | un rideau de 17 136 perles devient tour à tour tigre, hibou, grenouille et ara | les perles ne changent pas de place : elles s'alignent en portrait depuis quatre directions seulement |
| `cathedrale.mp4` | 14 s | une nef qui avance et tourne sans fin | chaque arche en contient une plus petite, et quatre travées plus loin on est revenu au départ |
| `mondes.mp4` | 30 s | un zoom continu à travers les vingt-quatre [petites boucles](../petites-boucles/) | chaque monde est caché dans un détail du précédent, et le vingt-quatrième contient le premier |
| `cameleon.mp4` | 15 s | trois caméléons, un rose, un vert, un mauve | ils sont du même beige. Les rayures passent, leurs couleurs s'en vont |
| `fantome.mp4` | 16 s | un cheval, une baleine, un oiseau et un danseur dans de la neige de télévision | sur une image arrêtée, il n'y a que du bruit. L'animal n'existe que par le mouvement |
| `pavage.mp4` | 14 s | des oies volent dans un sens, des poissons nagent dans l'autre | il n'y a pas de fond : le vide entre les oies a la forme exacte des poissons |

## Refaire ou modifier
Tout est dans `source/`, dessiné ou modelé en code, sans image ni police externe.

**Films dessinés** (`escargot`, `pavage`, `cameleon`, `fantome`, `mondes`, `cathedrale`, `perles`) : même outil que les petites boucles. Depuis `source/` :
```
node ../../petites-boucles/source/rendu.mjs ./cameleon images 0,4,9 essai.png
node ../../petites-boucles/source/rendu.mjs ./cameleon video cameleon.mp4 3
```

**Films en volume** (`miroir`, `zootrope`, `escalier`, `profils`) : Blender en module Python (`pip install bpy`), rendu Cycles sur le processeur. `atelier.py` contient les matières, les lumières, la caméra et les formes.
```
python escalier.py images 0,8 essai.jpg 540 12
python escalier.py rendu images/ 1080 6
ffmpeg -framerate 24 -i images/%04d.jpg -c:v libx264 -crf 15 escalier.mp4
```
Pour `miroir`, `approche.py` ajoute ensuite le lent mouvement d'approche des poses. Le rendu reprend là où il s'est arrêté. Sans carte graphique, compter 6 à 20 secondes par image.

**Musique** : les partitions sont dans `partitions.py`.
```
PARTITIONS=$PWD/partitions.py CRF=24 bash ../../petites-boucles/source/son.sh escalier escalier.mp4 ../escalier.mp4
```
