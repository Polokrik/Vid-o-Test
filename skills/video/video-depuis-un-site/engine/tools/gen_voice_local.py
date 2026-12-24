"""Voix off 100 % locale : une prise par ligne du script, avec Piper (synthèse neuronale hors ligne, aucun service tiers).
Aucun texte ne quitte la machine. Seule l'obtention initiale du modèle de voix demande le réseau (voir ci-dessous).

usage : PIECE=pieces/<nom> python gen_voice_local.py [modele] [rate] [pitch] [id1,id2]
  modele  nom d'une voix Piper (défaut fr_FR-siwis-medium) ou chemin d'un fichier .onnx
  rate    "-12%" (plus lent) ou "+10%" ; la valeur "rate" d'une ligne de voice/script.json l'emporte
  pitch   ignoré par Piper (gardé pour rester compatible avec gen_voice.mjs)
  ids     ne régénérer que ces lignes

Dossier des modèles : $VOICE_MODEL_DIR, sinon <moteur>/models. Obtenir une voix UNE fois (réseau, aucune donnée client envoyée) :
  python -m piper.download_voices --download-dir <moteur>/models fr_FR-siwis-medium
Ensuite tout est hors ligne. Pour un poste sans accès réseau : copier les deux fichiers <voix>.onnx et <voix>.onnx.json.

Licence : le code de Piper est MIT ; chaque VOIX a sa propre licence (lire la fiche du modèle avant tout usage commercial).
"""
import json, os, re, subprocess, sys, tempfile

HERE = os.path.abspath(os.environ.get('PIECE', '.'))                       # pieces/<nom>
ENGINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))    # moteur
MODELS = os.environ.get('VOICE_MODEL_DIR') or os.path.join(ENGINE, 'models')
MODEL = sys.argv[1] if len(sys.argv) > 1 else 'fr_FR-siwis-medium'
RATE = sys.argv[2] if len(sys.argv) > 2 else '-8%'
ONLY = set(sys.argv[4].split(',')) if len(sys.argv) > 4 else None


def model_path(name):
    if name.endswith('.onnx'):
        return name
    return os.path.join(MODELS, name + '.onnx')


def length_scale(rate):
    """"-12%" -> vitesse 0.88 -> length_scale = 1 / 0.88 (Piper : plus grand = plus lent)."""
    m = re.fullmatch(r'\s*([+-]?\d+(?:\.\d+)?)\s*%\s*', str(rate))
    speed = 1 + float(m.group(1)) / 100 if m else 1.0
    return round(1 / max(speed, 0.3), 4)


def main():
    mp = model_path(MODEL)
    if not os.path.exists(mp) or not os.path.exists(mp + '.json'):
        sys.exit(f"modèle introuvable : {mp}\n"
                 f"Une fois (réseau), puis tout est hors ligne :\n"
                 f"  python -m piper.download_voices --download-dir \"{MODELS}\" {MODEL}")
    script = json.load(open(os.path.join(HERE, 'voice', 'script.json'), encoding='utf8'))
    for L in script['lines']:
        if ONLY and L['id'] not in ONLY:
            continue
        out = os.path.join(HERE, 'voice', L['file'])
        os.makedirs(os.path.dirname(out), exist_ok=True)
        tmp = tempfile.NamedTemporaryFile(suffix='.wav', delete=False)
        tmp.close()
        try:
            r = subprocess.run([sys.executable, '-m', 'piper', '-m', mp, '-c', mp + '.json', '-f', tmp.name,
                                '--length-scale', str(length_scale(L.get('rate', RATE)))],
                               input=L['text'].encode('utf8'), capture_output=True)
            if r.returncode != 0:
                sys.exit(f"piper a échoué sur « {L['id']} » : {r.stderr.decode('utf8', 'replace')[-400:]}")
            if out.lower().endswith('.wav'):
                os.replace(tmp.name, out)
            else:  # le script attend souvent un .mp3 : on convertit pour que le contenu corresponde à l'extension
                c = subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp.name, out], capture_output=True)
                if c.returncode != 0:
                    sys.exit(f"ffmpeg a échoué sur « {L['id']} » : {c.stderr.decode('utf8', 'replace')[-400:]}")
        finally:
            if os.path.exists(tmp.name):
                os.remove(tmp.name)
        print('ok', L['id'], os.path.getsize(out))


main()
