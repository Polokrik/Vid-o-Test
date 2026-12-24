# bruitages synthétisés, calés sur les repères de src/head.html : python bruits.py sortie.wav
import numpy as np,wave,sys
SR=48000;D=48;n=int(SR*D);out=np.zeros((n,2));R=np.random.default_rng(11)
def bd(x,a,b):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**4);return np.fft.irfft(X,len(x))
def T(d):return np.arange(int(d*SR))/SR
def N(u):return R.standard_normal(len(u))
def pose(t,x,g=1,p=0):
    i=int(t*SR);x=x[:max(0,n-i)];out[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4);out[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)
def touche(t,g=.4,p=0):u=T(.09);pose(t,bd(N(u),1500,9000)*np.exp(-u*90)+.7*np.sin(2*np.pi*R.uniform(300,360)*u)*np.exp(-u*70)+.5*np.roll(bd(N(u),2500,8000)*np.exp(-u*140),900),g,p)
def cloche(t,f,g=.3,d=1.2,p=0):u=T(d);pose(t,sum(a*np.sin(2*np.pi*f*k*u)*np.exp(-u*(3+k*1.6)) for k,a in((1,1),(2.76,.5),(5.4,.25))),g,p)
def claque(t,g=.5,f=130,p=0):u=T(.2);pose(t,bd(N(u),500,6000)*np.exp(-u*48)+1.1*np.sin(2*np.pi*f*u*(1-u*1.4))*np.exp(-u*26),g,p)
def pop(t,f,g=.3,p=0):u=T(.1);pose(t,np.sin(2*np.pi*(f*u+f*3*u*u))*np.exp(-u*42),g,p)
def souffle(t,d,a,b,g,p=0,c=.8):u=T(d);x=bd(N(u),a,b);pose(t,x/np.abs(x).max()*np.sin(np.pi*(u/d)**c)**2,g,p)
def tic(t,g=.18,p=0):u=T(.03);pose(t,bd(N(u),2500,11000)*np.exp(-u*220),g,p)
def couture(t,d,g=.1,p=0):   # l'aiguille : fil tiré par petits coups
    k=max(2,int(d/.075))
    for i in range(k):
        q=T(.06);x=bd(N(q),1800+i*160,8500)*np.sin(np.pi*q/.06)**2;pose(t+i*d/k,x,g*R.uniform(.7,1.1),p-.2+.4*i/k)
def enclume(t,g=.4):
    q=T(1.1);pose(t,sum(a*np.sin(2*np.pi*f*q)*np.exp(-q*k) for f,a,k in((1180,.8,6),(1873,.6,8),(2960,.5,11),(4410,.35,16),(620,.5,14)))+.8*bd(N(q),1500,9000)*np.exp(-q*90),g,.25)
def sabot(t,g=.25,p=0):q=T(.12);pose(t,np.sin(2*np.pi*(95*q-120*q*q))*np.exp(-q*34)+.35*bd(N(q),300,1800)*np.exp(-q*60),g,p)
# titre
for t,d in((0,.7),(.75,.35),(1.03,.72),(2.65,.45)):couture(t,d,.12)
# mer
q=T(7.2);x=bd(N(q),180,1500);x=x/np.abs(x).max()*(.55+.45*np.sin(2*np.pi*q/2.4))*np.clip(q/.8,0,1)*np.clip((7.2-q)/.7,0,1);pose(3.5,x,.4)
for t in(4.3,6.1,8.0,9.4):q=T(.5);pose(t,np.sign(np.sin(2*np.pi*(70+12*np.sin(9*q))*q))*bd(N(q),200,900)*np.sin(np.pi*q/.5)**2,.12,.3)
couture(3.9,.9,.06);couture(4.9,1.2,.06);couture(9.16,.4,.2);claque(9.6,.25,200)
# Hastings
for k in range(16):
    for d,g in((0,.26),(.09,.2),(.19,.3)):sabot(10.45+k*.36*.5+d if k<12 else 12.6+(k-12)*.2+d,g*(.5+min(1,k/6)*.6),-.5+k*.04)
for i in range(8):souffle(10.95+i*.13,.4,1500,6000,.09,-.6+i*.15)
souffle(11.6,.58,1200,7000,.3,-.4,1.8);claque(12.18,.7,160,.3);q=T(.5);pose(12.18,np.sin(2*np.pi*88*q)*np.sin(2*np.pi*23*q)*np.exp(-q*8),.3,.3);claque(13.24,1.0,62,.4);claque(13.4,.4,120,.4)
# trois siècles
for i in range(23):tic(14.6+i*.1,.13)
for t in(14.62,15.38,16.14):pop(t,300,.22)
couture(16.78,.35,.14);couture(17.05,.35,.1,-.4);couture(17.38,.35,.14,.5)
# table, tribunal
for t in(19.6,20.0,20.48):couture(t,.36,.13);pop(t+.05,240,.2,-.3)
for t in(21.6,22.08,22.58):tic(t-.1,.25);couture(t+.02,.36,.16,.1);pop(t+.3,480,.28,.1)
for t in(25.25,25.9):couture(t,.48,.13)
for t in(27.15,27.88):couture(t,.52,.17)
claque(26.0,.45,95,-.2);claque(27.96,.35,95,.4)
# dix mille mots
for i in range(40):tic(29.8+1.7*(i/40)**.75,.1,.1)
for i in range(38):sabot(29.45+i*.105,.09+.0035*i,-.7+(i*7%14)/10)
for i in range(6):claque(33.47+i*.035,.5,110+i*12,-.5+i*.2)
# même orthographe
for t in(35.6,36.78,37.88):couture(t,.48,.16)
for t,d,g in((37.05,1.1,.5),(38.3,.5,.3),(39.3,.7,.22),(40.2,.6,.18)):
    q=T(d);x=bd(N(q),90,1400);pose(t,x/np.abs(x).max()*np.clip(q/.08,0,1)*np.clip((d-q)/.25,0,1)*(1+.3*np.sin(2*np.pi*17*q)),g,.4)
cloche(38.05,2350,.16,.9,-.2);souffle(40.8,.3,1500,8000,.25,-.2);cloche(41.02,3100,.2,1.4,-.2);couture(41.0,.32,.2,-.4)
# la forge
for t in(43.05,43.62):couture(t,.55,.12)
for i in range(10):enclume(43+i*.5,(.3 if i<5 else .5 if i==5 else .26))
couture(44.85,1.05,.1);claque(45.72,.3,240)
out=np.tanh(out*1.1);w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32000).astype('<i2').tobytes());w.close()
