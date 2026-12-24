# Clip « Un garage, une plage »

Vidéo verticale 1080×1920, 16,75 s, pour https://polokrik.github.io/Clicker/.
Public : anglophones qui apprennent le français. Narration en anglais, exemples et appel final en français.
Idée : même fin, deux genres. Bleu = `un`, rose = `une`, jaune = `-age`, qui ne bouge pas quand le décor se déchire.

- `garage-plage.mp4` : la vidéo.
- `source/` : pièce du moteur de `video-depuis-un-site`, style [`papier-ciseaux`](../../skills/video/video-depuis-un-site/engine/styles/papier-ciseaux/STYLE.md).
- Règle et exceptions (page, cage, plage, image, nage) : reprises de l'appli.

Refaire, dans un dossier de travail `T` où `source/` est copié sous le nom `T/piece` :
1. `python T/piece/voix.py T/voice`, puis couper les silences de début et de fin de chaque prise vers `T/vt/*.wav`.
2. Image : `node <moteur>/tools/build.mjs T/piece`, puis `node <moteur>/tools/export.mjs T/piece --no-audio --no-captions`.
3. Musique : copier `projets/forge-des-mots/source/vendor` dans `T/piece/son/`, puis `om sound T/piece/son`.
4. Bruits de papier : `python T/piece/bruits.py T/bruits.wav`.
5. `bash T/piece/mixage.sh T/piece/renders/final.mp4 T/piece/son/assets/sound.wav T/bruits.wav T/vt T/clip.mp4`.

Voix : edge-tts (cloud Microsoft), avec l'accord de l'utilisateur pour ce projet. Seul le texte de la voix off est envoyé.
