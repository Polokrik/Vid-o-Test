# bruits de papier synthétisés : python bruits.py sortie.wav
import numpy as np,wave,sys
SR=48000;D=16.75;n=int(SR*D);out=np.zeros((n,2));R=np.random.default_rng(7)
def bande(x,a,b):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**4);return np.fft.irfft(X,len(x))
def pose(t,x,g=1,p=0):
    i=int(t*SR);x=x[:max(0,n-i)];out[i:i+len(x),0]+=x*g*np.cos((p+1)*np.pi/4);out[i:i+len(x),1]+=x*g*np.sin((p+1)*np.pi/4)
def T(d):return np.arange(int(d*SR))/SR
def claque(t,g=.5,p=0,f=150):   # papier plaqué sur la table
    u=T(.14);x=bande(R.standard_normal(len(u)),700,6500)*np.exp(-u*55)+.9*np.sin(2*np.pi*f*u*(1-u*1.6))*np.exp(-u*38);pose(t,x,g,p)
def glisse(t,d=.16,g=.25,p=0,a=1800,b=9000):   # feuille qui passe
    u=T(d);pose(t,bande(R.standard_normal(len(u)),a,b)*np.sin(np.pi*u/d)**2,g,p)
def dechire(t,d,g=.8):   # suite serrée de petites ruptures de fibres
    u=T(d);x=np.zeros(len(u));k=0.0
    while k<d-.004:
        i=int(k*SR);m=int(SR*R.uniform(.0012,.006));e=min(len(u),i+m);x[i:e]+=R.standard_normal(e-i)*np.exp(-np.linspace(0,4,e-i))*R.uniform(.35,1.3);k+=R.uniform(.0016,.0075)*(1.4-.8*k/d)
    x=bande(x,900,9500)+.35*bande(R.standard_normal(len(u)),1500,7000)*(.4+.6*u/d);env=np.minimum(1,u/.02)*np.minimum(1,(d-u)/.09);x=x*env;pose(t,x/np.abs(x).max(),g,-.25);pose(t+.006,x/np.abs(x).max(),g*.8,.35)
def souffle(t,d,g,a=120,b=1400):
    u=T(d);x=bande(R.standard_normal(len(u)),a,b);pose(t,x/np.abs(x).max()*np.sin(np.pi*(u/d)**.8)**2,g)
for i,t in enumerate([.02,.11]):claque(t+.1,.55,-.3,120)
for i,t in enumerate([.22,.27,.32,.38,.43,.48]):claque(t+.12,.36,-.4+i*.16,170)
claque(.68,.25,.5,260)
for i in range(11):claque(.76+i*.04,.16,0,320+i*18)   # rideau qui s'enroule
glisse(1.2,.8,.10,0,60,260);dechire(1.83,.17,.35);dechire(2.0,.62,.75)
for i,t in enumerate([2.36,2.43,2.5]):claque(t+.12,.5,-.3+i*.2,140)
for i,t in enumerate([2.6,2.65]):claque(t+.12,.4,-.2,180)
souffle(2.4,1.1,.12,300,3500);glisse(2.36,.25,.2,-.5);claque(3.04,.25,.5,260)
glisse(3.46,.2,.35);claque(3.6,.6,0,95)
for i,t in enumerate([3.62,3.7,3.77,3.84]):claque(t+.12,.26,(-.5,.5)[i%2],200)
for i in range(3):claque(3.98+i*.07,.62,-.3+i*.3,105)
glisse(7.0,.25,.3)
for i in range(18):claque(8.12+(i%3+i//3)*.055+R.uniform(0,.012),.30,(i%3-1)*.6,150+R.uniform(-20,60))
for i in range(8):glisse(10.05+i*.05,.11,.16,-.6+i*.17)
claque(10.12,.4,0,170);claque(11.3,.4,0,170)
for i in range(5):glisse(11.2+i*.09,.13,.38,(i%3-1)*.6);claque(11.34+i*.09,.26,(i%3-1)*.6,240)
glisse(11.8,.32,.3);claque(12.12,.45,0,110)
souffle(12.5,.95,.55,90,1500);glisse(12.55,.5,.3)
for i in range(7):claque(13.4+i*.04,.24,-.5+i*.15,190)
for i in range(7):claque(13.76+i*.04,.24,-.5+i*.15,210)
claque(14.62,.6,0,120);claque(15.0,.35,.1,200)
out=np.tanh(out*1.1);w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32000).astype('<i2').tobytes());w.close()
