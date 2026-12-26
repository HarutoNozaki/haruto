#!/bin/bash
# 電子レンジ: q0,q1（描き直した0〜474コマ）＋ p0の残り ＋ p1〜p3 ＋ 音 → renji/out/renji.mp4
set -e; cd "$(dirname "$0")/renji/out"
ffmpeg -v error -y -i q0.mp4 -i q1.mp4 -i p0.mp4 -i p1.mp4 -i p2.mp4 -i p3.mp4 -i mixL.wav -filter_complex "[2:v]trim=start_frame=474,setpts=PTS-STARTPTS[a];[0:v][1:v][a][3:v][4:v][5:v]concat=n=6:v=1[v]" -map "[v]" -map 6:a -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest renji.mp4
