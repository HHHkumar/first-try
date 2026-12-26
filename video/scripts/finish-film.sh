#!/bin/bash
# finish-film.sh em6 small-motors : waits for the render, joins it, makes the share copy (limited to stay under -1 dB peak), prints checks
cd "$(dirname "$0")/.."; f=$1; n=$2; d=out/final/$f; V=out/checks; mkdir -p $V
until grep -q "ch9 done" $d/log.txt 2>/dev/null; do sleep 5; done
node scripts/assemble.mjs $f 2>&1 | tail -3; ls -la $d
ffmpeg -v error -y -i $d/$n.mp4 -c:v libx264 -preset veryfast -crf 21 -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=192000,alimiter=limit=0.76:level=false:attack=2:release=60,aresample=48000" -c:a aac -b:a 256k -ar 48000 -movflags +faststart $d/$n-share.mp4
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height,r_frame_rate -of csv $d/$n-share.mp4
ffmpeg -nostats -i $d/$n-share.mp4 -vf "blackdetect=d=0.4:pix_th=0.05" -af ebur128=peak=true -f null - 2>&1 | grep -E "black_start|^\s+(I|Peak):" | tail -12 &
ffmpeg -v error -y -i $d/$n-share.mp4 -vf "fps=1/11,scale=480:-1,tile=7x8" -frames:v 1 $V/$f-tiles.png &
ffmpeg -v error -y -sseof -9 -i $d/$n-share.mp4 -vf "fps=1,scale=600:-1,tile=3x3" -frames:v 1 $V/$f-end.png & wait
cp $d/$n.srt release/$f/ && tail -8 release/$f/$n.srt
