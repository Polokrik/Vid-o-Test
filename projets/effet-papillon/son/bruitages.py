"""Bruitages entièrement synthétisés, calés sur les instants du film (info.json)."""
import json, os
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
H=os.path.dirname(os.path.abspath(__file__))+('-en' if os.environ.get('LANGUE')=='en' else ''); I=json.load(open(H+'/info.json')); T=I['T']; SR=48000; L=int((T['end']+.5)*SR); out=np.zeros((L,2)); wet=np.zeros((L,2)); R=np.random.default_rng(11)
def put(t,a,g=1,pan=0,rv=.25):
    i=int(t*SR); a=a[:max(0,L-i)]
    if i<0 or not len(a): return
    th=(np.clip(pan,-1,1)+1)*np.pi/4; s=np.stack([a*np.cos(th),a*np.sin(th)],1)*g; out[i:i+len(a)]+=s; wet[i:i+len(a)]+=s*rv
def bp(a,lo,hi,o=2): return sosfilt(butter(o,[lo,min(hi,SR*.47)],'band',fs=SR,output='sos'),a)
tt=lambda d:np.arange(int(d*SR))/SR
def tuile(f=2600,d=.09,dur=1):   # carreau de céramique qui se clipse
    t=tt(d*3); a=sum(g*np.sin(2*np.pi*f*r*t+p)*np.exp(-t/(d*q*dur)) for r,g,q,p in((1,1,.32,0),(1.53,.55,.22,1),(2.31,.4,.14,2),(3.12,.22,.09,.5))); return a*.5+bp(R.normal(0,1,len(t)),1800,9000)*np.exp(-t/.0035)*.7
TU=[tuile(1700+R.random()*2600,.05+R.random()*.05) for _ in range(40)]
def pluie(t0,t1,n,g=.05,p0=-.8,p1=.8,forme=1.0):    # n clics répartis, panoramique suivant l'onde
    for u in np.sort(R.random(n)**forme): put(t0+u*(t1-t0),TU[R.integers(40)],g*(.4+R.random()*.8),p0+(p1-p0)*u+R.normal(0,.25),.3)
def souffle(d,f0,f1,pic=.5,g=1):
    n=int(d*SR); x=np.linspace(0,1,n); e=np.where(x<pic,(x/pic)**2,((1-x)/(1-pic))**1.6); w=R.normal(0,1,n); K=24; o=np.zeros(n)
    for k in range(K):
        c=f0*(f1/f0)**((k+.5)/K); m=np.clip(1-np.abs(x*K-k-.5)/1.2,0,1)
        if m.max()>0: o+=bp(w,c*.7,c*1.4,1)*m
    return o*e*g
def ailes(d,f=15,g=1): t=tt(d); a=np.maximum(0,np.sin(2*np.pi*(f*t+.25*np.sin(2*np.pi*1.3*t))))**3; return bp(R.normal(0,1,len(t)),500,3600)*a*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.15)*g
def coup(f=52,d=1.4,g=1): t=tt(d); return (np.sin(2*np.pi*(f*t+f*.5*(1-np.exp(-t*18))/18*3))*np.exp(-t*3.2)+bp(R.normal(0,1,len(t)),60,500)*np.exp(-t*22)*1.4)*g
def ding(fs,d=1.1,g=1): t=tt(d); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(4+i))/(i+1) for i,f in enumerate(fs))*np.minimum(1,t/.004)*g
def souris(): a=np.zeros(int(.12*SR)); c=tuile(3400,.02)[:int(.03*SR)]; a[:len(c)]+=c; j=int(.075*SR); a[j:j+len(c)]+=c[:len(a)-j]*.6; return a
def sifflet(d,g=1):   # sifflet à bille
    t=tt(d); tr=.5+.5*np.sin(2*np.pi*(34*t+1.5*t*t)); e=np.minimum(1,t/.018)*np.minimum(1,(d-t)/.05); ph=2*np.pi*np.cumsum(2480+90*tr+30*np.sin(2*np.pi*5*t))/SR
    return (np.sin(ph)*.7+np.sin(ph*1.187)*.45+bp(R.normal(0,1,len(t)),2000,5200)*.35)*(.35+.65*tr)*e*g
def monte(d,f0,f1,g=1): t=tt(d); f=f0*(f1/f0)**(t/d); return np.sin(2*np.pi*np.cumsum(f)/SR)*(t/d)**2*g
# titre et envol
pluie(.0,.9,26,.05,-.9,.9); put(T['envolTitre']-.05,souffle(1.9,500,2600,.35),.5,-.2); put(T['envolTitre']+.1,ailes(2.3,12),.55,.2); pluie(T['envolTitre'],T['envolTitre']+1.3,70,.06,-.7,.7)
# tableau qui se pose
for r in range(9):
    for c in range(4): put(T['table']+.1+r*.055+c*.05+.3,TU[(r*4+c)%40],.10,-.6+c*.3)
# clavier + mise à jour en masse
t=T['masse']-1.2
while t<T['masse']-.1: put(t,bp(R.normal(0,1,int(.05*SR)),900,5200)*np.exp(-tt(.05)*110),.32*(.6+R.random()*.6),-.15,.1); t+=.07+R.random()*.06
for r in range(8):
    for c in range(4): put(T['masse']+.1+r*.13+c*.05+.42,TU[(r*7+c)%40],.12,-.6+c*.3)
put(T['vide'],souris(),.4,0,.1); put(T['vide']+.12,souffle(.45,1800,300,.2),.4); put(T['vide']+.42,ding([392,466.2],.6),.14,0,.5)
for k,x in enumerate(I['tV']):
    if k!=3: put(x+.3,tuile(1500-k*60,.08),.26,-.3+.05*k)
for k in range(22): put(T['n45']-.7+k*.055,TU[k],.09,.6)
put(T['n45']+.5,coup(80,.5),.3,.5)
# naissance du papillon
for k in range(10): put(T['apres']-.3+k*.05,TU[k+5],.13,-.2+.04*k)
put(T['apres']+.5,ailes(.7,16),.4); put(T['apres']+1.6,ailes(.5,22),.35); put(T['envol']-.15,souffle(1.1,300,1600,.4),.5,-.2); put(T['envol'],ailes(T['arrB']-T['envol'],13),.33)
# nuit qui tombe
put(T['nuit'],souffle(2.4,180,900,.4),.5); pluie(T['nuit'],T['nuit']+1.9,300,.055,-1,1)
cr=np.zeros(int(6.2*SR))
for k in range(40): j=int((k*.15+R.random()*.01)*SR); c=tuile(900,.03)*.5; cr[j:j+len(c)]+=c[:max(0,len(cr)-j)]
put(T['nuit']+.5,cr*np.sin(np.pi*np.linspace(0,1,len(cr))),.12,.2)
for x in I['inf1']: put(x,ailes(.4,18),.16,R.uniform(-.7,.7)); put(x+.22,TU[R.integers(40)],.13,R.uniform(-.6,.6))
for k in range(9): put(T['dep']+k*.06,ailes(2.3,11+k*.9),.13,-.8+k*.2)
put(T['imp']-1.3,souffle(1.35,250,3200,.93),.75)
# impact
put(T['imp'],coup(44,2.2),1.1,0,.5); put(T['imp'],bp(R.normal(0,1,int(.5*SR)),200,2600)*np.exp(-tt(.5)*14),.6,-.2,.5); pluie(T['imp'],T['imp']+1.6,330,.075,-1,1,1.7)
for k in range(45): put(T['imp']-.1+R.random()*.6,TU[k%40],.12,-.5+R.normal(0,.2))
for x in np.arange(.5,.5+20*.03,.03): put(I['T']['imp']+1.75+x*.8,TU[int(x*1000)%40],.07,0)
for j,x in enumerate(I['tk']): put(x,coup(70-8*j,.9),.65,.3,.35); put(x+.05,souffle(.5,900,200,.15),.35,.3); [put(x+.1+k*.05,TU[k+j*3],.10,.3+.05*k) for k in range(8)]
put(I['tk'][2]+.1,bp(R.normal(0,1,int(.7*SR)),1200,4200)*(np.sin(2*np.pi*31*tt(.7))>.55)*np.exp(-tt(.7)*4),.22,.3)
# rembobinage : bande
d=T['r1']-T['r0']; n_=int(d*SR); x=np.linspace(0,1,n_); v=np.sin(np.pi*x)**.8; ph=2*np.pi*np.cumsum(90+1500*v)/SR; put(T['r0'],bp(np.sign(np.sin(ph))*.3+np.sin(ph*2.01)*.3,300,5200)*(.5+.5*np.sin(2*np.pi*np.cumsum(9+22*v)/SR))*v,.13); put(T['r0'],souffle(d,700,3600,.5),.55); put(T['r0']-.02,souris(),.5); put(T['r1']-.05,coup(95,.4),.5); put(T['r1']-.05,souris(),.5)
for k in range(150): u=R.random(); put(T['r0']+u*d,TU[R.integers(40)][::-1],.06*np.sin(np.pi*u),.8-1.6*u)
# deuxième nuit
pluie(T['n2'],T['n2']+1.3,130,.045,-.6,.8); put(T['envol2'],ailes(1.8,13),.3)
for x in I['inf2']: put(x+.1,TU[R.integers(40)],.10,R.uniform(-.6,.6)); put(x,ailes(.3,18),.11,R.uniform(-.6,.6))
pluie(T['siff']-.05,T['siff']+1.2,120,.06,-.5,.5,.7); d=T['det']+.25-T['scan0']; put(T['scan0'],monte(d,500,1900),.05); put(T['scan0'],souffle(d,900,4200,.8),.3)
for k,q in enumerate((0,.28,.56)): put(T['det']+q,sifflet(.2 if k<2 else .5),.2,0,.55)
put(T['alerte']-.05,souffle(.6,400,1600,.5),.35,.2); put(T['alerte']+.3,ding([659.3,1318.5],.8),.17,.1,.4); put(T['alerte']+.46,ding([987.8,1975.5],1.1),.17,.1,.4); put(T['alerte']+.62,coup(110,.3),.35)
pluie(T['alerte']-.6,T['alerte']+.8,130,.045,.2,.8); put(T['isole']-.35,souris(),.5,-.1,.1)
for r in range(4):
    for c in range(3): put(T['isole']+.25+r*.13+c*.05,TU[r*3+c],.15,-.5+c*.25)
put(T['remonte']-.1,souffle(1.7,2600,300,.45),.6,0); pluie(T['remonte'],T['remonte']+1.5,120,.05,.8,-.8)
# réparation : chaque ligne se clipse, de plus en plus claire
put(T['corr']-.1,souris(),.5); put(T['corr']+.12,tuile(2100,.16),.7,0,.5); put(T['corr']+.12,coup(70,.7),.5); pluie(T['corr'],T['corr']+1.3,120,.05,-.7,.7)
for k,x in enumerate(sorted(I['tR'])): 
    if k: put(x+.36,tuile(2000+170*k,.13),.42,-.2,.45)
put(T['aube'],souffle(3,200,1500,.45),.5); pluie(T['aube'],T['arrC'],420,.055,-1,1); 
for k in range(9): put(T['aube']+.5+k*.1,ailes(2.2,11+k),.10,-.8+k*.2)
for k in range(4): put(T['pass']-.25+k*.11,tuile(2000+170*k,.1),.3,-.3)
put(T['pass']+.4,tuile(2300,.2),.6,.1,.5); put(T['pass']+.42,ding([1174.7,1760,2349.3],1.2),.10,.1,.5)
for k in range(40): put(T['arrC']-.05+R.random()*.7,TU[k],.13,-.3+R.normal(0,.2))
for k in range(26): put(T['arrC']+.45+k*.025,TU[k],.06,-.2)
# cœur, portraits, papillon final
put(T['carb'],souffle(1.9,350,2200,.55),.5); pluie(T['carb']+.7,T['carb']+1.8,260,.05,-.3,.5,.8)
for x in I['batt']: put(x,coup(58,.45),.3,0,.15); put(x+.2,coup(50,.4),.2,0,.15)
for x,p in((T['dm']-.5,-.7),(T['dow']-.5,.7)): pluie(x,x+1,110,.032,p-.2,p+.2,.7); put(x+.95,coup(120,.25),.16,p)
put(T['fin'],souffle(1.6,350,2600,.5),.5); pluie(T['fin']+.6,T['fin']+1.6,260,.05,-.5,.5,.8); pluie(T['titre']+.5,T['titre']+1.4,220,.05,-.8,.8,.8); put(T['titre']+1.95,tuile(1500,.1),.3)
put(T['clicF']-1.7,souffle(1.7,600,2400,.9),.28,.4); put(T['clicF'],tuile(2350,.3),1.0,.15,.6); put(T['clicF']+.02,coup(64,1),.55); pluie(T['clicF']+.1,T['clicF']+1.5,150,.035,-.9,.9)
n_=int(1.6*SR); t=np.arange(n_)/SR; ir=R.normal(0,1,(n_,2))*np.exp(-t*4.5)[:,None]; ir[:int(.012*SR)]=0; ir=sosfilt(butter(2,[300,7500],'band',fs=SR,output='sos'),ir,axis=0); ir/=np.sqrt((ir**2).sum(0))
mix=out+np.stack([fftconvolve(wet[:,c],ir[:,c])[:L] for c in(0,1)],1); sf.write(H+'/bruitages.wav',mix.astype(np.float32),SR); print('bruitages crête',np.abs(mix).max(),'rms',np.sqrt((mix**2).mean()))
