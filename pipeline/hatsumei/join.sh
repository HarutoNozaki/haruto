#!/bin/bash
# ./join.sh <話> … p0〜p3 と mix.wav をつなぐ → <話>/out/<話>.mp4（音は -14 LUFS くらい・ピーク -1.5dB くらい）
set -e; cd "$(dirname "$0")/$1/out"
ffmpeg -v error -y -i mix.wav -af "acompressor=threshold=-16dB:ratio=2.5:attack=4:release=90:makeup=1,volume=7.6dB,aresample=192000,alimiter=limit=0.66:attack=4:release=70:level=false,aresample=48000,volume=1.6dB" mixL.wav
ffmpeg -v error -y -i p0.mp4 -i p1.mp4 -i p2.mp4 -i p3.mp4 -i mixL.wav -filter_complex "[0:v][1:v][2:v][3:v]concat=n=4:v=1[v]" -map "[v]" -map 4:a -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest $1.mp4
