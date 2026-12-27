#!/bin/bash
# rseg.sh <話> [分け数=12] … 4つ同時に少しずつ書き出す（止まっても、もう一度実行すれば続きから）。最後に音とつなぐ
cd "$(dirname "$0")"; ep=$1; n=${2:-12}; export NODE_PATH=$(npm root -g) PRE=q; mkdir -p $ep/out
seq 0 $((n-1)) | xargs -P 4 -I{} sh -c "[ -f $ep/out/q{}.ok ] || { node render.mjs $ep part {} $n && touch $ep/out/q{}.ok; }"
cd $ep/out; for k in $(seq 0 $((n-1)));do [ -f q$k.ok ]||{ echo "NG q$k";exit 1;};done
ffmpeg -v error -y -i mix.wav -af "acompressor=threshold=-16dB:ratio=2.5:attack=4:release=90:makeup=1,volume=7.6dB,aresample=192000,alimiter=limit=0.66:attack=4:release=70:level=false,aresample=48000,volume=1.6dB" mixL.wav
for k in $(seq 0 $((n-1)));do echo "file q$k.mp4";done > q.txt
ffmpeg -v error -y -f concat -safe 0 -i q.txt -i mixL.wav -map 0:v -map 1:a -c:v libx264 -preset veryfast -crf 21 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $ep.mp4 && echo OK && ls -la $ep.mp4
