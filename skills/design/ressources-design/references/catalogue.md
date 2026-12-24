# Catalogue des ressources externes

Pages publiques lues le 2026-12-24. « Lu » = page consultée, outil non essayé : la plupart demandent un compte. Prix et licences changent : revérifier avant usage commercial.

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

## Forever Components
Définir `FOREVER_COMPONENTS_KEY` dans l'environnement ; ne jamais écrire la clé dans le repo. Quota gratuit : 3 designs copiés par jour (membres : 20).
