# Une musique par film. usage : python musique.py <film> > son/index.html
# Unité : la croche, 0,25 s (120 à la noire). La partition est jouée trois tours de suite ; son.sh ne garde que celui du milieu,
# pour que les résonances de la fin débordent sur le début : la musique boucle comme l'image.
import sys
FILM=sys.argv[1]
V={}
def n(v,t,d,*p):V.setdefault(v,[]).append((round(t*2),max(1,round(d*2)),p))
def suite(v,t,P,tr=0):          # P : (note ou accord ou 0, durée)
    for p,d in P:
        if p:n(v,t,d,*[x+tr for x in (p if isinstance(p,tuple) else (p,))])
        t+=d
    return t
def vitrail():                  # 7 mesures : la nuit, le vol, le retour
    A=[(38,57,62,64,69),(43,55,62,66,71),(35,54,61,66,69),(40,55,62,66,71),(43,59,62,66,74),(45,57,62,64,69),(33,55,61,64,69)]
    for m,(b,*c) in enumerate(A):
        t=m*8;n('NA',t,8,b+12,*c[:3]);n('SB',t,7,b)
        for i,k in enumerate((0,1,2,3,2,3,1,2)):
            if m in(0,6) and i%2:continue
            n('HP',t+i,2,c[k]+(12 if i in(3,5) else 0))
    suite('FL',8,[(74,3),(76,1),(78,4),(81,3),(78,1),(76,4),(74,2),(71,2),(74,4),(78,3),(76,1),(74,2),(71,2),(69,6)])
    for t,p in((0,86),(4,81),(20,90),(25.5,93),(29,86),(30.5,88),(32,90),(46,81),(50,78),(53,74)):n('VE',t,3,p)
    return 56,{'NA':'warmpad gain=0.5','SB':'sinebass gain=0.45','HP':'harp gain=0.8','FL':'flute role=melody gain=0.55','VE':'glass gain=0.42'}
def ombres():                   # la mineur pentatonique ; la musique retient son souffle quand la lune est dans la barque
    n('LS',0,14,33,40);n('LS',14,10,31,38);n('LS',24,11,29,36);n('LS',35,11,31,43);n('LS',46,10,33,45)
    for i,p in enumerate((57,64,69,72,74,72,69,64)):n('GZ',i,2,p)
    for i,p in enumerate((69,72,76,81)):n('GZ',8.5+i*.5,1,p)                                   # lancer
    n('GZ',13,2,81,88);[n('GZ',14.5+i*.75,1.5,p) for i,p in enumerate((88,86,84,81,79,76,74,72,69,67,64,62))]   # la lune descend
    n('GZ',25,4,53,60,69);n('CL',26,3,93);n('CL',28.5,3,88);n('CL',31,3,91);n('GZ',29,4,57,64)
    [n('GZ',34.5+i*.5,1.5,p) for i,p in enumerate((57,60,62,64,67,69,72,74,76,79,81,84))];suite('GZ',41,[(88,2),(86,1),(84,2),(81,2),(79,1),(81,3),(76,2),(72,2)])
    suite('ER',2,[(76,4),(79,1),(76,1),(74,2),(72,3)]);suite('ER',15,[(81,3),(79,1),(76,3),(74,2)]);suite('ER',36,[(72,2),(76,2),(81,5),(79,1),(76,2),(74,1),(72,1),(69,5)])
    for t in(0,3,4,8,11,12,16,19,20,36,39,40,44,47,48,52):n('TB',t,.5,36)
    for t in(6,14,22,42,50):n('TA',t,.5,42)
    return 56,{'LS':'lowstr gain=0.42','GZ':'guzheng gain=0.8','ER':'erhu role=melody gain=0.42','CL':'bell gain=0.28','TB':'drums kit=lofi gain=0.4','TA':'drums kit=lofi gain=0.14'}
def points():                   # quatre saisons de quatre mesures à deux temps ; la même phrase, quatre instruments
    A=[(41,(57,60,64)),(48,(55,60,64)),(41,(57,60,64)),(48,(55,60,62)),(46,(57,62,65)),(41,(57,60,65)),(43,(58,62,65)),(48,(58,60,64)),(38,(57,60,65)),(45,(55,60,64)),(46,(53,57,62)),(45,(55,57,61)),(38,(57,60,65)),(46,(57,62,65)),(43,(58,62,65)),(48,(58,62,65))]
    AC=['HP','UK','GU','VI']
    for m,(b,c) in enumerate(A):t=m*4;n('CB',t,3.5,b);n(AC[m//4],t+1,1.5,*c);n(AC[m//4],t+2.5,1.5,*c)
    suite('FL',0,[(72,3),(76,1),(74,2),(72,2),(69,3),(72,1),(67,4)]);suite('CD',16,[(74,3),(77,1),(76,2),(72,2),(74,3),(79,1),(76,4)])
    suite('CO',32,[(69,3),(72,1),(71,2),(67,2),(65,3),(69,1),(64,4)]);suite('GL',48,[(81,3),(84,1),(82,2),(77,2),(79,3),(82,1),(76,4)])
    n('NA',16,16,57,65);n('NA',32,16,57,64);n('NA',48,16,58,65)
    return 64,{'CB':'bass gain=0.5','HP':'harp gain=0.7','UK':'uke gain=0.55','GU':'guitar gain=0.55','VI':'vibes gain=0.5','FL':'flute role=melody gain=0.6','CD':'strings gain=0.5','CO':'horn gain=0.55','GL':'glock gain=0.4','NA':'warmpad gain=0.26'}
def vase():                     # mi phrygien ; au retour, la mélodie est jouée à l'envers, comme la poursuite
    P=[(76,1),(77,1),(76,1),(74,1),(72,1),(74,1),(76,1),(71,1),(72,1),(71,1),(69,1),(67,1),(69,1),(71,1),(64,3)]
    for a,mel in((0,P),(24,P[::-1])):
        suite('FL',a,mel);suite('LU',a,mel,-12)
        for i in range(17):n('LY',a+i,1,(52,59,64,59,53,60,65,60)[i%8]);n('TB' if i%4 in(0,3) else 'TA',a+i,.5,36 if i%4 in(0,3) else 42)
        for i in range(16):n('HT',a+i+.5,.5,42)
        n('LS',a,17,40,47)
        n('LY',a+18,1,53,54);n('LY',a+19.5,1,53,54);[n('TB',a+20+i*.5,.5,36) for i in range(4)];n('LY',a+22,1,59);n('LY',a+22.5,1,62);n('LY',a+23,1,65);n('TA',a+22,.5,42);n('TA',a+23,.5,42)
    return 48,{'FL':'dizi role=melody gain=0.45','LU':'pluck gain=0.4','LY':'harp gain=0.85','LS':'lowstr gain=0.3','TB':'drums kit=acoustic gain=0.7','TA':'drums kit=acoustic gain=0.4','HT':'drums kit=acoustic gain=0.16'}
def cafe():                     # sur la pointe des pieds, puis stride à pleins doigts ; l'histoire a deux croches d'avance sur la vidéo
    def h(v,t,d,*p):n(v,(t-2)%56,d,*p)
    for i,(b,c) in enumerate(((36,(60,64)),(43,(59,65)),(36,(60,64)),(43,(59,65)))):t=i*4;h('CB',t,1,b);h('PZ',t+1,.5,*c);h('CB',t+2,1,b+7);h('PZ',t+3,.5,*c)
    for t,p in((1,76),(3,79),(4,77),(5,74),(8,76),(9,79),(10,84),(11,83)):h('CD',t,.75,p)
    for t in(12.5,14.5):h('PZ',t,.5,84,85)
    [h('CD',16+i*.5,.5,60+i) for i in range(9)];h('CU',21,.5,59,65,68);h('CU',22,1.5,60,64,70,76);h('TB',22,.5,38);h('TB',22,.5,49)
    G=[(41,48,(57,60,63)),(41,48,(57,60,63)),(46,41,(58,62,65)),(47,41,(59,62,65)),(48,45,(57,60,65)),(50,43,(59,62,65)),(48,43,(58,60,64)),(41,48,(57,60,65))]
    for m in range(4):
        for k in(0,1):b1,_,c=G[(m*2+k)%8];t=24+m*4+k*2;h('CB',t,1,b1);h('PI',t,1,b1-0);h('PI',t+1,.5,*c);h('TB',t,.5,36);h('TA',t+1,.5,38);h('HT',t+.5,.5,42);h('HT',t+1.5,.5,42)
    for t,d,p in((24,.5,77),(24.5,.5,81),(25,1,84),(26,.5,81),(26.5,1,84),(27.5,.5,82),(28,.5,82),(28.5,.5,86),(29,1,89),(30,.5,86),(30.5,1,88),(31.5,.5,89),(32,.5,84),(32.5,.5,81),(33,.5,77),(33.5,.5,79),(34,1,81),(35,.5,79),(35.5,.5,77),(36,1,79),(37,.5,76),(37.5,.5,74),(38,2,77)):h('FL',t,d,p);h('PH',t,d,p-12)
    h('CU',28,1,62,65,70);h('CU',32,1,60,65,69);h('CU',36,.5,58,64);h('CU',38,1,57,65)
    for t,p in((41,77),(42,76),(43,75),(44,74),(45,72),(46,70)):h('CD',t,1.2,p)                # bâillement
    h('CB',42,3,41);h('CB',46,3,36);h('PH',46,3,64,70);h('PZ',50,.5,72);h('PZ',51,.5,67);h('PZ',51.5,.5,67);h('PZ',52,.5,69);h('PZ',53,.5,67);h('CB',54,.75,35);h('CB',55,.75,36);h('PZ',54,.5,71);h('PZ',55,.5,72)
    return 56,{'CB':'bass gain=0.7','PI':'piano gain=0.4','PZ':'pizz gain=0.7','CD':'clav gain=0.35','CU':'brass gain=0.5','FL':'flute role=melody gain=0.6','PH':'piano gain=0.7','TB':'drums kit=acoustic gain=0.45','TA':'drums kit=acoustic gain=0.3','HT':'drums kit=acoustic gain=0.18'}
def bille():                    # chaque note est un choc de la bille ; le second tour monte d'une quarte
    for a,tr in((0,0),(26,5)):
        def m(v,t,d,*p):n(v,a+t,d,*[x+tr for x in p])
        for i in range(22):
            if i%8 in(0,3,6):m('BA',i,1,(33,33,40,36,36,31,31,28)[i//3%8])
            m('PL',i,.5,(57,64,69,72,71,69,64,60)[i%8])
        m('NA',0,11,57,60,64);m('NA',11,6,53,57,60);m('NA',17,9,55,59,62)
        m('CL',2,2,88);m('MA',4,1,45,57,69);[m('MA',5+i*.5,.5,p) for i,p in enumerate((69,71,72,74,76,79))];[m('MA',8+i*.5,.5,p) for i,p in enumerate((81,79,76,72))];m('MA',11,1,53,60,77)
        [m('CL',11.5+i*.5,1,p) for i,p in enumerate((77,81,84,89,84,81,77))];m('MA',15,1,72);m('MA',15.5,.5,76);m('MA',16,.5,79);m('MA',17,1,43,55,71);[m('MA',18+i*.5,.5,p) for i,p in enumerate((67,69,71,72,74,76))];m('MA',22,2,45,57,81);m('CL',22,3,93)
        for i in range(6):m('VI',22.5+i*.5,1,(69,72,76,81,84,88)[i])
        for t in(4,8,11,17,22):n('TB',a+t,.5,36)
        for t in range(1,22,2):n('HT',a+t,.5,42)
        for t in(6,14,20):n('TA',a+t,.5,38)
    return 52,{'BA':'synbass gain=0.5','PL':'pluck gain=0.28','NA':'warmpad gain=0.3','MA':'marimba role=melody gain=0.95','CL':'glass gain=0.3','VI':'vibes gain=0.45','TB':'drums kit=808 gain=0.6','HT':'drums kit=808 gain=0.12','TA':'drums kit=808 gain=0.25'}
def neon():                     # jazz de nuit ; la coupure de courant arrête l'orchestre, il ne reste que la souris
    for t,p in zip((0,2,4,6,8,10,12,14,16,18),(38,41,45,48,43,47,45,49,38,44)):n('CB',t,1.75 if t<18 else 1,p)
    for t,p in zip((38,40,42,44,46,48,50,52,54),(45,46,50,53,50,40,46,45,43)):n('CB',t,1.75,p)
    D9,G13,A7,BB,E5=(53,57,60,64),(53,57,59,64),(55,58,61,65),(53,57,60,62),(55,58,62,64)
    for t,d,c in((0,1.5,D9),(3,2.5,D9),(8,1.5,G13),(11,1,G13),(13,2,A7),(16,1,D9),(17.5,1.5,D9),(38,1.5,A7),(41,1.5,BB),(43,3,BB),(48,1.5,E5),(51,1,E5),(53,2,A7)):n('RH',t,d,*c)
    suite('VI',1,[(69,1),(72,.5),(74,1.5),(77,1),(76,.5),(74,.5),(72,1),(69,1),(71,1),(74,.5),(77,.5),(76,1),(74,1),(73,1),(76,1),(79,.5),(76,.5),(73,1),(74,.5),(77,.5),(81,.5),(80,.5)])
    suite('VI',40,[(74,1),(77,.5),(81,1.5),(79,1),(77,1),(74,1),(72,2),(70,1),(74,.5),(76,.5),(79,1),(77,1),(76,1),(73,1),(70,1)])
    for i,p in enumerate((86,89,86,84)):n('GL',2+i*3,.5,p)
    n('SB',19,2.5,26);n('TB',19,.5,36)                                                            # le levier tombe
    for t,p in((24.5,81),(26.5,86),(27.5,93),(28.5,93)):n('GL',t,1,p)                             # elle regarde, elle touche
    for t,p in((29.5,76),(30.5,74),(31.5,72)):n('RS',t,1.5,p)                                     # elle s'ennuie
    for i,p in enumerate((62,64,65,69,73)):n('PZ',33+i*.5,.5,p)
    for t,p in((36,86),(36.5,93),(37.5,98)):n('GL',t,.5,p)                                        # les tubes reprennent
    n('TB',36,.5,36);n('TC',38,.5,49)
    for a,b in((0,19),(38,56)):
        for t in range(a,b):
            if t%4 in(0,2,3):n('HT',t,.5,42)
            if t%4==2:n('TS',t,.5,38)
            if t%8 in(0,5):n('TB',t,.5,36)
    return 56,{'CB':'bass gain=0.75','RH':'rhodes gain=0.5','VI':'vibes role=melody gain=0.75','GL':'glock gain=0.3','RS':'rhodes gain=0.4','SB':'sinebass gain=0.6','PZ':'pizz gain=0.5','HT':'drums kit=lofi gain=0.2','TS':'drums kit=lofi gain=0.16','TB':'drums kit=lofi gain=0.35','TC':'drums kit=lofi gain=0.12'}
def azulejo():                  # guitare portugaise ; la tempête gagne avec les carreaux, le majeur revient avec le soleil
    A=[(0,45,(57,60,64)),(4,44,(56,59,64)),(8,43,(55,60,64)),(12,41,(57,60,65)),(16,41,(56,60,65)),(20,43,(59,62,65)),(24,36,(60,64,67)),(28,41,(60,65,69)),(32,45,(60,64,69)),(36,41,(57,60,65)),(40,38,(57,62,65)),(44,43,(59,62,65)),(48,36,(60,64,67)),(52,40,(56,62,64))]
    for t,b,c in A:
        orage=12<=t<24;n('CB',t,3.5,b)
        for i in range(8):
            k=(0,1,2,1,2,1,2,1)[i];n('GU',t+i*.5,.5,c[k] if i else b+12)
        if 4<=t<24:n('CD',t,4,*[x+(0 if t<12 else 12) for x in c])
        elif t>=24:n('CO',t,4,*c[:2])
        if 8<=t<24:
            n('TB',t+.5,.5,36);n('TB',t+2.5,.5,36)
            if orage:n('TB',t+1.5,.5,36);n('TB',t+3.5,.5,36);n('LS',t,4,b-5 if b>41 else b)
    for t,p in((14.5,(76,80,83)),(24.5,(84,88,91))):n('CL',t,4,*p)                                # l'éclair, puis le soleil
    n('TC',14.5,.5,49);n('TC',24.5,.5,49)
    def trem(t,p,d):                                                                              # notes doublées, comme à la guitarra
        for i in range(int(d*2)):n('PK',t+i*.5,.5,p)
    for t,p,d in((0,76,1.5),(1.5,77,.5),(2,76,1),(3,72,1),(4,74,1.5),(5.5,76,.5),(6,71,2),(8,72,1.5),(9.5,74,.5),(10,76,1),(11,79,1),(12,81,2),(24.5,79,1.5),(26,84,2),(28,81,1),(29,84,1),(30,81,1),(31,79,1),(40,77,1.5),(41.5,76,.5),(42,74,2),(44,71,1),(45,74,1),(46,79,2),(48,76,1.5),(49.5,79,.5),(50,76,2),(52,74,1),(53,71,1),(54,68,2)):trem(t,p,d)
    for i in range(8):n('HP',20.5+i*.5,1,(67,71,74,77,79,83,86,91)[i])                            # le jet monte
    suite('FL',16,[(80,2),(77,2)]);suite('FL',32,[(76,2),(72,1),(69,1),(72,2),(77,2)])                # la baleine salue
    for i in range(6):n('HP',34+i*.5,1,(84,81,77,72,69,65)[i])
    return 56,{'CB':'bass gain=0.6','GU':'guitar gain=0.75','PK':'uke role=melody gain=0.85','CD':'strings gain=0.34','CO':'warmpad gain=0.3','LS':'lowstr gain=0.4','TB':'drums kit=cinematic gain=0.5','TC':'drums kit=acoustic gain=0.13','CL':'glass gain=0.35','HP':'harp gain=0.75','FL':'horn gain=0.5'}
def grotte():                   # gouttes et flûte, puis la course au tambour ; la main se pose, trois souffles, la flamme meurt
    n('LS',0,12,26,38);n('LS',12,10,29,41);n('LS',22,11,31,43);n('LS',38,17,26,38);n('NA',33,22,50,57)
    for t,p in((0,86),(2.5,81),(7,89),(34,86),(36.5,81),(48,89),(51,86),(54.5,81)):n('GO',t,1,p)      # gouttes
    suite('FL',3,[(69,2),(72,1),(74,3),(72,.5),(69,.5),(67,2)]);suite('FL',14,[(74,2),(77,1),(79,2),(77,1),(74,2),(72,2),(74,1),(77,1),(81,3),(79,1),(77,1),(74,3)]);suite('FL',46,[(69,2),(67,1),(65,1),(62,4)])
    for t in range(12,33):                                                                        # galop : ta-da-dam
        for d in(0,.5) if t%2==0 else(0,):n('TB',t+d,.5,36)
        if t>=18 and t%2:n('TA',t+.5,.5,42)
        if t>=22 and t%4==2:n('TS',t,.5,38)
        n('KA',t,.5,(50,57,53,57,50,57,55,60)[t%8])
        if t>=20:n('KA',t+.5,.5,(62,65,62,67)[t%4])
    n('TB',38.5,.5,36);n('PI',38.5,8,26,38)                                                       # la paume contre la roche
    for i,t in enumerate((39,41,43)):n('TS',t,.5,42);n('CL',t,2,(62,65,69)[i])                       # trois souffles
    return 56,{'LS':'lowstr gain=0.36','NA':'warmpad gain=0.3','GO':'kalimba gain=0.45','FL':'flute role=melody gain=0.6','TB':'drums kit=cinematic gain=0.8','TA':'drums kit=lofi gain=0.2','TS':'drums kit=lofi gain=0.3','KA':'marimba gain=0.5','PI':'piano gain=0.6','CL':'glass gain=0.35'}
N,I=globals()[FILM]()
V={v:[(t+2*N*k,d,p) for k in range(3) for t,d,p in E] for v,E in V.items()}
NM=['C','^C','D','^D','E','F','^F','G','^G','A','^A','B']
def abc(m):
    o=m//12-5;s='='+NM[m%12] if NM[m%12][0]!='^' else NM[m%12]
    return s+(','*(-o) if o<0 else '') if o<=0 else s[:-1]+s[-1].lower()+"'"*(o-1)
def L(d):return '' if d==1 else str(d)
out=[]
FINT=N*6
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
T:'''+FILM+'''
M:4/4
L:1/16
Q:1/4=120
K:C
'''+'\n'.join(out)+'''
</script>
<script>
const tl=gsap.timeline({paused:true});tl.addLabel('scene:a',0);tl.fromTo('#s',{opacity:1},{opacity:1,duration:'''+str(N*3/4)+'''},0);
window.__timelines=window.__timelines||{};window.__timelines['film']=tl;
</script></body></html>''')
