# Musiques des films « un film par skill ». Même écriture que ../../petites-boucles/source/musique.py, qui charge ce fichier (croche = 0,25 s à 120).
def poilu():                    # un pas lourd en sol ; frappe à 14,9, choc sur la tête à 28, l'oiseau revient à 48
    B=((43,(59,62,67)),(38,(57,60,66)),(43,(59,62,67)),(40,(59,64,67)),(36,(60,64,67)),(38,(57,60,66)))
    for i,(b,c) in enumerate(B[:3]):t=i*4;n('CB',t,1.25,b);n('BR',t,1,b);n('UK',t+1,.5,*c);n('CB',t+2,1.25,b+7);n('UK',t+3,.5,*c);n('TB',t,.5,36);n('TS',t+1,.5,42);n('TS',t+3,.5,42)
    suite('PZ',.5,[(67,.5),(71,.5),(74,1),(71,.5),(74,.5),(79,1),(78,.5),(76,.5),(74,1),(72,.5),(69,.5),(66,1),(67,1.5)])
    n('TR',12,2.7,60,66,69);[n('TT',12+i*.25,.25,38) for i in range(11)];n('PZ',13.5,.5,62)                                      # il prend son élan
    n('TB',14.9,1,36);n('TC',14.9,2,49);n('BR',14.9,1.5,43,55);[n('GL',15+i*.25,1,67+p) for i,p in enumerate((0,4,7,12,16,19,24,28,31))]            # frappe : le ballon monte
    n('NA',15.5,6,60,64,67,71);suite('VI',17.5,[(86,1.5),(83,1.5),(79,1.5)]);[n('FL',21.5+i*.5,.5,p) for i,p in enumerate((91,90,89,88,87,86,85,84,82,80,78,76,73))]      # il cherche, puis ça redescend
    for t in(20,22,24,25,26,26.5,27,27.5):n('PZ',t,.4,62 if t<25 else 61)
    n('TB',28,1,36);n('BR',28,2,36,43);n('BL',28,.5,76);n('GL',28.1,2,90,95);[n('GL',29+i*.75,.75,p) for i,p in enumerate((95,90,93,88,91))]               # choc, petites étoiles
    n('CB',30.5,1,43);n('PZ',33,.5,67);n('PZ',33.5,.5,66);n('BL',33.3,.4,64);n('BL',35.6,.4,62);n('CB',35,1,42)
    for i,(b,c) in enumerate((B[4],B[5],B[2],B[3],B[4])):t=36+i*4;n('CB',t,1.25,b);n('BR',t,1,b);n('UK',t+1,.5,*c);n('CB',t+2,1.25,b+7 if b+7<50 else b);n('UK',t+3,.5,*c);n('TB',t,.5,36);n('TS',t+1,.5,42);n('TS',t+3,.5,42)
    suite('PZ',36,[(76,1),(79,1),(84,1),(81,1),(78,.5),(81,.5),(86,1),(84,1),(81,1)]);suite('VI',44,[(83,1),(79,1),(74,1),(71,1)]);suite('FL',48,[(86,.5),(88,.5),(91,1),(88,.5),(86,.5),(83,1)]);suite('PZ',52,[(76,.5),(72,.5),(67,1),(69,.5),(66,.5),(62,1)])
    return 56,{'CB':'bass gain=0.6','BR':'brass gain=0.3','UK':'uke gain=0.5','PZ':'pizz role=melody gain=0.8','TR':'strings gain=0.3','TT':'drums kit=acoustic gain=0.16','TB':'drums kit=acoustic gain=0.45','TS':'drums kit=acoustic gain=0.16','TC':'drums kit=acoustic gain=0.2','GL':'glock gain=0.3','NA':'warmpad gain=0.26','VI':'vibes gain=0.55','FL':'flute role=melody gain=0.4','BL':'marimba gain=0.7'}
def flamant():                  # chaque gorgée monte d'un ton pendant que l'accord se vide ; éternuement à 32,2 : tout revient d'un coup
    P=[(41,(57,60,64,67)),(46,(58,62,65,69)),(43,(58,62,65)),(48,(58,64))]
    for i,(b,c) in enumerate(P):
        t=i*4;n('CB',t,2.5,b);n('CB',t+2.5,1.5,b+7 if b<46 else b);[n('GU',t+u,.75,*c) for u in((0,1.5,3),(.5,2,3.5),(0,1.5),(0,))[i]]
        for u in range(4 if i<3 else 2):n('HT',t+u,.4,42)
    for i,t in enumerate((1,3,5,7,8.5,10,11.5,13,14,15)):a=(65,67,69,70,72,74,76,77,79,81)[i];n('CL',t,.5,a);n('CL',t+.5,.75,a+3 if i%2 else a+4)              # glou, glou
    n('GL',17,3,93);suite('CL',17.5,[(84,1),(81,1),(77,2)]);n('GL',21,3,89);suite('PZ',22,[(77,.5),(81,.5),(84,1.5),(82,.5),(79,2)]);n('GL',26,2,96)     # rose, fier, sur du papier blanc
    [n('PZ',28+i*.5,.4,70+i) for i in range(8)];n('TR',29,3,61,64,67,70);n('TR',30.5,1.6,73,76,79)                                            # ça chatouille
    n('TB',32.2,1,36);n('TC',32.2,3,49);n('BR',32.2,1,41,53,57);[n('HP',32.4+i*.2,2,p) for i,p in enumerate((101,96,93,91,89,86,84,81,79,77,74,72,69,67,65,62,60,57,53))]
    for i,(b,c) in enumerate(((41,(57,60,65,69)),(50,(57,62,65,69)),(46,(58,62,65,70)),(48,(58,60,64,67)),(41,(57,60,64,67)),(48,(58,62,64)))):
        t=33+i*4;d=min(4,56-t);n('LS',t,d,*c[:3]);n('CB',t,2,b);[n('GU',t+u,.75,*c) for u in(.5,2) if t+u<55.5]
        if i:[n('HT',t+u,.4,42) for u in range(int(d))]
    suite('ST',34,[(81,2),(84,1),(86,3),(84,1),(82,1),(81,1),(82,2),(79,2),(77,1),(79,2),(76,3)]);suite('CL',45,[(84,.5),(82,.5),(81,1),(79,.5),(77,.5),(76,1)])
    return 56,{'CB':'bass gain=0.55','GU':'guitar gain=0.6','HT':'drums kit=lofi gain=0.12','CL':'marimba role=melody gain=0.7','GL':'glass gain=0.34','PZ':'pizz gain=0.55','TR':'strings gain=0.26','TB':'drums kit=cinematic gain=0.45','TC':'drums kit=acoustic gain=0.3','BR':'brass gain=0.3','HP':'harp gain=0.5','LS':'strings gain=0.34','ST':'strings role=melody gain=0.5'}
def dominos():                  # palindrome autour de 26, comme l'image : les dominos tombent, puis se relèvent sur les mêmes notes à l'envers
    A=((50,(62,65,69,74)),(46,(62,65,70,74)),(41,(60,65,69,72)),(48,(60,64,67,72)),(43,(58,62,67,70)),(45,(57,61,64,69)))
    def deux(v,t,d,*p):n(v,t,d,*p);n(v,52-t-d,d,*p)
    for i,(b,c) in enumerate(A):
        t=2+i*4;deux('CB',t,2,b-12 if b>45 else b);deux('LS',t,4,b,c[1])
        for k in range(16):
            if t+k*.25<26:deux('MA',t+k*.25,.25,c[(0,2,1,3,2,0,3,1)[k%8]]+(12 if (k//4)%2 else 0)-(12 if i>3 else 0))
        for u in(0,1,2,3):deux('TB' if u%2==0 else 'TS',t+u,.5,36 if u%2==0 else 42)
    [deux('BL',i*.5,.5,p) for i,p in enumerate((86,84,81,79))]                                                    # la bille roule
    for t,d,p in((3,1,81),(4,2,77),(6,1,79),(7,1,74),(8,1.5,77),(9.5,.5,76),(10,2,72),(12,1,74),(13,1,76),(14,2,79),(16,1,76),(17,1,72),(18,1.5,70),(19.5,.5,74),(20,2,79),(22,1,76),(23,1,73),(24,2,69)):deux('ST',t,d,p)
    n('TB',25.6,.5,36);n('GG',25.8,4,38);n('BR',25.8,2,38,50)
    return 52,{'CB':'bass gain=0.55','LS':'lowstr gain=0.3','MA':'marimba gain=0.6','TB':'drums kit=acoustic gain=0.38','TS':'drums kit=acoustic gain=0.15','BL':'glock gain=0.36','ST':'strings role=melody gain=0.42','GG':'drums kit=cinematic gain=0.4','BR':'brass gain=0.26'}
def myxo():                     # ré mineur pour le loup, ré majeur pour le cerf ; entre les deux, les fils cherchent (17 à 26, 42 à 51)
    n('LS',0,17,38,45);n('LS',17,9,38,44);n('LS',26,16.5,38,45,54);n('LS',42.5,8.5,37,46);n('LS',51,5,38,45);n('SB',0,17,38);n('SB',26,16.5,38)
    suite('ER',1.5,[(69,1),(74,4),(73,1),(74,3),(69,3)]);n('GA',6.8,3,86);n('GA',13.5,3,81);n('ER',53,3,69)                                             # le hurlement
    for a,b,H in((17,26,(62,63,65,68,69,70,74,75)),(42.5,51,(63,66,69,72,74,75,78,81))):
        t=a;i=0
        while t<b:n('HP',t,1.5,H[(i*5+i//3)%8]+(12 if i%3==0 else 0));t+=.5 if (t-a)<3 else .25;i+=1
        n('TR',a+2,b-a-2,H[0],H[3]);n('GA',a,3,H[5]+12)
    n('TB',26,1,36);n('TB',51,1,36);suite('HN',26,[(62,1),(69,3),(66,1),(69,1),(74,4),(71,1),(69,2),(66,3)])
    for t,c in((26,(62,66,69)),(30,(62,67,71)),(34,(62,66,69)),(38,(61,64,69))):n('ST',t,4,*c);[n('HP',t+i,2,c[(0,1,2,1)[i]]+12) for i in range(4)]
    for t in(0,2.5,8,10.5):n('TB',t,.5,36)
    for t in(29,33,37,41):n('GA',t,2,90)
    return 56,{'LS':'lowstr gain=0.42','SB':'sinebass gain=0.34','ER':'erhu role=melody gain=0.42','GA':'glass gain=0.3','HP':'harp gain=0.5','TR':'strings gain=0.22','TB':'drums kit=cinematic gain=0.4','HN':'horn role=melody gain=0.5','ST':'strings gain=0.32'}
def descente():                 # la basse descend avec le sous-marin ; un coup à chaque arrivée ; puis presque rien, sauf le sonar
    for t,b in((0,50),(4,50),(10,48),(14,48),(18.4,45),(22,45),(31.2,43),(36,43),(40,41)):n('CB',t,3.5,b);n('LS',t,4,b,b+7)
    for t in(10,18.4,31.2,40,57.6,69.6):n('TB',t,1,36);n('BR',t,1.5,38 if t<50 else 33,45 if t<50 else 40);n('CV',t+.5,.5,62,65);n('CV',t+1,.5,62,65)
    for i in range(41):
        t=i
        if t<44:n('HT',t,.4,42)
        if t<40 and i%4 in(0,3):n('TB',t,.5,36)
        if t<40 and i%8==6:n('SN',t,.5,38)
    suite('PZ',1,[(74,.5),(77,.5),(81,1),(79,1),(77,.5),(74,.5),(72,1),(74,1)]);suite('PZ',11,[(72,.5),(74,.5),(76,1),(74,1),(72,.5),(69,.5),(67,1)]);suite('PZ',19.5,[(69,.5),(72,.5),(74,1),(72,.5),(69,.5),(67,1),(64,1),(65,1.5)])
    for i,t in enumerate((24,28,34,44,48.5,53,57.6,62,66,70)):n('GA',t,3,(86,86,84,84,83,82,81,80,79,77)[i])                                                       # le sonar
    n('LS',44,14,33,40);n('LS',58,12,31,38);n('LS',70,5,29,36);n('SB',44,14,33);n('SB',58,12,31);n('CV',49.5,.4,50);n('CV',52.2,.4,50);n('CV',52.7,.4,49)                      # rien. toujours rien.
    [n('TT',74.4+i*.25,.25,38) for i in range(23)];[n('ST',74.4+i,1.2,p,p+7) for i,p in enumerate((50,53,57,60,62,65))]
    n('GG',80.2,3,36);n('TC',80.2,4,49);n('BR',80.2,4,38,45,50,57);n('ST',80.2,5,62,65,69,74);n('CB',80.2,4,38);suite('HN',83,[(69,1),(74,2),(72,1),(74,1),(77,3.5)]);n('LS',84.5,7,46,53)
    [n('HP',91.5+i*.4,1.5,p) for i,p in enumerate((50,53,57,60,62,65,69,72,74,77,81,84,86,89))];n('LS',92,8,45,52);n('GL',98,2,86)
    return 100,{'CB':'bass gain=0.65','LS':'lowstr gain=0.32','TB':'drums kit=cinematic gain=0.42','BR':'brass gain=0.36','CV':'clav gain=0.4','HT':'drums kit=lofi gain=0.13','SN':'drums kit=lofi gain=0.26','PZ':'pizz role=melody gain=0.75','GA':'glass gain=0.42','SB':'sinebass gain=0.36','TT':'drums kit=acoustic gain=0.15','ST':'strings gain=0.36','GG':'drums kit=cinematic gain=0.6','TC':'drums kit=acoustic gain=0.26','HN':'horn role=melody gain=0.5','HP':'harp gain=0.45','GL':'glock gain=0.3'}
def carnet():                   # le même motif de cinq notes tous les jours : seul sur le papier blanc (12 à 16 de chaque jour), puis confié à l'instrument de la nouvelle cabane
    M=(-5,0,2,4,0);TON=(0,5,7);CH=('VB','AC','KA')
    for y in range(3):
        o=32*y;a=TON[y];z=TON[(y+1)%3];v=CH[y];w=CH[(y+1)%3]
        # le soir : la cabane est finie, le motif en entier, puis il ralentit
        for t,d,q in((0,.5,-5),(.5,.5,0),(1,.5,2),(1.5,1.5,4),(3,1,7),(4,1,4),(5,1,2),(6,1.8,0)):n(v,o+t,d,72+a+q)
        for t,c in((0,(0,4,7)),(1,(0,4,7)),(2,(5,9,12)),(3,(5,9,12)),(4,(-3,0,4)),(6,(-4,0,5))):n('UK',o+t,.8,*[60+a+q for q in c])
        for t,b in((0,0),(2,5),(4,-3),(6,-4)):n('CB',o+t,1.7,(36 if a<6 else 36)+a+b if a+b>=0 else 48+a+b)
        n('TB',o,.5,36);n('TS',o+1,.5,42);n('TB',o+2,.5,36);n('TS',o+3,.5,42);n('PZ',o+5.4,.3,67+a);n('PZ',o+6,.3,67+a)                                  # deux petites tapes sur la couverture
        # la vague monte, puis tombe
        n('LS',o+7,4.8,36+a if a<6 else 31+a,43+a if a<6 else 38+a);n('TR',o+8,3.8,56+a,60+a,63+a);[n('HP',o+8+i*.25,.6,48+a+(0,3,8,12)[i%4]+12*(i//4)) for i in range(15) if 48+a+(0,3,8,12)[i%4]+12*(i//4)<100]
        n('GG',o+11.8,3,36);n('TC',o+11.8,4,49)
        # papier blanc : la boîte à musique, dans le ton du lendemain
        for i,q in enumerate(M):n('GL',o+12.6+i*.75,1.5 if i<4 else 3,84+z+q-(12 if z>6 else 0))
        # l'eau se retire, réveil, un regard à gauche, un regard à droite
        n('WP',o+17,6,48+z,55+z,60+z,64+z);n('CB',o+20,.8,36+z);n('PZ',o+21.1,.4,64+z);n('PZ',o+21.7,.4,60+z);n('PZ',o+22,.3,67+z);n('PZ',o+22.4,.3,63+z);n('TB',o+23.1,.5,36)
        # le carnet s'ouvre et le plan en sort
        [n('HP',o+23.8+i*.16,1.4,p) for i,p in enumerate(sorted(48+z+k+12*h for h in range(3) for k in(0,2,4,7)))]
        # une note par pièce qui se pose
        for i,q in enumerate((0,4,7,5,9,12,7,11,14,12,16,19)):n(w,o+25+i*.5,.5,60+z+q);n('TT',o+25+i*.5,.25,38 if i%2 else 42)
        for t,b in((25,0),(26.5,5),(28,7),(29.5,0)):n('CB',o+t,1.2,36+z+b);n('TB',o+t,.5,36)
        for t,c in((25,(0,4,7)),(26.5,(5,9,12)),(28,(7,11,14)),(29.5,(0,4,12))):n('UK',o+t,.7,*[60+z+q for q in c]);n('UK',o+t+.75,.5,*[60+z+q for q in c])
        n('GL',o+31,1,84+z-(12 if z>6 else 0),91+z-(12 if z>6 else 0));n('TC',o+31,1,42);n('UK',o+31,.8,60+z,64+z,67+z)
    return 96,{'VB':'vibes role=melody gain=0.7','AC':'accordion role=melody gain=0.4','KA':'kalimba role=melody gain=0.75','UK':'uke gain=0.45','CB':'bass gain=0.55','PZ':'pizz gain=0.7','LS':'lowstr gain=0.42','TR':'strings gain=0.26','HP':'harp gain=0.45','GL':'glock gain=0.5','WP':'warmpad gain=0.3','TB':'drums kit=acoustic gain=0.35','TS':'drums kit=lofi gain=0.14','TT':'drums kit=lofi gain=0.16','TC':'drums kit=acoustic gain=0.3','GG':'drums kit=cinematic gain=0.45'}
