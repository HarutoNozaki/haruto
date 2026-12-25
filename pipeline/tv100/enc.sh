#!/bin/bash
# 本編を H.265 720p24 2パスで約7.0MB（音は32kbps。圧縮でピークが上がるので先に0.75でおさえる）に
cd "$(dirname "$0")/out"; V="-vf scale=1280:720:flags=lanczos,format=yuv420p -c:v libx265 -preset medium -b:v 134k -tag:v hvc1"
P="keyint=240:aq-mode=3:psy-rd=1.0:psy-rdoq=0.5:log-level=error"
ffmpeg -v error -y -i master_v.mp4 $V -x265-params "pass=1:$P" -an -f null /dev/null
ffmpeg -v error -y -i master_v.mp4 -i full.wav -map 0:v -map 1:a $V -x265-params "pass=2:$P" -af "alimiter=limit=0.75:level=false" -c:a aac -b:a 32k -movflags +faststart -shortest main_up.mp4; ls -la main_up.mp4
