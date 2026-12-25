#!/bin/bash
# usage : bash son.sh <film> <image.mp4> <sortie.mp4>   musique, volume, coupe en boucle, assemblage
# PARTITIONS=chemin/partitions.py : musiques d'un autre projet. LARGEUR=1080 agrandit une image rendue plus petite.
# CRF=20 règle la qualité de l'image ; CRF=copie garde l'image telle quelle (pour ne changer que la musique).
set -e
ici=$(cd "$(dirname "$0")"; pwd); depot=$(cd "$ici/../../.."; pwd); film=$1; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
mkdir -p "$T/son"; cp -r "$depot/projets/forge-des-mots/source/vendor" "$T/son/"; python3 "$ici/musique.py" $film $PARTITIONS > "$T/son/index.html"
"$depot/skills/video/huashu-motion/bin/om" sound "$T/son" 2>&1 | grep -E "^sound|rror" || true
D=$(ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 "$2")
grain="anull"; [ $film = cafe ] && grain="highpass=f=190,lowpass=f=3600,acompressor=threshold=-20dB:ratio=3"      # vieux haut-parleur
ffmpeg -v error -y -i "$T/son/assets/sound.wav" -af "$grain" -c:a pcm_f32le "$T/trois.wav"
G=$(ffmpeg -hide_banner -nostats -i "$T/trois.wav" -af ebur128 -f null - 2>&1 | grep "I:" | tail -1 | awk '{print -15-$2}')
ffmpeg -v error -y -i "$T/trois.wav" -af "volume=${G}dB,alimiter=limit=0.82:level=disabled:latency=1" -ac 2 -ar 48000 -f f32le "$T/trois.raw"
# le tour du milieu ; ses 60 premières ms fondent depuis le début du tour suivant, donc la fin s'enchaîne sans saut
python3 -c "
import numpy as np,sys
a=np.fromfile(sys.argv[1],'<f4').reshape(-1,2);n=round(float(sys.argv[2])*48000);o=a[n:2*n].copy();f=2880;k=np.linspace(0,1,f)[:,None]
o[:f]=a[2*n:2*n+f]*(1-k)+o[:f]*k;o.astype('<f4').tofile(sys.argv[3])" "$T/trois.raw" $D "$T/tour.raw"
agrandit=""; [ -n "$LARGEUR" ] && agrandit="-vf scale=$LARGEUR:-2:flags=lanczos,unsharp=5:5:0.35"
image="$agrandit -c:v libx264 -crf ${CRF:-21} -preset medium -pix_fmt yuv420p"; [ "$CRF" = copie ] && image="-c:v copy"
ffmpeg -v error -y -i "$2" -f f32le -ar 48000 -ac 2 -i "$T/tour.raw" -map 0:v -map 1:a $image -movflags +faststart -c:a aac -b:a 192k -t $D "$3"
echo "$film : gain $G dB, $D s"
