# Une musique par film. usage : python musique.py <film> [partitions.py] > son/index.html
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
def tricot():                   # galop de clochettes ; le fil qui file accélère, tout s'arrête nez à nez, puis cliquetis d'aiguilles
    th=[(79,.5),(81,.5),(83,1),(86,1),(88,.5),(86,.5),(83,1),(81,.5),(79,.5)]
    suite('GL',0,th);suite('PZ',0,[(p-24,d) for p,d in th])
    for t,b in((0,43),(2,50),(4,40),(6,47),(8,38)):n('CB',t,1,b);n('PI',t+1,.75,b+16,b+19,b+24)
    for t,p in((6.5,86),(7.5,88),(8.5,91)):n('PZ',t,.5,p)                                         # on tire
    G=[91,90,88,86,84,83,81,79,78,76,74,72,71,69,67,66,64,62,60,59,57,55];t=10;i=0
    while t<28.5:                                                                                  # les rangs filent, un aller, un retour
        k=int((t-10)/18.5*17);p=G[min(21,k+(i%8 if i%16<8 else 7-i%8)//2)];n('PZ' if i%2 else 'MA',t,.5,p);t+=1 if t<13 else .5;i+=1
    for j,b in enumerate((43,42,40,38,36,35,33,31,43)):n('CB',10+j*2,1,b);n('PI',11+j*2,.5,b+24,b+28)
    n('TB',22,.5,36);n('TB',28.5,.5,36);n('PI',28.5,1.5,43,55,59,62)
    for t,p in((30.5,71),(31.5,70),(33.5,83),(34.5,82)):n('VI',t,1,p)                               # ils se regardent
    for i in range(28):n('MA',37+i*.5,.5,(55,62,59,62,57,64,60,64,59,66,62,66,62,69,66,69,64,71,67,71,66,72,69,72,67,74,71,79)[i]+12)
    for t,b,c in((37,43,(59,62,67)),(41,48,(60,64,67)),(45,50,(62,66,69)),(49,43,(59,62,67))):n('CB',t,3,b);n('CD',t,4,*c)
    suite('GL',51,[(86,.5),(88,.5),(91,1),(90,.5),(86,.5),(83,1),(86,1)]);suite('PZ',51,[(62,1),(67,1),(66,1),(62,1),(57,1)])
    for t in [x for x in range(0,10)]+[x for x in range(37,56)]:n('HT',t,.5,42);n('HT',t+.5,.5,42)
    return 56,{'GL':'glock role=melody gain=0.42','PZ':'pizz gain=0.75','CB':'bass gain=0.6','PI':'piano gain=0.4','MA':'marimba gain=0.6','VI':'vibes gain=0.7','CD':'strings gain=0.34','HT':'drums kit=acoustic gain=0.1','TB':'drums kit=acoustic gain=0.45'}
def estampe():                  # koto et flûte ; un accord roulé par planche, puis l'averse
    E=[62,63,67,69,70,74,75,79,81,82,86,87]
    for t,c in((1.5,(38,50,57)),(4,(43,55,62)),(7,(39,51,58)),(9.5,(38,50,62))):
        n('GZ',t,3,*c);[n('GZ',t+.5+i*.5,.5,E[i+(2 if c[0]==43 else 0)]) for i in range(4)]
    n('TB',9.5,.5,36);n('TB',12.5,.5,36)
    for i in range(68):                                                                            # la pluie : notes piquées, irrégulières
        t=14.5+i*.5
        if t<48 and (i*7+i//5)%5<3:n('PK',t,.5,E[(i*5+i//7*3)%12]+(0 if i%3 else 12))
    for t,c in((14.5,(38,45)),(18.5,(38,45)),(22,(43,50)),(26,(39,46)),(30,(38,45)),(34,(43,50)),(38,(38,45)),(42,(39,46)),(45,(38,45))):n('GZ',t,2,*c);n('LS',t,3.5,c[0])
    for t in range(15,48):
        if t%4 in(0,3):n('TB',t,.5,36)
        if t%4==2:n('TA',t,.5,42)
    suite('FL',14.5,[(74,1.5),(75,.5),(74,1),(70,1),(69,3),(0,.5)]);suite('FL',22,[(81,1),(82,1),(86,2),(82,1),(81,1),(79,1.5),(75,1.5),(74,2),(70,1),(69,2.5)]);suite('FL',38,[(74,1),(75,1),(79,2),(75,1),(74,1),(70,1),(69,3)])
    n('CL',36.5,2,86);n('CL',37,2,93)                                                             # l'ombrelle s'est posée
    [n('GZ',48.5+i*.5,1,E[11-i]) for i in range(11)];n('GZ',54.5,2,38,50)
    return 56,{'GZ':'guzheng gain=0.85','PK':'pluck gain=0.22','LS':'lowstr gain=0.3','FL':'dizi role=melody gain=0.36','TB':'drums kit=cinematic gain=0.4','TA':'drums kit=lofi gain=0.12','CL':'bell gain=0.25'}
def popup():                    # boîte à musique ; valse de jour, berceuse de nuit, et le livre se referme
    [n('HP',2.5+i*.5,1,p) for i,p in enumerate((48,52,55,60,64,67,72,76,79,84,88,91))]
    for t,p in((4.5,72),(5,76),(5.5,79),(6,84),(6.5,88)):n('PZ',t,.5,p)
    J=[(48,(64,67)),(53,(65,69)),(55,(65,71)),(48,(64,67))]
    for m,(b,c) in enumerate(J):t=8+m*3;n('CB',t,1,b);n('PZ',t+1,.5,*c);n('PZ',t+2,.5,*c)
    suite('GL',8,[(79,1),(76,.5),(79,.5),(84,1),(81,1),(77,.5),(81,.5),(84,1),(83,1),(79,.5),(83,.5),(86,1),(84,2),(79,1)])
    n('CD',20,4,56,60,63);n('CD',24,4,53,58,62);[n('HP',20+i*.5,1,(56,60,63,68,72,75,80,84,77,74,70,65,62,58,53,50)[i]) for i in range(16)]   # le ciel tourne
    N=[(45,(57,60,64)),(41,(57,60,65)),(48,(55,60,64)),(43,(55,59,62)),(45,(57,60,64)),(41,(57,60,65)),(43,(55,59,65))]
    for m,(b,c) in enumerate(N[:6]):t=28+m*3;n('NA',t,3,*c);n('CB',t,2.5,b);[n('KA',t+i*.5,.5,(c[0],c[1],c[2],c[1]+12,c[2],c[1])[i]+12) for i in range(6)]
    suite('CL',28,[(76,2),(72,1),(77,1.5),(76,.5),(72,1),(79,2),(76,1),(74,3),(76,1),(81,1),(79,1),(77,1.5),(76,.5),(74,1)])
    n('CD',46,4,55,59,62,65);[n('HP',47.5+i*.5,1,p) for i,p in enumerate((91,88,84,79,76,72,67,64,60,55,52,48))];n('TB',53.5,.5,36);n('PI',53.5,2.5,36,48,55)
    return 56,{'HP':'harp gain=0.7','PZ':'pizz gain=0.55','CB':'bass gain=0.45','GL':'glock role=melody gain=0.5','CD':'strings gain=0.4','NA':'warmpad gain=0.36','KA':'kalimba gain=0.4','CL':'glass gain=0.62','TB':'drums kit=cinematic gain=0.4','PI':'piano gain=0.45'}
def cyanotype():                # les feuilles tombent en gouttes de piano ; la lumière monte ; l'eau passe en harpe ; le papillon danse
    for t,p in((0,84),(.5,79),(1,81),(1.5,76),(2,74),(2.5,79),(3,72),(3.5,86)):n('PI',t,2,p);n('KA',t,1,p-12)
    for i,c in enumerate(((53,60,64,67),(53,60,65,69),(52,59,64,67),(57,60,64,71))):n('CD',4+i*3.2,3.6,*c)
    suite('FL',5,[(72,2),(76,1),(79,3),(77,1),(76,1),(72,2),(74,1),(71,2.5)]);n('SB',4,6,41);n('SB',10.4,6,40)
    [n('KA',17+i*.5,.5,(91,88,84,81)[i%4]-i%3) for i in range(6)]
    [n('HP',20.5+i*.5,1.5,p) for i,p in enumerate((93,89,86,84,81,77,74,72,69,65,62,60,57,53))]      # l'eau descend
    V=[(53,(60,64,69)),(58,(62,65,69)),(55,(62,65,70)),(48,(60,64,70)),(53,(60,65,69)),(57,(60,64,67)),(58,(62,65,69))]
    for m,(b,c) in enumerate(V):t=28+m*3;n('SB',t,2,b-12);n('HP',t,1,b);n('PZ',t+1,.5,*c);n('PZ',t+2,.5,*c)
    suite('FL',28,[(81,1.5),(84,.5),(86,1),(82,1),(81,.5),(79,.5),(77,1),(79,1.5),(82,.5),(86,1),(84,3),(89,1),(88,.5),(86,.5),(84,1),(83,.5),(84,.5),(81,1.5),(82,.5),(79,1)])
    suite('GL',28.5,[(93,1),(0,2),(91,1),(0,2),(94,1),(0,2),(88,1),(0,2),(93,1),(0,2),(91,1)])
    [n('KA',47.5+i*.5,1,p) for i,p in enumerate((60,65,69,72,77,81,84,89))];n('CD',48,6,53,60,64);n('PI',52,3,89)
    return 56,{'PI':'piano gain=0.6','KA':'kalimba gain=0.42','CD':'warmpad gain=0.4','FL':'flute role=melody gain=0.55','SB':'sinebass gain=0.4','HP':'harp gain=0.68','PZ':'pizz gain=0.5','GL':'glock gain=0.22'}
def egypte():                   # harpe et hautbois de fantaisie ; le jour en procession, la nuit au serpent, le chat remet le tambour d'aplomb
    G=[50,51,54,55,57,58,60,62,63,66,67,69,70,72,74]
    for m in range(6):
        t=m*4;n('LO',t,2,38);n('TB',t,.5,36);n('TB',t+1.5,.5,36);n('TB',t+3,.5,36);n('CR',t+1,.5,42);n('CR',t+2.5,.5,42);n('CR',t+3.5,.5,42)
        [n('HP',t+i*.5,1,(50,57,62,57,66,62,57,62)[i]+(1 if m%3==2 and i%4==2 else 0)) for i in range(8)]
    suite('ER',2,[(74,2),(75,.5),(74,.5),(72,1),(70,2),(69,1.5),(70,.5),(72,1),(69,3),(66,1),(67,1),(69,1),(70,1),(69,.5),(67,.5),(66,1),(63,1),(62,3)])
    n('BO',24.5,3,38,45);n('CD',25,9,38,45,50)                                                     # le Soleil passe sous terre
    [n('HP',26+i,1.5,(50,51,57,54,50,51,58)[i]) for i in range(7)]
    suite('ER',30,[(50,1),(51,1),(50,1),(54,1.5),(51,1)],0);n('TB',34,.5,36);n('BO',35,3,37,38);n('LO',35,4,26)       # avalé
    for i in range(6):n('PZ',37+i*.5,.5,(62,63,66,67,69,70)[i])
    for t in(39.5,40.2,41.1,42):n('TB',round(t*2)/2,.5,38);n('PZ',round(t*2)/2,.5,74,75)
    n('BO',43.5,4,50,57,62,66);n('CR',43.5,.5,49);n('TB',43.5,.5,36)                               # recraché
    for m in range(3):
        t=44+m*4;n('LO',t,2,38);[n('TB',t+x,.5,36) for x in(0,1.5,3)];[n('CR',t+x,.5,42) for x in(.5,1,2,2.5,3.5)]
        [n('HP',t+i*.5,1,(50,57,62,66,69,66,62,57)[i]) for i in range(8)]
    suite('ER',44,[(74,1.5),(75,.5),(78,1),(75,1),(74,1.5),(72,.5),(70,1),(69,1),(66,1),(67,.5),(69,.5),(62,2)])
    return 56,{'HP':'harp gain=0.8','ER':'erhu role=melody gain=0.42','LO':'bass gain=0.5','TB':'drums kit=cinematic gain=0.45','CR':'drums kit=acoustic gain=0.16','BO':'brass gain=0.36','CD':'strings gain=0.3','PZ':'pizz gain=0.7'}
def sable():                    # bols et carillons, un anneau par accord ; la coccinelle en pizz ; le balai efface en descendant
    A=[(50,57,62),(48,55,62),(46,53,60),(50,57,64),(43,55,62),(45,57,64)]
    for m,c in enumerate(A):
        t=1+m*4.5;t=round(t*2)/2;n('GO',t,6,c[0]);n('PA',t,4.5,*c)
        [n('MB',t+i*.5,.5,(c[1],c[2],c[1]+12,c[2]+7,c[2]+12,c[1]+12,c[2]+7,c[2],c[1]+12)[i]+(12 if m>2 else 0)) for i in range(9)]
    suite('CL',2,[(81,2),(0,2.5),(79,2),(0,2.5),(84,2),(0,2.5),(86,2),(0,2.5),(83,2),(0,2),(88,3)])
    n('GO',28,6,38);n('CL',28,4,74,81,86)                                                          # fini
    for i,p in enumerate((74,76,77,76,79,77,76,74,72,74,81,79)):n('PZ',29.5+i*.5+(0 if i<8 else .5),.5,p)
    [n('MB',37+i*.5,.5,p) for i,p in enumerate((86,84,81,79,77,76,74,72,69,67,65,64,62,60,57,55,53,50,48,45))];[n('SH',37+i*.5,.5,42) for i in range(20)];n('PA',37,9,46,53,60);n('GO',47,5,38)
    [n('CL',49.5+i*.5,2,p) for i,p in enumerate((74,81,86,88,93))];n('PA',49,6,50,57,62)
    return 56,{'GO':'bell gain=0.5','PA':'warmpad gain=0.5','MB':'marimba gain=0.6','CL':'glass role=melody gain=0.62','PZ':'pizz gain=0.8','SH':'drums kit=lofi gain=0.1'}
def crayon():                   # ragtime de poche : le crayon gratte, la pluie pique, le bonhomme se moque, la gomme frotte
    def gratte(a,b):
        t=a
        while t<b:n('GR',t,.5,42);t+=.5
    gratte(1,9.5);[n('PI',1+i,.75,p) for i,p in enumerate((60,64,67,70,72,76,79,82,84))]
    for t,b,c in((10,48,(64,67,70)),(12,43,(65,67,71))):n('CB',t,.75,b);n('PI',t+1,.5,*c)
    suite('GU',10,[(84,.5),(79,.5),(76,.5),(79,.5),(84,1),(88,1)]);gratte(13.5,17.5)
    n('CB',14,1,46);n('CB',15,1,45);n('CB',16,1,44);n('CB',17,1,43)
    for i in range(14):n('PZ',18+i*.5,.5,(87,84,80,75,86,82,79,74,87,80,84,75,82,79)[i])
    suite('TR',18,[(56,1.5),(55,1.5),(54,1.5),(53,2)]);n('CB',18,2,41);n('CB',21,2,38)
    [n('PI',24.5+i*.5,.5,p) for i,p in enumerate((60,64,67,72,76))];n('TB',27,.5,36);n('GU',27,1,72,76,79,84)
    for m,(b,c) in enumerate(((48,(64,67,70)),(43,(65,67,71)),(48,(64,67,70)),(50,(62,66,72)))):t=28+m*2;n('CB',t,.75,b);n('PI',t+1,.5,*c)
    suite('PZ',28,[(76,.5),(77,.5),(78,.5),(79,1),(76,.5),(72,1),(74,.5),(75,.5),(76,.5),(72,.5),(74,1),(71,.5),(72,.5)]);gratte(28.5,35.5)
    suite('GU',36.5,[(79,.5),(79,.5),(76,.5),(81,.5),(79,1),(76,.5)])                              # nananère
    for m,(b,c) in enumerate(((48,(64,67,70)),(43,(65,67,71)),(48,(64,67,72)))):t=40+m*2;n('CB',t,.75,b);n('PI',t+1,.5,*c)
    suite('GU',40,[(84,.5),(83,.5),(81,.5),(79,.5),(77,.5),(76,.5),(74,.5),(72,1),(84,.5)]);n('TB',46.5,.5,38);n('CB',46.5,1,36)
    [n('GR',47.5+i*.5,.5,38 if i%2 else 42) for i in range(13)];[n('PI',48+i*.5,.5,p) for i,p in enumerate((82,79,76,72,70,67,64,60,58,55,52,48))]
    return 56,{'PI':'piano role=melody gain=0.6','GU':'uke gain=0.62','CB':'bass gain=0.5','PZ':'pizz gain=0.7','TR':'brass gain=0.4','TB':'drums kit=acoustic gain=0.4','GR':'drums kit=lofi gain=0.2'}
def rayonx():                   # bossa d'aérogare ; pas de loup quand le tapis s'arrête ; la bossa reprend comme si de rien n'était
    def bossa(t0,M,mel):
        for m,(b,c) in enumerate(M):
            t=t0+m*4;n('CB',t,1.5,b);n('CB',t+1.5,.5,b+7);n('CB',t+2,1.5,b+7);n('CB',t+3.5,.5,b)
            for x in(0,1,2.5):n('RH',t+x,.75,*c)
            for i in range(8):n('HT',t+i*.5,.5,42)
            for x in(0,1.5,3):n('HT',t+x,.5,37)
            n('BD',t,.5,36);n('BD',t+2,.5,36)
        suite('VI',t0,mel)
    bossa(0,[(41,(57,60,64)),(43,(58,62,65)),(45,(55,60,64)),(43,(59,62,65))],[(76,1.5),(72,.5),(74,1),(72,1),(70,1.5),(74,2.5),(79,1.5),(76,.5),(72,1),(76,1),(74,2),(71,1.5)])
    for i,(t,p) in enumerate(((16.5,41),(17.5,44),(18.5,47),(19.5,50))):n('PZ',t,.5,p);n('PZ',t+.5,.5,p+12)
    [n('MA',21+i*.5,.5,p) for i,p in enumerate((76,72,68,64,60))];n('PZ',23.5,.5,86,87);[n('MA',24+i*.5,.5,p) for i,p in enumerate((60,65,71,77))];n('VI',26,1.5,84)
    for i in range(8):n('CL',28+i*.5,.5,(60,67,62,65,60,68,63,67)[i])                               # croque
    for t in(33,36.2,39.4):t=round(t*2)/2;n('AL',t,1,81);n('AL',t+1.5,1,75)                          # alarme feutrée
    for t,p in((34.5,45),(36,44),(38,45),(40,44),(41.5,46)):n('CB',t,1,p);n('RH',t+.5,.5,p+15,p+21)
    n('PZ',42,.5,72);n('PZ',42.5,.5,72)
    bossa(43,[(41,(57,60,64)),(43,(58,62,65)),(43,(59,62,65))],[(76,1.5),(72,.5),(74,1),(72,1),(79,1.5),(77,.5),(74,1),(70,1),(71,1.5),(74,.5),(77,2)])
    return 56,{'CB':'bass gain=0.6','RH':'rhodes gain=0.55','VI':'vibes role=melody gain=0.72','HT':'drums kit=lofi gain=0.2','BD':'drums kit=lofi gain=0.4','PZ':'pizz gain=0.85','MA':'marimba gain=0.7','CL':'clav gain=0.3','AL':'tri gain=0.16'}
def gravure():                  # valse de foire qui monte ; berceuse ; le nez chatouille ; atchoum ; la dégringolade
    for m,(b,c) in enumerate(((43,(59,62,67)),(45,(60,62,66)),(47,(62,67,71)),(48,(60,64,67)),(50,(62,66,69)),(52,(64,67,71)))):
        t=m*3;n('TU',t,1,b-0);n('PI',t+1,.5,*c);n('PI',t+2,.5,*c)
    suite('FL',0,[(74,1),(79,1),(78,.5),(79,.5),(81,1.5),(78,.5),(74,1),(83,1),(81,.5),(79,.5),(83,1),(84,1.5),(83,.5),(84,1),(86,1),(88,.5),(86,.5),(85,.5),(86,.5),(91,2.5)])
    n('CD',18,5,55,59,62,67);suite('CL',18.5,[(91,1),(86,1),(83,1),(86,.5)])                        # la Lune dort
    for i in range(9):n('PZ',21+i*.5,.5,(86,87)[i%2]+(i//4))                                        # le fanion
    [n('LS',25+i*.5,.75,50+i*2,57+i*2) for i in range(8)];[n('TB',27+i*.5,.5,38) for i in range(4)]    # elle inspire
    n('BR',29,2,43,50,55,59,62);n('TB',29,.5,49);n('TB',29,.5,36);n('TB',29.5,.5,38)
    for i in range(24):n('FL' if i%2 else 'MA',30+i*.5,.5,98-i*2+(i%3))                              # il dégringole
    for i in range(12):n('TU',30+i,.5,55-i)
    n('PZ',42.5,.5,43,50);n('TU',42.5,1,31);n('TB',42.5,.5,36);n('PZ',43.5,.5,55,62);n('PZ',44.5,.5,50,57)
    for m,(b,c) in enumerate(((43,(59,62,67)),(48,(60,64,67)),(50,(60,62,66)))):t=45.5+m*3;n('TU',t,1,b);n('PI',t+1,.5,*c);n('PI',t+2,.5,*c)
    suite('FL',45.5,[(83,1),(79,1),(76,.5),(79,.5),(84,1.5),(83,.5),(81,1),(78,1),(74,.5),(76,.5),(78,1)]);n('TU',54.5,1,50)
    return 56,{'TU':'bass gain=0.62','PI':'piano gain=0.42','FL':'flute role=melody gain=0.55','CD':'strings gain=0.34','CL':'glass gain=0.6','PZ':'pizz gain=0.8','LS':'lowstr gain=0.5','BR':'brass gain=0.55','TB':'drums kit=acoustic gain=0.42','MA':'marimba gain=0.45'}
def sapins():                   # « O Tannenbaum » (air traditionnel), un instrument par tableau, puis tout l'orchestre devant le mur
    A=[(77,1.5),(77,.5),(77,3),(79,1),(81,1.5),(81,.5),(81,3),(81,1),(79,1),(81,1),(82,2),(76,2),(79,2),(77,2)]
    B=[(0,1),(84,1),(84,1),(81,1),(86,3),(84,1),(84,1),(82,1),(82,3),(82,1),(82,1),(79,1),(84,3),(82,1),(82,1),(81,1),(81,2),(72,2)]
    M=A+[(72,2)]+A+B+A+[(72,2)]
    V=['GT','ST','GT','BR','ER','HP','SQ','GS','KA','PI','HN','FL','MA','VI','HN','DZ','CV','PI','UK','BE'];t=0
    for p,d in M:
        if p:
            v=V[min(19,int(t//4))]
            n(v,t,d,p-(12 if v in('HN','BR','PI','GT') else 0));n('GL',t,d,p)
            if t>=80:
                for w,o in(('ST',0),('FL',0),('HN',-12),('PI',-12)):
                    if w!=v:n(w,t,d,p+o)
        t+=d
    F=(41,(57,60,65));C7=(48,(58,60,64));G=(43,(58,62,67));Bb=(46,(58,62,65))
    H=[F,F,G,(48,(58,60,64)),F,F,G,C7,F,C7,C7,F,F,F,G,C7]
    for m,(b,c) in enumerate(H):
        x=m*6;last=m in(3,7,15)
        n('CB',x,1.75,b);n('PZ',x+2,.75,*c);n('PZ',x+4,.75,*c)
        if last:n('CB',x+2,1.75,41);n('PZ',x+4,.5,57,60)
        for i in(2,4):n('TA',x+i,.5,42);n('TA',x+i+1,.5,42)
        if m>=13:n('CD',x,5.75,*c);n('TB',x,.5,36)
    for k in range(20):n('TI',k*4,.5,42)                                                             # chaque tableau tombe sur un grelot
    n('TB',80,.5,49);[n('HP',84+i*.5,1,(65,69,72,77,81,84,89,84,81,77,72,69)[i%12]) for i in range(12)]
    return 96,{'GL':'glock role=melody gain=0.2','GT':'guitar gain=0.7','ST':'strings gain=0.5','BR':'brass gain=0.4','ER':'erhu gain=0.42','HP':'harp gain=0.7','SQ':'sqlead gain=0.2','GS':'glass gain=0.7','KA':'kalimba gain=0.62','PI':'piano gain=0.6','HN':'horn gain=0.55','FL':'flute gain=0.55','MA':'marimba gain=0.7','VI':'vibes gain=0.72','DZ':'dizi gain=0.36','CV':'clav gain=0.4','UK':'uke gain=0.68','BE':'bell gain=0.4','CB':'bass gain=0.5','PZ':'pizz gain=0.46','CD':'strings gain=0.3','TA':'drums kit=acoustic gain=0.1','TI':'drums kit=acoustic gain=0.16','TB':'drums kit=acoustic gain=0.35'}
def affiche():                  # la machine se monte pièce par pièce ; vapeur ; départ ; la relève défile
    for i in range(112):
        t=i*.5
        if t<30 or t>=46:
            if i%4==0:n('TB',t,.5,36)
            if i%4==2:n('RI',t,.5,37)
    for m in range(8):
        r=(45,45,43,45,48,45,43,40)[m]
        if m<4:[n('LS',m*4+i*.5,.5,r+(0,12,7,12,0,12,8,12)[i]) for i in range(8)]
        else:[n('LS',m*4+i*.5,.5,r+(0,7,12,15,12,7,12,15)[i],r+12 if i%4==0 else r+7) for i in range(8)]
    for k in(4,8.2,5.4,9.5):n('MA',round(k*2)/2,1,57,64)
    n('BR',12.5,1.5,45,52,57);n('TB',12.5,.5,49);n('BR',16,1.5,48,55,60);n('TB',16,.5,49);n('BR',19,.5,57,60);n('BR',20,.5,60,64);n('PZ',21,.5,57,69);n('SN',22.5,.5,38);n('BR',23.5,1,57,60,64)
    for i in range(5):n('WH',26.5+i*.5,.5 if i<4 else 2.5,81,84,88)                                  # sifflet
    suite('HN',22,[(57,1),(60,1),(64,1.5),(62,.5),(60,1),(57,1),(59,1),(64,1)])
    t=31
    for d in(1.5,1.5,1,1,1,1,.5,.5,.5,.5,.5,.5,.5,.5,.5,.5,.5,.5,.5,.5):
        n('SN',t,.5,38);n('TB',t,.5,36);n('LS',t,.5,45,52);t+=d
    suite('BR',32,[(69,1.5),(72,.5),(76,2),(74,1),(72,1),(71,1),(69,1),(76,1.5),(79,.5),(81,3)])
    suite('PC',46,[(81,.5),(84,.5),(88,1),(86,.5),(84,.5),(83,1),(81,.5),(83,.5),(84,.5),(83,.5),(81,1),(76,1),(81,1)])
    for i in range(10):n('SN',46+i,.5,38);n('TU',46+i,.5,(45,52)[i%2])
    return 56,{'TB':'drums kit=acoustic gain=0.5','RI':'drums kit=acoustic gain=0.35','SN':'drums kit=acoustic gain=0.24','LS':'lowstr gain=0.62','MA':'marimba gain=0.6','BR':'brass gain=0.6','WH':'flute gain=0.35','HN':'horn role=melody gain=0.55','PZ':'pizz gain=0.7','PC':'flute role=melody gain=0.62','TU':'bass gain=0.45'}
def klimt():                    # valse lente : lui au violoncelle, elle à la flûte ; au contact, les deux airs s'échangent
    H=[(50,(57,62,65)),(48,(57,60,64)),(46,(58,62,65)),(45,(57,61,64)),(43,(58,62,67)),(48,(58,64,67)),(41,(57,60,65)),(46,(58,62,65)),(45,(57,61,67)),(45,(57,61,64))]
    for m in range(9):
        t=m*6;b,c=H[m]
        n('CB',t,2,b-0);n('HP',t+2,2,*c);n('HP',t+4,2,*c);n('PD',t,5.75,*c)
    n('CB',54,2,45);n('HP',54,2,57,61,64)
    suite('VC',0,[(62,3),(65,1),(69,2),(67,3),(64,1),(60,2),(62,4),(65,2),(64,3),(61,1),(57,2)])
    suite('FL',0,[(0,3),(81,1.5),(84,1.5),(0,3),(79,1.5),(76,1.5),(0,3),(77,1.5),(82,1.5),(0,3),(81,1.5),(76,1.5)])
    suite('FL',24,[(74,3),(77,1),(82,2),(79,3),(76,1),(72,2),(77,4),(81,2),(77,3),(74,1),(70,2)])                    # elle chante son air
    suite('VC',24,[(0,3),(67,1.5),(70,1.5),(0,3),(64,1.5),(67,1.5),(0,3),(69,1.5),(65,1.5),(0,3),(62,1.5),(65,1.5)])
    suite('VC',48,[(64,3),(67,1),(61,2),(57,2)]);suite('FL',48,[(0,3),(79,1.5),(73,1.5),(69,2)])
    for i in range(20):n('GL',17+i,.75,(81,86,89,93,89,86,84,88,91,96)[i%10])
    for i in range(12):n('GL',38+i*.5,.5,(93,89,86,81)[i%4]-(i//4)*2)
    return 56,{'CB':'bass gain=0.5','HP':'harp gain=0.62','PD':'strings gain=0.34','VC':'erhu role=melody gain=0.42','FL':'flute role=melody gain=0.6','GL':'glock gain=0.24'}
def persane():                  # luth pincé en mode de ré avec seconde augmentée ; la flûte est la huppe ; tambour sur cadre
    for m in range(14):
        t=m*4;b=(50,50,50,48,50,55,57,57,50,48,50,50,57,50)[m]
        n('BD',t,2,b-12);n('OU',t,.5,b);n('OU',t+1,.5,b+12);n('OU',t+1.5,.5,b+7);n('OU',t+2.5,.5,b+12);n('OU',t+3,.5,b+7);n('OU',t+3.5,.5,b+12)
        n('TB',t,.5,36);n('RI',t+1.5,.5,37);n('RI',t+2.5,.5,37);n('RI',t+3,.5,37)
    suite('SA',0,[(74,1),(75,.5),(74,.5),(72,.5),(74,1.5)]);suite('FL',3.5,[(81,.5),(82,.5),(81,.5),(78,.5),(79,.5),(81,2)])
    suite('SA',8.5,[(78,.5),(79,.5),(81,1),(79,.5),(78,.5),(75,1)]);suite('FL',11.5,[(86,.5),(84,.5),(82,.5),(81,1.5),(82,.5),(79,.5),(81,.5),(78,1)])
    suite('SA',17,[(74,.5),(74,.5),(75,.5),(78,.5),(79,.5),(81,.5),(82,1),(81,.5),(79,.5),(78,.5),(79,.5),(78,1),(75,1)])
    suite('FL',26,[(78,1),(79,.5),(81,1),(0,.5),(86,2.5)]);n('GL',28.5,2,86,90,93)                         # la fleur
    suite('SA',32,[(82,.5),(81,.5),(79,.5),(78,.5),(81,.5),(79,.5),(78,.5),(75,.5),(79,.5),(78,.5),(75,.5),(74,.5)]);suite('FL',38,[(74,1),(75,1),(78,1),(79,1),(81,2.5)])
    n('GL',44.5,2,81,86,90);suite('SA',45,[(78,.5),(79,.5),(81,1.5),(79,.5),(78,1),(75,1),(74,1)]);suite('FL',47,[(82,.5),(84,.5),(86,1.5),(84,.5),(82,.5),(81,1),(79,.5),(78,.5),(75,.5),(74,1)])
    n('PD',0,27.5,50,57);n('PD',28,27.5,50,57)
    return 56,{'BD':'bass gain=0.4','OU':'guitar gain=0.55','SA':'guzheng role=melody gain=0.6','FL':'flute role=melody gain=0.55','GL':'harp gain=0.5','TB':'drums kit=acoustic gain=0.34','RI':'drums kit=acoustic gain=0.2','PD':'strings gain=0.2'}
def papel():                    # son jarocho imaginaire à 6/8 contre 3/4 ; trompettes pour les deux danseurs
    P=[(43,(59,62,67)),(50,(60,62,66)),(50,(60,62,66)),(43,(59,62,67))];H=(P+[(48,(60,64,67)),(43,(59,62,67)),(50,(60,62,66)),(43,(59,62,67))])*2
    for m in range(14):
        t=m*4;b,c=(H+H)[m]
        n('GB',t,1,b);n('GB',t+2,1,b+(7 if b<50 else -5));n('GB',t+3,.5,b)
        for i in(.5,1,1.5,2.5,3,3.5):n('GT',t+i,.5,*c)
        n('TB',t,.5,36);n('RI',t+1,.5,37);n('RI',t+2.5,.5,37);n('RI',t+3.5,.5,37)
    suite('MA',0,[(79,.5),(83,.5),(86,.5),(83,.5),(79,1),(83,1),(81,.5),(84,.5),(90,.5),(84,.5),(81,1)])
    suite('T1',8.5,[(74,.5),(78,.5),(81,1),(84,.5),(83,.5),(81,.5),(79,1.5),(83,.5),(79,.5),(74,1)]);[n('MA',16+i*.5,.5,(76,79,84,79)[i%4],(72,76,79,76)[i%4]) for i in range(8)]
    n('T1',20,.5,79);n('T1',21,.5,83);n('MA',22,.5,86);n('MA',22.5,.5,91)
    a=[(83,1),(83,.5),(84,.5),(86,1),(83,1),(81,1),(81,.5),(83,.5),(84,1),(81,1),(78,1),(78,.5),(79,.5),(81,1),(84,1),(83,1.5),(81,.5),(79,2)]
    suite('T1',25,a);suite('T2',25,[(p-(4 if p in(83,81,86,84) and p!=81 else 3),d) for p,d in a]);[n('MA',25+i*.5,.5,(67,71,74,79)[i%4]) for i in range(32)]
    suite('MA',44,[(86,.5),(84,.5),(83,.5),(81,.5),(79,1),(74,1),(76,.5),(79,.5),(84,.5),(79,.5),(83,1),(79,1)]);suite('T1',52,[(74,.5),(78,.5),(81,.5),(78,.5),(79,1)])
    return 56,{'GB':'bass gain=0.62','GT':'guitar gain=0.42','TB':'drums kit=acoustic gain=0.3','RI':'drums kit=acoustic gain=0.26','MA':'marimba gain=0.62','T1':'brass role=melody gain=0.5','T2':'brass gain=0.3'}
def tangram():                  # bois et cordes pincées : cliquetis, poisson, bond du chat, valse de l'hirondelle, cocorico, vent
    for i in range(14):n('WB',i*.25*1.0//.5*.5+3.5 if i<8 else 6+(i-8)*.5,.5,(37,76)[0])
    for m in range(14):
        t=m*4;b,c=((43,(59,62,67)),(43,(59,62,67)),(48,(60,64,67)),(50,(60,66,69)),(43,(59,62,67)),(52,(59,64,67)),(45,(60,64,69)),(50,(60,66,69)),(43,(59,62,67)),(48,(60,64,67)),(45,(60,64,69)),(50,(60,66,69)),(48,(60,64,67)),(50,(60,66,69)))[m]
        n('CB',t,1,b);n('CB',t+2,1,b+(7 if b<48 else -5));n('UK',t+1,.5,*c);n('UK',t+3,.5,*c)
    suite('MA',0,[(79,.5),(83,.5),(86,1),(83,.5),(79,.5),(76,1),(74,.5),(79,.5),(83,1)])
    suite('GL',7.5,[(88,.5),(91,.5),(88,.5),(84,.5),(86,.5),(90,.5),(86,.5)])                       # bulles
    suite('PZ',10,[(43,.5),(46,.5),(47,.5),(50,.5)]);n('PZ',12.5,.5,55,62);n('PZ',13.5,.5,43,50,55);n('CR',14,.5,49)
    for i in range(8):n('MA',14+i*.5,.5,(91,86,88,83,84,79,81,86)[i])                                 # éclats
    suite('FL',18,[(91,1.5),(90,.5),(88,1),(86,1),(83,1.5),(86,.5),(88,1),(91,1),(93,1),(91,.5)])
    for i in range(10):n('MA',28+i*.5,.5,(88,84,81,86,83,79,84,81,78,79)[i])
    suite('CQ',34.5,[(79,.5),(83,.5),(86,.5),(91,1.5),(86,1)])                                       # cocorico
    for i in range(14):n('HP',38.5+i*.5,1,(67,71,74,79,83,86,91,86,83,79,74,79,83,86)[i])
    suite('FL',39,[(83,1.5),(81,.5),(84,1.5),(83,.5),(81,1),(79,1)]);
    for i in range(12):n('MA',46+i*.5,.5,(91,88,86,84,83,79,81,84,86,83,81,78)[i])
    n('MA',52,.5,79);n('MA',52.5,.5,83);n('MA',53,1,86);n('PZ',52,.5,55,62);n('MA',54.5,.5,81);n('MA',55,.5,78)
    for i in range(12):n('WB',46.5+i*.5,.5,37)
    return 56,{'CB':'bass gain=0.6','UK':'uke gain=0.5','MA':'marimba role=melody gain=0.7','GL':'glass gain=0.55','PZ':'pizz gain=0.75','CR':'drums kit=acoustic gain=0.2','WB':'drums kit=acoustic gain=0.3','FL':'flute role=melody gain=0.55','CQ':'brass gain=0.5','HP':'harp gain=0.5'}
if len(sys.argv)>2:exec(open(sys.argv[2]).read())                                                  # partitions d'un autre projet
N,I,*Q=globals()[FILM]();Q=Q[0] if Q else 120                                                        # troisième valeur facultative : le tempo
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
Q:1/4='''+str(Q)+'''
K:C
'''+'\n'.join(out)+'''
</script>
<script>
const tl=gsap.timeline({paused:true});tl.addLabel('scene:a',0);tl.fromTo('#s',{opacity:1},{opacity:1,duration:'''+str(N*90/Q)+'''},0);
window.__timelines=window.__timelines||{};window.__timelines['film']=tl;
</script></body></html>''')
