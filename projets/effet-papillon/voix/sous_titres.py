"""SRT, VTT et ASS (incrustation) à partir du minutage des mots."""
import json, os, re, sys
H=os.path.dirname(os.path.abspath(__file__))+('-en' if os.environ.get('LANGUE')=='en' else ''); EN=H.endswith('-en'); O=sys.argv[1]; V=json.load(open(H+'/voix.json',encoding='utf8')); MAX=42
LG='en' if EN else 'fr'; cues=[]
for l in V['lignes']:
    t=l['texte']; w=t.split(); T=[m['t'] for m in l['mots']]; N=len(w); M=len(T)
    tm=lambda i:l['t0'] if i==0 else T[min(M-1,round(i*M/N))]
    # découpe en blocs de 2 lignes maximum, de préférence après une ponctuation
    i=0
    while i<N:
        j=i; best=None
        while j<N and len(' '.join(w[i:j+1]))<=MAX*2-6:
            if re.search(r'[.,?!:…]$',w[j]) or w[j] in '?:!': best=j
            j+=1
        j=j-1 if j<N else N-1
        if j<N-1 and best is not None and len(' '.join(w[i:best+1]))>=24: j=best
        cues.append([tm(i),None,w[i:j+1],l['t1']]); i=j+1
for k,c in enumerate(cues):
    fin=cues[k+1][0] if k+1<len(cues) else 1e9; c[1]=min(fin-.04,c[3]+.45) if fin>c[3] else fin-.04
def lignes(w):
    s=' '.join(w)
    if len(s)<=MAX: return [s]
    b=min(range(1,len(w)),key=lambda i:(max(len(' '.join(w[:i])),len(' '.join(w[i:])))-(16 if w[i-1][-1] in '.?!…' else 9 if w[i-1][-1] in ',:' else 0)+(25 if w[i-1] in('Data','Business','simple','code') or w[i-1].lower() in('le','la','les','des','de','et','une','the','a','of','and','to','one','for','you','can') else 0)+(9 if w[i] in '?:!' or w[i-1].lower() in('le','la','les','des','de','en','un','une','et','à','du') else 0))); return [' '.join(w[:b]),' '.join(w[b:])]
def f(t,s=','): ms=int(round(t*1000)); return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{s}{ms%1000:03}'
nb=lambda s:s if EN else re.sub(r' ([?!:;])','\u00a0\\1',s)
C=[(a,b,[nb(x) for x in lignes(w)]) for a,b,w,_ in cues]
open(O+f'/effet-papillon.{LG}.srt','w',encoding='utf8').write('\n'.join(f'{i+1}\n{f(a)} --> {f(b)}\n'+'\n'.join(x)+'\n' for i,(a,b,x) in enumerate(C)))
open(O+f'/effet-papillon.{LG}.vtt','w',encoding='utf8').write('WEBVTT\n\n'+'\n'.join(f"{f(a,'.')} --> {f(b,'.')}\n"+'\n'.join(x)+'\n' for a,b,x in C))
g=lambda t:f'{int(t//3600)}:{int(t//60)%60:02}:{t%60:05.2f}'
open(H+'/incruste.ass','w',encoding='utf8').write("[Script Info]\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV\nStyle: S,Effet Papillon ST,44,&H00FFFAF6,&H186B2414,&H186B2414,0,3,14,0,2,120,120,34\n\n[Events]\nFormat: Layer, Start, End, Style, Text\n"+'\n'.join(f"Dialogue: 0,{g(a)},{g(b)},S,"+'\\N'.join(x) for a,b,x in C)+'\n')
for a,b,x in C: print(f'{a:6.2f} {b-a:4.1f}s {max(map(len,x)):2} {sum(map(len,x))/(b-a):4.0f} c/s  '+' / '.join(x))
