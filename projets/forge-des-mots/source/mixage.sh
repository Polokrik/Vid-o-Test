set -e; S=$1; V=$S/vt; cd $S/forge-en
MP4=$(ls -t out/*.mp4 | head -1)
in="";f="";m="";i=0
# prise:départ en ms (FR = Rémy, EN = Ava)
for x in a:380 b1:3100 ava_b2:5080 ava_c:6000 ava_d:9900 ava_e:14150 ava_f:19100 g1:24500 g2:26050; do
 k=${x%%:*}; t=""; [ $k = b1 ] && t="atempo=1.08,"; [ $k = ava_e ] && t="atempo=1.06,"
 in="$in -i $V/$k.wav"; f="$f[$i]${t}aresample=48000,loudnorm=I=-18:TP=-2,aresample=48000,aformat=channel_layouts=stereo,adelay=${x##*:}:all=1[v$i];"; m="$m[v$i]"; i=$((i+1)); done
ffmpeg -v error -y $in -filter_complex "$f${m}amix=$i:normalize=0,highpass=f=80,acompressor=threshold=-20dB:ratio=3:makeup=2,apad=whole_dur=29.6[o]" -map "[o]" -t 29.6 $S/voix-en.wav
ffmpeg -v error -y -i "$MP4" -i $S/voix-en.wav -i assets/sound.wav -filter_complex "[1]volume=4dB,asplit[v][k];[2:a]aresample=48000,volume=-5dB[m];[m][k]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=300[d];[d][v]amix=2:normalize=0,afade=t=out:st=28.9:d=0.7,loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000[o]" -map 0:v -map "[o]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $S/promo-en.mp4
