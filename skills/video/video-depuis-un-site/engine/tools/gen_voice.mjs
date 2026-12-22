#!/usr/bin/env node
// One text-to-speech take per script line.
//   usage: node tools/gen_voice.mjs pieces/<name> [voice] [rate] [pitch] [id1,id2]
//   ids = regenerate only these lines ; a line's own "rate" in voice/script.json wins.
//
// MOTEUR (VOICE_ENGINE) :
//   piper (DÉFAUT)  100 % local, hors ligne, aucun texte ne quitte la machine. voice = nom de voix Piper (défaut fr_FR-siwis-medium) ou chemin .onnx.
//                   Voir tools/gen_voice_local.py pour obtenir le modèle une fois.
//   edge            CLOUD : le texte de chaque ligne est envoyé aux serveurs Microsoft (edge-tts). Refusé tant que
//                   ALLOW_CLOUD_VOICE=1 n'est pas posé EXPLICITEMENT (accord écrit du client, DPA/RGPD à vérifier). Ne jamais l'utiliser
//                   sur des données client confidentielles.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), argv = process.argv.slice(2);
if (!argv[0]) { console.error('usage: node tools/gen_voice.mjs pieces/<name> [voice] [rate] [pitch] [ids]   (VOICE_ENGINE=piper|edge, défaut piper)'); process.exit(2); }
const pyFile = path.join(here, '..', 'python.txt');
const py = process.env.PYTHON || (fs.existsSync(pyFile) ? fs.readFileSync(pyFile, 'utf8').trim() : (process.platform === 'win32' ? 'python' : 'python3'));
const engine = (process.env.VOICE_ENGINE || 'piper').toLowerCase();

let script, defVoice;
if (engine === 'piper') { script = 'gen_voice_local.py'; defVoice = 'fr_FR-siwis-medium'; }
else if (engine === 'edge') {
  if (process.env.ALLOW_CLOUD_VOICE !== '1') {
    console.error('REFUS : VOICE_ENGINE=edge envoie le texte aux serveurs Microsoft (service cloud tiers).\n' +
      'Utilisez le moteur local (défaut, VOICE_ENGINE=piper), ou posez ALLOW_CLOUD_VOICE=1 après accord explicite du client.');
    process.exit(3);
  }
  console.warn('ATTENTION : moteur cloud (edge-tts) — le texte part chez Microsoft.');
  script = 'gen_voice.py'; defVoice = 'fr-FR-VivienneMultilingualNeural';
} else { console.error(`moteur inconnu : ${engine} (piper | edge)`); process.exit(2); }

const [piece, voice = defVoice, rate = engine === 'edge' ? '-12%' : '-8%', pitch = '-3Hz', ids] = argv;
const r = spawnSync(py, [path.join(here, script), voice, rate, pitch, ...(ids ? [ids] : [])], { stdio: 'inherit', env: { ...process.env, PIECE: path.resolve(piece) } });
process.exit(r.status ?? 1);
