# Catalogue des ressources externes

Pages publiques lues le 2026-12-24 et le 2026-12-25. « Lu » = page consultée, outil non essayé : la plupart demandent un compte. Prix et licences changent : revérifier avant usage commercial.

| Nom | Pour quoi | Lien | Branchement à Claude | État |
| --- | --- | --- | --- | --- |
| tegaki | Texte en écriture manuscrite animée | https://tegaki.ink/ | npm, CLI `npx tegaki` | **testé** : génère un SVG |
| Backgrounds Supply | Fonds, dégradés, grain, trames ; outils en ligne dont boucles animées | https://backgrounds.supply/ | non trouvé | lu ; dégradés gratuits annoncés ; [licence](https://backgrounds.supply/license-agreement) |
| UX Pilot Motion | Motion depuis une description ou un site, export MP4 ou GIF | https://uxpilot.ai/motion-graphics-software | non trouvé | lu ; début gratuit annoncé |
| Forever Components | Composants web animés, source MIT | https://forevercomponents.com/ | MCP dans `.mcp.json` | **bloqué** : clé refusée (`AUTH_REQUIRED`) |
| HorizonX | Shaders, textures, mockups, composants, assets de jeu | https://horizonx.so/ | MCP : `claude mcp add --transport http horizonx https://horizonx.so/api/mcp` | lu ; **abonnement requis** |
| Bencho | Blocs React interactifs | https://bencho.dev/ | MCP : https://bencho.dev/mcp | lu ; conditions non lisibles sans navigateur |
| Mobbin | 600 000 écrans d'apps réelles | https://mobbin.com/ | MCP : https://mobbin.com/mcp | lu ; MCP **réservé aux offres Pro et Team** |
| pen.dev | Canevas de design relié au code | https://www.pen.dev/ | MCP local, avec l'appli de bureau ou l'IDE ouverts | lu |
| Recraft | Images, vecteurs, mockups par IA | https://www.recraft.ai/ | API et MCP annoncés | lu ; **les images de l'offre gratuite appartiennent à Recraft** |
| Inspora | Références de sites, logos, icônes | https://www.inspora.design/ | non trouvé | lu ; inspiration seulement |

## Moteurs et bibliothèques 3D, effets, son
Les dix-huit outils cités par [Motion Studio](https://www.senyo-labs.xyz/motion-studio) (Senyo Labs, page lue le 2026-12-25), qui associe un outil à chaque clip devenu viral. La page précise que ces outils sont **son choix pour s'approcher du rendu**, pas ceux qu'ont utilisés les auteurs des clips. Son fichier `SKILL.md` et ses 18 prompts sont verrouillés (abonnement à un compte X) : non lus. Licences relevées sur npm ou PyPI.

« Ici » = machine des sessions cloud, sans carte graphique.

| Nom | Pour quoi | Lien | Licence | État |
| --- | --- | --- | --- | --- |
| Rapier | Physique : billes, chutes, véhicules | https://github.com/dimforge/rapier | Apache-2.0 | **testé ici** (`@dimforge/rapier3d-compat`) : même résultat à chaque lancement ; 6 944 dominos dans `projets/un-film-par-skill` |
| three.quarks | Étincelles, fumée, éclaboussures | https://github.com/Alchemist0823/three.quarks | MIT | **testé ici** ; tire au hasard : fixer `Math.random`, sinon chaque rendu diffère |
| Postprocessing | Halo, flou, grain sur une scène three.js | https://github.com/pmndrs/postprocessing | Zlib | **testé ici** ; refuse three 0.188 : installer `three@0.187` |
| meshoptimizer | Alléger des maillages | https://github.com/zeux/meshoptimizer | MIT | **testé ici** : 96 000 triangles réduits à 4 800 |
| Three.js | 3D dans le navigateur | https://github.com/mrdoob/three.js | MIT | **testé ici**, rendu par le processeur |
| GPU Pathtracer | Lumière réaliste dans le navigateur | https://github.com/gkjohnson/three-gpu-pathtracer | MIT | lu ; exige WebGPU, **inutilisable ici** : Blender Cycles fait ce travail |
| LYGIA | Fonctions de shaders : eau, bruit, lumière | https://github.com/patriciogonzalezvivo/lygia | Prosperity 3.0 | lu ; **pas d'usage commercial** au-delà de 30 jours d'essai, sauf licence Patron |
| GSAP | Animation web calée au rythme | https://github.com/greensock/GSAP | propre à GSAP, gratuite | lu |
| Lottie | Lire des animations vectorielles sur le web | https://github.com/airbnb/lottie-web | MIT | lu ; pas de MP4 |
| HyperFrames | HTML vers MP4 | https://github.com/heygen-com/hyperframes | Apache-2.0 | lu ; voir le skill `video-panorama-outils` |
| Tone.js | Musique en code dans le navigateur | https://github.com/Tonejs/Tone.js | MIT | lu ; nos partitions passent par `projets/petites-boucles/source/musique.py` |
| CesiumJS | Globe et villes réelles | https://github.com/CesiumGS/cesium | Apache-2.0 | lu ; les données de villes ont leurs propres conditions |
| MCP for Blender | Piloter Blender ouvert sur un ordinateur | https://github.com/ahujasid/mcp-for-blender | à vérifier | lu ; deux paquets PyPI, `blender-mcp` (MIT) et `mcp-for-blender` (GPL-3.0) : vérifier lequel est officiel avant d'installer |
| Blender Skills | 95 skills Blender annoncés | https://github.com/arjun988/blender-skills | à vérifier | lu ; doublon probable avec le plugin `blender-agent-skills` du compte |
| Infinigen | Arbres, paysages et pièces générés en code | https://github.com/princeton-vl/infinigen | BSD-3-Clause | lu |
| Genesis | Physique du métal, de l'eau, du sable | https://github.com/Genesis-Embodied-AI/genesis-world | à vérifier | lu |
| UniRig | Poser un squelette dans un modèle 3D | https://github.com/VAST-AI-Research/UniRig | à vérifier | lu |
| Unreal MCP | Construire des niveaux dans Unreal Engine | https://github.com/chongdashu/unreal-mcp | à vérifier | lu ; il faut Unreal ouvert sur un ordinateur |

## Forever Components
Définir `FOREVER_COMPONENTS_KEY` dans l'environnement ; ne jamais écrire la clé dans le repo. Quota gratuit : 3 designs copiés par jour (membres : 20).
