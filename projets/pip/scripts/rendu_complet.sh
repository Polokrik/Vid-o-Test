#!/bin/sh
# Rend tout, contrôle, refait les images ratées jusqu'à ce qu'il n'en reste pas : sh scripts/rendu_complet.sh <dossier>
D=$1; PY=${PYTHON:-python3}
for i in 1 2 3 4 5 6 7 8; do node scripts/rendu.mjs $D 1 0-1439 97 && node scripts/rendu.mjs $D 1 flou 95; $PY scripts/controle.py $D effacer && break; done
