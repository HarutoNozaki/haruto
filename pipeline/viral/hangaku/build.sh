#!/bin/bash
# バズショート書き出し（ナレーションwav作成後）: timeline → 効果音 → ミックス → 縦動画 → 6.4MB以下
set -e; cd "$(dirname "$0")"; mkdir -p out
python3 build_tl.py; python3 sfx.py
ffmpeg -y -loglevel error -i audio/narration.wav -i audio/sfx.wav -filter_complex "[0]aresample=48000[v];[v][1]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5" -ar 48000 audio/mix.wav
D=$(python3 -c "import json;print(json.load(open('audio/timeline.json'))['duration'])")
node render.mjs frames | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1080x1920 -framerate 30 -i - -i audio/mix.wav -c:v libx264 -preset slow -b:v 1500k -maxrate 2000k -bufsize 3000k -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart -shortest out/short.mp4
ls -l out/short.mp4; ffprobe -v error -show_entries format=duration -of csv=p=0 out/short.mp4
