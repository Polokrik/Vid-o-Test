# Prompts à copier

Pour choisir à l'œil : la [vidéothèque](demos/) (films) et [`IDENTITES.md`](IDENTITES.md) (styles). Ici, le texte à coller.
**Ce qui est entre [crochets] est à remplacer.** Le reste décrit le style et peut rester tel quel.

Ces prompts ont été écrits après les films, à partir de leurs fiches. Ce ne sont pas les demandes d'origine, et un même prompt ne redonnera pas le même film.

## 1. Un film au niveau de Pip
À remplir avant tout projet de plus de 20 secondes. Les lignes vides peuvent être laissées à Claude : écrire « à toi de choisir ».

```text
Réalise un film de [45] secondes, entièrement en code, en [1920×1080]. Niveau attendu : celui de Pip (voir CLAUDE.md).

L'IDÉE EN UNE PHRASE : [qui, ce qui lui arrive, la chute].
LE SPECTATEUR DOIT : [rire / apprendre que… / avoir envie de…].

LE HÉROS : [ce qu'il est, sa taille réelle, trois traits de caractère].
Ce qui ne change jamais chez lui : [silhouette, couleur, accessoire].
Comment on lit ses émotions : [yeux, antenne, oreilles, posture].
Image de référence : [fichier joint, ou « aucune, à toi de le dessiner »].

LE STYLE : [un nom de IDENTITES.md, ou deux à combiner]. Couleur réservée à une seule chose : [laquelle].

L'HISTOIRE, avec quelque chose de nouveau toutes les 3 à 5 secondes :
0:00  [on comprend le monde et le héros, sans titre]
0:05  [le premier dérèglement]
0:12  [ça s'aggrave, trois fois, à chaque fois autrement]
0:30  [un moment calme et gentil]
0:35  [le héros agit]
0:42  [la chute]
Dernière image : [elle rejoint la première / elle s'arrête sur…].

LE SON : [sans parole / voix off en…]. Musique : [ambiance]. Un silence complet à : [quel moment].

CE QUE JE NE VEUX PAS : [liste courte].

Envoie-moi la liste des plans et une image fixe du héros dès qu'elles sont prêtes, sans attendre ma réponse pour continuer.
```

## 2. Un style de la bibliothèque, sans film à copier
Pour les 53 recettes, les 21 directions de film et les 20 langages de mouvement de [`IDENTITES.md`](IDENTITES.md).

```text
Fais une boucle muette de 14 s (1080×1920) dans le style `[22_constructivism]` de IDENTITES.md. Ouvre d'abord la fiche du style.
Histoire : [qui fait quoi, et comment la fin rejoint le début].
Son : musique d'ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

## 3. Garder le procédé, changer le sujet

```text
Reprends le procédé de [fantome] avec [un dragon qui se réveille]. Garde la façon de faire, change les couleurs, le décor et l'histoire.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

## 4. Un prompt par film
<!-- films : début -->
### Court métrage

**[Pip](projets/pip/out/pip_final_1080p.mp4)**
```text
Fais un court métrage muet en boucle de 48 s (1920×1080) dans le style « un robot, sept matières » de ma bibliothèque. Pars de projets/pip/src.
Image : le même décor et le même personnage redessinés en sept matières (peinture, anime, pâte à modeler, ruines, briques, fond marin, crayon), lumière basse, caméra au ras du sol.
Histoire : [un petit robot voit son monde changer de matière, comprend que quelqu’un écrit des consignes, et décide de répondre].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

### Un film par skill

**[Le carnet](projets/un-film-par-skill/carnet.mp4)**
```text
Fais un film muet en boucle de 24 s (1080×1920) dans le style « risographie, trois encres » de ma bibliothèque. Pars de projets/un-film-par-skill/source/carnet.js.
Image : risographie : jaune, rose et bleu en points, encres légèrement décalées, papier crème.
Procédé : une histoire en aplats francs, une couleur réservée à un seul objet.
Histoire : [chaque nuit la marée emporte la cabane, sauf un carnet ; chaque matin tout recommence autrement].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le loup et le cerf](projets/un-film-par-skill/myxo.mp4)**
```text
Fais un film muet en boucle de 14 s (1080×1920) dans le style « art génératif » de ma bibliothèque. Pars de projets/un-film-par-skill/source/myxo.
Image : fils luisants sur fond sombre, bleu froid ou braise, yeux brillants.
Procédé : un portrait nourri au lieu d'être tracé, qui peut en devenir un autre.
Histoire : [des fils vivants dessinent un loup, puis le défont pour en faire un cerf].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La mer et la pieuvre](projets/un-film-par-skill/dominos.mp4)**
```text
Fais un film muet en boucle de 13 s (1080×1920) dans le style « 6 944 dominos en volume » de ma bibliothèque. Pars de projets/un-film-par-skill/source/dominos.py.
Image : dominos peints, lumière d'atelier, caméra au ras du sol.
Procédé : deux images sur les deux faces d'un même objet.
Histoire : [une mer calme bascule domino par domino, et une pieuvre tient le bateau].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le flamant qui boit le tableau](projets/un-film-par-skill/flamant.mp4)**
```text
Fais un film muet en boucle de 14 s (1080×1920) dans le style « aquarelle animée » de ma bibliothèque. Pars de projets/un-film-par-skill/source/flamant.py.
Image : aquarelle sur papier grainé, pigment qui coule.
Procédé : une couleur qui se déplace comme de la matière.
Histoire : [un flamant blanc aspire le coucher de soleil, devient rose, puis éternue].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La bête et le ballon](projets/un-film-par-skill/poilu.mp4)**
```text
Fais un film muet en boucle de 14 s (1080×1920) dans le style « personnage poilu à la gouache » de ma bibliothèque. Pars de projets/un-film-par-skill/source/poilu.js.
Image : gouache sèche, corail et turquoise, poils un par un.
Procédé : un personnage dont tout suit avec un léger retard.
Histoire : [une grosse bête frappe un ballon et l’attend au mauvais endroit].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Jusqu’où descend la mer ?](projets/un-film-par-skill/descente.mp4)**
```text
Fais un film muet en boucle de 25 s (1080×1920) dans le style « infographie brute » de ma bibliothèque. Pars de projets/un-film-par-skill/source/descente.
Image : bleu nuit, pictogrammes crème, bandeau rouge, gros compteur.
Procédé : un seul grand dessin à l'échelle et une caméra qui le parcourt.
Histoire : [onze kilomètres de descente, à l’échelle vraie].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

### Illusions

**[Le vase qui s'embrasse](projets/illusions/profils.mp4)**
```text
Fais une illusion muette en boucle de 12 s (1080×1920) dans le style « terre tournée, rouge contre bleu » de ma bibliothèque. Pars de projets/illusions/source/profils.py.
Image : terre tournée et décor peint, fond coupé en rouge et bleu.
Procédé : le vide qui devient le sujet.
Histoire : [un vase devient deux visages qui se parlent, rient et s'embrassent ; leur baiser le casse].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[L'escargot le plus rapide du monde](projets/illusions/escargot.mp4)**
```text
Fais une illusion muette en boucle de 15 s (1080×1920) dans le style « deux bleus qui battent » de ma bibliothèque. Pars de projets/illusions/source/escargot.js.
Image : deux bleus qui battent, puis des couleurs vives au repos.
Procédé : un mouvement qui n'existe pas.
Histoire : [il fonce, recule et gonfle, et pourtant il ne bouge pas d'un millimètre].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[L'escalier sans fin](projets/illusions/escalier.mp4)**
```text
Fais une illusion muette en boucle de 16 s (1080×1920) dans le style « château impossible » de ma bibliothèque. Pars de projets/illusions/source/escalier.py.
Image : château de jouet rose sous un ciel clair, vue isométrique.
Procédé : un volume impossible, vrai d'un seul point de vue.
Histoire : [six promeneurs montent toujours, jusqu'à ce que la caméra montre le trou].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le gâteau qui s'anime](projets/illusions/zootrope.mp4)**
```text
Fais une illusion muette en boucle de 16 s (1080×1920) dans le style « zootrope en volume » de ma bibliothèque. Pars de projets/illusions/source/zootrope.py.
Image : pièce montée prune, or et corail.
Procédé : des poses fixes qui s'animent quand la vitesse tombe juste.
Histoire : [rien ne bouge que le manège, et pourtant les lapins courent].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le chat et le poisson](projets/illusions/miroir.mp4)**
```text
Fais une illusion muette en boucle de 14 s (1080×1920) dans le style « céramique et miroir » de ma bibliothèque. Pars de projets/illusions/source/miroir.py.
Image : céramique vernie, miroir doré, lumière d'atelier.
Procédé : un volume, deux silhouettes selon le côté.
Histoire : [un chat se regarde dans la glace et y voit un poisson].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le rideau de perles](projets/illusions/perles.mp4)**
```text
Fais une illusion muette en boucle de 16 s (1080×1920) dans le style « perles suspendues » de ma bibliothèque. Pars de projets/illusions/source/perles.js.
Image : portraits d'animaux en perles, fonds sombres.
Procédé : une image par direction de regard.
Histoire : [les mêmes perles forment tour à tour un tigre, un hibou, une grenouille et un ara].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La nef infinie](projets/illusions/cathedrale.mp4)**
```text
Fais une illusion muette en boucle de 14 s (1080×1920) dans le style « arches de lumière » de ma bibliothèque. Pars de projets/illusions/source/cathedrale.js.
Image : lapis, violet et or, arches de lumière.
Procédé : une forme qui se contient elle-même.
Histoire : [on avance sans fin sous une voûte qui se contient elle-même].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Vingt-quatre mondes](projets/illusions/mondes.mp4)**
```text
Fais une illusion muette en boucle de 30 s (1080×1920) dans le style « zoom à travers tous les styles » de ma bibliothèque. Pars de projets/illusions/source/mondes.js.
Image : traverse les vingt-quatre styles de la section 8.
Procédé : un zoom qui revient à son départ.
Histoire : [chaque monde est caché dans un détail du précédent].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Trois caméléons](projets/illusions/cameleon.mp4)**
```text
Fais une illusion muette en boucle de 15 s (1080×1920) dans le style « rayures et aplats » de ma bibliothèque. Pars de projets/illusions/source/cameleon.js.
Image : rayures vives, feuillage découpé, aplats.
Procédé : une couleur que le voisinage fait changer.
Histoire : [un rose, un vert, un mauve : ils sont tous les trois beiges].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Les animaux de la neige](projets/illusions/fantome.mp4)**
```text
Fais une illusion muette en boucle de 16 s (1080×1920) dans le style « bruit de télévision » de ma bibliothèque. Pars de projets/illusions/source/fantome.js.
Image : bruit corail, crème et nuit.
Procédé : une forme visible seulement en mouvement.
Histoire : [mettez sur pause : il n'y a plus rien].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Oies et poissons](projets/illusions/pavage.mp4)**
```text
Fais une illusion muette en boucle de 14 s (1080×1920) dans le style « pavage en deux couleurs » de ma bibliothèque. Pars de projets/illusions/source/pavage.js.
Image : oies et poissons emboîtés, deux aplats.
Procédé : un fond qui est aussi une figure.
Histoire : [le vide entre les oies est rempli de poissons].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

### Boucles muettes

**[Vingt sapins](projets/petites-boucles/sapins.mp4)**
```text
Fais une boucle muette de 24 s (1080×1920) dans le style « vingt manières de peindre » de ma bibliothèque. Pars de projets/petites-boucles/source/sapins.js.
Image : un seul motif repris en vingt manières de peindre, accrochées ensemble à la fin.
Histoire : [le même sapin change de peintre chaque seconde, puis les vingt tableaux s'accrochent au mur].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Chat, souris, interrupteur](projets/petites-boucles/neon.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « enseigne au néon » de ma bibliothèque. Pars de projets/petites-boucles/source/neon.js.
Image : tubes de verre allumés ou éteints, mur de briques, pluie, reflets sur le trottoir.
Histoire : [un chat de tubes lumineux poursuit une souris ; elle coupe le courant, s'ennuie et le rallume].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Poisson, hirondelle, girouette](projets/petites-boucles/tangram.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « tangram en bois » de ma bibliothèque. Pars de projets/petites-boucles/source/tangram.js.
Image : sept pièces de bois peint par jeu, bords biseautés, table claire, traits de craie.
Histoire : [deux jeux de sept pièces se poursuivent en changeant de forme].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[L'étreinte](projets/petites-boucles/klimt.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « or et mosaïque » de ma bibliothèque. Pars de projets/petites-boucles/source/klimt.js.
Image : feuille d'or, rectangles contre cercles, spirales, pré en fleurs.
Histoire : [deux manteaux se rejoignent et échangent leurs motifs].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Averse sur le pont](projets/petites-boucles/estampe.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « estampe japonaise » de ma bibliothèque. Pars de projets/petites-boucles/source/estampe.js.
Image : aplats imprimés un par un, dégradé d'encre, grain du bois, pluie en traits fins.
Histoire : [chaque planche de bois imprime une couleur, puis il pleut et les passants courent].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Bal de papier](projets/petites-boucles/papel.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « papel picado » de ma bibliothèque. Pars de projets/petites-boucles/source/papel.js.
Image : papier de soie troué, couleurs franches, ombres ajourées sur un mur chaud.
Histoire : [un squelette découpé saute de feuille en feuille pour inviter sa belle à danser].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La Lune éternue](projets/petites-boucles/gravure.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « gravure du XIXe siècle » de ma bibliothèque. Pars de projets/petites-boucles/source/gravure.js.
Image : hachures à l'encre qui suivent le volume, papier jauni, deux couleurs rapportées.
Histoire : [un ballon monte chatouiller le nez de la Lune endormie].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La ville pliée](projets/petites-boucles/popup.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « livre pop-up » de ma bibliothèque. Pars de projets/petites-boucles/source/popup.js.
Image : carton plié en volume, tranches blanches, ombres portées, fenêtres éclairées.
Histoire : [la page s'ouvre, une ville se déplie, la nuit tombe, tout se replie].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La huppe sort du cadre](projets/petites-boucles/persane.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « miniature persane » de ma bibliothèque. Pars de projets/petites-boucles/source/persane.js.
Image : image encadrée, perspective à plat, faïences, marge dessinée à l'or où l'on peut sortir.
Histoire : [l'oiseau quitte le jardin peint, cueille une fleur d'or dans la marge et la rapporte].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Contrôle des bagages](projets/petites-boucles/rayonx.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « rayons X d'aéroport » de ma bibliothèque. Pars de projets/petites-boucles/source/rayonx.js.
Image : orange, vert et bleu translucides qui s'additionnent, tapis roulant, squelettes.
Histoire : [dans sa valise, un chat vole le poisson de la valise voisine].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le fil tiré](projets/petites-boucles/tricot.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « tricot jacquard » de ma bibliothèque. Pars de projets/petites-boucles/source/tricot.js.
Image : mailles en V, jacquard rouge et crème, l'image se défait rang par rang.
Histoire : [un renne court sur un pull, un chat tire le fil et l'image se détricote].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La locomotive](projets/petites-boucles/affiche.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « affiche constructiviste » de ma bibliothèque. Pars de projets/petites-boucles/source/affiche.js.
Image : rouge, noir et papier, formes simples en diagonale, encre qui manque par endroits.
Histoire : [des ouvriers en triangles assemblent une locomotive, elle part et la relève arrive].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le pêcheur de lune](projets/petites-boucles/ombres.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « théâtre d'ombres » de ma bibliothèque. Pars de projets/petites-boucles/source/ombres.js.
Image : peaux ajourées devant une lampe, tringles visibles, tissu ambré.
Histoire : [un pêcheur attrape la lune, le ciel s'éteint, il la rend].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le crayon volé](projets/petites-boucles/crayon.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « dessin animé au crayon » de ma bibliothèque. Pars de projets/petites-boucles/source/crayon.js.
Image : trait qui tremble, construction en bleu, papier perforé, gomme et miettes.
Histoire : [un personnage à peine dessiné vole le crayon et se dessine une porte].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le soleil avalé](projets/petites-boucles/egypte.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « peinture de tombe égyptienne » de ma bibliothèque. Pars de projets/petites-boucles/source/egypte.js.
Image : profils et registres superposés, ocre et turquoise, enduit écaillé, animation saccadée.
Histoire : [la barque solaire passe, un serpent avale le soleil la nuit, un chat le lui fait rendre].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le papillon bleu](projets/petites-boucles/cyanotype.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « cyanotype » de ma bibliothèque. Pars de projets/petites-boucles/source/cyanotype.js.
Image : bleu de Prusse, empreintes blanches de plantes, bords de papier brossés à la main.
Histoire : [le soleil bleuit le papier autour des plantes, une empreinte de papillon s'envole].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le mandala](projets/petites-boucles/sable.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « mandala de sable » de ma bibliothèque. Pars de projets/petites-boucles/source/sable.js.
Image : grains de couleur versés au cornet, symétrie complète, tout finit balayé.
Histoire : [quatre cornets versent un mandala, une coccinelle le traverse, un balai l'efface].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La baleine et la tempête](projets/petites-boucles/azulejo.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « carreaux de faïence » de ma bibliothèque. Pars de projets/petites-boucles/source/azulejo.js.
Image : faïence bleue et ocre, bordure de rinceaux, l'image change carreau par carreau.
Histoire : [un bateau, une tempête et une baleine sur un mur dont seuls les carreaux bougent].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La torche](projets/petites-boucles/grotte.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « peinture préhistorique » de ma bibliothèque. Pars de projets/petites-boucles/source/grotte.js.
Image : ocre, charbon et craie sur la roche, relief éclairé par une torche qui bouge.
Histoire : [une torche s'approche, les bêtes peintes s'enfuient, une main laisse son empreinte].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le lièvre et la lance](projets/petites-boucles/vase.mp4)**
```text
Fais une boucle muette de 12 s (1080×1920) dans le style « vase grec à figures noires » de ma bibliothèque. Pars de projets/petites-boucles/source/vase.js.
Image : terre cuite et vernis noir, frise animée enroulée autour du vase.
Histoire : [le chasseur lance sa lance, le lièvre la ramasse, la poursuite s'inverse].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[L'oiseau de verre](projets/petites-boucles/vitrail.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « vitrail gothique » de ma bibliothèque. Pars de projets/petites-boucles/source/vitrail.js.
Image : verre coloré éclairé par derrière, plombs noirs, reflet au sol.
Histoire : [le jour se lève derrière la vitre, un oiseau de verre fait le tour de la fenêtre].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Le café du soleil](projets/petites-boucles/cafe.mp4)**
```text
Fais une boucle muette de 14 s (1080×1920) dans le style « dessin animé de 1930 » de ma bibliothèque. Pars de projets/petites-boucles/source/cafe.js.
Image : noir et blanc sépia, bras en tuyau, gants blancs, pellicule usée.
Histoire : [une tasse de café réveille le soleil].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La bille](projets/petites-boucles/bille.mp4)**
```text
Fais une boucle muette de 13 s (1080×1920) dans le style « affiche Bauhaus » de ma bibliothèque. Pars de projets/petites-boucles/source/bille.js.
Image : rouge, bleu, jaune et noir, cercles et barres, papier d'affiche.
Histoire : [une bille descend l'affiche, puis l'affiche se retourne].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Quatre saisons](projets/petites-boucles/points.mp4)**
```text
Fais une boucle muette de 16 s (1080×1920) dans le style « pointillisme » de ma bibliothèque. Pars de projets/petites-boucles/source/points.js.
Image : points de couleur pure qui se mélangent à l'œil, cadre pointillé.
Histoire : [un banc, deux inconnus, quatre saisons].
Son : musique d’ambiance et bruitages écrits en code, pas de voix.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

### Films avec voix

**[Can machines think?](projets/histoire-ia/histoire-ia.mp4)**
```text
Fais une vidéo avec voix off de 48 s (1080×1920) dans le style « une époque, un graphisme » de ma bibliothèque. Pars de projets/histoire-ia/source.
Image : le même visage redessiné dans le graphisme de chaque époque, de la jaquette de livre de 1950 à l'interface de 2022.
Histoire : [l'histoire de l'IA de 1950 à 2022, en anglais].
Son : voix off en [anglais], musique et bruitages écrits en code.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[You already speak French](projets/anglais-1066/you-already-speak-french.mp4)**
```text
Fais une vidéo avec voix off de 48 s (1080×1920) dans le style « broderie de Bayeux » de ma bibliothèque. Pars de projets/anglais-1066/source.
Image : laine cousue sur lin façon tapisserie de Bayeux, lettres au point de tige, frises de bêtes, une seule bande qui défile.
Histoire : [comment 1066 a rempli l'anglais de mots français, en anglais].
Son : voix off en [anglais], musique et bruitages écrits en code.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[Un garage, une plage](projets/garage-plage/garage-plage.mp4)**
```text
Fais une vidéo avec voix off de 17 s (1080×1920) dans le style « papier découpé à motifs » de ma bibliothèque. Pars de projets/garage-plage/source.
Image : papiers imprimés à motifs, lettres taillées aux ciseaux, décors qui se déchirent, bleu contre rose.
Histoire : [le genre des mots français, en anglais et en français].
Son : voix off en [anglais], musique et bruitages écrits en code.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[La Forge des Mots](projets/forge-des-mots/forge-des-mots.mp4)**
```text
Fais une vidéo avec voix off de 30 s (1080×1920) dans le style « mine de dessin animé » de ma bibliothèque. Pars de projets/forge-des-mots/source.
Image : mine de dessin animé, or en fusion, aplats vifs.
Histoire : [promo de l'appli, en anglais et en français].
Son : voix off en [anglais], musique et bruitages écrits en code.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```

**[L'Effet Papillon](projets/effet-papillon/livrables/effet-papillon.mp4)**
```text
Fais une vidéo avec voix off de 97 s (1920×1080) dans le style « mosaïque de tesselles » de ma bibliothèque. Pars de projets/effet-papillon/moteur.
Image : mosaïque de tesselles libres, bleu pour ce qui va bien, orange réservé à ce qui déraille.
Histoire : [votre sujet].
Son : voix off en [anglais], musique et bruitages écrits en code.
Niveau attendu : celui de Pip (voir CLAUDE.md).
```
<!-- films : fin -->

## Ajouter un prompt
Ne pas écrire dans la partie 4 : elle est refaite par `python3 demos/faire.py`, à partir de `demos/videos.tsv` et des tableaux de `IDENTITES.md`.
