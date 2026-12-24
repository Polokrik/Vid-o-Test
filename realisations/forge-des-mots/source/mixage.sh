set -e; S=$1; V=$S/voice; cd $S/forge
MP4=$(ls -t out/*.mp4 | grep -v promo | head -1)
in=""; f=""; i=0; m=""
for x in a:300 b:3200 c:6200 d:9600 e:14200 f:18800 g:24400; do in="$in -i $V/${x%%:*}.mp3"; f="$f[$i]aresample=48000,aformat=channel_layouts=stereo,adelay=${x##*:}:all=1[v$i];"; m="$m[v$i]"; i=$((i+1)); done
ffmpeg -v error -y $in -filter_complex "$f${m}amix=7:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:makeup=3,apad=whole_dur=29.6[o]" -map "[o]" -t 29.6 $S/voix.wav
ffmpeg -v error -y -i "$MP4" -i $S/voix.wav -i assets/sound.wav -filter_complex "[1]volume=6dB,asplit[v][k];[2:a]aresample=48000,volume=-5dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=300[d];[d][v]amix=2:normalize=0,afade=t=out:st=28.9:d=0.7,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[o]" -map 0:v -map "[o]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $S/promo.mp4
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,duration -of csv=p=0 $S/promo.mp4
ffmpeg -hide_banner -i $S/promo.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
