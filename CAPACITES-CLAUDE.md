# Mode d'emploi : utiliser Claude comme exécutant vidéo et design

Document destiné à un **outil ou agent client** qui doit piloter Claude (Claude Code) pour produire des vidéos animées et des visuels. Il décrit ce que Claude exécute, ce qu'il lui faut en entrée, ce qu'il rend, et comment le briefer. Source : les `SKILL.md` du dépôt `Vid-o-Test` (`skills/video/`, `skills/design/`).

---

## 1. Ce que Claude fait réellement (et ne fait pas)

- Claude **n'a pas de modèle de génération vidéo**. Il écrit du **code** (HTML/CSS/JS, canvas, GSAP, React) qui dessine chaque image comme une fonction du temps. Un Chrome sans interface capture les images, `ffmpeg` assemble le MP4.
- Conséquence : tout est **corrigeable à la ligne près** (un mot, un chiffre, un timing) sans tout régénérer, et reproductible.
- Il ne « regarde » pas une vidéo en continu : il lit des **images fixes** (captures, planches contact) et du **texte** (transcription). Il **ne peut pas écouter** le son : le contrôle audio se fait par retranscription et mesures.
- Photoréalisme, vrais visages, rushes, musique « studio » : hors de portée du code seul. Il faut alors des assets fournis par le client ou un générateur externe validé.

## 2. Ce qu'il faut lui fournir (brief minimal)

| Élément | Pourquoi |
| --- | --- |
| Sujet et URL ou documents source | « Rien d'inventé » : textes, chiffres, services, contacts viennent de la source. |
| Appel à l'action | Rendez-vous, achat, contact… Détermine la fin de la vidéo. |
| Durée (30–60 s par défaut), format (16:9 par défaut, 9:16 = mise en page à refaire), langue | Fixe le script et la mise en page. |
| Charte : logo (fichier réel), couleurs, polices | Le logo est utilisé tel quel, jamais redessiné. |
| Voix : synthèse locale, enregistrement fourni, ou service validé | Voir §6 (confidentialité). |
| Un référent qui valide script et storyboard | Points de validation obligatoires (§4). |

Claude ne pose que les questions qui changent le résultat ; pour le reste il choisit un défaut et **le dit**.

## 3. Les skills vidéo : lequel pour quelle demande

| Demande | Skill | Sortie |
| --- | --- | --- |
| « Vidéo promo/présentation à partir de cette URL », 30–60 s, voix off, musique, sous-titres | `video-depuis-un-site` | MP4 (partage + master), pistes voix et musique séparées, sous-titres SRT/VTT, page HTML autonome |
| Film de lancement, explainer, animation calée sur la voix, retouches « je pointe l'image, tu changes » | `huashu-motion` (outil `om`) | MP4/MOV/GIF/WebM, GIF de partage |
| Explainer avec grammaire d'animation imposée, ou style d'artiste/époque | `huashu-art-motion` | Vidéo + contrôles qualité |
| Court-métrage « studio » complet (stratégie, écriture, voix, direction artistique, montage, relecture) | `take-one` | Film rendu depuis le code, avec relecteur indépendant |
| Copier une animation existante (site, GIF, Lottie, vidéo) dans le code du client, vérifiée image par image | `reanimate` | Code dans le projet + preuves chiffrées et planches côte à côte |
| Donner vie à des illustrations, mascottes, icônes (React Native, SwiftUI, web) | `rossark-motion-skill` | Code d'animation + gabarits |
| Style data-journalisme (fond sombre grainé, pictogrammes, canevas infini + caméra) | `infographie-brute` (s'appuie sur `huashu-motion`) | Kit CSS/JS + film |
| Choisir le style visuel et le héros | `video-styles-et-heros` | Style + mascotte sans lookalike du logo Claude |
| Écrire, générer, minuter la voix off | `video-voix-off` | `voice.wav` + `voice.json` (temps de chaque mot) |
| Sous-titres multilingues, pistes séparées | `video-sous-titres` | SRT, VTT, MP4 avec pistes |
| Contrôle qualité avant livraison | `video-controles-qualite` | Rapport `review.mjs` + compte rendu honnête |
| Analyser une vidéo de référence | `video-lecteur-de-references` | Planches contact, coupes, transcription, `reference.md` |
| Choisir un moteur (HTML, Remotion, Blender…) | `video-panorama-outils` | Recommandation avec licences et limites |
| Assets d'image en local (expérimental, **non testé**) | `video-assets-comfyui` | Images fixes à intégrer |

Appel : `/nom-du-skill` suivi de la demande, ou nommer le skill dans la phrase. Sans nom, Claude choisit d'après les descriptions et peut se tromper quand plusieurs skills se recouvrent : **nommez le skill**.

## 4. Chaîne de production type (`video-depuis-un-site`)

1. **Cadrage** : URL, appel à l'action, durée, format, langue, voix. Une phrase : « le client est X ; le spectateur doit vouloir Y ».
2. **Lecture de la source** : textes exacts, identité, ton, contacts ; capture de l'accueil.
3. **Marque, concept, héros** : concept en une phrase et une image, héros adapté au sujet.
4. **Script parlé** (`voice/script.json`) : ≤ 3,5 mots/s, nombres et sigles épelés. **Validation humaine du script et du storyboard.**
5. **Voix** : une prise par ligne, puis mesure du temps de chaque mot. La voix est l'horloge : toute l'image se cale sur les mots, donc changer le texte déplace automatiquement le montage.
6. **Construction scène par scène**, en regardant des images après chaque scène.
7. **Musique et bruitages** générés en code, calés sur la voix.
8. **Rendu et revue** : `review.mjs` doit passer (coupes, densité de voix, loudness, texte coupé, plans figés), puis images vues à taille réelle.
9. **Livraison** : dossier `livraison/` (MP4, pistes, sous-titres, page HTML).

Durée de rendu indicative : ~1,5 min pour 50 s en 1080p.

## 5. Mode interactif `huashu-motion` (retouches par pointage)

Claude lance une prévisualisation locale (`om studio`), l'utilisateur **commente une image à un instant précis**, Claude reçoit le commentaire avec l'élément visé et l'instant, modifie **uniquement cet endroit**, puis répond (`om done`). Chaque version est conservée (`om undo`). Commandes clés : `om grab` (matériaux réels du produit), `om new`, `om check`, `om still`, `om voice`, `om sound`, `om render`, `om qa`, `om share`.

Particularités à connaître :
- Un film de plus de 4 s se termine par une **mention « Made with huashu-motion »** pendant 1,2 s. Pour un livrable client, il faut la désactiver (`data-om-signature="off"` sur la racine) ; à demander explicitement.
- Le skill utilise le **Chrome installé** sur la machine et un serveur local `127.0.0.1`.
- Il lit un fichier d'expérience local (`~/.huashu-motion/experience.md`) et tente un contrôle de version via `git ls-remote` : **appel réseau sortant** à désactiver si l'environnement est fermé (`.last-update-check` à `off`).

## 6. Règles non négociables (reprises des skills)

1. Aucun héros qui ressemble au logo Claude (étoile/astérisque orange à rayons).
2. **Rien d'inventé** : toute phrase ajoutée est signalée ; pas d'allégation de santé ou de résultat, pas de tarif inventé.
3. Aucun secret ni clé d'API utilisé sans désignation explicite ; ne jamais réutiliser le `.env` d'un autre projet.
4. **Rien ne part vers l'extérieur** (envoi, publication, upload) sans accord explicite : on livre des fichiers.
5. « Fini » = contrôles chiffrés passés **et** images regardées ; ce qui n'est pas vérifié (le son) est dit.
6. Si un retour client est attendu, Claude **n'avance pas** sur le contenu.
7. Aucun clonage de voix sans l'accord de la personne.

### Confidentialité : où la donnée peut sortir

| Étape | Risque | Alternative |
| --- | --- | --- |
| Voix par défaut `edge-tts` | **Le texte est envoyé aux serveurs Microsoft** | Enregistrement fourni, service validé, ou voix locale (Piper/Kokoro : non testé) |
| Voice Studio (serveur MCP `voicestudio`) | Dépend de l'hébergement du serveur ; **absent de la session actuelle**, a déjà refusé la connexion | À vérifier chez le client avant de le compter |
| Installation (`setup.mjs`) | npm, Chromium (~120 Mo), pip, modèle whisper (~480 Mo) : réseau requis | Prévoir un miroir ou une installation préalable |
| Lecture d'un site / d'une référence | Requêtes sortantes | Fournir les documents en local |
| Transcription (`faster-whisper`) | Local une fois le modèle téléchargé | OK |

Un skill est du code exécuté avec les droits de l'utilisateur : le relire avant installation.

## 7. Skills design (si l'outil client doit aussi produire des visuels)

| Skill | Usage | Sortie |
| --- | --- | --- |
| `design-deslopifier` | Revoir/redessiner une interface, des slides ou des visuels « génériques IA » : diagnostiquer, retirer avant d'ajouter, un seul système visuel, puis rendre et revoir | Code/visuels corrigés + captures de contrôle |
| `frontend-design` | Direction visuelle d'une interface : typographie, palette, choix non génériques | Code d'interface |
| `theme-factory` | Appliquer un thème (10 prédéfinis ou généré) à slides, documents, pages HTML | Artefact thématisé |
| `canvas-design` | Affiches et visuels statiques à partir d'une « philosophie de design » | PNG ou PDF |
| `web-artifacts-builder` | Pages HTML complexes (React, Tailwind, shadcn/ui) en un seul fichier | HTML autonome |
| `algorithmic-art` | Art génératif p5.js, aléa « seedé », paramètres interactifs | `.md`, `.html`, `.js` |
| `paint` | Image façon aquarelle écrite en code (sans modèle d'image) | Image |
| `slack-gif-creator` | GIF animés optimisés pour Slack | GIF |
| Plugin `design` : `design-critique`, `design-handoff`, `design-system`, `accessibility-review`, `ux-copy`, `user-research`, `research-synthesis` | Critique, spécifications de handoff, système de design, revue d'accessibilité, textes d'interface, recherche utilisateur | Documents |

## 8. Gabarit de brief à envoyer à Claude

```text
Skill : /video-depuis-un-site
Sujet : [client + offre en une phrase]
Source : [URL ou dossier local des documents]
Spectateur : doit vouloir [action]
Durée : 45 s · Format : 16:9 · Langue : fr
Charte : logo [fichier], couleurs [hex], police [nom]
Voix : [enregistrement fourni / service validé] — pas de service externe non listé
Contraintes : données confidentielles, aucun envoi hors de la machine, signature « Made with huashu-motion » désactivée
Validation : me présenter le script et le storyboard avant de construire
Livrables : MP4 partage + master, pistes voix/musique, SRT fr, compte rendu des contrôles
```

## 9. Limites connues (honnêtes)

- `video-assets-comfyui` : plan **non exécuté**.
- Voix hors ligne (Piper/Kokoro) : **non testée**.
- Doublage dans une autre langue : les repères calés sur les mots français ne suivent pas (limite connue de `video-sous-titres`).
- Format 9:16 : mise en page à refaire, pas une simple conversion.
- Les skills `video-*` et `design-deslopifier` sont des copies datées de plugins d'un compte personnel ; origines et licences dans `SOURCES.md`, à valider avant usage commercial chez le client.
- `video-panorama-outils` : faits vérifiés en octobre 2026 ; les dépôts cités évoluent vite.

---

# Annexes (pour une IA qui lit ce document via un RAG)

## A. Lecture du document par une IA qui ne peut pas exécuter

Si vous êtes un assistant de type recherche documentaire (sans accès shell, Chrome, ffmpeg) : **vous ne produisez pas la vidéo**. Votre rôle est de transformer la demande de l'utilisateur en **brief complet** pour l'exécutant (Claude Code), en suivant le gabarit du §8. Un brief est complet quand il contient : le skill nommé, la source exacte (documents de l'outil décrit), le spectateur visé et l'action attendue, la durée, le format, la langue, le style (§B), la voix (§6), les validations demandées. Ne rien inventer sur l'outil décrit : si une information manque dans la source, la lister comme **question à poser**, pas comme fait.

Si vous êtes un agent qui exécute (accès shell + Chrome + ffmpeg + Node) : lisez le `SKILL.md` du skill nommé dans le dépôt avant de commencer, et suivez-le à la lettre, y compris les points de validation humaine.

## B. Catalogue des styles visuels (moteur `video-depuis-un-site`)

Un style est un **plug-in** : un dossier `styles/<nom>/` (`STYLE.md`, `kit.js`, `demo/`). Une vidéo = un seul style.

| Style | Rendu | Convient à |
| --- | --- | --- |
| `cut-paper` (papier découpé, stop-motion) | Papier déchiré, ombres douces, grain, crayon, mondes pleins avec personnage ; mouvement sur 2 images (12 dessins/s) = signature stop-motion | Bien-être, artisans, services, pédagogie douce |
| `crosshatch` | Encre qui « bout », hachures, papier chaud | Bureau, tech, récits d'intérieur |
| `riso` | Trois encres, trames de points, décalage d'impression | Culture, événements, jeunesse |
| `sketchbook` | Graphite + une couleur, écriture à la main, page de carnet | Idées, coaching, startups |
| `math` | Scène noire, axes, une couleur par variable | Sciences, finance pédagogique |
| `pixel` | Basse définition, police bitmap | Jeux, tech rétro |
| `isometric` | Lignes isométriques fines, une couleur d'accent | **Produits, logiciels, process** |
| `custom` | Mesuré à partir de vos références | Tout |

Autres styles (via `infographie-brute`) : data-journalisme, fond sombre grainé, pictogrammes crème, canevas infini + caméra.

Pistes de styles **non construites**, à tester sur 3 images avant de s'engager : aquarelle, linogravure, vitrail, cyanotype/plan d'architecte, demi-teintes de BD, feutrine/pâte à modeler, théâtre d'ombres.

Voir les vignettes réelles : `node tools/gallery.mjs gallery.png` (~3 s). Choisir le style avec l'utilisateur ou d'après la charte. Les démos du moteur contiennent une mascotte orange et du texte « Claude Code » : ne pas les reprendre telles quelles.

### Grammaires d'explainer (`huashu-motion` / `huashu-art-motion`), alternative aux styles

Huit gabarits « un film entier depuis une spec JSON » ; on les modifie par variables et repères plutôt que par du code (`om templates`, `om new <dir> --template <id>`).

| Gabarit | Bon pour | Pas pour |
| --- | --- | --- |
| `keynote-ui` | **Lancement ou fonctionnalité de produit**, spécifications, capture d'écran de tutoriel, un chiffre clé | Mécanismes, mauvaises nouvelles |
| `whiteboard` | Raisonnement pas à pas, chaînes de cause, « pourquoi » | Données précises |
| `kurzgesagt` | « Ce qu'il y a dans X » : systèmes, parties, échelle | Personnes réelles, raisonnement pas à pas |
| `vox-collage` | Argument bâti sur de vraies captures, documents | Concepts sans matériau réel |
| `math-3b1b` | Mécanisme qui devient l'étape suivante | Lancements, histoires |
| `finance-chart` | Courbes et chiffres vérifiables | Un chiffre isolé |
| `storytime` | Récit à la première personne | Tutoriels denses |
| `kinetic-type` | Listes, étapes, cartes de chapitre, une phrase à retenir | Longues explications |

Les captures d'écran vont dans `assets/` ; elles sont **ajustées (contain), jamais rognées**. Données fictives : mention « données fictives » sur chaque image ; données réelles : source indiquée.

## C. Cas « expliquer une fonctionnalité d'un outil » (sans site à analyser)

`video-depuis-un-site` part d'une URL. Pour une fonctionnalité d'un outil logiciel, deux voies :

**Voie 1, `huashu-motion` + gabarit `keynote-ui` (recommandée pour un tutoriel d'interface)**
1. Entrée : documentation de la fonctionnalité + **captures d'écran réelles** de l'outil (ou accès à l'outil pour les prendre ; `om grab <dossier|url>` collecte captures, logo, couleurs et polices réels).
2. Claude écrit le script en 4 à 6 phrases : problème → geste dans l'interface → résultat → appel à l'action.
3. Les captures servent de référence ; quand l'interface doit **bouger** (saisie, carte qui s'allume, liste qui défile), Claude la **reconstruit en code** à partir de la capture, avec le vrai texte, les vraies couleurs et icônes, et la compare côte à côte (`om still`). Jamais de cases grises à la place.
4. Continuité du parcours : voir `product-demo-continuity.md`. Les enchaînements de focus entre appareils ne sont **pas** implémentés par le gabarit : à construire à la main.
5. Voix, sons, rendu, `om qa`, puis livraison.

**Voie 2, `video-depuis-un-site`** si la fonctionnalité a une page publique : même chaîne que le §4, avec un style choisi dans le §B.

**Ce que l'IA qui prépare le brief doit fournir à Claude pour ce cas** : nom exact de l'outil et de la fonctionnalité ; le problème de l'utilisateur en une phrase ; les étapes réelles dans l'ordre (clics, libellés exacts des menus) ; les captures numérotées dans cet ordre ; le résultat attendu ; ce qui ne doit **pas** être promis ; la durée ; le public (débutant / avancé).

## D. Ajouter un nouveau style (à partir de captures d'écran ou d'une vidéo)

Procédure du skill `video-styles-et-heros` et de `engine/new-style.md` :

1. Réunir les références : captures, images, pages, vidéo, ou un fichier d'idées graphiques (lu en entier, converti en pistes : palette, matière, trait, mouvement, rythme).
2. Si c'est une vidéo : `video-lecteur-de-references` → `node scripts/contact_sheet.mjs <video> --out <dossier>/ref --transcribe fr` produit des planches (1 image/s), la liste des coupes, la transcription locale et un `reference.md` à compléter (Look, Rythme, Colonne vertébrale, Son, À emprunter / À ne pas copier). Pas d'accès au son ni au mouvement fin : le dire.
3. Mesurer : `tools/measure/refs.mjs` (images) ou `shotlog.py` (vidéo) → palette, épaisseur de trait, texture, mouvement.
4. Dessiner 1 à 2 images équivalentes, les comparer aux références (`tools/compare.mjs`).
5. **Faire valider par l'utilisateur**, puis enregistrer dans `styles/<nom>/` (`STYLE.md`, `kit.js`, démo).
6. Règle de droits : on emprunte des **principes** (matière, rythme, palette), jamais les dessins, les images ou le son d'un tiers. Les références restent locales.

Pour un style « maison » du client à partir de ses captures : fournir 5 à 10 captures représentatives (écrans, supports de com) ; Claude en tire palette, typographie, arrondis, densité, et propose **trois pistes testables en images** avant de construire.

## E. Ce qui n'a pas été vérifié

- Ce document n'a pas été testé dans NotebookLM ni dans Antigravity.
- Les skills ont été lus, **pas exécutés** dans cette session ; seul `reference/sophro/` est documenté comme exemple abouti.
- La création d'un style personnalisé et la voie « keynote-ui » pour une fonctionnalité logicielle sont décrites par les skills mais n'ont pas de pièce de référence dans le dépôt.

---

# Annexe F. Plugin de styles `anidoodle` (32 styles, 2D et 3D)

Plugin ajouté sur le compte (v0.10.2, Apache-2.0, auteur Alex Greenshpun, https://github.com/alexgreensh/anidoodle). Il vit dans `~/.claude/plugins/` du compte, **pas dans ce dépôt** (≈ 59 Mo avec médias, moteur 14 Mo) : le client doit l'installer lui-même (`/plugin install anidoodle@alexgreensh-anidoodle` dans Claude Code ; Codex et Grok sont aussi cités par son README). Appel : `/anidoodle` ou nommer le skill.

## F.1 Ce qu'il produit

Illustrations fixes, boucles et stickers, images qui se dessinent elles-mêmes, films de toute durée, explainers et infographies, vidéos de lancement produit, animations web interactives, art de site, leçons de dessin, personnages cohérents, films de marque, films 3D (three.js). Tout est **dessiné en code**, déterministe (mêmes pixels et même son sur toute machine), rendu par Chrome (Playwright) + ffmpeg. Musique composée en code, bruitages, narration et sous-titres inclus.

Il **complète** les skills du §3 : `video-depuis-un-site` et `huashu-motion` ont des styles propres (§B) ; `anidoodle` apporte 32 « mains » de dessin et des workflows par type de pièce.

## F.2 Démarrage d'un projet : l'entretien (« intake »)

Le skill pose **une question à la fois**, sa recommandation en premier, et remplit chaque trou par un défaut annoncé. Ordre : (1) quoi (still, boucle, film, explainer, lancement produit, interactif…) ; (2) dessiné ou 3D (un seul médium par film) ; (3) **quel style** : il montre la planche des 32 styles et en recommande 2 ou 3 avec une raison ; (4) format (`1x1`, `9x16`, `16x9`, `4x5` ou W×H) ; (5) durée (jamais plafonnée) ; (6) son ; (7) narration. Réponses consignées dans un court brief **avant** de dessiner.

→ **Brief à préparer en amont** : donner d'office sujet, public, style visé (ou « tu choisis »), format, durée, son, narration, pour éviter 7 allers-retours.

Routage selon la demande (extrait de son `SKILL.md`) :

| Besoin | Workflow |
| --- | --- |
| Explainer / infographie / machine qui se démonte pour expliquer une idée | `references/workflows/explainer.md`, `machines.md` |
| **Vidéo de lancement ou démo produit** (captures d'écran bienvenues) | `launch-video.md`, `motion-film.md`, `launch-video-kit.md` ; allégations factuelles : `facts.md` |
| Film aux couleurs d'une marque (logos, polices exacts) | `brand-film.md` |
| Style repris d'une image fournie | `adapt-a-style.md` |
| Narration, sous-titres | `narration.md` |
| Film 3D | `three-d.md` |
| Pièce interactive / art de site | `interactive.md`, `site-art.md` |

## F.3 Catalogue des 32 styles (médium → rendu)

| # | Style (id) | Médium |
| --- | --- | --- |
| 1 | Crayon de cire (`balloon`) | Cire sur papier à grain, hachures en va-et-vient, contour épais repassé |
| 2 | Cyanotype / plan d'architecte (`blueprint`) | Encre blanche au tire-ligne et compas sur bleu de Prusse |
| 3 | Touches rompues (`brokenColour`) | Touches d'huile opaques, couleurs côte à côte mélangées par l'œil |
| 4 | Fusain effacé et redessiné (`charcoalErasure`) | Fusain estompé, gomme mie de pain, redessin sur les résidus |
| 5 | Crayons de couleur (`colouredPencil`) | Cire hachurée en diagonale sur papier crème |
| 6 | Glacis onirique (`dreamGlaze`) | Glacis d'huile très fins, aucun coup de pinceau visible, une seule lumière basse |
| 7 | Broderie main (`embroidery`) | Fil mouliné sur lin, cerceau de hêtre |
| 8 | Vecteur plat (`flatVector`) | Tracés plume, aplats, ombres longues, grain raster |
| 9 | Conte populaire (`folkTale`) | Gouache + aquarelle sur dessin au crayon, de l'opaque au lavis pâle au crayon nu |
| 10 | Collage papier découpé (`fox`) | Aucun trait : papiers déchirés (bord fibreux) et coupés, ombres portées |
| 11 | Trame de journal (`halftone`) | Impression offset, trame à 45° + un orange, encre qui gonfle |
| 12 | Coupe isométrique (`isometric`) | Plans plats sur grille 2:1, trois tons par matière |
| 13 | BD au marqueur (`koi`) | Aplats marqueur, ombre dure, contour qui s'épaissit à l'opposé de la lumière |
| 14 | Risographie (`lighthouse`) | Une couche par tambour, recalage décalé, surimpressions, blanc = papier nu |
| 15 | Low-poly (`lowPoly`) | Triangles projetés à la main, facettes plates, un soleil bas, sans moteur 3D |
| 16 | Gravure à ligne unique (`mellan`) | Un trait continu dont la largeur suit le ton |
| 17 | Gouache années 50 (`midCentury`) | Gouache mate, brosse sèche, trait d'encre décalé |
| 18 | Tableau noir (`moonPhases`) | Craie à plat sur ardoise, poussière, fantômes d'anciennes leçons |
| 19 | Huile sur toile (`paintedOil`) | Pâte à la brosse de soie, de l'ébauche maigre à l'empâtement |
| 20 | Théâtre de papier (`paperCraft`) | Carton, papiers à motifs découpés, silhouettes gouachées avec marge blanche |
| 21 | Pixel art (`pixelArt`) | Grille 120×120, 16 couleurs déclarées, sans lissage |
| 22 | Stylo bille (`pocketWatch`) | Un bleu sur papier crème, ton obtenu par la seule densité des hachures |
| 23 | Crayon + aquarelle (`ranunculus`) | Lavis qui ne remplissent jamais le contour, graphite par-dessus |
| 24 | Rubber hose (`rubberHose`) | Encre de Chine sur cellulo, gris plats, rendu film noir et blanc |
| 25 | Album d'archives (`scrapbook`) | Page d'album piquée, cartes déchirées, scotch, gravures teintées, machine à écrire |
| 26 | Carte à gratter (`scratchboard`) | Argile blanche sous encre noire, tout trait est de l'encre grattée |
| 27 | Pointillisme à l'encre (`stipple`) | Stylo technique 0,25 mm, ton = densité de points |
| 28 | Livre d'enfants (`storybook`) | Graphite + aquarelle douce, pour un personnage récurrent |
| 29 | Sumi-e (`sumiE`) | Un pinceau d'encre, cinq dilutions, papier absorbant, sceau cinabre |
| 30 | Briques de jouet (`toyBrick`) | ABS moulé, vue orthographique, tenons, ombre douce |
| 31 | Estampe ukiyo-e (`woodcut`) | Planches gravées imprimées au baren, aplats, dégradés bokashi |
| 32 | Encre et lavis (`wren`) | Lavis qui débordent la ligne, plume souple pleins et déliés |

Trois **styles maison** déjà enregistrés (`styles/house/`) : `almond-blossom`, `pastel-blotch`, `quiet-scrapbook`.
Règle du skill : « un style est une façon de faire des marques » ; **recolorer un style n'est pas un nouveau style** (échec explicite).

**Recommandation de choix pour un projet explicatif** (mon avis, à valider) : `isometric` ou `flatVector` pour un logiciel ; `fox` / `paperCraft` pour une pédagogie chaleureuse ; `blueprint` pour un process technique ; `halftone` ou `lighthouse` pour un ton éditorial ; `pixelArt` pour du rétro. Choix final avec l'utilisateur.

## F.4 Ajouter un style dans anidoodle

Workflow `adapt-a-style.md` : **emprunter la main, jamais l'image**.
1. `node tools/analyze-style.mjs <image> --json <dossier>/profile.json` (palette, valeurs, direction des traits, trame…). `--exclude`/`--crop` pour écarter l'interface.
2. Regarder l'image en grand **et** un détail ×3 ; écrire ce qu'on voit **avant** de lire les chiffres.
3. Rédiger la **recette du médium** en mots : **MARK** (ce qui touche le support), **EDGE** (bord), **ORDER** (ordre de pose), **PAPER** (support), **PALETTE**, plus ce que le style **n'est pas**.
4. Partir du style voisin et changer le MARK ; dessiner un **autre sujet** dans cette main ; comparer côte à côte (`tools/compare.mjs`) ; itérer 2–3 tours.
5. Enregistrer en `styles/house/<nom>.json` (recette, paramètres, sha256 de la référence, date, auteur, `embedded: false`, ce qui n'a **pas** été pris).
Règle de droits : ne jamais décalquer ni reprendre sujet, composition, personnages, motifs signature ou texte de la référence.

## F.5 Points d'attention (confidentialité et exploitation)

- Le plugin déclare : aucune télémétrie, aucun compte, aucune clé ; il lit les fichiers qu'on lui indique et écrit dans le projet. **Réseau** : 1er rendu = dépendances npm + Chromium (Playwright).
- **Narration** : Kokoro (local, sans licence restrictive) ; `say` macOS pour brouillons seulement ; voix cloud (Gemini, OpenAI, ElevenLabs) = **le texte du script part chez le prestataire**, avec clé et frais ; il ne doit tourner que sur accord explicite. Pour des données client : Kokoro local ou voix enregistrée.
- Pack sonore optionnel (233 Mo piano, 373 Mo total) : **téléchargé seulement sur accord**.
- Ses limites déclarées : il **ne peut pas entendre** la musique ni la voix ; un humain doit écouter avant livraison. Un « OK vert » est une affirmation à revérifier.
- Jusqu'à trois points d'approbation humaine par film (image test, échantillon musical, version finale) ; une relecture critique par un sous-agent « frais » est prévue.
- Je n'ai **pas exécuté** ce plugin dans cette session : tout ce qui précède vient de ses fichiers (`SKILL.md`, index des styles, workflows, vie privée).

---

# Annexe G. Style « mosaïque de tesselles libres » (verre et feuille d'or), déduit

**Statut : description déduite d'un prompt et du retour de son auteur, non appliquée, non rendue, non testée.** Le texte source est un prompt complet de film (80 s, carré, un seul fichier HTML, WebGL2 et JavaScript sans bibliothèque, sans image, police ni fichier audio) accompagné des corrections faites par son auteur après visionnage image par image.

## G.1 Le style, au format « recette de médium »

| Axe | Description déduite |
| --- | --- |
| **Idée** | Un mur de mosaïque en verre et feuille d'or dont les tesselles **n'ont jamais été collées** : elles peuvent se soulever, se retourner, voler et se reclipser en place. |
| **MARK** (l'unité de marque) | La **tesselle**, petite pièce de verre ou d'or, retournable (deux faces : jour / nuit). Une **figure** (poisson, grue, colombe) n'est pas dessinée : c'est un **vol de tesselles** qui prend sa forme. |
| **EDGE** (bords) | Bords nets de pièces rapportées ; joints de plâtre entre tesselles ; reflets de lumière mobile sur les facettes. |
| **ORDER** (ordre de pose) | Le mur au repos d'abord (lumière qui balaie, ondulations) ; puis les tesselles d'une figure se détachent, volent en essaim, retombent à leur place avec un petit **clic** ; vagues qui retournent tout le mur ; spirale qui lâche tout puis se referme du centre vers l'extérieur. |
| **MATIÈRE / SUPPORT** | Fond de **plâtre** à rayures discrètes (contraste volontairement atténué) ; or en feuille, verre translucide. |
| **PALETTE** | Jour : or, verre cuivré/orange, contour bleu pour détacher le poisson de l'or ; nuit : verre bleu marine, étoiles argentées, croissant de lune ; mer de nuit à teinter plus de sarcelle (teal). |
| **Ce que ce n'est pas** | Pas un collage papier (`fox`, `paperCraft`) : la matière est **vitreuse, réfléchissante et dynamique**, pas plate. Pas un pixel art : les tesselles se déplacent et se retournent en 3D. |

## G.2 Séquence du film d'origine (80 s, à garder comme exemple de rythme)

| Temps | Événement |
| --- | --- |
| 0–8 s | Une lumière balaie le mur d'or, ondulations dans les tesselles |
| 8–21 s | Les tesselles du poisson se soulèvent, nagent en banc, bondissent, plongent dans la mer, retombent en place |
| ~21–34 s | Deux grues et une colombe sortent du mur de la même façon |
| 34–40 s | Une vague retourne chaque tesselle sur sa face de nuit (verre marine, étoiles argent, croissant) |
| 40–58 s | Les étoiles se détachent et forment une constellation |
| 58 s | Seconde vague : retour au jour |
| 63–72 s | Tout le mur lâche en spirale, puis se referme du centre vers l'extérieur |
| 75 s | Dernière tesselle retournée, fondu, **boucle** |

Son entièrement synthétisé dans le navigateur : nappe d'accords qui gonfle pendant la spirale, scintillement, petit clic à chaque atterrissage de tesselle.

## G.3 Leçons de l'auteur à conserver comme règles du style

1. **Contraste de teinte** : un poisson doré sur un mur doré devient une tache → corps cuivre/orange avec contour bleu.
2. **Formes tenues** : tesselles d'une figure plus serrées, moins de battement, pour que la silhouette survive au vol.
3. **Reflets** : la lumière mobile ne doit pas écraser soleil et lune → reflets plus serrés et moins intenses.
4. **Plâtre** : rayures de fond à faible contraste.
5. **Spirale lisible** : les tesselles proches du centre tournent plus vite que celles de l'extérieur.

## G.4 Défauts connus déclarés par l'auteur

- Le ciel paraît **pâle environ une seconde** pendant la bascule jour → nuit (tesselles de chant) ; cela se résorbe une fois posées.
- La mer de nuit est **presque noire** ; ajouter un peu de sarcelle.

## G.5 Ce qui reste à décider pour l'intégrer comme style disponible

- **Style vs contenu** : dans le prompt, le style (tesselles libres, figures en essaims) est mélangé au scénario (poisson, grues, colombe, cycle jour/nuit). Pour en faire un style réutilisable : garder le **mécanisme** (tout sujet = silhouette échantillonnée en cibles de tesselles ; vague de retournement ; spirale ; clic à l'atterrissage) et traiter poissons et oiseaux comme un exemple.
- **Moteur** : l'original est un fichier unique en **WebGL2 pur** avec son synthétisé ; `anidoodle` dessine via un cœur canvas déterministe (3D via three.js). Les deux approches ne sont pas équivalentes : à trancher entre « livrer en HTML WebGL2 autonome » et « porter dans anidoodle en style maison ». Non vérifié que le contrat de `anidoodle` accepte du WebGL2 brut.
- **Preuve avant adoption** (règle du plugin) : **un seul still** du mur d'or avec une figure en vol, critiqué par écrit, avant tout film complet.
- **Droits** : le prompt vient d'un tiers ; ne reprendre que le principe (tesselles libres, figure = essaim), pas une copie plan par plan.
