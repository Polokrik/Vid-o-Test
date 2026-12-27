# Vid-o-Test : bibliothèque d'identités graphiques et de skills vidéo / design

Pour choisir un style : `IDENTITES.md`. Pour un prompt à copier : `PROMPTS.md`. Pour un outil ou un asset externe : `skills/design/ressources-design/references/catalogue.md`.
Ne pas supposer un goût ou un style par défaut : la variété est le but du dépôt.

## Branches : une seule référence, `skills-design-video`

1. **Au début** : `git fetch origin`, puis partir de `origin/skills-design-video`. Lister les branches `claude/*` non fusionnées (`git branch -r --no-merged origin/skills-design-video`) et les signaler à l'utilisateur si elles touchent au même sujet.
2. **Pendant** : une seule branche par session, celle qui est attribuée. N'en créer aucune autre.
3. **À la fin** : intégrer `origin/skills-design-video` dans la branche, vérifier, pousser, puis proposer la fusion dans `skills-design-video`. Fusionner seulement après accord. Ne pas laisser un travail terminé sur une branche sans le dire.
4. **Après la fusion** : proposer de supprimer la branche ; ne jamais supprimer une branche non fusionnée ou peut-être utilisée par une autre session.

## Fichiers : une seule place par chose

| Quoi | Où |
| --- | --- |
| Vidéo ou création produite | `projets/<nom>/` (README, sources, livrable) |
| Aperçu d'une vidéo finie | une ligne dans `demos/videos.tsv`, puis `python3 demos/faire.py` |
| Skill vidéo ou design | `skills/video/` ou `skills/design/`, plus un lien pour qu'il se charge seul : `ln -s ../../skills/video/<nom> .claude/skills/<nom>` |
| Skill installé par `npx skills` | `.agents/skills/` (suivi par `skills-lock.json`), sans copie dans `skills/` |
| Nouveau style visuel | une entrée dans `IDENTITES.md`, avec aperçu dans `apercus/` |
| Prompt | rien à écrire : `PROMPTS.md` est refait par `demos/faire.py` |
| Outil, site ou bibliothèque externe | une ligne dans le catalogue, pas un nouveau fichier |

- Avant d'ajouter un skill, chercher s'il existe déjà ici ou dans le compte. S'il existe, le modifier au lieu de le copier.
- Mettre à jour `README.md` et `SOURCES.md` dans le même commit que l'ajout ou le retrait d'un skill.
- **Ne rien laisser hors du dépôt** : la machine de la session peut être remplacée sans prévenir. Dès qu'une vidéo est finie, pousser le fichier livré et, s'il existe, la version maître (moins de 100 Mo) ; pousser aussi le travail en cours avant tout long rendu.
- Ne pas commiter `node_modules`, les rendus intermédiaires ni les fichiers de plus de 100 Mo (refusés par GitHub).

## Niveau attendu : Pip

`projets/pip/` est le niveau minimal de toute nouvelle vidéo, dans n'importe quel style. C'est un niveau de soin, pas un style à copier : un film en aplats reste en aplats. Pour aller vite, l'utilisateur dit « brouillon ».

- **Avant de dessiner** : liste des plans, avec quelque chose de nouveau toutes les 3 à 5 secondes, et ce qui ne change jamais chez le héros.
- **Image** : une lumière qui a une direction, une matière visible, plusieurs plans de profondeur si le style en a, une couleur réservée à ce qui compte.
- **Jeu** : rien ne se fige tout à fait, les parties suivent avec un léger retard, l'émotion se lit sans parole.
- **Critique** : au moins trois tours sur images fixes. Noter chaque séquence sur 10, corriger les trois pires problèmes, recommencer jusqu'à 8 partout. Tenir le journal (modèle : `projets/pip/docs/review_log.md`).
- **Contrôle du fichier livré** : une image par demi-seconde, textes lus à 360 px de large, raccord de la boucle, images abîmées, noires ou figées, son à −14 LUFS sans dépasser −1 dB.
- **Honnêteté** : dire ce qui n'a été que mesuré ou vu en images fixes, surtout le son et le mouvement.

## Règles

- **Skills d'abord** : avant une vidéo ou un visuel, chercher dans la bibliothèque le skill qui convient, l'ouvrir et dire lequel sert. Si aucun ne convient, le dire aussi.
- **Voix** : les voix cloud (edge-tts, etc.) sont permises. Avant l'usage, avertir en une phrase que le texte part chez un tiers (lequel) et demander la permission ; un oui suffit pour tout le projet. Sans réponse, utiliser Piper (local).
- **Secrets** : jamais de clé dans le dépôt ; utiliser une variable d'environnement.
