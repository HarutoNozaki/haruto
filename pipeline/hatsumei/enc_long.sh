#!/bin/bash
# 本編を H.265 で小さくする: enc_long.sh <話> <高さ 720|540> <映像kbps> → out/up<高さ>.mp4
cd "$(dirname "$0")/$1/out"; h=$2; b=$3; V="-vf scale=-2:$h:flags=lanczos,format=yuv420p -r 24 -c:v libx265 -preset medium -b:v ${b}k -tag:v hvc1"
P="keyint=240:aq-mode=3:psy-rd=1.0:psy-rdoq=0.5:log-level=error:stats=x$h.log"
ffmpeg -v error -y -i $1.mp4 $V -x265-params "pass=1:$P" -an -f null /dev/null
ffmpeg -v error -y -i $1.mp4 $V -x265-params "pass=2:$P" -c:a aac -ac 1 -b:a 40k -movflags +faststart up$h.mp4; ls -la up$h.mp4; ../../../short/check_quality.sh up$h.mp4
