# Une danse de cour en ré dorien : bourdon de vièle, flûte, harpe, luth, tambour.
# usage : python musique.py > son/index.html     unité : croche = 0,25 s, 192 croches = 48 s
V={}
def n(v,t,d,*notes):V.setdefault(v,[]).append((round(t*2),round(d*2),notes))       # t et d en croches, pas de double croche
D=0 # do=0 ; 60 = do central
def b(*x):return x
# danse en ré dorien, trois croches par temps ; la fin passe à deux temps, sur le marteau
P1=[(69,2),(67,1),(65,2),(64,1),(65,1),(67,1),(69,1),(62,3),(69,2),(71,1),(72,2),(69,1),(67,1),(65,1),(64,1),(62,3)]
P2=[(74,2),(72,1),(71,2),(69,1),(71,1),(69,1),(67,1),(69,3),(72,2),(71,1),(69,2),(67,1),(65,1),(67,1),(64,1),(62,3)]
def air(v,t,P,tr=0,fin=999):
    for p,d in P:
        if t>=fin:break
        n(v,t,min(d,fin-t)*.92 if d>1 else d,p+tr);t+=d
def bourdon(v,t,d,*p):
    while d>0:n(v,t,min(6,d),*p);t+=6;d-=6
def tambour(t,fin,fort=1):
    while t<fin:
        n('TB',t,.5,36);n('TA',t+2,.5,38);n('HT',t+1,.5,42) if fort else None;n('TB',t+3,.5,36) if fort else None;n('TA',t+5,.5,38);t+=6
# titre : harpe seule, puis le tambour
for i,p in enumerate((50,57,62,65,69,65,62,57)):n('HP',i,2,p)
bourdon('VL',0,14,38,45);n('HP',8,2,62,69);n('TB',8,.5,36);n('TB',11,.5,36);n('TA',13,.5,38)
# la mer : toute la danse
air('FL',14,P1);air('HP',14,P1,-12);bourdon('VL',14,27,38,45);tambour(14,41);n('FL',38,3,62)
# Hastings : cordes graves, puis tout s'arrête quand la flèche touche
for i in range(7):n('LS',42+i,1,(38,38,41,38,38,43,45)[i],(45,45,48,45,45,50,52)[i]);n('TB',42+i,.5,36);n('TA',42.5+i,.5,38)
n('HP',50.5,1,63);n('LS',53,2,26,38)
# trois siècles : cors, pas de cour
for t,p in((55,62),(56,65),(57,69),(60,67),(61,65),(62,64),(63,62),(66,69),(67,71),(68,72)):n('CO',t,1 if t not in(57,63,68) else 3,p,p-12)
bourdon('VL',55,18,38,45)
for t in range(55,73,3):n('TB',t,.5,36);n('TA',t+2,.5,38)
# à table : luth et pizzicato
for k,t in enumerate(range(74,96,3)):c=((50,57,62),(48,55,60),(53,57,60),(50,57,62))[k%4];n('PZ',t,1,c[0]);n('LU',t+1,1,*c[1:]);n('LU',t+2,1,*c[1:])
for t,p in((78,69),(79,67),(81,65),(88,69),(90,71),(92,74)):n('HP',t,1,p)
# au tribunal : le même air, grave
air('LU',97,P1,-12,116);bourdon('VL',97,20,33,45);[n('TB',t,.5,36) for t in range(97,117,6)];n('BL',110,3,69);n('BL',113,3,74)
# les mots emménagent : la danse revient, puis arrêt net quand ils s'assoient
air('FL',117,P2,0,134);air('HP',117,P2,-12,134);bourdon('VL',117,17,38,45);tambour(117,134);n('HP',134,3,38,50);n('FL',136,1,69);n('FL',137,2,62)
# même orthographe : harpe, ombre du dragon, puis victoire
air('HP',140,P1);bourdon('VL',140,28,38,45);[n('LS',t,1,38,44) for t in(148,149,150,151)];[n('LS',t,1,41,45) for t in(152,153,154)]
for t in range(158,170,3):n('TB',t,.5,36);n('TA',t+2,.5,38)
n('FL',164,1,69);n('FL',165,1,71);n('FL',166,3,74);n('CO',164,4,50,57,62)
# la forge
F1=[(69,1),(69,1),(67,1),(65,1),(67,2),(69,2),(74,1),(72,1),(71,1),(69,1),(71,1),(72,1),(74,6)]
air('FL',170,F1);air('HP',170,F1,-12);air('CO',170,[(50,4),(53,4),(55,4),(50,8)]);bourdon('VL',170,20,38,45)
for t in range(170,190,2):n('TB',t,.5,36);n('TA',t+1,.5,38);n('HT',t+.5,.5,42);n('HT',t+1.5,.5,42)
n('HP',190,4,38,50,57,62);n('TB',190,.5,36)
I={'FL':'flute role=melody gain=0.8','HP':'harp gain=0.85','VL':'strings gain=0.38','LS':'lowstr gain=0.7','CO':'horn gain=0.5','PZ':'pizz gain=0.8','LU':'pluck gain=0.6','BL':'bell gain=0.35','TB':'drums kit=acoustic gain=0.9','TA':'drums kit=acoustic gain=0.4','HT':'drums kit=acoustic gain=0.25'}
NM=['C','^C','D','^D','E','F','^F','G','^G','A','^A','B']
def abc(m):
    o=m//12-5;s='='+NM[m%12] if NM[m%12][0]!='^' else NM[m%12]
    return s+(','*(-o) if o<0 else '') if o<=0 else s[:-1]+s[-1].lower()+"'"*(o-1)
def L(d):return '' if d==1 else str(d)
out=[]
FINT=194*2
for v,E in V.items():
    G={}
    for t,d,ns in E:
        if t in G:G[t]=(max(G[t][0],d),tuple(sorted(set(G[t][1]+ns))))
        else:G[t]=(d,tuple(ns))
    ts=sorted(G);seq=[];p=0
    for i,t in enumerate(ts):
        d,ns=G[t]
        if i+1<len(ts):d=min(d,ts[i+1]-t)
        d=max(1,d)
        if t>p:seq.append((p,t-p,None))
        seq.append((t,d,ns));p=t+d
    if p<FINT:seq.append((p,FINT-p,None))
    s='';
    for t,d,ns in seq:
        while d>0:
            r=16-t%16;q=min(r,d);d-=q
            s+=('z'+L(q)) if ns is None else ('['+''.join(abc(x) for x in ns)+']'+L(q)+('-' if d>0 else ''))
            t+=q;s+=' | ' if t%16==0 else ' '
    out.append(f'V:{v} inst={I[v]}\n{s.strip()}')
print('''<!doctype html><html lang="en" data-om-signature="off"><head><meta charset="utf-8"><script src="vendor/gsap.min.js"></script><script src="vendor/om.js"></script></head><body>
<div id="film" data-composition-id="film" data-width="1080" data-height="1920"><section id="s" style="position:absolute;inset:0;background:#111"></section></div>
<script type="text/vnd.abc" id="om-score">
X:1
T:You already speak French
M:4/4
L:1/16
Q:1/4=120
K:C
'''+'\n'.join(out)+'''
</script>
<script>
const tl=gsap.timeline({paused:true});tl.addLabel('scene:a',0);tl.fromTo('#s',{opacity:1},{opacity:1,duration:48},0);
window.__timelines=window.__timelines||{};window.__timelines['film']=tl;
</script></body></html>''')
