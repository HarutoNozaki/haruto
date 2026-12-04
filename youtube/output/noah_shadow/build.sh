#!/bin/sh
# Rebuild the film from scratch: sh films/noah-ark/build.sh (from anywhere). Needs ffmpeg 7+ on PATH.
set -e
sh "$(dirname "$0")/tools/fonts.sh"
cd "$(dirname "$0")/../.."
PY=.venv/bin/python; D=films/noah-ark
node core/render/events.mjs $D                                                    # 1. timeline → events.json
$PY $D/music/score.py                                                             # 2. original score → music/score.wav
$PY $D/mix.py                                                                     # 3. foley + ambience + music → mix.wav
node core/render/video.mjs $D --fps 24 --workers 3 --out $D/out/video24.mp4       # 4. frame-by-frame render
sh $D/tools/mux.sh $D/out/video24.mp4 $D/mix.wav $D/noah-ark.mp4 24 2             # 5. mux, −14 LUFS
node core/render/still.mjs $D 54.8 --prefix poster_ --out $D/out/st && cp $D/out/st/poster_54.8.jpg $D/poster.jpg
