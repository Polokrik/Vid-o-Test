# bash mixage.sh <video.mp4> <musique.wav> <bruits.wav> <dossier des voix> <sortie.mp4>   (départs : V dans src/head.html)
set -e; V=$1 M=$2 B=$3 D=$4 O=$5; in="";f="";m="";i=0
for x in titre:300 blame:2100 manche:4200 apporte:7800 hastings:11000 siecles:14300 diner:19200 fdiner:21700 cour:24700 fcour:27000 dixmille:29900 restent:32800 village:35700 danger:36900 courage:38000 pareil:39500 forge:43200 parti:44900; do IFS=: read k t <<<"$x"
 in="$in -i $D/$k.wav"; f="$f[$i]aresample=48000,loudnorm=I=-18:TP=-2,aresample=48000,aformat=channel_layouts=stereo,adelay=$t:all=1[v$i];"; m="$m[v$i]"; i=$((i+1)); done
ffmpeg -v error -y $in -filter_complex "$f${m}amix=$i:normalize=0,highpass=f=75,acompressor=threshold=-20dB:ratio=3:makeup=2,apad=whole_dur=48[o]" -map "[o]" -t 48 ${O%.mp4}-voix.wav
# gain fixe puis limiteur : une normalisation dynamique remonterait le silence qui précède la pierre de Go
ffmpeg -v error -y -i ${O%.mp4}-voix.wav -i $M -i $B -filter_complex "[0]volume=4dB,asplit[v][k];[1:a]aresample=48000,volume=-7dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=320[d];[2:a]volume=-5dB[b];[d][b][v]amix=3:normalize=0,afade=t=out:st=47.2:d=0.8[o]" -map "[o]" -t 48 -c:a pcm_f32le ${O%.mp4}-mix.wav
I=$(ffmpeg -hide_banner -i ${O%.mp4}-mix.wav -af ebur128 -f null - 2>&1 | awk '/I:/{x=$2} END{print x}')
G=$(python3 -c "print(round(-13.6-($I),2))")
ffmpeg -v error -y -i $V -i ${O%.mp4}-mix.wav -filter_complex "[1]volume=${G}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=60:level=0,aresample=48000[o]" -map 0:v -map "[o]" -t 48 -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart $O
