# « Can machines think? » : l'histoire de l'IA

Vidéo verticale 1080×1920, 48 s, narration et textes en anglais.
Idée : un seul visage de machine, au même endroit, redessiné dans le graphisme de chaque époque. Le film s'ouvre et se ferme sur la question de Turing.

- `histoire-ia.mp4` : la vidéo.
- `source/` : pièce du moteur de `video-depuis-un-site`, un fichier par époque (`src/e1950.js`, etc.). Aperçu des huit styles dans [`IDENTITES.md`](../../IDENTITES.md).

| Temps | Époque | Style | Fait raconté |
| --- | --- | --- | --- |
| 0 s | 1950 | jaquette de livre, trois encres | Turing, « Computing Machinery and Intelligence » |
| 4,5 s | 1956 | carte postale atomique | atelier de Dartmouth ; la proposition, datée de 1955, demandait dix personnes et deux mois |
| 11,5 s | 1966 | affiche psychédélique | ELIZA ; les répliques viennent de la conversation publiée en 1966 |
| 16 s | 1973 | fanzine photocopié | rapport Lighthill, suivi de coupes au Royaume-Uni |
| 20 s | 1997 | jeu de combat en pixels | Deep Blue bat Kasparov 3,5 à 2,5 |
| 23,5 s | 2012 | icônes brillantes et ruban cousu | réseau de Google, 10 millions d'images tirées de YouTube |
| 28,5 s | 2016 | lavis d'encre | AlphaGo, partie 2, coup 37 |
| 35 s | 2022 | interface presque vide | ChatGPT ; 100 millions d'utilisateurs par mois est une estimation d'UBS pour janvier 2023 |
| 42 s | fin | mosaïque, puis la case nue | |

## Refaire
Dans un dossier de travail `T` où `source/` est copié sous le nom `T/piece` :
1. Voix : `pip install kokoro-onnx soundfile`, télécharger `onnx/model.onnx` et `voices/af_heart.bin` depuis `huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX`, puis `python T/piece/voix.py model.onnx af_heart.bin T/vt`.
2. Image : `node <moteur>/tools/build.mjs T/piece`, puis `node <moteur>/tools/export.mjs T/piece --no-audio --no-captions --workers 4`. Attendre la ligne `wrote` avant de mixer.
3. Musique : copier `projets/forge-des-mots/source/vendor` dans `T/son/`, `python T/piece/musique.py > T/son/index.html`, puis `om sound T/son`.
4. Bruitages : `python T/piece/bruits.py T/bruits.wav` (numpy).
5. `bash T/piece/mixage.sh T/piece/renders/final.mp4 T/son/assets/sound.wav T/bruits.wav T/vt T/film.mp4`.

Voix : Kokoro-82M (Apache 2.0), sur la machine. Aucun texte n'est envoyé à un tiers.
Polices : contours dans `src/polices.js`, extraits par `polices.py`. Licences dans `source/licences/`.
