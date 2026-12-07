#!/bin/bash
set -e
cd "$(dirname "$0")"; D=$(basename "$PWD")
node render.mjs dur
python3 audio.py
ffmpeg -y -loglevel error -i audio/mix_raw.wav -af loudnorm=I=-14:TP=-1.5 -ar 48000 audio/mix_n.wav
node render.mjs frames | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 30 -i - -i audio/mix_n.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/$D-main.mp4
NOCAP=1 node render.mjs frames | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 30 -i - -i audio/mix_n.wav -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/$D-nocap.mp4
echo done
