#!/bin/sh
# Rebuild: sh films/noah-lantern/build.sh (from anywhere). Needs ffmpeg 7+ on PATH and the vsco2ce + vcsl sample libraries.
set -e
sh "$(dirname "$0")/tools/fonts.sh"
cd "$(dirname "$0")/../.."
PY=.venv/bin/python; D=films/noah-lantern
$PY $D/mix.py                                                                      # music + foley → mix.wav
node core/render/video.mjs $D --fps 30 --workers 4 --out $D/out/video30.mp4        # picture
sh $D/tools/mux.sh $D/out/video30.mp4 $D/mix.wav $D/noah-lantern.mp4 30 2          # mux, −14 LUFS
node core/render/still.mjs $D 12.8 --prefix poster_ --out $D/out/st && cp $D/out/st/poster_12.8.jpg $D/poster.jpg
