import asyncio,edge_tts,json,sys
L=[("a","Un problème… ou une problème ?"),("b","Le français est plein de pièges."),("c","Ici, chaque piège devient un lingot."),("d","Tu réponds. Tu frappes. Tu forges."),("e","Trois minutes par leçon. Et ce qui est fragile revient au feu."),("f","Du français, jusqu'au niveau B2. Et les quatorze notions de l'examen civique."),("g","La Forge des Mots. Ta forge est prête.")]
o=sys.argv[1]
async def one(k,t):
  c=edge_tts.Communicate(t,"fr-FR-RemyMultilingualNeural",rate="+8%",boundary="WordBoundary");w=[];f=open(f"{o}/{k}.mp3","wb")
  async for x in c.stream():
    if x["type"]=="audio":f.write(x["data"])
    elif x["type"]=="WordBoundary":w.append([x["text"],round(x["offset"]/1e7,2),round((x["offset"]+x["duration"])/1e7,2)])
  return k,w
async def m():
  for k,w in await asyncio.gather(*[one(*l) for l in L]):print(k,w[-1][2],w)
asyncio.run(m())
