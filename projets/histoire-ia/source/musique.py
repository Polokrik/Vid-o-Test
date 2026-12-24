# Même motif de quatre notes (la, ré, fa, mi : une question qui ne se referme pas), rejoué avec les instruments de chaque époque.
# usage : python musique.py > son/index.html     unité : croche = 0,25 s, 192 croches = 48 s
V={}
def n(v,t,d,*notes):V.setdefault(v,[]).append((round(t*2),round(d*2),notes))       # t et d en croches, pas de double croche
def mot(v,t,ds,tr=0,oc=0,ch=(9,14,17,16)):
    for d,p in zip(ds,ch):n(v,t,d*.95 if d>1 else d,p+tr+12*oc);t+=d
    return t
D=0 # do=0 ; 60 = do central
def b(*x):return x
# 1950 : piano et contrebasse, club de jazz
for t,c in((0,(50,57,60,65)),(4,(50,57,60,65)),(8,(48,55,58,64)),(12,(45,55,61,64))):n('PN',t+1,1,*c);n('PN',t+3,1,*c)
for i,p in enumerate((38,41,45,44,43,46,45,41,38)):n('BS',i*2,2,p)
mot('PN2',11,(1,1,1,4),60)
# 1956 : vibraphone, exotisme de carte postale
T=18
for k in range(7):
    c=((53,57,60),(50,53,57),(55,58,62),(48,52,58))[k%4];n('MA',T+k*4+1,1,*c);n('MA',T+k*4+2.5,.5,*c);n('MA',T+k*4+3,1,*c);n('BS',T+k*4,2,c[0]-12);n('BS',T+k*4+2,2,c[0]-5)
    n('DR',T+k*4,.5,36);n('DR',T+k*4+2,.5,38);[n('HT',T+k*4+j,.5,42) for j in range(4)]
mot('VB',T+1,(1,1,1,3),63);mot('VB',T+9,(1,1,1,2),63);mot('VB',T+14,(.5,.5,1,2),65);mot('VB',T+19,(1,1,1,3),63);n('VB',T+25,1,72);n('VB',T+26,2,77,81)
# 1966 : guitare, bourdon, batterie carrée
T=46
for j in range(18):n('GT',T+j,.5,*((50,57,62) if j%8<5 else (48,55,60)));n('BS',T+j,1,(38,38,50,38,36,38,41,36)[j%8]);n('HT',T+j,.5,42)
for j in range(0,18,2):n('DR',T+j,.5,36 if j%4==0 else 38)
mot('LD',T+2,(1,1,1,3),60);mot('LD',T+10,(1,1,1,4),60)
# 1973 : punk, puis plus rien
T=64
for j in range(20):p=(50,50,53,48)[j//5%4];n('SW',T+j*.5,.5,p-12,p-5,p);n('BS',T+j*.5,.5,p-12)
for j in range(5):n('DR',T+j*2,.5,36);n('DR',T+j*2+1,.5,38);n('HT',T+j*2,.5,42);n('HT',T+j*2+1,.5,42)
n('SW',T+10,2,38,45,50);n('LS',T+11,5,38,45)
# 1997 : puce
T=80
for j in range(28):a=(62,65,69,74)if j<8 else(60,64,67,72)if j<16 else(58,62,65,70)if j<20 else(57,61,64,69);n('CP',T+j*.5,.5,a[j%4])
for j in range(14):n('TR',T+j,.5,(38,38,36,36,34,33,33)[j//2]+(12 if j%2 else 0));n('DG',T+j,.5,36 if j%2==0 else 38)
mot('CL',T+1,(1,1,1,2),72);mot('CL',T+7,(.5,.5,1,3),72)
# 2012 : ukulélé, clochettes et claquements de mains
T=94
for k in range(5):
    c=((53,57,60,65),(48,55,60,64),(50,57,62,65),(46,53,58,62),(53,57,60,65))[k];[n('UK',T+k*4+j,.5,*c) for j in(0,1,1.5,2.5,3,3.5)];n('BS',T+k*4,2,c[0]-12);n('BS',T+k*4+2,1,c[0]-12)
    n('DR',T+k*4,.5,36);n('DR',T+k*4+2,.5,36);n('CLP',T+k*4+1,.5,39);n('CLP',T+k*4+3,.5,39)
mot('GL',T+2,(1,1,1,2),75);mot('GL',T+10,(1,1,1,2),75);n('GL',T+16,.5,77);n('GL',T+16.5,.5,81);n('GL',T+17,2,84)
# 2016 : cithare, puis silence avant la pierre
T=114
for t,p in((0,50),(1.5,57),(3,62),(6,60),(7.5,57),(11,50),(12,53),(13,57),(14.5,55)):n('GZ',T+t,2,p)
n('GZ',T+21.5,3,50,57,62);n('BL',T+21.5,3,69)
# 2022 : nappe, puis la foule
T=140
n('PD',T,7,50,57,64,69);n('PD',T+7,7,46,53,60,65);n('PD',T+14,7,48,55,62,67);n('PD',T+21,7,50,57,65,72)
mot('SP',T+4,(1,1,1,3),60)
for j in range(28):n('SP',T+14+j*.5,.5,(62,69,74,77,76,74,69,65)[j%8]+(12 if j>=14 and j%2 else 0))
for j in range(14):n('KK',T+14+j,.5,36) if j%2==0 else n('CLP',T+14+j,.5,39)
for j in range(0,14,2):n('SB',T+14+j,2,(36,36,38,38,41,43,45)[j//2])
# fin : une note par époque, puis la question au piano
T=168
for i,(v,p) in enumerate((('PN2',69),('VB',74),('LD',77),('SW',62),('CL',84),('GL',89),('GZ',62),('SP',86))):n(v,T+i*.5,1 if v!='SW' else .5,p)
n('PD',T+4,10,38,50,57,65);mot('PN2',T+5,(1,1,1,5),60);n('PD',T+14,10,46,53,57,62);mot('PN2',T+14,(1,1,1,2),60);n('PN2',T+19,5,50,57,62,69,76)
I={'PN':'piano gain=0.55','PN2':'piano role=melody gain=0.95','BS':'bass gain=0.75','MA':'marimba gain=0.5','VB':'vibes role=melody gain=0.9','GT':'guitar gain=0.6','LD':'sqlead role=melody gain=0.45','SW':'saw gain=0.55','LS':'lowstr gain=0.5','CP':'chip gain=0.35','CL':'chip role=melody gain=0.55','TR':'tri gain=0.8','UK':'uke gain=0.8','GL':'glock role=melody gain=0.55','GZ':'guzheng role=melody gain=1.0','BL':'bell gain=0.35','PD':'warmpad gain=0.6','SP':'synpluck gain=0.6','SB':'sub gain=0.7','DR':'drums kit=acoustic gain=0.75','HT':'drums kit=acoustic gain=0.35','DG':'drums kit=gated gain=0.65','KK':'drums kit=808 gain=0.75','CLP':'drums kit=808 gain=0.45'}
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
T:Can machines think?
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
