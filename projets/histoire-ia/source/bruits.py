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
# 1950
souffle(.02,.45,900,5000,.16)
for i in range(18):touche(.85+i*1.1/18,.13,-.2)
for i in range(12):touche(2.65+i*.7/12,.42,-.3+i*.05)
for i in range(6):touche(3.27+i*.4/6,.5,.1+i*.05)
cloche(3.84,2100,.2,1.4,.4)
# 1956
souffle(4.72,.35,600,4000,.16);claque(5.24,.35,240)
for i in range(9):pop(5.63+i*.05,300+i*40,.13,-.5+i*.12)
souffle(6.7,.3,500,3500,.2);claque(7.05,.6,120)
for i in range(10):pop(9.45+i*.07,280*2**(i/12*1.2),.26,-.7+i*.15)
claque(10.5,.35,200)
# 1966
u=T(4.4);pose(11.5,np.sin(2*np.pi*220*u+6*np.sin(2*np.pi*3*u))*.5*np.sin(np.pi*u/4.4)**2,.07,-.5)
for t in(14.49,14.77,15.05):pop(t,420,.2)
# 1973
u=T(.5);pose(16.0,bd(N(u),300,2500)*np.sin(np.pi*u/.5)+.3*np.sign(np.sin(2*np.pi*100*u))*np.sin(np.pi*u/.5),.22)
for i in range(4):claque(16.08+i*.05,.34,180,-.4+i*.25)
for i in range(7):claque(17.16+i*.035,.3,190+i*8,-.6+i*.2)
for i in range(7):claque(17.6+i*.035,.33,170,-.6+i*.2)
claque(18.76,1.0,70);souffle(16.2,3.9,250,1400,.16,c=1.6);souffle(18.3,1.8,500,1500,.3,.3)
# 1997
for i in range(9):
    u=T(.1);f=1500*np.exp(-u*18)+180;pose(21.53+i*.1,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),.13,-.3);u=T(.07);pose(21.57+i*.1,np.repeat(R.choice([-1.,1.],len(u)//10+1),10)[:len(u)]*np.exp(-u*40),.14,-.6)
u=T(.6);f=600*np.exp(-u*4)+50;pose(22.5,np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-u*3),.16,-.4);claque(22.86,.8,70,-.3)
# 2012
for i in range(26):tic(24.72+1.15*(i/26)**.8,.16,.5)
claque(25.35,.4,200);pop(25.9,700,.25,.5)
for i in range(16):tic(27.37+i*.028,.3,-.8+i*.1)
pop(27.36,380,.4,-.3);pop(27.43,480,.4,.3);claque(27.56,.35,210)
# 2016
souffle(28.4,.62,1200,7000,.3,-.2,1.3);u=T(.12)
for t,p in((28.98,-.3),(29.14,.3)):pose(t,(np.sin(2*np.pi*1150*T(.12))+.6*np.sin(2*np.pi*2300*T(.12)))*np.exp(-T(.12)*60),.18,p)
souffle(29.95,.9,2500,9000,.08)
u=T(1.6);pose(33.9,(np.sin(2*np.pi*980*u)*np.exp(-u*70)+.8*np.sin(2*np.pi*430*u)*np.exp(-u*38)+.5*bd(N(u),900,7000)*np.exp(-u*150)),.95,.35);pose(33.9,np.sin(2*np.pi*(52*u+6*(1-np.exp(-u*8))))*np.exp(-u*2.6),.6);claque(34.36,.45,110,.5)
# 2022
for i in range(19):tic(37.49+i*.7/19,.22,-.2+i*.02)
pop(37.13,520,.2);souffle(38.35,2.3,200,3500,.34,0,.7)
for i in range(30):tic(39.2+1.4*(i/30)**.7,.12)
cloche(40.6,880,.12,1.5)
# fin
for i in range(8):claque(42.0+i*.085,.34,150+i*14,(-.6,0,.6,-.6,.6,-.6,0,.6)[i])
souffle(44.65,.85,200,3000,.35)
for i in range(8):touche(45.68+i*.52/8,.2,-.2+i*.04)
out=np.tanh(out*1.1);w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32000).astype('<i2').tobytes());w.close()
