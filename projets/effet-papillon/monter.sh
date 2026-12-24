#!/bin/bash
# monter.sh film-muet.mp4 suffixe dossier-de-la-police   (suffixe : "" pour le français, "-en" pour l'anglais)
set -e; cd "$(dirname "$0")"; M=$1; S=$2; P=$3; V=voix$S; A=son$S; L=livrables; T="L'Effet Papillon"; LG=fra; N=sous-titre
[ "$S" = "-en" ] && { T="The Butterfly Effect"; LG=eng; N=subtitled; }
X="-c:v libx264 -preset medium -crf 28 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 192k -movflags +faststart -shortest"
ffmpeg -y -v error -i "$M" -i $A/mix.wav -map 0:v -map 1:a $X -threads 2 -metadata title="$T" -metadata:s:a:0 language=$LG $L/effet-papillon$S.mp4 &
ffmpeg -y -v error -i "$M" -i $A/mix.wav -map 0:v -map 1:a -vf "ass=$V/incruste.ass:fontsdir=$P" $X -threads 2 -metadata title="$T" -metadata:s:a:0 language=$LG $L/effet-papillon$S-$N.mp4 &
ffmpeg -y -v error -i $A/piste-voix.wav -c:a aac -b:a 160k $L/piste-voix$S.m4a; ffmpeg -y -v error -i $A/piste-musique.wav -c:a aac -b:a 160k $L/piste-musique$S.m4a
wait; ls -la $L
