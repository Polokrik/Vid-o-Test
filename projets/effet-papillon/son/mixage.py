"""Mixage : voix devant, musique et bruitages qui s'effacent sous la parole. Sortie -16 LUFS, crête vraie < -1.2 dB."""
import json, os, subprocess, re
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
from scipy.signal import fftconvolve
from scipy.ndimage import maximum_filter1d, minimum_filter1d
def gaussian_filter1d(a,s): k=np.arange(-int(4*s),int(4*s)+1); k=np.exp(-.5*(k/s)**2); return np.maximum(0,fftconvolve(a,k/k.sum(),'same'))   # par FFT : 100 fois plus rapide
H=os.path.dirname(os.path.abspath(__file__))+('-en' if os.environ.get('LANGUE')=='en' else ''); VX=os.path.join(os.path.dirname(H),os.path.basename(H).replace('son','voix')); SR=48000; I=json.load(open(H+'/info.json'))['T']; L=int(I['end']*SR)
fit=lambda a:np.pad(a[:L],((0,max(0,L-len(a))),(0,0)))
v,_=sf.read(VX+'/voix.wav',dtype='float64'); v=sosfilt(butter(2,85,'high',fs=SR,output='sos'),v); v=v+.22*sosfilt(butter(1,[2500,6000],'band',fs=SR,output='sos'),v)
env=np.sqrt(gaussian_filter1d(v**2,SR*.012)); th=.07; gain=np.where(env>th,(np.maximum(env,1e-6)/th)**(-.42),1); v=v*gain
act=env>.012; v*=10**(-19/20)/np.sqrt(np.mean(v[act]**2)); v=fit(np.stack([v,v],1)*.98)
m,_=sf.read(H+'/musique.wav',dtype='float64'); b,_=sf.read(H+'/bruitages.wav',dtype='float64'); m,b=fit(m),fit(b)
par=np.zeros(L); e=np.abs(v[:,0]); par=(maximum_filter1d(e,int(.35*SR))>.02).astype(float); par=gaussian_filter1d(par,SR*.09)
m=m-.45*par[:,None]*np.stack([sosfilt(butter(1,[900,3600],'band',fs=SR,output='sos'),m[:,c]) for c in(0,1)],1)   # creux dans la zone de la voix
nm=20*np.log10(np.sqrt(gaussian_filter1d((m**2).mean(1),SR*.12))+1e-6); m=m*(10**(-np.maximum(0,nm+25)*.45/20))[:,None]   # compression douce du bus musique
nm=None; M=m*10**(.3/20)*(10**(-6.5*par/20))[:,None]; B=b*10**(-3.5/20)*(10**(-5.0*par/20))[:,None]
x=v+M+B
def lim(x,c=10**(-1.6/20)):
    p=maximum_filter1d(np.abs(x).max(1),int(.004*SR)); g=np.minimum(1,c/np.maximum(p,1e-9)); g=gaussian_filter1d(minimum_filter1d(g,int(.012*SR)),SR*.003); return x*g[:,None]
def lufs(f): r=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr; s=r[r.rindex('Summary'):]; return float(re.search(r'I:\s+(-?[\d.]+)',s)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',s)[1]),float(re.search(r'LRA:\s+(-?[\d.]+)',s)[1])
f=H+'/mix.wav'; g=1
for _ in range(3): sf.write(f,lim(x*g).astype(np.float32),SR); l=lufs(f); g*=10**((-16-l[0])/20)
print('intégré %.1f LUFS, crête vraie %.1f dB, LRA %.1f'%l)
db=lambda a:20*np.log10(np.sqrt(np.mean(a**2))+1e-9); V=json.load(open(VX+'/voix.json'))
for q in V['lignes']:
    s=slice(int(q['t0']*SR),int(q['t1']*SR)); print(f"{q['id']:<11} voix {db(v[s]):6.1f}  musique {db(M[s]):6.1f}  bruits {db(B[s]):6.1f}  marge {db(v[s])-db((M+B)[s]):5.1f} dB")
for n in ('voix','musique'): sf.write(f'{H}/piste-{n}.wav',(v if n=='voix' else lim((m*10**(.3/20)+b*10**(-3.5/20))*1.0)).astype(np.float32),SR)
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
k=SR//10; P=lambda a:[db(a[i:i+k]) for i in range(0,L-k,k)]; fig,axx=plt.subplots(figsize=(18,5)); tx=np.arange(len(P(v)))/10
for a,c,n in((v,'#2B4FCF','voix'),(M,'#F28500','musique'),(B,'#888','bruitages')): axx.plot(tx,P(a),c=c,label=n,lw=1.2)
for n in('envol','nuit','imp','r0','r1','det','corr','aube','carb','fin','clicF'): axx.axvline(I[n],c='k',lw=.5); axx.text(I[n],-8,n,rotation=90,fontsize=8)
axx.set_ylim(-60,-5); axx.legend(); plt.tight_layout(); plt.savefig('/tmp/mix-effet-papillon.png',dpi=70)
