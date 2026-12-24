# usage : python voix.py <model.onnx> <dossier des voix .bin> <dossier de sortie>   (Kokoro-82M, 100 % local, Apache 2.0)
import sys,os,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
o=sys.argv[3];os.makedirs(o,exist_ok=True)
np.savez(o+"/voix.npz",**{v:np.fromfile(f"{sys.argv[2]}/{v}.bin",dtype=np.float32).reshape(-1,1,256) for v in("bf_emma","ff_siwis")})
k=Kokoro(sys.argv[1],o+"/voix.npz")
E,F=("bf_emma","en-gb"),("ff_siwis","fr-fr")
L=[("titre",E,"You already speak French.",.95),("blame",E,"You can blame this man.",.98),
("manche",E,"In ten sixty-six, William of Normandy crosses the Channel.",1.02),("apporte",E,"He brings horses, knights, and French.",.95),
("hastings",E,"At Hastings, it goes badly for Harold.",.98),("siecles",E,"So for about three hundred years, the people in charge speak French.",1.02),
("diner",E,"At dinner: beef, mutton, pork.",.92),("fdiner",F,"Du bœuf, du mouton, du porc.",.85),
("cour",E,"In court: justice, and prison.",.95),("fcour",F,"La justice, la prison.",.85),
("dixmille",E,"Around ten thousand French words moved in.",1.0),("restent",E,"Most of them never left.",.95),
("village",F,"Village.",.85),("danger",F,"Danger.",.85),("courage",F,"Courage.",.85),
("pareil",E,"Same spelling. You only need the accent.",.98),
("forge",F,"La Forge des Mots.",.92),("parti",F,"Allez, c'est parti !",.85)]
for n,(v,l),t,s in L:
    a,sr=k.create(t,voice=v,speed=s,lang=l)
    e=np.abs(a)>0.012;i,j=np.argmax(e),len(a)-np.argmax(e[::-1]);a=a[max(0,i-int(.02*sr)):min(len(a),j+int(.08*sr))]
    sf.write(f"{o}/{n}.wav",a,sr);print(n,round(len(a)/sr,2),end="  ")
