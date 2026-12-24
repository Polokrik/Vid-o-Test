# « You already speak French »

Vidéo verticale 1080×1920, 48 s, pour https://polokrik.github.io/Clicker/.
Public : anglophones qui apprennent le français. Narration en anglais, exemples et appel final en français.
Idée : une seule bande brodée façon Bayeux. Bleu = anglais, rouge = français, corde bicolore = le même mot dans les deux langues.

- `you-already-speak-french.mp4` : la vidéo. `you-already-speak-french.srt` : sous-titres à joindre à la publication.
- `source/` : pièce du moteur de `video-depuis-un-site`, style [`broderie`](../../skills/video/video-depuis-un-site/engine/styles/broderie/STYLE.md).

## Faits
- Environ 10 000 mots français entrés dans l'anglais après 1066, dont près des trois quarts encore en usage : chiffres de Baugh et Cable, lus chez d'autres auteurs, pas dans le livre.
- « About three hundred years » : de 1066 à 1362, année où la loi demande de plaider en anglais (Statute of Pleading).
- `HIC HAROLD REX INTERFECTUS EST` est l'inscription de la tapisserie. `HIC WILLELM MARE TRANSIVIT` est abrégé de la sienne.
- La flèche dans l'œil d'Harold est l'image traditionnelle ; les historiens en discutent.
- Le film ne dit pas que les paysans disaient « cow » et les seigneurs « beef » : cette explication, popularisée par *Ivanhoé*, est contestée.

## Refaire
Dans un dossier de travail `T` où `source/` est copié sous le nom `T/piece` :
1. Voix : `pip install kokoro-onnx soundfile`, télécharger `onnx/model.onnx`, `voices/bf_emma.bin` et `voices/ff_siwis.bin` depuis `huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX`, puis `python T/piece/voix.py model.onnx <dossier des voix> T/vt`.
2. Image : `node <moteur>/tools/build.mjs T/piece`, puis `node <moteur>/tools/export.mjs T/piece --no-audio --no-captions --workers 4`. Attendre la ligne `wrote`.
3. Musique : copier `projets/forge-des-mots/source/vendor` dans `T/son/`, `python T/piece/musique.py > T/son/index.html`, puis `om sound T/son`.
4. Bruitages : `python T/piece/bruits.py T/bruits.wav` (numpy).
5. `bash T/piece/mixage.sh T/piece/renders/final.mp4 T/son/assets/sound.wav T/bruits.wav T/vt T/film.mp4`.

Voix : Kokoro-82M (Apache 2.0), sur la machine. Aucun texte n'est envoyé à un tiers.
Police de l'étiquette : Inter (SIL OFL 1.1), contours dans `src/polices.js`, licence dans `source/licences/`.
