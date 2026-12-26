"""Mesure la bande-son : niveau par scène et par piste, silence, raccord, part d'aigus. python scripts/mesures_son.py"""
import wave, numpy as np
def lit(p): w = wave.open(p); return np.frombuffer(w.readframes(w.getnframes()), '<i2').reshape(-1, 2) / 32768
mix = lit('audio/mix.wav'); P = {n: lit(f'audio/stems/{n}.wav') for n in ('musique', 'voix', 'corps', 'effets', 'ambiance')}; s = 1600
db = lambda x: 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
Z = [('doree', 0, 60), ('anime', 60, 105), ('argile', 105, 150), ('guerre', 150, 195), ('brique', 195, 240), ('eau', 240, 285), ('croquis', 285, 306), ('arret', 306, 353), ('boite', 365, 450), ('cinema', 452, 540), ('explose', 580, 606), ('blase', 612, 648), ('pres', 650, 690), ('mignon', 742, 798), ('more', 812, 850), ('MORE', 866, 926), ('verre', 948, 985), ('graine', 986, 1044), ('course', 1050, 1112), ('tape', 1120, 1196), ('coup', 1209, 1212), ('silence', 1213, 1241), ('atelier', 1250, 1366), ('fin', 1380, 1439)]
print('scene'.ljust(9), 'mix'.rjust(6), *[n[:7].rjust(8) for n in P], 'aigus>5k')
for n, a, b in Z:
    x = mix[a * s:b * s]; F = np.abs(np.fft.rfft(x.mean(1))) ** 2; f = np.fft.rfftfreq(len(x), 1 / 48000); print(n.ljust(9), f'{db(x):6.1f}', *[f'{db(P[k][a * s:b * s]):8.1f}' for k in P], f'{100 * F[f > 5000].sum() / (F.sum() + 1e-12):6.1f}%')
d = np.abs(np.diff(mix, axis=0)).max(1); print('saut au raccord', np.abs(mix[0] - mix[-1]).max().round(4), '| plus grand saut interne', d.max().round(3), 'image', d.argmax() // s, '| échantillons au plafond', int((np.abs(mix) > .775).sum()))
