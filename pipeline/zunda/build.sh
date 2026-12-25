#!/bin/bash
# bash build.sh <話>...  8分割で書き出し（3つ同時）→ つないで音を付ける → <話>/out/full.mov
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g)
one(){ [ -f $1/out/ok_$2 ] && exit 0; node render.mjs $1 part $2 8 > $1/out/r$2.log 2>&1 && ! grep -q ERR $1/out/r$2.log && touch $1/out/ok_$2; }
export -f one; for e in "$@"; do mkdir -p $e/out; for i in 0 1 2 3 4 5 6 7; do echo $e $i; done; done | xargs -P3 -L1 bash -c 'one $0 $1'
for e in "$@"; do [ $(ls $e/out/ok_* | wc -l) = 8 ] || { echo "$e 失敗"; continue; }
 for i in 0 1 2 3 4 5 6 7; do echo "file p$i.mp4"; done > $e/out/l.txt
 ffmpeg -v error -y -f concat -safe 0 -i $e/out/l.txt -i $e/out/mix.wav -c:v copy -c:a pcm_s16le $e/out/full.mov && echo "$e 完成"; done
