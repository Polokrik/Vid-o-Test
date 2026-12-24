# usage : python voix.py <model.onnx> <af_heart.bin> <dossier de sortie>   (Kokoro-82M, 100 % local, Apache 2.0)
import sys,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
o=sys.argv[3];os.makedirs(o,exist_ok=True)
np.savez(o+"/voix.npz",af_heart=np.fromfile(sys.argv[2],dtype=np.float32).reshape(-1,1,256))
k=Kokoro(sys.argv[1],o+"/voix.npz")
L=[("turing","In nineteen fifty, Alan Turing asks: can machines think?",1.0),
("nom","In fifty-six, a group at Dartmouth names it: artificial intelligence.",1.05),
("ete","They ask for ten people, and one summer.",1.0),
("eliza","In sixty-six, a chatbot plays therapist. And people confide in it.",1.05),
("hiver","Then a British report says it isn't working. The money dries up.",1.05),
("echecs","Ninety-seven. A computer beats the world chess champion.",1.08),
("chats","Twenty twelve. A network looks at ten million YouTube stills, and finds cats.",1.08),
("go","Twenty sixteen. In a game of Go, a machine plays a move nobody expects.",1.0),
("boite","And in twenty twenty-two, it's just a box you type in.",1.05),
("foule","Two months later, about a hundred million people are typing.",1.08),
("fin","So, can machines think?",0.95),("demande","Go on. Ask one.",0.95)]
for n,t,v in L:
    a,sr=k.create(t,voice="af_heart",speed=v,lang="en-us")
    e=np.abs(a)>0.012;i,j=np.argmax(e),len(a)-np.argmax(e[::-1]);a=a[max(0,i-int(.02*sr)):min(len(a),j+int(.08*sr))]
    sf.write(f"{o}/{n}.wav",a,sr);print(n,round(len(a)/sr,2))
