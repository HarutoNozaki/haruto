#!/bin/bash
# Full pipeline after narration wavs exist: timeline -> cues -> sfx -> mix -> render.
set -e
cd "$(dirname "$0")"
python3 build_tl.py
node render.mjs cues
python3 sfx.py
D=$(python3 -c "import json;print(json.load(open('audio/timeline.json'))['duration'])")
ffmpeg -y -loglevel error -i audio/narration.wav -i audio/sfx.wav -filter_complex "[0]aresample=48000,volume=1.0[v];[1]volume=0.9[s];[v][s]amix=inputs=2:normalize=0,afade=t=out:st=$(python3 -c "print($D-1.0)"):d=1.0,loudnorm=I=-15:TP=-1.5" -ar 48000 audio/mix.wav
node render.mjs frames 0 $D | ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 30 -i - -i audio/mix.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest out/hatarakibikae-main.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 out/hatarakibikae-main.mp4
