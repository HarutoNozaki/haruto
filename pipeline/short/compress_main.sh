#!/bin/bash
# 本編をDriveアップロード上限(約7.5MB)以下に2パス圧縮。 usage: compress_main.sh in.mp4 out.mp4 [MB=6.9]
set -e
IN=$1; OUT=$2; MB=${3:-6.6}; W=$(mktemp -d)
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
# 90秒をこえる動画は1080pのままだと画質が崩れる（12/10 歴史第3・4話の事故）→ 自動で compress_long.sh に回す
if python3 -c "import sys; sys.exit(0 if $D>90 else 1)"; then rm -rf $W; exec bash "$(dirname "$0")/compress_long.sh" "$IN" "$OUT" "$MB"; fi
VB=$(python3 -c "print(int(($MB*8*1024*1024/$D - 96000)/1000))")
ffmpeg -y -v error -i "$IN" -c:v libx264 -preset slow -b:v ${VB}k -pass 1 -passlogfile $W/p -an -f mp4 /dev/null
ffmpeg -y -v error -i "$IN" -c:v libx264 -preset slow -b:v ${VB}k -pass 2 -passlogfile $W/p -c:a aac -b:a 96k -movflags +faststart "$OUT"
rm -rf $W; ls -l "$OUT"; bash "$(dirname "$0")/check_quality.sh" "$OUT"
