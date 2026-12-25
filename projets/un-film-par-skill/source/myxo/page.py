# Fabrique page.html à partir du modèle du skill algorithmic-art et de moisi.js (le code du film). usage : python page.py
import os,re
ici=os.path.dirname(os.path.abspath(__file__)); s=open(ici+'/../../../../skills/design/algorithmic-art/templates/viewer.html',encoding='utf8').read(); m=open(ici+'/moisi.js',encoding='utf8').read()
P=[('cellules','Cellules',10000,200000,5000,90000),('sens','Portée du nez',3,20,.5,9),('angle','Écart entre les narines',.1,1.2,.02,.42),('tourne','Virage',.05,1.2,.02,.36),('reste','Mémoire de la trace',.8,.97,.005,.905),('miettes','Miettes au départ',3,40,1,16)]
C=[('fond','Fond','#0d1422'),('veine','Fil','#5c8aac'),('crete','Crête','#ecf6fa')]
def bloc(a,b,neuf):
    global s; i=s.index(a); j=s.index(b,i); s=s[:i]+neuf+s[j:]
curs=''.join(f'''
                <div class="control-group">
                    <label>{l}</label>
                    <div class="slider-container">
                        <input type="range" id="{i}" min="{a}" max="{b}" step="{p}" value="{v}" oninput="updateParam('{i}', this.value)">
                        <span class="value-display" id="{i}-value">{v}</span>
                    </div>
                </div>
''' for i,l,a,b,p,v in P)
coul=''.join(f'''
                <div class="color-group">
                    <label>{l}</label>
                    <div class="color-picker-container">
                        <input type="color" id="{i}" value="{v}" oninput="updateColor('{i}', this.value)">
                        <span class="color-value" id="{i}-value">{v}</span>
                    </div>
                </div>
''' for i,l,v in C)
s=s.replace('TITLE - EDIT','Myxomycète').replace('SUBHEADER - EDIT','Cliquez dans l\'image pour poser une miette. Les fils viendront la chercher.')
s=re.sub(r'<title>.*?</title>','<title>Myxomycète</title>',s)
bloc('<!-- Particle Count -->','</div>\n\n            <!-- Colors',curs.strip()+'\n            '); bloc('<!-- Color 1 -->','</div>\n\n            <!-- Actions',coul.strip()+'\n            ')
s=s.replace('<h3>Seed</h3>','<h3>Graine</h3>').replace('← Prev','← Avant').replace('Next →','Après →').replace('↻ Random','↻ Au hasard').replace('<h3>Parameters</h3>','<h3>Réglages</h3>').replace('<h3>Colors</h3>','<h3>Couleurs</h3>').replace('onclick="resetParameters()">Reset</button>','onclick="resetParameters()">Remettre à zéro</button>\n                    <button class="button secondary" onclick="saveCanvas(\'myxomycete-\' + params.seed, \'png\')">Télécharger</button>').replace('Initializing generative art...','Les cellules se réveillent…')
i=s.index('<script>',s.index('canvas-area">')); a=s.index('function updateSeedDisplay()'); b=s.index('function resetParameters()')
graine=s[a:b]
js=f'''<script>
{m}
        const DEPART = {{ seed: 12345, {', '.join(f'{i}: {v}' for i,_,_,_,_,v in P)}, {', '.join(f"{i}: '{v}'" for i,_,v in C)} }};
        let params = {{ ...DEPART }}, m, F0, img, W = 540, H = 960;
        function setup() {{ pixelDensity(1); const c = createCanvas(W, H); c.parent('canvas-container'); c.elt.parentElement.style.cssText = 'width:auto;line-height:0'; c.elt.parentElement.parentElement.style.alignItems = 'flex-start'; c.elt.style.cssText = 'width:auto !important;height:min(88vh,960px) !important;max-width:100%;margin:auto;cursor:crosshair'; c.mousePressed(() => miette(mouseX * W / width, mouseY * H / height, 1)); img = createImage(W, H); initializeSystem(); document.querySelector('.loading').style.display = 'none'; }}
        // une miette : une odeur forte au centre, faible autour
        function miette(x, y, f) {{ const R = 46; for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {{ const X = Math.round(x + i), Y = Math.round(y + j), d = Math.hypot(i, j); if (d > R || X < 0 || Y < 0 || X >= W || Y >= H) continue; m.F[Y * W + X] += f * (d < 7 ? 90 : 26 * (1 - d / R) ** 2); }} }}
        function initializeSystem() {{ randomSeed(params.seed); m = new Moisi(W, H, params.cellules, params.seed, {{ sens: params.sens, angle: params.angle, tourne: params.tourne, reste: params.reste }}); for (let k = 0; k < params.miettes; k++) miette(random(40, W - 40), random(60, H - 60), 1); }}
        const rvb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
        function draw() {{ m.pas(); m.pas(); m.renouvelle(.002, 1); const A = rvb(params.fond), B = rvb(params.veine), D = rvb(params.crete); img.loadPixels(); const q = img.pixels, T = m.T, F = m.F; for (let i = 0, j = 0; i < T.length; i++, j += 4) {{ const v = T[i] / (T[i] + 26), k = Math.min(1, v / .62), r = Math.max(0, Math.min(1, (v - .55) / .35)), e = F[i] > 60 ? .9 : 0; for (let z = 0; z < 3; z++) {{ const c = (A[z] + (B[z] - A[z]) * k) + (D[z] - B[z]) * r * k; q[j + z] = c + ([240, 170, 60][z] - c) * e; }} q[j + 3] = 255; }} img.updatePixels(); image(img, 0, 0); }}
        function updateParam(nom, v) {{ params[nom] = parseFloat(v); document.getElementById(nom + '-value').textContent = v; if (nom === 'cellules' || nom === 'miettes') initializeSystem(); else m.p[nom] = params[nom]; }}
        function updateColor(nom, v) {{ params[nom] = v; document.getElementById(nom + '-value').textContent = v; }}
        {graine}function resetParameters() {{ params = {{ ...DEPART }}; for (const k in DEPART) if (k !== 'seed') {{ document.getElementById(k).value = DEPART[k]; document.getElementById(k + '-value').textContent = DEPART[k]; }} updateSeedDisplay(); initializeSystem(); }}
        window.addEventListener('load', updateSeedDisplay);
    </script>
</body>
</html>
'''
open(ici+'/page.html','w',encoding='utf8').write(s[:i]+js)
