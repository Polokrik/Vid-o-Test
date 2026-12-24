# Contours des polices d'époque, réduits aux caractères utiles. usage : python polices.py <dossier pk> > polices.js
import sys,json
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.recordingPen import DecomposingRecordingPen
P=sys.argv[1];A="ABCDEFGHIJKLMNOPQRSTUVWXYZ";a=A.lower();N="0123456789";p=" .,:;!?'’-–&/%()"
F={"typer":("special-elite",400,A+a+N+p),"script":("pacifico",400,A+a+N+p),"slab":("alfa-slab-one",400,A+N+p),"chip":("press-start-2p",400,A+a+N+p),"lob":("lobster",400,A+a+N+p),"brush":("nanum-brush-script",400,A+a+N+p),"inter":("inter",400,A+a+N+p),"interb":("inter",700,A+a+N+p),"anton":("anton",400,A+N+p),"abril":("abril-fatface",400,A+a+N+p),"lime":("limelight",400,A+a+N+p)}
o={}
def fnt(n,w):return TTFont(f"{P}/{n}/package/files/{n}-latin-{w}-normal.woff2")
for k,(n,w,ch) in F.items():
    f=fnt(n,w);gs=f.getGlyphSet();cm=f.getBestCmap();u=f["head"].unitsPerEm;s=1000/u;g={}
    for c in ch:
        if ord(c) not in cm:continue
        pen=SVGPathPen(gs,ntos=lambda v:str(round(v)));gs[cm[ord(c)]].draw(TransformPen(pen,(s,0,0,-s,0,0)));g[c]=[round(f["hmtx"][cm[ord(c)]][0]*s),pen.getCommands()]
    o[k]=g
f=fnt("chango",400);gs=f.getGlyphSet();cm=f.getBestCmap();u=f["head"].unitsPerEm;cap=max(gs_y for gs_y in [f["OS/2"].sCapHeight or u*.7]);W={}
for c in A+N+"?!.,'-":
    if ord(c) not in cm:continue
    pen=DecomposingRecordingPen(gs);gs[cm[ord(c)]].draw(pen);C=[];cur=[]
    def lin(q0,q1,n=6):
        for i in range(1,n+1):cur.append((q0[0]+(q1[0]-q0[0])*i/n,q0[1]+(q1[1]-q0[1])*i/n))
    for op,z in pen.value:
        if op=="moveTo":cur=[z[0]]
        elif op=="lineTo":lin(cur[-1],z[0])
        elif op=="qCurveTo":
            z=list(z)
            if z[-1] is None:z=z[:-1];m=((z[-1][0]+z[0][0])/2,(z[-1][1]+z[0][1])/2);cur=[m];z.append(m)
            p0=cur[-1]
            for i in range(len(z)-1):
                q=z[i];e=z[i+1] if i==len(z)-2 else ((z[i][0]+z[i+1][0])/2,(z[i][1]+z[i+1][1])/2)
                for t in(.25,.5,.75,1):cur.append(tuple((1-t)**2*p0[j]+2*t*(1-t)*q[j]+t*t*e[j] for j in(0,1)))
                p0=e
        elif op=="curveTo":
            p0=cur[-1]
            for i in range(1,9):t=i/8;cur.append(tuple((1-t)**3*p0[j]+3*t*(1-t)**2*z[0][j]+3*t*t*(1-t)*z[1][j]+t**3*z[2][j] for j in(0,1)))
        elif op=="closePath":lin(cur[-1],cur[0]);C.append(cur)
    W[c]=[round(f["hmtx"][cm[ord(c)]][0]/cap,3),[[[round(x/cap,3),round(y/cap,3)] for x,y in q] for q in C]]
print("const POLICES="+json.dumps(o,ensure_ascii=False,separators=(",",":"))+";\nconst BULLE="+json.dumps(W,ensure_ascii=False,separators=(",",":"))+";")
