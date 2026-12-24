# usage : python voix.py <dossier de sortie>   (edge-tts, cloud Microsoft)
import asyncio,edge_tts,sys,os
o=sys.argv[1];os.makedirs(o,exist_ok=True)
FR="fr-FR-RemyMultilingualNeural";EN="en-US-AvaMultilingualNeural"
L=[("un","Un garage.",FR,"+0%"),("une","Une plage.",FR,"+0%"),
("same","Same ending. One's masculine, one's feminine.",EN,"+5%"),("ask","Don't ask.",EN,"+0%"),
("nearly","Nearly every word with that ending is masculine.",EN,"+5%"),("beach","The beach just isn't.",EN,"+0%"),
("forge","La Forge des Mots.",FR,"+0%"),("go","Allez, c'est parti !",FR,"+5%")]
async def one(k,t,v,r): await edge_tts.Communicate(t,v,rate=r).save(f"{o}/{k}.mp3")
async def m(): await asyncio.gather(*[one(*l) for l in L])
asyncio.run(m())
