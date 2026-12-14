#!/bin/bash
# 4分割で並列に書き出し → つなぐ → 音声をのせる
set -e; cd "$(dirname "$0")"
END=$(node render.mjs dur | awk '{print $NF}'); Q=$(python3 -c "print($END/4)")
for k in 0 1 2 3; do A=$(python3 -c "print(round($Q*$k,3))"); B=$(python3 -c "print(round($Q*($k+1),3))")
  (node render.mjs frames $A $B | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 30 -i - -c:v libx264 -preset medium -crf 19 -tune animation -pix_fmt yuv420p out/part$k.mp4) & done; wait
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\nfile 'part3.mp4'\n" > out/parts.txt
ffmpeg -y -loglevel error -i audio/mix_raw.wav -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 audio/mix_n.wav   # 毎回 mix_raw から作り直す
ffmpeg -y -loglevel error -f concat -safe 0 -i out/parts.txt -i audio/mix_n.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/noah_ja.mp4
echo FIN
