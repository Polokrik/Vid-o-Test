#!/usr/bin/env python3
"""Refait les aperçus animés, README.md et index.html à partir de videos.tsv.
usage : python3 demos/faire.py            tout, aperçus manquants seulement
        python3 demos/faire.py neon vase  refait aussi ces aperçus-là
        python3 demos/faire.py --legers DOSSIER   copies légères (540 px) + page, pour une galerie en ligne
        ajouter --sans ID pour en écarter une vidéo (« effet-papillon » cite des outils internes d'entreprise)"""
import html, json, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
ICI = pathlib.Path(__file__).resolve().parent; RACINE = ICI.parent
CLES = ('id', 'titre', 'style', 'histoire', 'fichier', 'debut', 'groupe', 'truc')
L = [dict(zip(CLES, l.split('\t'))) for l in (ICI / 'videos.tsv').read_text().splitlines() if l and l[0] != '#']
if '--sans' in sys.argv and '--legers' in sys.argv: L = [v for v in L if v['id'] != sys.argv[sys.argv.index('--sans') + 1]]
ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *map(str, a)], check=True)
def large(v):
    w, h = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', str(RACINE / v['fichier'])], capture_output=True, text=True, check=True).stdout.strip().split(',')[:2]
    return int(w) > int(h)
def apercu(v):
    s = ICI / 'apercus' / f"{v['id']}.webp"
    if not s.exists() or v['id'] in sys.argv: ff('-ss', v['debut'], '-t', 5, '-i', RACINE / v['fichier'], '-vf', f"fps=8,scale={360 if v['large'] else 200}:-2:flags=lanczos", '-c:v', 'libwebp_anim', '-quality', 42, '-compression_level', 5, '-loop', 0, '-an', s)
def leger(v, d):
    s, p = d / f"{v['id']}.mp4", d / f"{v['id']}.jpg"
    if s.exists() and p.exists(): return
    ff('-i', RACINE / v['fichier'], '-map', '0:v:0', '-map', '0:a:0', '-vf', 'scale=854:-2' if v['large'] else 'scale=540:-2', '-c:v', 'libx264', '-preset', 'slow', '-crf', 29, '-pix_fmt', 'yuv420p', '-threads', 2, '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', s)
    ff('-ss', v['debut'], '-i', s, '-frames:v', 1, '-q:v', 5, p)
def page(chemin, affiche): # la même page sert dans le dépôt et en ligne : seuls les chemins changent
    D = [dict(id=v['id'], t=v['titre'], s=v['style'], h=v['histoire'], g=v['groupe'], w=v['large'], v=chemin(v), p=affiche(v), k=v.get('truc', '')) for v in L]
    return (ICI / 'modele.html').read_text().replace('/*VIDEOS*/[]', json.dumps(D, ensure_ascii=False).replace('</', '<\\/').replace('}, {', '},\n{'))
with ThreadPoolExecutor(3) as ex:
    for v, w in zip(L, ex.map(large, L)): v['large'] = w
    if '--legers' in sys.argv:
        d = pathlib.Path(sys.argv[sys.argv.index('--legers') + 1]).resolve(); (d / 'v').mkdir(parents=True, exist_ok=True)
        list(ex.map(lambda v: leger(v, d / 'v'), L)); (d / 'index.html').write_text(page(lambda v: f"v/{v['id']}.mp4", lambda v: f"v/{v['id']}.jpg")); sys.exit()
    (ICI / 'apercus').mkdir(exist_ok=True); list(ex.map(apercu, L))
(ICI / 'index.html').write_text(page(lambda v: '../' + v['fichier'], lambda v: f"apercus/{v['id']}.webp"))
def grille(g, n):
    V = [v for v in L if v['groupe'] == g]; o = ['<table>']
    for i in range(0, len(V), n):
        o.append('<tr>' + ''.join(f"<td width=\"{100 // n}%\" valign=\"top\"><a href=\"../{v['fichier']}\"><img src=\"apercus/{v['id']}.webp\" alt=\"{html.escape(v['titre'])}\" width=\"100%\"></a><br><b>{html.escape(v['titre'])}</b><br>{html.escape(v['style'])}<br><sub>{html.escape(v['histoire'])}</sub>" + (f"<br><details><summary><sub>le truc</sub></summary><sub>{html.escape(v['truc'])}</sub></details>" if v.get('truc') else '') + "</td>" for v in V[i:i + n]) + '</tr>')
    return '\n'.join(o + ['</table>'])
nb, ni, nv, ns, nc = (sum(v['groupe'] == g for v in L) for g in ('boucle', 'illusion', 'voix', 'skill', 'court'))
(ICI / 'README.md').write_text(f"""# Vidéothèque

{len(L)} vidéos du dépôt, avec un aperçu animé de 5 secondes chacune. Toucher un aperçu ouvre la vidéo entière avec le son.
Sur un ordinateur, `index.html` les montre toutes sur une seule page avec un lecteur.

## Court métrage : {nc}
Une histoire complète, sans un mot. Plans, critiques et sources dans [`projets/pip`](../projets/pip/).

{grille('court', 1)}

## Un film par skill : {ns}
Chaque film montre ce qu'un skill de la bibliothèque sait faire. Lequel, et comment, dans [`projets/un-film-par-skill`](../projets/un-film-par-skill/).

{grille('skill', 3)}

## Illusions : {ni}
Des images qui trompent l'œil, muettes elles aussi. L'explication de chacune est dans [`projets/illusions`](../projets/illusions/).

{grille('illusion', 4)}

## Boucles muettes : {nb}
Aucun mot, une musique, et la dernière image rejoint la première. Pour en refaire une dans le même style, donner son nom de fichier : « une boucle dans le style `neon` ».

{grille('boucle', 4)}

## Films avec voix : {nv}

{grille('voix', 3)}

## Ajouter une vidéo
Les vidéos restent dans `projets/<nom>/`. Ajouter une ligne à `videos.tsv`, puis lancer `python3 demos/faire.py` : l'aperçu, cette page et `index.html` sont refaits. Ne pas modifier ces deux pages à la main.
""")
