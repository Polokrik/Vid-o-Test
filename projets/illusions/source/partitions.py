# Musiques des illusions. Même écriture que ../../petites-boucles/source/musique.py, qui charge ce fichier (croche = 0,25 s à 120).
def miroir():                   # le poisson joue l'air du chat en miroir : ce qui montait descend, autour du la
    A=[(69,1),(72,1),(74,2),(72,1),(69,1),(67,1),(69,1),(64,2),(65,1),(67,1)];G=[57,59,60,62,64,65,67,69,71,72,74,76,77,79,81]
    M=[(G[14-G.index(p)],d) for p,d in A]
    suite('PZ',0,A);suite('PZ',0,A,12);suite('VI',26,M);suite('GL',26,M,12);suite('PZ',52,[(69,1),(72,1),(76,2)])
    for i,p in enumerate((69,72,74,76,79,81,84,86,88,91,93,96)):n('HP',13+i,2,p);n('HP',13.5+i,2,69*2-p if 69*2-p>45 else 57)
    for i,p in enumerate((96,93,91,88,86,84,81,79,76,74,72,69)):n('HP',40+i,2,p);n('HP',40.5+i,2,max(45,138-p))
    for t,b,c in((0,45,(60,64)),(4,41,(60,65)),(8,48,(60,64)),(12,43,(59,62)),(16,45,(60,64)),(20,40,(59,64)),(26,45,(60,64)),(30,38,(62,65)),(34,41,(60,65)),(39,40,(56,59,64)),(44,41,(60,65)),(48,40,(56,62)),(52,45,(60,64))):n('CB',t,3,b);n('NA',t,4,*c);n('KA',t+2,1.5,*c)
    for t in(13,14.5,16,17.25,18.5,19.5,20.5,21.25,22,40,41.5,43,44.25,45.5,46.5,47.5,48.25,49):n('WB',t,.5,42)
    return 56,{'PZ':'pizz role=melody gain=0.75','VI':'vibes role=melody gain=0.75','GL':'glock gain=0.2','HP':'harp gain=0.5','CB':'bass gain=0.5','NA':'warmpad gain=0.3','KA':'kalimba gain=0.4','WB':'drums kit=lofi gain=0.14'}
def zootrope():                 # 90 à la noire : une noire = seize images = un tour des figures. Le manège prend de la vitesse, s'accroche, ralentit
    t=0;P=(60,67,64,72,67,76,72,79,76,84,79,88)
    for i,g in enumerate((2,1.75,1.5,1.5,1.25,1.25,1,1,.75,.75,.5,.5,.25)):
        if t<13.4:n('GL',t,1,P[i%12]+(12 if i>8 else 0));n('PZ',t,.75,P[i%12]-12);t+=g
    C=((48,(60,64,67)),(43,(59,62,65)),(48,(60,64,67)),(45,(60,64,69)),(41,(60,65,69)),(43,(59,62,67)),(48,(60,64,67)),(43,(59,62,65)),(41,(57,60,65)),(48,(60,64,67)),(43,(59,62,65)),(48,(60,64,67)))
    for i,(b,c) in enumerate(C):
        a=13.5+2*i;n('CB',a,.75,b);n('TB',a,.5,36);n('UK',a+1,.5,*c);n('TS',a+1,.5,38)
        for k in(0,.5,1,1.5):n('HT',a+k,.25,42)
    suite('AC',13.5,[(79,.5),(76,.5),(79,.5),(84,.5),(83,.5),(79,.5),(74,1),(76,.5),(79,.5),(84,.5),(88,.5),(86,.5),(84,.5),(81,1),(81,.5),(84,.5),(89,.5),(88,.5),(86,.5),(83,.5),(79,1),(88,.5),(84,.5),(79,.5),(76,.5),(77,.5),(79,.5),(74,1),(77,.5),(81,.5),(84,.5),(81,.5),(79,.5),(76,.5),(72,1),(74,.5),(76,.5),(77,.5),(83,.5),(84,1.5)])
    suite('BR',21.5,[(60,1),(65,1),(69,1),(67,1),(64,1.5),(60,.5)]);suite('GL',29.5,[(89,.5),(93,.5),(96,1),(91,.5),(88,.5),(84,1),(86,.5),(89,.5),(95,.5),(98,.5),(96,1)])
    t=37.75
    for i,g in enumerate((.25,.5,.5,.75,.75,1,1.25,1.5,1.75,2)):
        if t<48.5:n('GL',t,1,(96,91,88,84,79,76,72,67,64,60)[i]);n('PZ',t,.75,(84,79,76,72,67,64,60,55,52,48)[i]);t+=g
    n('NA',0,13,48,55,64);n('NA',37.5,12,48,55,64);n('TC',13.5,1,49)
    return 49.5,{'GL':'glock gain=0.4','PZ':'pizz gain=0.55','CB':'bass gain=0.65','TB':'drums kit=acoustic gain=0.4','UK':'uke gain=0.5','TS':'drums kit=acoustic gain=0.2','HT':'drums kit=acoustic gain=0.14','AC':'marimba role=melody gain=0.75','BR':'brass gain=0.35','NA':'warmpad gain=0.3','TC':'drums kit=acoustic gain=0.18'},90
def escalier():                 # gamme de Shepard : chaque marche monte d'un cran, l'aigu s'efface pendant que le grave revient, donc la gamme monte sans fin
    H=(0,2,4,5,7,9);W=((.80,'S0'),(.55,'S1'),(.34,'S2'),(.18,'S3'),(.09,'S4'));import math as m
    def pas(k,t,d):
        for o in range(6):
            p=33+12*o+H[k%6]
            if 33<=p<=100:
                w=m.exp(-((p-64)/17)**2);v=min(W,key=lambda x:abs(x[0]-w*.8))[1]
                if w>.06:n(v,t,d,p)
    marches=[(i*2,3+i) for i in range(12)]+[(50+i*2,14+i) for i in range(7)]
    for t,k in marches[:-0 or None]:
        if t<64:pas(k,t,1.9)
    for t in list(range(0,22,2))+list(range(50,64,2)):n('WB',t,.5,42);n('CB',t,1.5,(45,41,43,48)[(t//4)%4]);n('KA',t+1,.75,(76,72,74,79)[(t//4)%4])
    n('TR',22,14,59,65,68);n('TR',36,8,58,62,68);n('GL',24,2,95);n('GL',27.5,2,92)                 # le trou apparaît
    for i,p in enumerate((74,71,75,70,74,69,73,68)):n('PZ',27+i*1.75,.5,p)                          # il bat des bras
    suite('FL',30,[(83,.5),(82,.5),(81,.5),(80,.5),(79,2)]);suite('FL',41,[(67,.5),(69,.5),(71,.5),(74,.5),(76,.5),(79,.5),(83,.5),(86,2)])
    for i,p in enumerate((55,59,62,65,67,71,74,77,79,83,86,89)):n('HP',42+i*.62,2,p)                  # la caméra revient, tout se referme
    n('NA',0,22,48,55,60);n('NA',49.5,14.5,48,55,60);n('TB',22,.5,36)
    return 64,{'S0':'piano gain=0.72','S1':'piano gain=0.5','S2':'piano gain=0.32','S3':'piano gain=0.18','S4':'piano gain=0.09','WB':'drums kit=lofi gain=0.22','CB':'bass gain=0.3','KA':'kalimba gain=0.3','TR':'strings gain=0.34','GL':'glass gain=0.4','PZ':'pizz gain=0.7','FL':'flute role=melody gain=0.45','HP':'harp gain=0.5','NA':'warmpad gain=0.25','TB':'drums kit=cinematic gain=0.4'}
def cathedrale():               # sept travées ; cloches, voix de cordes et une lumière qui passe devant
    A=[(38,(57,62,65),(74,77,81)),(34,(58,62,65),(74,77,82)),(41,(57,60,65),(72,77,81)),(36,(55,60,64),(72,76,79)),(43,(58,62,67),(74,79,82)),(33,(57,61,64),(73,76,81)),(38,(57,62,66),(74,78,81))]
    for m_,(b,c,h) in enumerate(A):
        t=m_*8;n('LS',t,8,b,b+12);n('ST',t,8,*c);n('OR',t,7.5,b+12,*c);n('CL',t,6,h[2]);n('SB',t,7,b)
        for i,k in enumerate((0,1,2,1,2,0,1,2)):n('HP',t+i,2,h[k]+(12 if i in(4,7) else 0))
        for i in(3,6):n('GA',t+i+.5,2,h[i//3-1]+12)
    suite('HN',4,[(69,4),(70,3),(69,1),(65,4),(67,4),(72,3),(71,1),(67,4),(70,3),(74,1),(76,4),(73,4),(74,8)])
    suite('FL',28,[(84,2),(82,1),(79,1),(86,4),(85,2),(81,2),(88,4),(86,6)]);n('TB',0,1,36);n('TB',28,1,36)
    return 56,{'LS':'lowstr gain=0.34','ST':'strings gain=0.42','OR':'warmpad gain=0.38','CL':'bell gain=0.3','SB':'sinebass gain=0.4','HP':'harp gain=0.5','GA':'glass gain=0.26','HN':'horn role=melody gain=0.42','FL':'flute role=melody gain=0.4','TB':'drums kit=cinematic gain=0.45'}
def perles():                   # à chaque rotation les perles dégringolent, puis tombent toutes ensemble sur l'accord du portrait suivant
    X=[(38,(57,62,66),'GZ',[(74,1),(75,.5),(78,1),(81,1.5),(78,.5),(75,.5),(74,1)]),(45,(60,64,69),'FL',[(76,1.5),(72,1.5),(76,1.5),(69,1.5)]),(43,(59,62,67),'MA',[(79,.5),(74,.5),(71,.5),(74,.5),(79,.5),(83,.5),(79,1),(86,.5),(83,.5),(79,1)]),(48,(60,64,67),'BR',[(72,.5),(76,.5),(79,1),(76,.5),(79,.5),(84,1.5),(79,1)])]
    s=1
    for i,(b,c,v,M) in enumerate(X):
        t=i*16;n('CB',t,2.5,b);n('CB',t+3,1,b+7);n('CB',t+4.5,1.5,b);n('NA',t,7,*c);n('PI',t,3,*[x+12 for x in c]);n('GL',t,3,c[2]+24);suite(v,t+.5,M);n('TB',t,.5,36);n('TB',t+4.5,.5,36)
        for k in(1,2,3,4,5,6):n('HT',t+k,.5,42)
        d=X[(i+1)%4][1];g=sorted({x+o for x in (*c,*d) for o in(12,24)})
        for k in range(38):          # les billes : rares, serrées au milieu, puis alignées
            u=k/37;q=7+8.4*(.5+.5*(2*u-1)*abs(2*u-1)**.35);s=(s*7919+k*31)%10007;p=g[s%len(g)] if u<.8 else sorted(x+24 for x in d)[k%3];n(('KA','GA','PZ','MB')[k%4],q,.5,p) if 0 else n(('KA','GA','PZ','MB')[k%4],t+q,.5,p)
        n('ST',t+8,8,*[x for x in d]);n('SH',t+14,2,49) if 0 else None
    return 64,{'CB':'bass gain=0.6','NA':'warmpad gain=0.32','PI':'piano gain=0.45','GL':'glock gain=0.26','GZ':'guzheng role=melody gain=0.62','FL':'flute role=melody gain=0.6','MA':'marimba role=melody gain=0.75','BR':'brass role=melody gain=0.42','TB':'drums kit=acoustic gain=0.34','HT':'drums kit=lofi gain=0.12','KA':'kalimba gain=0.4','GA':'glass gain=0.26','PZ':'pizz gain=0.34','MB':'marimba gain=0.34','ST':'strings gain=0.16'}
def pavage():                   # un battement d'ailes = sept croches. Deux motifs qui s'emboîtent : les oies dans les temps forts, les poissons dans les trous
    A=[(43,(59,62,66)),(40,(59,62,67)),(45,(60,64,67)),(38,(60,62,66)),(47,(59,62,66)),(40,(59,64,67)),(48,(60,64,67)),(38,(57,60,66))]
    for m_,(b,c) in enumerate(A):
        t=m_*7;n('CB',t,2.5,b);n('CB',t+4,2.5,b+7);n('NA',t,7,*c)
        for k in(0,2,4,5.5):n('MA',t+k,.75,c[int(k)%3]+12);n('MA',t+k+.5,.5,c[(int(k)+1)%3]+12)
        for k in(1,3,5,6.5):n('VI',t+k,.75,c[(int(k)+2)%3]);n('VI',t+k+.5,.5,c[int(k)%3]-0)
        for k in(0,1.5,2,3.5,4,5.5,6):n('HT',t+k,.25,42)
        n('TB',t,.5,36);n('TB',t+4,.5,36)
    suite('FL',0,[(86,3),(83,1),(81,3),(79,4),(83,3),(88,3),(86,1),(84,3),(81,4),(78,3)]);suite('CO',28,[(66,4),(69,3),(71,4),(67,3),(72,4),(71,2),(67,1),(66,4),(62,3)]);suite('FL',42,[(84,3),(88,4),(86,3),(81,2),(84,2)])
    return 56,{'CB':'bass gain=0.55','NA':'warmpad gain=0.28','MA':'marimba gain=0.62','VI':'vibes gain=0.5','HT':'drums kit=lofi gain=0.12','TB':'drums kit=lofi gain=0.28','FL':'flute role=melody gain=0.55','CO':'horn role=melody gain=0.4'}
def cameleon():                 # mambo de poche ; quand les rayures s'en vont, l'orchestre s'arrête et tout le monde se regarde
    def rythme(a,b):
        for t in range(a,b):
            if t%8 in(0,3,6):n('CB',t,1,(43,43,50)[(0,3,6).index(t%8)]+(0 if (t//8)%2==0 else -5))
            if t%8 in(2,4,7):n('UK',t,.5,*((58,62,65) if (t//8)%2==0 else (57,60,64)))
            n('HT',t,.25,42);n('TB',t,.5,36) if t%8 in(0,5) else None;n('TS',t,.5,38) if t%8==4 else None
    rythme(0,17);rythme(42,60);suite('MA',0,[(74,1),(0,.5),(74,.5),(77,1),(74,1),(70,1),(67,1),(72,1),(0,.5),(72,.5),(76,1),(72,1),(69,1),(67,1),(70,.5),(74,.5),(79,1)])
    for t in(4.75,10.75,47.5):                                                                       # une vague de couleur
        for i,p in enumerate((98,94,91,86,82,79,74,70,67)):n('GL',t+i*.5,.75,p)
    for i in range(10):n('CR',17+i*.5,.25,42);n('PZ',17+i*.5,.5,86-i*3)                               # les rayures rentrent
    for t,p in((23,62),(24,66),(26,65),(27,69),(29,68),(30,72)):n('PZ',t,.75,p)                       # trois regards
    n('TR',22.5,10,61,67);suite('SQ',22.4,[(0,.1)]);n('BR',31.5,1,55,58)
    n('TS',33,.5,38);n('WB',33.5,.5,42);n('GL',33.5,2,103);n('CB',34,2,31);n('TB',34,.5,36)              # la langue claque
    suite('FL',35.5,[(79,.5),(78,.5),(79,1)])
    for i in range(10):n('CR',37.5+i*.5,.25,42);n('PZ',37.5+i*.5,.5,59+i*3)
    suite('MA',42,[(74,1),(77,1),(79,1),(82,1),(81,.5),(79,.5),(77,1),(76,1),(72,1),(69,1),(72,1),(74,1),(70,1),(67,1),(70,1),(76,1),(72,1),(69,1),(72,1)])
    return 60,{'CB':'bass gain=0.65','UK':'uke gain=0.42','HT':'drums kit=acoustic gain=0.16','TB':'drums kit=acoustic gain=0.36','TS':'drums kit=acoustic gain=0.2','MA':'marimba role=melody gain=0.75','GL':'glock gain=0.24','CR':'drums kit=lofi gain=0.2','PZ':'pizz gain=0.6','TR':'strings gain=0.18','SQ':'glass gain=0.1','BR':'brass gain=0.3','WB':'drums kit=lofi gain=0.4','FL':'flute role=melody gain=0.5'}
def fantome():                  # quatre animaux ; le son vit avec le mouvement et s'arrête net avec lui
    F=12.4
    for i in range(int(F)):                                                                       # le cheval : galop
        n('TB',i,.25,36);n('TB',i+.5,.25,36) if i%5 in(0,2) else None;n('HT',i+.5,.25,42);n('KA',i,.5,(50,57,62,57,53,60)[i%6])
    suite('BR',1,[(62,1.5),(65,.5),(69,2),(67,1),(65,1),(62,2),(69,1),(74,2)])
    n('LS',16,F,26,33);n('SB',16,F,26);suite('ER',17,[(57,2),(62,2),(60,1),(53,3),(55,1),(57,2)])      # la baleine
    for t,p in((17,86),(19.5,81),(22,89),(24.5,84),(26.5,77)):n('GA',t,1.5,p)
    for i in range(24):n('PZ',32+i*.5,.5,(74,81,77,84,79,86)[i%6]);n('HP',32+i*.5+.25,.5,(62,69,65,72)[i%4]) if i%2 else None   # l'oiseau
    suite('FL',33,[(81,1),(86,2),(84,.5),(81,.5),(79,2),(77,1),(81,3),(84,1)]);n('ST',32,F,58,62,65)
    for i in range(int(F)):                                                                       # le danseur
        n('TK',48+i,.25,36) if i%4 in(0,3) else None;n('TS',48+i,.25,38) if i%4==2 else None;n('HT',48+i,.25,42);n('HT',48+i+.5,.25,42);n('CB',48+i,.6,(38,45,41,45,36,43,40,43)[i%8]);n('UK',48+i+.5,.4,*((62,65,69) if i%8<4 else (60,64,67)))
    suite('MA',48.5,[(81,.5),(81,.5),(77,1),(79,.5),(76,1),(74,.5),(77,1),(81,1),(84,.5),(83,.5),(84,.5),(86,1.5),(81,1),(86,1)])
    for k in range(4):n('GO',k*16+13.6,1.5,(98,93,91,96)[k])                                          # dans le vide, une seule goutte
    return 64,{'TB':'drums kit=cinematic gain=0.6','HT':'drums kit=lofi gain=0.2','KA':'marimba gain=0.55','BR':'horn role=melody gain=0.5','LS':'lowstr gain=0.4','SB':'sinebass gain=0.55','ER':'erhu role=melody gain=0.36','GA':'glass gain=0.4','PZ':'pizz gain=0.55','HP':'harp gain=0.5','FL':'flute role=melody gain=0.55','ST':'strings gain=0.2','TK':'drums kit=808 gain=0.5','TS':'drums kit=808 gain=0.25','CB':'bass gain=0.6','UK':'uke gain=0.42','MA':'marimba role=melody gain=0.7','GO':'glass gain=0.3'}
def mondes():                   # vingt-quatre mondes de cinq croches ; le même élan, repris chaque fois par l'instrument du film traversé
    I=['WD','GZ','GK','DZ','VI','GU','BE','PZ','PI','ST','ER','BR','MA','CV','HN','HP','KA','UK','GZ','BR','FL','GA','RH','MA']
    A=[(48,(60,64,67)),(43,(59,62,67)),(45,(60,64,69)),(41,(60,65,69)),(48,(60,64,67)),(40,(59,64,67)),(41,(60,65,69)),(43,(59,62,65))]
    for i,v in enumerate(I):
        b,c=A[i%8];t=i*5;u=c[0]+12;w=c[1]+12;x=c[2]+12
        n('CB',t,1.75,b);n('CB',t+3,1.75,b+7);n('NA',t,5,*c);n('TB',t,.5,36);n('TB',t+3,.5,36)
        for k in range(5):n('HT',t+k,.25,42);n('OS',t+k,.75,(c[0],c[2],c[1],c[2],c[1])[k]+(12 if i%8>3 else 0))
        o=-12 if v in('HN','BR','ST','RH','GU') else 0;F=((u,x,u+12,x,w),(x,w,x,u+12,x),(w,x,u+12,w+12,u+12))[i%3]
        for k,p in enumerate(F):n(v,t+(0,1.5,2.5,3,4)[k],(1.25,.9,.5,.9,.9)[k],p+o)
        n('CY',t+4.5,.5,46);n('GL',t,2,x+12)
    return 120,{'CB':'bass gain=0.6','NA':'warmpad gain=0.3','TB':'drums kit=acoustic gain=0.4','HT':'drums kit=lofi gain=0.13','OS':'pluck gain=0.22','CY':'drums kit=lofi gain=0.1','GL':'glock gain=0.18','WD':'marimba gain=0.7','GZ':'guzheng gain=0.62','GK':'glock gain=0.4','DZ':'dizi gain=0.4','VI':'vibes gain=0.62','GU':'guitar gain=0.6','BE':'bell gain=0.3','PZ':'pizz gain=0.7','PI':'piano gain=0.6','ST':'strings gain=0.45','ER':'erhu gain=0.4','BR':'brass gain=0.42','MA':'marimba gain=0.7','CV':'clav gain=0.35','HN':'horn gain=0.5','HP':'harp gain=0.65','KA':'kalimba gain=0.7','UK':'uke gain=0.65','FL':'flute gain=0.55','GA':'glass gain=0.5','RH':'rhodes gain=0.5'}
def profils():                  # le tour ronronne ; elle parle (flûte), il répond (cor), ils rient, s'embrassent, et la terre s'écroule
    for t in range(0,50,2):n('WB',t,.5,42);n('CB',t,1.5,(45,52,43,50,41,48,40,47)[(t//4)%8] if t<43 else 45)
    for i,p in enumerate((57,60,64,67,69,72,76,79,81,84,88)):n('HP',2+i*.55,2,p)                       # la terre monte
    suite('PZ',8,[(76,1),(72,1),(74,1),(77,1),(81,2)])
    suite('FL',15,[(81,.5),(79,.5),(81,1),(84,.5),(83,.5),(79,1),(77,.5),(79,.5),(81,1.5)]);suite('HN',23,[(57,.5),(60,.5),(62,1),(60,.5),(57,.5),(55,1),(53,.5),(55,.5),(57,1.5)])
    for i in range(8):n('FL',30.5+i*.5,.4,(88,84)[i%2]);n('HN',30.75+i*.5,.4,(64,60)[i%2])           # fou rire
    for a,c in((13,(57,60,64)),(17,(59,62,65)),(21,(57,60,64)),(25,(53,57,62)),(29,(55,60,64)),(35,(57,62,65)),(39,(56,59,64))):n('GU',a,3.5,*c)
    suite('VI',35,[(76,1.5),(77,1.5),(81,1.5),(83,1.5)]);n('ST',40.4,3,57,64,69,73);n('GL',40.4,3,97);n('GL',41.4,2,100);n('HP',40.4,3,69,76,81,85)   # le baiser
    for i,p in enumerate((81,77,74,69,65,62,57,53,50,45)):n('PZ',43.2+i*.27,.5,p)                    # le col se pince, tout descend
    n('TB',46,.75,36);n('TC',46,.5,41);n('TB',48,.5,36);n('PI',46,3.5,33,45)
    suite('FL',47.5,[(76,.5),(75,.5),(76,1)]);suite('HN',48,[(52,.5),(51,.5),(52,1)])
    return 50,{'WB':'drums kit=lofi gain=0.12','CB':'bass gain=0.55','HP':'harp gain=0.5','PZ':'pizz gain=0.7','FL':'flute role=melody gain=0.6','HN':'horn role=melody gain=0.62','GU':'guitar gain=0.42','VI':'vibes gain=0.6','ST':'strings gain=0.4','GL':'glock gain=0.3','TB':'drums kit=cinematic gain=0.6','TC':'drums kit=acoustic gain=0.35','PI':'piano gain=0.5'}
def escargot():                 # course de bolides pour un seul concurrent ; au repos, l'orchestre se tait et les grillons s'en mêlent
    def course(a,b,sens=1):
        for t in range(a,b):
            n('TB',t,.25,36) if t%2==0 else n('TS',t,.25,38)
            for k in(0,.5):n('HT',t+k,.25,42)
            n('CB',t,.45,(45,45,52,45,50,45,43,44)[(t if sens>0 else -t)%8]);n('CB',t+.5,.45,(57,45,52,57,50,57,43,56)[(t if sens>0 else -t)%8]);n('UK',t+.5,.4,57,60,64)
    course(0,20);course(32,42);course(54,60)
    A=[69,72,76,81,79,76,72,76,69,72,76,81,84,83,81,79,77,81,84,89,88,84,81,79]
    for i,p in enumerate(A):n('SQ',i*.5,.5,p)
    for i,p in enumerate(A[::-1][:16]):n('SQ',12+i*.5,.5,p-2 if i%4==3 else p)                       # la même phrase à l'envers
    for i in range(12):n('PZ',20+i*.5,.5,45+3*i);n('BR',20+i*.5,.45,57+2*i)                          # il gonfle
    for i in range(12):n('PZ',26+i*.5,.5,90-3*i);n('GL',26+i*.5,.4,100-2*i)                         # il rapetisse
    n('LS',20,6,33,40);n('ST',26,6,69,72)
    for i,p in enumerate(A[:20]):n('SQ',32+i*.5,.5,p)
    for t in(42.5,43,44.5,45,46.5,47,48.5,49):n('CR',t,.25,42);n('CR',t+.25,.25,42)                    # grillons
    for i in range(10):n('PZ',43+i*.25,.25,(76,79)[i%2])                                              # le mètre se déroule
    suite('KA',45.5,[(72,1),(69,1),(64,1.5)]);n('CB',42,1,33);n('TC',42,.5,49)
    for i in range(8):n('BR',50+i*.5,.45,57+3*i);n('PZ',50+i*.5,.5,57+3*i)
    for i,p in enumerate((69,72,76,81,84,88,86,83,80,76,74,71)):n('SQ',54+i*.5,.5,p)
    return 60,{'TB':'drums kit=acoustic gain=0.45','TS':'drums kit=acoustic gain=0.2','HT':'drums kit=acoustic gain=0.13','CB':'bass gain=0.6','UK':'uke gain=0.34','SQ':'marimba role=melody gain=0.78','PZ':'pizz gain=0.6','BR':'brass gain=0.36','GL':'glock gain=0.26','LS':'lowstr gain=0.3','ST':'strings gain=0.2','CR':'drums kit=lofi gain=0.16','KA':'kalimba gain=0.7','TC':'drums kit=acoustic gain=0.2'}
