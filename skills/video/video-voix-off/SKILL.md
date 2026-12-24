---
name: video-voix-off
description: "Produire et minuter la voix off d'une vidéo, sans clé API et sans service tiers : écrire le script parlé, générer une prise par ligne (Piper local par défaut, enregistrement de l'utilisateur, Voice Studio auto-hébergé ; edge-tts cloud après avertissement et permission), obtenir les temps de chaque mot avec faster-whisper, régler la densité, compenser les durées, vérifier par retranscription. À utiliser pour « voix off », « text-to-speech », « TTS français », « timing de la voix », « synchroniser l'image sur la voix », ou quand la skill video-depuis-un-site demande la voix."
---

# Voix off : la voix est l'horloge

Principe : on génère **une prise par ligne**, on les assemble avec des pauses (`voice.wav`) et on mesure l'heure de chaque mot (`voice.json`). Ensuite toute l'image se cale sur ces mots (`VW('id', 'mot')`), donc changer le texte ou la voix déplace automatiquement le montage.

## Choisir la voix (voix cloud permise : avertir, puis demander la permission)
Avant une voix cloud, dire en une phrase que le texte part chez un tiers (lequel) et demander la permission ; un oui suffit pour tout le projet. Sans réponse, utiliser Piper. Si le script contient des noms, des contacts ou des offres d'un client, le préciser dans l'avertissement.

1. **Piper, 100 % local (défaut, TESTÉ)** : synthèse neuronale hors ligne, aucune clé, aucun appel réseau pendant la génération. Une seule fois, obtenir un modèle de voix (réseau, aucune donnée client envoyée) : `python -m piper.download_voices --download-dir <moteur>/models fr_FR-siwis-medium` ; sur un poste sans réseau, copier les deux fichiers `<voix>.onnx` et `<voix>.onnx.json`. Puis : `node tools/gen_voice.mjs pieces/<nom>` (une prise par ligne ; `rate` par ligne respecté, `pitch` ignoré). Vérifié : voix française `fr_FR-siwis-medium`, MP3 produit, minutage `voice.mjs` OK. **Licence** : le code de Piper est MIT, mais **chaque voix a sa propre licence** : lire la fiche du modèle avant un usage commercial.
2. **Enregistrement de l'utilisateur** : un fichier par ligne dans `voice/` (le nom doit correspondre à `file`). Meilleur choix pour une personne qui parle en son nom.
3. **Autre moteur local** : Kokoro-82M (code et poids Apache-2.0), **testé en anglais** avec `af_heart` : bon choix quand rien ne doit sortir de la machine (script et téléchargement dans `projets/histoire-ia/`) ; français testé avec `ff_siwis` sur des phrases courtes seulement (mots isolés mal prononcés, voir `projets/anglais-1066/`). OpenVoice (MIT, non testé) pour du clonage de timbre. Un **clonage de voix** traite une donnée personnelle de la personne imitée : accord écrit de cette personne, finalité limitée, conservation limitée. Ne jamais cloner sans accord.
4. **Voice Studio** (serveur MCP `voicestudio` de l'utilisateur) : acceptable **seulement si le serveur est hébergé sur la machine ou l'infrastructure du client** ; vérifier où il tourne avant d'y envoyer du texte. S'il est connecté : `ToolSearch` (`select:mcp__voicestudio__check_health,list_voices,generate_speech,list_languages,clone_voice,transcribe`), `check_health`, lister les voix, faire choisir 2–3 voix sur une ligne. Il a déjà répondu « connexion refusée » : ne pas conclure qu'il n'existe pas, le dire. Non testé.
5. **edge-tts (cloud Microsoft, gratuit, sans clé)** : voix plus naturelles et plus variées. Après permission : `VOICE_ENGINE=edge node tools/gen_voice.mjs pieces/<nom> [voix] [rate] [pitch] [ids]`. Un avertissement s'affiche ; dans un terminal interactif, une confirmation est demandée (`ALLOW_CLOUD_VOICE=1` la saute). Voix : `fr-FR-VivienneMultilingualNeural`, `fr-FR-RemyMultilingualNeural` (homme), `fr-FR-DeniseNeural`, `en-US-AvaMultilingualNeural`.
Hors ligne aussi : `voice.mjs --scratch` utilise la voix du système (espeak, `say`, SAPI) pour minuter avant la vraie voix : jamais à livrer.

## Écrire le script (`voice/script.json`)
```json
{ "lead": 0.9, "tail": 2.2, "lines": [
  { "id": "stress", "file": "stress.mp3", "text": "Le stress. La fatigue.", "after": 0.55 },
  { "id": "contact", "file": "contact.mp3", "text": "Zéro six, soixante-quinze… Ou sur sophro nantes point F R.", "sub": "06 75 70 05 94. Ou sur sophro-nantes.fr.", "after": 0.4 } ] }
```
- `id` : nom stable de la ligne (les scènes l'utilisent). `after` : silence après la ligne. `rate` : vitesse propre à la ligne (`"-30%"`). `sub` : texte affiché si différent du texte parlé.
- **≤ 3,5 mots/s par ligne** (le contrôle de revue échoue au-delà). Une ligne dense : ralentir (`rate`) ou reformuler, pas la couper si le sens y tient. Le français est dense en syllabes ; viser 2–3 mots/s pour une voix posée.
- **Épeler pour la voix** : nombres (« zéro six, soixante-quinze, … »), sigles, URL (« sophro nantes point F R ») ; l'affichage passe par `sub`.
- Pas de promesse que le site ne fait pas. Silence (`after` 0,8–1 s) avant le payoff.

## Générer, assembler, minuter
```bash
node tools/gen_voice.mjs pieces/<nom>                          # une prise par ligne, voix locale Piper (ou : ... fr_FR-siwis-medium -10% -3Hz ligne1,ligne2)
node tools/voice.mjs pieces/<nom> --model small --lang fr       # voice/voice.wav + voice.json (temps de chaque ligne et de chaque mot)
```
`voice.mjs` écrit le tableau « ligne / début-fin / mots par seconde ». Le modèle `small` (≈ 480 Mo) se télécharge à la première utilisation. Sans faster-whisper les temps de mots sont estimés (moins précis). L'outil utilise le Python choisi par `setup.mjs` (`python.txt`) ou `$PYTHON`.

## Changer une ligne sans casser le montage
Si une ligne est régénérée et dure Δ de plus ou de moins, **corriger son `after` de −Δ** pour que toutes les lignes suivantes gardent exactement leur heure. Exemple vécu : « Et si vous preniez du temps, pour vous ? » régénérée plus lentement (`rate −40%`) : durée 2,28 s → 2,85 s, donc `after` 0,72 → 0,43 ; relancer `voice.mjs` et vérifier que la ligne suivante démarre à la même seconde.

## Vérifier
- Retranscrire le mixage final (`renders/audio.wav`) avec faster-whisper (`language='fr'`) et comparer au script : c'est la seule « écoute » possible. Les noms propres, « sophrologue » et les nombres peuvent être transcrits autrement sans que la voix soit fautive ; en cas de doute, demander une écoute humaine.
- Dire dans le compte rendu : « voix non écoutée par moi, intelligible à la retranscription ».
- Mots sans correspondance dans `voice.json` : l'outil interpole ; relire le résumé « 62/86 heard » : en dessous de ~65 %, les cues par mot sont moins fiables.

## Pièges
- `VW('id','mot')` compare des mots normalisés sans accents ni apostrophes (« l'intérieur » → `'linter'`) ; une faute lève une erreur explicite au rendu.
- Sortie Python accentuée sous Windows : `PYTHONIOENCODING=utf-8`.
- faster-whisper avec une PyAV incompatible : le moteur décode déjà via ffmpeg.
- Ne pas mélanger deux voix dans une même vidéo sans raison ; garder la même hauteur (`pitch`) sur toutes les lignes.
