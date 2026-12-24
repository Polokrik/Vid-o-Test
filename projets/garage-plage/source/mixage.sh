# bash mixage.sh <video.mp4> <musique.wav> <bruits.wav> <dossier des voix sans silences> <sortie.mp4>
set -e; V=$1 M=$2 B=$3 D=$4 O=$5; in="";f="";m="";i=0
for x in un:450 une:2500 same:3600:1.08 ask:7100 nearly:8100 beach:11200 forge:13400 go:14550; do IFS=: read k t a <<<"$x"
 in="$in -i $D/$k.wav"; f="$f[$i]${a:+atempo=$a,}aresample=48000,loudnorm=I=-18:TP=-2,aresample=48000,aformat=channel_layouts=stereo,adelay=$t:all=1[v$i];"; m="$m[v$i]"; i=$((i+1)); done
ffmpeg -v error -y $in -filter_complex "$f${m}amix=$i:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:makeup=2,apad=whole_dur=16.75[o]" -map "[o]" -t 16.75 ${O%.mp4}-voix.wav
ffmpeg -v error -y -i $V -i ${O%.mp4}-voix.wav -i $M -i $B -filter_complex "[1]volume=4dB,asplit[v][k];[2:a]aresample=48000,volume=-6dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=280[d];[3:a]volume=-5dB[b];[d][b][v]amix=3:normalize=0,afade=t=out:st=16.2:d=0.55,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[o]" -map 0:v -map "[o]" -t 16.75 -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $O
