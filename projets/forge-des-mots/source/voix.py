import asyncio,edge_tts,sys,os
o=sys.argv[1];os.makedirs(o,exist_ok=True)
FR="fr-FR-RemyMultilingualNeural"
EN={"andrew":"en-US-AndrewMultilingualNeural","ava":"en-US-AvaMultilingualNeural"}
fr=[("a","Un problème… ou une problème ?"),("b1","Un garage. Une plage."),("g1","La Forge des Mots."),("g2","Allez, c'est parti !")]
en=[("b2","Go figure."),("c","In this app, every trap like that is an ingot you forge."),("d","Get it right, swing the hammer, and the ingot is yours."),("e","A lesson takes three minutes. When an ingot cools down, you put it back in the fire."),("f","It goes all the way to B2, and you can practise for the French civics exam too.")]
async def one(k,t,v,r):
  await edge_tts.Communicate(t,v,rate=r).save(f"{o}/{k}.mp3")
async def m():
  await asyncio.gather(*[one(k,t,FR,"+5%") for k,t in fr],*[one(f"{n}_{k}",t,v,"+5%") for n,v in EN.items() for k,t in en])
asyncio.run(m())
