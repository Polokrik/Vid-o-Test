# Contours d'Inter 600 pour l'étiquette cousue. usage : python polices.py <dossier pk> > polices.js
import sys,json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
P=sys.argv[1];A="ABCDEFGHIJKLMNOPQRSTUVWXYZ";a=A.lower();N="0123456789";p=" .,:;!?'’-–&/%()"
F={"interb":("inter",600,A+a+N+p)}
o={}
def fnt(n,w):return TTFont(f"{P}/{n}/package/files/{n}-latin-{w}-normal.woff2")
for k,(n,w,ch) in F.items():
    f=fnt(n,w);gs=f.getGlyphSet();cm=f.getBestCmap();u=f["head"].unitsPerEm;s=1000/u;g={}
    for c in ch:
        if ord(c) not in cm:continue
        pen=SVGPathPen(gs,ntos=lambda v:str(round(v)));gs[cm[ord(c)]].draw(TransformPen(pen,(s,0,0,-s,0,0)));g[c]=[round(f["hmtx"][cm[ord(c)]][0]*s),pen.getCommands()]
    o[k]=g
print("const POLICES="+json.dumps(o,ensure_ascii=False,separators=(",",":"))+";")
