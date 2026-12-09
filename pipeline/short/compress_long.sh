#!/bin/bash
# 長い本編（4分以上）をDrive上限(約5.5MB)に入れる圧縮。1080pのまま40kbpsにするとブロックノイズだらけになるので、
# 960x540・15fps・-tune animation・音声AAC 40kモノにして映像にビットを回す。 usage: compress_long.sh in.mp4 out.mp4 [MB=4.9]
set -e
IN=$1; OUT=$2; MB=${3:-4.9}; W=$(mktemp -d)
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
VB=$(python3 -c "print(int(($MB*8*1024*1024/$D - 42000)/1000))")
VF="scale=960:540:flags=lanczos,fps=15"
ffmpeg -y -v error -i "$IN" -vf $VF -c:v libx264 -preset slow -tune animation -b:v ${VB}k -pass 1 -passlogfile $W/p -an -f mp4 /dev/null
ffmpeg -y -v error -i "$IN" -vf $VF -c:v libx264 -preset slow -tune animation -b:v ${VB}k -pass 2 -passlogfile $W/p -c:a aac -b:a 40k -ac 1 -movflags +faststart "$OUT"
rm -rf $W; ls -l "$OUT"; bash "$(dirname "$0")/check_quality.sh" "$OUT"
