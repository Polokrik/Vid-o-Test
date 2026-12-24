"""Musique originale : partition écrite ici, jouée par FluidSynth sur des échantillons CC0 (VCSL, VSCO 2 CE). usage : musique.py <dossier des .sf3>"""
import json, os, subprocess, sys
import numpy as np, soundfile as sf, mido
from concurrent.futures import ThreadPoolExecutor
H=os.path.dirname(os.path.abspath(__file__))+('-en' if os.environ.get('LANGUE')=='en' else ''); SFD=sys.argv[1]; TMP=sys.argv[2] if len(sys.argv)>2 else '/tmp/ep-stems'; os.makedirs(TMP,exist_ok=True)
I=json.load(open(H+'/info.json')); T=I['T']; END=T['end']; SR=48000; rng=np.random.default_rng(7)
N={n:i for i,n in enumerate(['C','C#','D','Eb','E','F','F#','G','Ab','A','Bb','B'])}; N['G#']=8
def m(s): return N[s[:-1]]+12*(int(s[-1])+1)
INST={ # nom: (banque, bank, prog, gain, pan, reverb)
 'mar':('vcsl',0,12,.95,-.18,.22),'vib':('vcsl',0,11,.62,.3,.4),'harp':('vcsl',0,46,.62,.35,.4),'timp':('vcsl',0,47,.7,.05,.35),'kit':('vcsl',128,48,.55,0,.3),
 'vl':('vsco_strings',0,40,.5,-.35,.5),'va':('vsco_strings',0,41,.5,.12,.5),'vc':('vsco_strings',0,42,.6,.3,.45),'vlt':('vsco_strings',0,44,.36,-.35,.5),'vct':('vsco_strings',0,46,.42,.3,.45),
 'pvc':('vsco_strings',2,42,.8,.25,.3),'pvl':('vsco_strings',2,40,.62,-.3,.35),'svc':('vsco_strings',1,42,.62,.28,.3),'sva':('vsco_strings',1,41,.55,.05,.3),'svl':('vsco_strings',1,40,.5,-.35,.32),
 'hn':('vsco',0,60,.62,-.1,.5),'fl':('vsco',0,73,.42,.12,.45),'glk':('vsco',0,9,.34,.4,.45),'bell':('vcsl',0,14,.4,-.3,.5)}
E={k:[] for k in INST}; X={k:[] for k in INST}
def n(i,t,p,d,v=70,h=.008):
    for q in (p if isinstance(p,(list,tuple)) else [p]): E[i].append((max(0,t+rng.normal(0,h) if h else t),m(q) if isinstance(q,str) else q,d,int(np.clip(v+rng.normal(0,3),8,127))))
def cresc(i,t0,t1,a,b,k=24):
    for x in np.linspace(0,1,k): X[i].append((t0+(t1-t0)*x,int(a+(b-a)*x)))
def grid(t0,t1,beats): b=(t1-t0)/beats; return (lambda x:t0+b*x),b
PAT=[0,2,3,1,2,3,1,2]
def osti(i,g,b0,ch,v,oct=0,beats=4,acc=True,pat=PAT):
    for k in range(int(beats*2)): n(i,g(b0+k/2),m(ch[pat[k%8]])+12*oct,.4,v+(12 if acc and k%8 in (0,3,6) else 0))
def pad(inst,t0,t1,notes,v,a=70,b=100,c=70):
    for i,p in zip(inst,notes): n(i,t0,p,t1-t0+.12,v,0); cresc(i,t0,(t0+t1)/2,a,b,10); cresc(i,(t0+t1)/2,t1,b,c,10)
# ── 1. Jour : geste anodin (ré majeur, léger)
g,b=grid(.35,T['envol'],32)
CH1=[['D4','A4','D5','E5'],['B3','F#4','D5','E5'],['G3','D4','B4','D5'],['A3','E4','B4','D5'],['F#3','D4','A4','E5'],['G3','D4','B4','E5'],['E3','B3','G4','D5'],['A3','E4','Bb4','D5']]
BS1=['D2','B2','G2','A2','F#2','G2','E2','A2']
for i,x in enumerate(['A4','D5','E5','F#5','A5','D6']): n('harp',.3+i*.11,x,2.5,52+i*4)
n('glk',.98,'A6',2,46); n('kit',.3,28,3,38)
for k in range(8):
    if k<6: osti('mar',g,4*k,CH1[k],50 if k<1 else 56); 
    if k in(6,7): 
        for q in (0,1.5,3): n('mar',g(4*k+q),CH1[k][int(q)%4],.5,44)
    if 1<=k<7: n('pvc',g(4*k),BS1[k],.8,62); n('pvc',g(4*k+2),CH1[k][1 if k%2 else 0],.6,48) if k<6 else None
    if 2<=k<6: n('pvl',g(4*k+1.5),CH1[k][2],.4,46); n('pvl',g(4*k+3.5),CH1[k][3],.4,42)
for q,x in ((2,'A5'),(3,'D6'),(6.5,'E6'),(7,'F#6')): n('vib',g(q),x,1.4,48)
n('vlt',g(25),'E5',g(32)-g(25),40,0); cresc('vlt',g(25),g(32),20,95); n('vlt',g(28),'Bb5',g(32)-g(28),40,0)
for q,x in ((25,'D6'),(26.5,'Bb5'),(28,'E6'),(29.5,'C#6'),(30.5,'G6')): n('vib',g(q),x,2,40)
# ── 2. Nuit : le vide se multiplie (ré mineur, une couche de plus par mesure)
g,b=grid(T['envol'],T['imp'],28)
CH2=[['D3','A3','D4','E4'],['C3','A3','D4','F4'],['Bb2','F3','D4','E4'],['G2','D3','Bb3','E4'],['A2','F3','D4','E4'],['Bb2','F3','D4','F4'],['A2','E3','C#4','G4']]
BS2=['D2','C2','Bb2','G2','A2','Bb2','A2']
for k in range(7):
    osti('mar',g,4*k,CH2[k],54+5*k); n('pvc',g(4*k),BS2[k],1.2,64+3*k); n('timp',g(4*k),'D2' if k<3 else 'A2',1,34+8*k)
    if k>=1: osti('vib',g,4*k,CH2[k],34+4*k,2,acc=False,pat=[3,1,2,3,0,2,3,2])
    if k>=2: osti('svc',g,4*k,CH2[k],40+8*k)
    if k>=3: osti('sva',g,4*k,CH2[k],36+8*k,1,pat=[2,3,1,2,3,0,2,3])
    if k>=4: osti('svl',g,4*k,CH2[k],36+9*k,2,pat=[3,2,3,1,3,2,3,1])
    if k>=2: pad(['vc','va'],g(4*k),g(4*k+4),[BS2[k],CH2[k][1]],52+6*k)
    if k>=5: [n('timp',g(4*k+q),'A2' if k==6 else 'Bb2',.6,50+q*8) for q in (1,2,3,3.5)]
n('vlt',g(16),'A5',g(28)-g(16),70,0); n('vlt',g(20),'D6',g(28)-g(20),70,0); cresc('vlt',g(16),g(28),25,120)
for i,(q,x,d) in enumerate(((8,'A4',1.5),(9.5,'D5',.5),(10,'E5',1),(11,'F5',1),(12,'E5',1.5),(13.5,'D5',2.4),(16,'F5',1.5),(17.5,'E5',.5),(18,'D5',2),(20,'A5',1.5),(21.5,'G5',.5),(22,'F5',2))): n('hn',g(q),m(x)-12,d*b,54+i*3)
n('kit',T['imp']-2.3,59,2.4,60,0)
# ── 3. Le jour J : choc, puis lourdeur
t0=T['imp']; n('kit',t0,35,3,120,0); n('kit',t0,52,6,96,0); n('kit',t0,49,3,84,0); n('timp',t0,'D2',2.5,118,0)
for i,p in (('vc','D2'),('vc','A2'),('va','F3'),('vl','D4'),('hn','D3'),('hn','A3')): n(i,t0,p,2.4,112,0)
for i in('vc','va','vl','hn'): cresc(i,t0-.05,t0,120,120,2); cresc(i,t0+.1,t0+2.4,118,40,12)
g,b=grid(T['imp'],T['r0'],28)
for k,(bass,ch) in enumerate([(None,None),('D2',['A3','D4']),('Bb2',['F3','D4']),('G2',['G3','D4']),('E2',['G3','Bb3'])]):
    if not bass: continue
    pad(['vc','va','vl'],g(4*k),g(4*k+4),[bass]+[ch[0],m(ch[1])],58,55,82,55); 
    for q in (0,1.5): n('timp',g(4*k+q),'D2' if k!=2 else 'Bb2',.8,40)
    for q in (0,1,2,3): n('mar',g(4*k+q),m(bass)+12 if q%2==0 else m(ch[0]),.5,38)
for j,x in enumerate(I['tk']):   # retardées / faussés / plus fiable
    n('kit',x,35,1.5,78+8*j,0); n('timp',x,['Bb2','G2','E2'][j],1.6,86+8*j,0); n('pvc',x,[['Bb2','F3'],['G2','D3'],['E2','Bb2']][j],1.2,96,0); n('svl',x,[['D4','Eb4'],['D4','G4'],['E4','Bb4']][j],.4,90,0)
c0=T['r0']-5.0     # « la cause ? » : le motif, seul
for q,x in ((0,'A4'),(.62,'D5'),(1.24,'E5'),(1.86,'F5'),(3.1,'E5'),(3.72,'D5')): n('vib',c0+q,x,2.2,52)
n('vlt',c0,'A5',5,34,0); cresc('vlt',c0,T['r0'],15,85)
# ── 4a. Même nuit, mais Sifflet veille
g,b=grid(T['r1'],T['det'],12)
for k,ch in enumerate([CH2[0],['Bb2','F3','D4','E4'],['G2','D3','B3','E4']]):
    osti('mar',g,4*k,ch,48+3*k); n('pvc',g(4*k),ch[0],1,58); n('pvc',g(4*k+2),ch[1],.8,46)
s=T['siff']+.5; pad(['hn','va','vc'],s,T['det']-.2,['D4','A3','D3'],56,40,92,60); n('hn',s+1.3,'F#4',T['det']-s-1.6,58)
for i,x in enumerate(['D5','F#5','A5','D6']): n('glk',s+.35+i*.12,x,1.5,40)
for i,x in enumerate(['G3','B3','D4','G4','A4','B4','D5','E5','G5','A5','B5','D6','E6','G6']): n('harp',T['scan0']+i*(T['det']-T['scan0']-.05)/14,x,1.4,42+2*i)
# ── 4b. Enquête : pizzicati décidés
g,b=grid(T['det'],T['corr'],20)
CH4=[['B2','F#3','D4','E4'],['G2','D3','B3','D4'],['E3','B3','G4','A4'],['A2','E3','C#4','D4'],['A2','E3','C#4','E4']]; BS4=['B2','G2','E2','A2','A2']
for k in range(5):
    osti('mar',g,4*k,CH4[k],58+3*k,1); 
    for q in (0,1.5,3): n('pvc',g(4*k+q),BS4[k] if q!=1.5 else CH4[k][1],.7,72 if q==0 else 58)
    for q in (.5,1,2.5,3): n('pvl',g(4*k+q),m(CH4[k][2+int(q*2)%2])+12,.4,54+3*k)
    for q in range(8): n('kit',g(4*k+q/2),54,.2,(30 if q%2 else 20)+2*k)
    n('timp',g(4*k),'B2' if k==0 else 'G2' if k==1 else 'E2' if k==2 else 'A2',.8,52)
    if k>=2: osti('svc',g,4*k,CH4[k],44+8*k)
pad(['va','vc'],g(8),g(12),['B3','E3'],50); pad(['va','vc'],g(12),g(20),['C#4','A2'],54,60,112,112)
for q,x,d in ((0,'F#5',1),(1,'E5',1),(2,'D5',2),(4,'D5',1),(5,'E5',1),(6,'B4',2),(8,'E5',1.5),(9.5,'G5',.5),(10,'A5',2)): n('fl',g(q),x,d*b*.95,56)
# ── 4c. Correction à la source : retour en majeur, une marche par ligne réparée
t0=T['corr']; n('kit',t0,49,2.5,50,0); n('kit',t0,35,2,72,0); n('glk',t0,['D6','A6'],2,62); n('timp',t0,'D2',2,84)
g,b=grid(T['corr'],T['aube'],10)
for k,ch,bt in ((0,['D3','A3','F#4','A4'],4),(4,['G2','D3','B3','D4'],4),(8,['A2','E3','C#4','E4'],2)):
    osti('mar',g,k,ch,66,1,bt); osti('svc',g,k,ch,58,0,bt); n('pvc',g(k),ch[0],1,80); pad(['vc','va','vl'],g(k),g(k+bt),[ch[0],ch[2],m(ch[3])+12],62,80,105,95)
for i,x in enumerate(I['tR']): n('vib',x+.18,['A4','B4','D5','D5','E5','F#5','A5','B5'][i],1.6,62); n('harp',x+.18,['A5','B5','D6','D6','E6','F#6','A6','B6'][i],1.6,50)
# ── 4d. Aube
t0,t1,t2=T['aube'],T['pass'],T['arrC']; n('glk',t1+.4,['B5','E6','A6'],2,62); n('kit',t1-1.9,59,1.9,36,0); n('timp',t1+.4,'A2',1.2,66)
for i,k in enumerate(range(26)): sc=['G','A','B','D','E','F#']; n('harp',t0+i*(t2-t0-.1)/26,m(sc[i%6]+str(3+i//6)) if i//6<4 else m('G6')+[0,2,4][i%3],1.2,40+i)
pad(['vc','va','vl'],t0,t1,['G2','D4','B4'],70,60,95,95); pad(['vc','va','vl'],t1,t2,['A2','E4','C#5'],76,95,118,118); n('kit',t2-2.2,59,2.2,52,0)
g,b=grid(T['arrC'],T['carb'],3); pad(['vc','va','vl','hn'],t2,T['carb'],['D3','F#4','D5','A3'],78,112,90,96); osti('mar',g,0,['D4','A4','D5','F#5'],64,0,3); n('timp',t2,'D2',1.5,88); n('kit',t2,49,2.5,48,0); n('glk',t2,['D6','F#6'],2,58); n('kit',T['carb']-1.35,59,1.4,56,0)
# ── 5. Thème ample
def theme(g,b,mel,ch,v):
    for q,x,d in mel: n('vl',g(q),x,d*b+.05,v,0); n('hn',g(q),m(x)-12,d*b*.98,v-12); n('fl',g(q),m(x)+(12 if m(x)<79 else 0),d*b*.95,v-24)
    for q,d,c in ch:
        n('vc',g(q),c[0],d*b+.1,v-6,0); n('va',g(q),[c[1],c[2]],d*b+.1,v-14,0); n('pvc',g(q),c[0],1,v+4); n('timp',g(q),c[4] if len(c)>4 else 'D2',1.2,v-14)
        for k in range(int(d*2)): n('harp',g(q+k/2),m(c[[0,1,2,3,2,1,3,2][k%8]])+12,1.3,v-26); n('mar',g(q+k/2),m(c[[0,2,3,1,2,3,1,2][k%8]])+12,.4,v-20)
g,b=grid(T['carb'],T['fin'],14)
n('kit',T['carb'],35,2,84,0); n('kit',T['carb'],49,3,58,0)
theme(g,b,[(0,'A4',1),(1,'D5',1),(2,'E5',1),(3,'F#5',1),(4,'F#5',1.5),(5.5,'E5',.5),(6,'D5',2),(8,'B4',1),(9,'D5',1),(10,'E5',1),(11,'G5',1),(12,'F#5',1),(13,'E5',1)],[(0,4,['D3','A3','D4','F#4','D2']),(4,4,['B2','F#3','B3','D4','B2']),(8,4,['G2','D3','B3','D4','G2']),(12,2,['A2','E3','A3','C#4','A2'])],84)
g,b=grid(T['fin'],T['clicF'],6)
n('kit',T['fin'],35,2,84,0); n('kit',T['fin'],49,3,56,0)
theme(g,b,[(0,'G5',1),(1,'A5',1),(2,'B5',1),(3,'A5',1),(4,'E5',1),(5,'C#5',1)],[(0,2,['G2','D3','B3','D4','G2']),(2,2,['E3','B3','E4','G4','E2']),(4,2,['A2','E3','A3','C#4','A2'])],88)
for i in('vl','vc','va','hn'): cresc(i,T['carb'],T['carb']+.1,100,100,2); cresc(i,T['fin']+1.8,T['clicF']-.25,108,38,14); cresc(i,T['clicF']-.02,T['clicF'],112,112,2); cresc(i,T['clicF']+.4,T['end']-.1,108,30,24)
t0=T['clicF']; n('timp',t0,'D2',2.5,86,0); n('kit',t0,35,2.5,70,0); n('glk',t0,['D6','A6','D7'],3,64,0); n('mar',t0,['D3','A3','D4','F#4','A4','D5'],1.5,74,.004); n('bell',t0,'D5',3,44,0)
for i,p in (('vc','D2'),('vc','A2'),('va','F#3'),('va','D4'),('vl','A4'),('vl','D5'),('hn','A3'),('hn','F#4'),('fl','A5')): n(i,t0,p,2.7,76,0)
for i,x in enumerate(['D3','A3','D4','F#4','A4','D5','F#5','A5','D6','F#6']): n('harp',t0+.02+i*.06,x,3,60)
# ── rendu
def render(k):
    if not E[k]: return k,None
    f,bk,pr,*_=INST[k]; ch=9 if bk==128 else 0; mf=mido.MidiFile(ticks_per_beat=1000); tr=mido.MidiTrack(); mf.tracks.append(tr); tr.append(mido.MetaMessage('set_tempo',tempo=1000000)); ev=[]
    for t,p,d,v in E[k]: ev+=[(t,1,mido.Message('note_on',channel=ch,note=p,velocity=v)),(t+d,0,mido.Message('note_off',channel=ch,note=p))]
    for t,v in X[k]: ev.append((t,.5,mido.Message('control_change',channel=ch,control=11,value=max(0,min(127,v)))))
    tr.append(mido.Message('control_change',channel=ch,control=11,value=100))
    if ch!=9: tr.append(mido.Message('control_change',channel=ch,control=0,value=bk))
    tr.append(mido.Message('program_change',channel=ch,program=pr)); last=0
    for t,_,x in sorted(ev,key=lambda e:(e[0],e[1])): tk=int(round(max(0,t)*1000)); x.time=tk-last; last=tk; tr.append(x)
    import io,hashlib; bio=io.BytesIO(); mf.save(file=bio); hh=hashlib.md5(bio.getvalue()).hexdigest(); old=open(f'{TMP}/{k}.md5').read() if os.path.exists(f'{TMP}/{k}.md5') else ''
    if old==hh and os.path.exists(f'{TMP}/{k}.wav'): return k,sf.read(f'{TMP}/{k}.wav',dtype='float32',always_2d=True)[0]
    mf.save(f'{TMP}/{k}.mid'); r=subprocess.run(['fluidsynth','-ni','-q','-R','0','-C','0','-g','.6','-r',str(SR),'-T','wav','-O','float','-F',f'{TMP}/{k}.wav',f'{SFD}/{f}.sf3',f'{TMP}/{k}.mid'],capture_output=True,text=True)
    open(f'{TMP}/{k}.md5','w').write(hh)
    a,_=sf.read(f'{TMP}/{k}.wav',dtype='float32',always_2d=True); return k,a
# niveau visé par instrument (RMS des passages joués, dB)
CIB=dict(mar=-21,vib=-25,harp=-26,timp=-22,kit=-23,vl=-20.5,va=-24,vc=-22,vlt=-27,vct=-26,pvc=-22,pvl=-26,svc=-25,sva=-27,svl=-27,hn=-22,fl=-26,glk=-30,bell=-32)
L=int((END+.5)*SR); dry=np.zeros((L,2),np.float32); wet=np.zeros((L,2),np.float32)
with ThreadPoolExecutor(2) as ex: R=dict(ex.map(render,INST))
for k,a in R.items():
    if a is None: continue
    a=a[:L]; _,pan,rv=INST[k][3:]; fr=np.sqrt(np.mean(a[:len(a)//2400*2400].reshape(-1,2400,2)**2,axis=(1,2))); w=np.sqrt(np.mean(fr[fr>fr.max()*.06]**2)); g_=10**(CIB[k]/20)/w; print(f'{k:5} notes {len(E[k]):4}  joué {20*np.log10(w):6.1f} dB -> {CIB[k]} dB'); th=(pan+1)*np.pi/4; mono=a.mean(1)*.55
    s=np.stack([(a[:,0]*.45+mono)*np.cos(th),(a[:,1]*.45+mono)*np.sin(th)],1)*g_*1.4; dry[:len(s)]+=s*(1-rv*.35); wet[:len(s)]+=s*rv
from scipy.signal import fftconvolve, butter, sosfilt
n_=int(2.4*SR); tt=np.arange(n_)/SR; ir=rng.normal(0,1,(n_,2))*np.exp(-tt*2.9)[:,None]; ir[:int(.018*SR)]=0; ir=sosfilt(butter(2,[220,6500],'band',fs=SR,output='sos'),ir,axis=0); ir/=np.sqrt((ir**2).sum(0))
wet=np.stack([fftconvolve(wet[:,c],ir[:,c])[:L] for c in(0,1)],1); mix=dry+wet*.9
# ── rembobinage : la musique repasse à l'envers, comme une bande
a,b=int(T['r0']*SR),int(T['r1']*SR); D=b-a; p=np.linspace(0,1,D); sp=np.sin(np.pi*np.clip(p*1.02,0,1))**.7; pos=np.cumsum(sp); pos=pos/pos[-1]*(T['r0']-T['sB']-3)*SR*.55; src=mix.copy(); rev=np.stack([np.interp(a-1-pos,np.arange(L),src[:,c]) for c in (0,1)],1); fade=np.clip(p/.02,0,1)*np.clip((1-p)/.05,0,1)
tail=mix[a:b].copy()*np.exp(-np.arange(D)/SR*9)[:,None]; mix[a:b]=rev*fade[:,None]*.85+tail
sf.write(H+'/musique.wav',mix.astype(np.float32),SR); print('crête',np.abs(mix).max(),'rms',np.sqrt((mix**2).mean()))
