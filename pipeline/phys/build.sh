#!/bin/bash
# 全編を4分割で同時に書き出し → つないで音を付ける
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); mkdir -p out; OUT=${1:-gravity_test}
for k in 0 1 2 3; do node render.mjs part $k 4 > out/r$k.log 2>&1 & done; wait; cat out/r?.log
for k in 0 1 2 3; do echo "file 'p$k.mp4'"; done > out/l.txt
ffmpeg -v error -y -f concat -safe 0 -i out/l.txt -i out/mix.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 160k -ac 2 -movflags +faststart -shortest out/$OUT.mp4
ls -la out/$OUT.mp4; ffprobe -v error -show_entries format=duration out/$OUT.mp4
