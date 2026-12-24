# Promo « La Forge des Mots »

Vidéo verticale 1080×1920, 29,6 s, voix off française, pour https://polokrik.github.io/Clicker/.

- `forge-des-mots.mp4` : la vidéo.
- `source/` : projet `huashu-motion` (`index.html`, images de l'appli, polices), voix (`voix.py`, edge-tts), mixage (`mixage.sh`).
- Identité : mine et forge de l'appli, or en fusion sur fond nuit, Cinzel + IBM Plex Sans, aplats orange / jaune / bleu.

Refaire : `om sound source && om render source`, générer la voix avec `python voix.py <dossier>`, puis mixer. `mixage.sh` attend un dossier contenant `forge/` (le projet) et `voice/`.

Voix : edge-tts (cloud Microsoft). Seul le texte de la voix off, public, a été envoyé. Pour une version locale, régénérer les répliques avec Piper et recaler les temps.
