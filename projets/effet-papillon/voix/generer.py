"""Voix off 100 % locale (Kokoro, poids Apache-2.0 ; voix ff_siwis en français, af_heart en anglais avec LANGUE=en). Une prise par ligne, puis assemblage et minutage des mots.
usage : python generer.py <dossier contenant kokoro-v1.0.onnx et voices-v1.0.bin> [id,id]   -> voix.wav (48 kHz) + voix.json"""
import json, os, re, sys, unicodedata, difflib
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
H=os.path.dirname(os.path.abspath(__file__))+('-en' if os.environ.get('LANGUE')=='en' else ''); S=json.load(open(H+'/script.json',encoding='utf8')); SR=48000
LG=S.get('langue','fr'); ESP,VX={'fr':('fr-fr','ff_siwis'),'en':('en-us','af_heart')}[LG]
os.makedirs(H+'/prises',exist_ok=True); only=set(sys.argv[2].split(',')) if len(sys.argv)>2 else None
k=None
for L in S['lignes']:
    f=f"{H}/prises/{L['id']}.wav"
    if os.path.exists(f) and not (only and L['id'] in only): continue
    if k is None:
        from kokoro_onnx import Kokoro; k=Kokoro(sys.argv[1]+'/kokoro-v1.0.onnx',sys.argv[1]+'/voices-v1.0.bin')
    # [[...]] = phonétique imposée (anglicismes), le reste est phonétisé dans la langue du script
    ph=''.join(p if i%2 else (k.tokenizer.phonemize(p,ESP) if re.search(r'\w',p) else p.strip())+' ' for i,p in enumerate(re.split(r'\[\[(.*?)\]\]',L.get('dit',L['texte'])))).replace('  ',' ').strip()
    a,sr=k.create(ph,voice=VX,speed=L.get('vitesse',S['vitesse']),lang=ESP,is_phonemes=True); sf.write(f,a,sr)
from faster_whisper import WhisperModel
W=WhisperModel('small',device='cpu',compute_type='int8')
norm=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
t=S['debut']; out=[]; mix=np.zeros(int(200*SR),np.float32)
for L in S['lignes']:
    a,sr=sf.read(f"{H}/prises/{L['id']}.wav",dtype='float32')
    e=np.where(np.abs(a)>0.006)[0]; a=a[max(0,e[0]-int(.03*sr)):e[-1]+int(.06*sr)]
    a=resample_poly(a,SR//1000,sr//1000).astype(np.float32); n=int(t*SR); mix[n:n+len(a)]+=a; d=len(a)/SR
    seg,_=W.transcribe(resample_poly(a,1,3).astype(np.float32),language=LG,word_timestamps=True,initial_prompt="EBX, Data Platform, Business Views, Sifflet, Data Manager, Data Owner, Data Quality")
    h=[(w.word.strip(),w.start,w.end) for s in seg for w in s.words]
    mots=L['texte'].replace('’',"'").split(); mots=[m for m in mots if norm(m)]
    A=[norm(m) for m in mots]; B=[norm(x[0]) for x in h]; B=['fortyfive' if LG=='en' and x=='45' else x for x in B]; T=[None]*len(A)
    for i,j,c in difflib.SequenceMatcher(None,A,B,autojunk=False).get_matching_blocks():
        for q in range(c): T[i+q]=h[j+q][1]
    # interpolation des mots non reconnus
    cum=np.cumsum([0]+[len(x)+1 for x in A]); P=[(cum[i],T[i]) for i in range(len(A)) if T[i] is not None]
    if not P or P[0][0]!=0: P=[(0,0.03)]+P
    P.append((cum[-1],d)); xs,ys=zip(*P)
    w=[{'m':m,'t':round(t+float(T[i] if T[i] is not None else np.interp(cum[i],xs,ys)),3)} for i,m in enumerate(mots)]
    print(f"{L['id']:<11}{t:7.2f} {t+d:7.2f}  {len(mots)/d:.1f} m/s  {sum(x is not None for x in T)}/{len(A)}  entendu: {' '.join(x[0] for x in h)}")
    out.append({'id':L['id'],'t0':round(t,3),'t1':round(t+d,3),'texte':L.get('sous_titre',L['texte']),'mots':w}); t+=d+L['apres']
json.dump({'langue':LG,'duree':round(t,3),'lignes':out},open(H+'/voix.json','w',encoding='utf8'),ensure_ascii=False,indent=1)
sf.write(H+'/voix.wav',mix[:int(t*SR)],SR); print('durée',round(t,2))
