# Capacités de l'assistant (session Claude Code) — fiche de transmission

Objet : décrire ce que l'assistant sait faire, avec quels outils, et ce qui est **propre à cette session** (donc non transférable telle quelle) afin de préparer le même travail dans un environnement client.

Session décrite : Claude Code, conteneur cloud, dépôt `Polokrik/Vid-o-Test`, compte personnel. Date : 2026-11-30.

---

## 0. À lire d'abord : ce que ce document ne transfère pas

- Ce fichier **décrit** des capacités, il ne les **donne** pas à l'outil client. Un autre outil a son propre modèle, ses propres outils et ses propres limites. Il faut tester chez le client, pas supposer l'équivalence.
- Ce qui se transfère réellement : (1) les fichiers `SKILL.md` et leurs scripts (copiables), (2) la méthode de travail, (3) les prompts. Ce qui ne se transfère pas : le modèle, les connecteurs du compte personnel, le réseau de cette session, le serveur Voice Studio.
- **Risque de fuite de données à traiter avant tout** : plusieurs skills du dépôt envoient du texte à des services externes (voir §5). Les copier chez le client ne suffit pas à garantir que les données restent chez lui.

---

## 1. Capacités générales (indépendantes du dépôt)

| Domaine | Ce que je fais |
| --- | --- |
| Code | Lire, écrire, modifier, refactorer, déboguer des scripts (Python, Node/JS/TS, Bash, etc.), écrire des tests, les exécuter. |
| Fichiers | Lire/éditer/créer des fichiers, chercher par motif ou contenu dans un dépôt. |
| Exécution | Lancer des commandes shell dans le conteneur (installs, builds, ffmpeg, scripts), en avant-plan ou en arrière-plan. |
| Git / GitHub | Branches, commits, push (branche de travail uniquement), lecture de PR/issues via `gh api` REST. Pas de PR sans demande explicite. |
| Web | Recherche web et lecture de pages publiques (via agent dédié). Pas de pages authentifiées. |
| Navigateur | Chromium + Playwright préinstallés : captures d'écran, tests de rendu, vérification visuelle. |
| Documents | Rédiger Markdown, HTML, pages publiées (Artifacts), docs ; génération de fichiers (DOCX, PDF, PPTX, XLSX) via skills. |
| Sous-agents | Déléguer des tâches parallèles ou de recherche large à des agents (général, exploration, planification, relecture). |
| Mémoire | Notes persistantes par dépôt (préférences, retours, contexte projet). Vide pour l'instant sur ce dépôt. |
| Planification | Tâches planifiées / rappels (`send_later`, triggers), mode plan. |

Limites réelles : le conteneur est éphémère (tout ce qui n'est pas commité est perdu), le réseau passe par un proxy avec liste d'hôtes autorisés, je ne vois pas les fichiers de votre poste sauf attache explicite d'un dossier.

---

## 2. Skills du dépôt `Vid-o-Test` (copiables chez le client)

Installation : `./install.sh` copie les skills dans `~/.claude/skills/`. Ce mécanisme ne marche que dans un outil compatible Claude Code.

### Vidéo / motion — `skills/video/`

| Skill | Usage |
| --- | --- |
| `huashu-motion` | Films de lancement, explainers, animation calée sur la voix ; outil `om` (voix, son, rendu, contrôle qualité) |
| `huashu-art-motion` | Styles d'artistes/époques, 9 grammaires d'explainer, procédure avec contrôles qualité (inclut `voice_review.py`) |
| `take-one` | Film complet « studio » (12 rôles), routes chiffrées, relecteur |
| `reanimate` | Cloner une animation web dans votre code, vérifiée image par image |
| `rossark-motion-skill` | Animer illustrations, mascottes, icônes (RN, SwiftUI, web) |
| `infographie-brute` | Style data-journalisme, canevas infini + caméra |
| `video-depuis-un-site` | Vidéo 30–60 s à partir d'un site (voix off, musique, sous-titres) |
| `video-styles-et-heros` | Choix du style visuel et du héros |
| `video-voix-off` | Écrire, générer, minuter la voix off |
| `video-sous-titres` | Transcriptions et sous-titres multilingues (SRT, VTT, MP4) |
| `video-controles-qualite` | Vérifier/améliorer une vidéo générée en code |
| `video-lecteur-de-references` | Lire une vidéo de référence par planches contact |
| `video-panorama-outils` | Choisir les outils pour fabriquer une vidéo |
| `video-assets-comfyui` | Assets locaux via ComfyUI (expérimental, non testé) |

### Design — `skills/design/` et `plugins/design/`

`design-deslopifier`, `frontend-design`, `canvas-design`, `theme-factory`, `web-artifacts-builder`, `algorithmic-art`, `slack-gif-creator`, `paint`, plus le plugin `design` (7 skills : accessibility-review, design-critique, design-handoff, design-system, research-synthesis, user-research, ux-copy).

Licences et origines : voir `SOURCES.md` (certains skills sont tiers ; `video-*` et `design-deslopifier` sont des copies datées de plugins du compte personnel, à vérifier avant tout usage en contexte client).

---

## 3. Skills disponibles dans cette session mais **hors dépôt** (compte personnel / plateforme)

Non copiables depuis ce dépôt ; à reconstruire ou à remplacer chez le client.

- **Plugins métier** : `marketing:*` (campagnes, SEO, contenu), `finance:*` (écritures, rapprochements, SOX), `engineering:*` (revue de code, debug, architecture, incident, doc), `productivity:*`, `design:*`.
- **Blender** (`blender-agent-skills:*`) : modélisation, rigging, animation, rendu, export — une trentaine de skills.
- **Génériques** : `claude-api`, `code-review`, `simplify`, `security-review`, `init`, `loop`, `update-config`, `dataviz`, `artifact-*`.
- **Divers** : `anthropic-skills:*` (docx, pdf, pptx, xlsx, copywriting, deep-research, voix off, sous-titres, etc.), `music-skill:music-production`.

---

## 4. Connecteurs / MCP de cette session (comptes personnels — ne pas utiliser avec des données client)

| Connecteur | État | Remarque |
| --- | --- | --- |
| Gmail, Google Calendar, Google Drive | Connectés | Compte personnel |
| Vercel | Connecté | Compte personnel (~200 outils : déploiements, domaines, sandboxes, etc.) |
| Claude Docs, mémoire | Connectés | |
| Slack, Figma, Canva, Notion, Atlassian, Linear, ClickUp, Monday, Datadog, PagerDuty, Ahrefs, Amplitude, Klaviyo, Similarweb, Supermetrics, Intercom | Déclarés, **non autorisés** | Inutilisables sans autorisation |
| BigQuery, HubSpot, Asana | Échec de connexion | |
| GitHub (plugin) | Échec de connexion | L'accès GitHub passe par `gh api` borné au dépôt |
| **Voice Studio (`voicestudio`)** | **Absent de cette session** | Les skills le mentionnent (voix, clonage, 646 langues) mais aucun outil `mcp__voicestudio__*` n'est chargé ici. Vérifier côté poste/serveur avant de le compter comme acquis. |

---

## 5. Points de vigilance pour un usage avec données client

1. **Services externes appelés par les skills** : `edge-tts` envoie le texte à Microsoft ; la recherche web, ComfyUI distant, ou tout service cloud sortent la donnée. Pour du client : voix hors ligne (Piper/Kokoro, mentionnés « non testés » dans `video-voix-off`) ou service validé par le client.
2. **Scripts tiers** : un skill est du code exécuté avec vos droits. Relecture obligatoire avant installation chez le client (déjà signalé dans le README).
3. **Clonage de voix** : jamais sans accord de la personne concernée ; à encadrer contractuellement chez le client.
4. **Connecteurs** : ne pas activer chez le client ceux liés à un compte personnel.
5. **Reproductibilité** : le conteneur cloud est effacé à chaque session ; chez le client, prévoir un script d'installation (setup script) équivalent à `install.sh`.

---

## 6. Texte à coller à l'outil client (version courte)

> Tu travailles sur des scripts de production vidéo/voix à partir de données confidentielles. Contraintes : aucune donnée ne sort de l'environnement ; pas d'appel à des services externes non validés ; voix générée en local ou via le service approuvé par le client. Méthode : lire le script existant, proposer des modifications minimales, exécuter et tester sur un jeu de données factice avant les données réelles, commiter par petites étapes. Livrables attendus : scripts commentés, un README d'exécution, la liste des dépendances et des appels réseau.
