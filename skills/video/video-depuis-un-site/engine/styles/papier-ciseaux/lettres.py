# Contours de lettres "coupées aux ciseaux" : Bowlby One simplifiée en facettes. usage : python lettres.py police.woff2 > lettres.js
import sys,json,math
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
f=TTFont(sys.argv[1]);gs=f.getGlyphSet();cm=f.getBestCmap();cap=f['OS/2'].sCapHeight or 1434
def flat(g):
    p=DecomposingRecordingPen(gs);gs[g].draw(p);out=[];cur=[]
    for op,a in p.value:
        if op=='moveTo':cur=[a[0]]
        elif op=='lineTo':cur.append(a[0])
        elif op=='qCurveTo':
            pts=list(a);p0=cur[-1]
            for i in range(len(pts)-1):
                c=pts[i];e=pts[i+1] if i==len(pts)-2 else ((pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2)
                for k in range(1,9):
                    t=k/8;cur.append(((1-t)**2*p0[0]+2*t*(1-t)*c[0]+t*t*e[0],(1-t)**2*p0[1]+2*t*(1-t)*c[1]+t*t*e[1]))
                p0=e
        elif op=='curveTo':
            p0=cur[-1];b,c,e=a
            for k in range(1,13):
                t=k/12;cur.append(tuple((1-t)**3*p0[i]+3*t*(1-t)**2*b[i]+3*t*t*(1-t)*c[i]+t**3*e[i] for i in(0,1)))
        elif op in('closePath','endPath'):out.append(cur)
    return out
def dp(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1;m=0;k=0
    for i in range(1,len(P)-1):
        d=abs((b[0]-a[0])*(a[1]-P[i][1])-(a[0]-P[i][0])*(b[1]-a[1]))/L if L>1 else math.hypot(P[i][0]-a[0],P[i][1]-a[1])
        if d>m:m,k=d,i
    return dp(P[:k+1],e)[:-1]+dp(P[k:],e) if m>e else [a,b]
def simp(P,e):
    if P[0]==P[-1]:P=P[:-1]
    far=max(range(len(P)),key=lambda i:math.hypot(P[i][0]-P[0][0],P[i][1]-P[0][1]))
    return dp(P[:far+1],e)[:-1]+dp(P[far:]+[P[0]],e)[:-1]
o={}
for ch in "ABCDEFGHIJKLMNOPQRSTUVWXYZ?!'’-.":
    if ord(ch) not in cm: continue
    g=cm[ord(ch)];o[ch]={"w":round(f['hmtx'][g][0]/cap,3),"c":[[[round(x/cap,3),round(-y/cap,3)] for x,y in simp(c,cap*.022)] for c in flat(g)]}
print("const LETTRES = "+json.dumps(o,ensure_ascii=False,separators=(',',':'))+";")
