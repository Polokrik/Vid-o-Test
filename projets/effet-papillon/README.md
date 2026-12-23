# L'Effet Papillon de la donnée

Film d'onboarding Data Quality, 1920 × 1080, 30 i/s. Deux versions : française (1 min 36) et anglaise (1 min 40).
Style : mosaïque de tesselles libres. Tout est dessiné par du code, sans image ni vidéo générée par IA.

## Livrables (`livrables/`)

| Français | Anglais | Usage |
|---|---|---|
| `effet-papillon.mp4` | `effet-papillon-en.mp4` | Film, voix, musique et bruitages |
| `effet-papillon-sous-titre.mp4` | `effet-papillon-en-subtitled.mp4` | Le même, sous-titres incrustés |
| `effet-papillon.fr.srt`, `.vtt` | `effet-papillon.en.srt`, `.vtt` | Sous-titres à activer dans un lecteur (Stream, SharePoint, Teams) |
| `piste-voix.m4a`, `piste-musique.m4a` | `piste-voix-en.m4a`, `piste-musique-en.m4a` | Pistes séparées, pour un doublage ou un remontage |

Les deux films à sous-titres incrustés ne sont pas dans le dépôt, pour ne pas l'alourdir : `monter.sh` les refabrique.

## La version anglaise

Ce n'est pas un doublage : l'image, la musique et les bruitages sont recalés sur la voix anglaise, et tous les textes à l'écran sont traduits.
Choix de traduction à faire relire :

| Français | Anglais |
|---|---|
| Référentiel des études | Study master data |
| `(vide)` | `(empty)` |
| Validées / Retardées | Approved / Delayed |
| Conformes / Faussés | Compliant / Skewed |
| Fiable / Biaisé | Reliable / Biased |
| 03/01/2026 | 2026-01-03 (format ISO, sans ambiguïté jour/mois) |

## Le code couleur

- **Bleu royal** `#2B4FCF` : la donnée saine et la structure.
- **Bleu clair** `#A9D6F5` : le fond et le flux.
- **Orange tangerine** `#F28500` : l'anomalie, et rien d'autre. Une donnée réparée redevient bleue. Il n'y a ni rouge ni vert.

## Écarts avec le brief

| Brief | Film | Raison |
|---|---|---|
| Champ vide « ou tiret `-` » | Champ vide uniquement | Un contrôle `[NULLS]` ne détecte normalement pas un tiret |
| « des milliers de lignes », puis 45 | 45 partout | Un seul chiffre à retenir |
| Sifflet arrive après la réunion | On rembobine et on rejoue la même nuit avec Sifflet | Sinon, on se demande pourquoi la direction a vu l'erreur |
| Encre rouge, alerte du rouge au vert | Papillons orange, alerte de l'orange au bleu | Palette demandée |
| Robot Sifflet, sifflet orange | Sifflet blanc | L'orange est réservé à l'anomalie |
| Salle de réunion, visages inquiets | Le tableau de bord seul | Ce sont les données qui jouent la scène |
| Pyramide Data Quality, logo, lien SharePoint | Un papillon entier et une ligne de texte | Logo, pyramide et adresse non fournis |

## À valider par un Data Manager

1. EBX laisse-t-il vraiment enregistrer un champ obligatoire vide ? Si non, il faut dire « un champ » et montrer un champ facultatif ou un import en masse. La voix dit déjà « un champ ».
2. Le format de l'alerte Teams : `[SOD] [NULLS]` / `study_protocol_code` / `FAILING`, et le bouton « Show failing rows ».
3. Le nom des Business Views (`Études`, `Sites`, `Rapports`) : inventé.
4. Les identifiants `CL-2041`, `PRT-88213`… : fictifs, et signalés comme tels à l'écran.

## Refaire ou modifier

```bash
# 1. voix : texte et silences dans voix/script.json (Kokoro : kokoro-v1.0.onnx et voices-v1.0.bin dans MODELES)
python3 voix/generer.py MODELES ligne_modifiee
# 2. minutage relu par le film, la musique et les bruitages
node moteur/rendre.mjs info > son/info.json
python3 son/musique.py DOSSIER_SF3 && python3 son/bruitages.py && python3 son/mixage.py
# 3. quelques images pour vérifier, puis le film
node moteur/rendre.mjs images 10,29.3,78.7 essais
node moteur/rendre.mjs film film.mp4
python3 voix/sous_titres.py livrables
```

Pour l'anglais, ajouter `LANGUE=en` devant chaque commande. Les fichiers vont dans `voix-en/` et `son-en/`.
`monter.sh film-muet.mp4 "" DOSSIER_POLICE` assemble les MP4 (`-en` à la place de `""` pour l'anglais).

Les animations se recalent sur les mots de la voix : changer une phrase décale l'image, la musique et les sous-titres ensemble.
Les textes à l'écran sont dans `moteur/film.js`, section « libellés », sous la forme `X_('français', 'anglais')`. Si vous changez un mot sur lequel une animation est calée, mettez aussi à jour la table `REP` en tête du fichier. Le moteur de tesselles (`moteur/engine.js`) est réutilisable pour un autre film.

Dépendances : Node et Playwright (Chromium), ffmpeg, FluidSynth, Python avec `kokoro-onnx`, `faster-whisper`, `mido`, `scipy`, `soundfile`, `matplotlib`.

## Ce qui sort de la machine

Voix, musique, bruitages, transcription de contrôle et rendu tournent en local : aucun texte n'est envoyé à un service de voix, de musique ou d'image. Seuls des modèles et des échantillons sont téléchargés. Le script, lui, a été écrit et lu par Claude, qui est un service cloud.

## Crédits et licences

- Voix : Kokoro-82M (Apache 2.0), voix française `ff_siwis`, entraînée sur le corpus SIWIS (CC BY 4.0, Université d'Édimbourg), voix anglaise `af_heart`. Voix de synthèse.
- Musique : composition originale, jouée sur des échantillons VCSL et VSCO 2 CE (CC0).
- Bruitages : synthétisés.
- Polices : Bricolage Grotesque et JetBrains Mono (OFL 1.1, textes dans `moteur/polices/`).
- EBX, Sifflet, Power BI, Teams et Servier sont cités en toutes lettres, sans logo.
