# Promo « La Forge des Mots »

Vidéo verticale 1080×1920, 29,6 s, pour https://polokrik.github.io/Clicker/.
Public : anglophones qui apprennent le français. Narration en anglais, exemples et appel final en français, traductions à l'écran.

- `forge-des-mots.mp4` : la vidéo.
- `source/` : projet `huashu-motion` (`index.html`, images de l'appli, polices), voix (`voix.py`), mixage (`mixage.sh`).
- Identité : mine et forge de l'appli, or en fusion sur fond nuit, Cinzel + IBM Plex Sans, aplats orange / jaune / bleu.
- Textes de l'interface : repris de la version anglaise de l'appli.

Refaire, dans un dossier de travail `T` où `source/` est copié sous le nom `T/forge-en` :
1. `python voix.py T/voice2`, puis couper les silences de début et de fin de chaque prise vers `T/vt/*.wav`.
2. `om render T/forge-en`, puis `bash mixage.sh T` : la vidéo sort dans `T/promo-en.mp4`.

Voix : edge-tts (cloud Microsoft), avec l'accord de l'utilisateur pour ce projet. Seul le texte de la voix off est envoyé.
Première version, toute en français : `git show 840a9fc:projets/forge-des-mots/forge-des-mots.mp4 > v1.mp4`.
