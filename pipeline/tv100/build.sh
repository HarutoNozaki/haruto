#!/bin/bash
# 32個に分けて4並列で書き出し（終わった分は飛ばす）。直した所だけやり直すときは  rm out/ok_3; bash build.sh
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); mkdir -p out
one(){ [ -f out/ok_$1 ] && exit 0; node render.mjs part $1 32 > out/r$1.log 2>&1 && ! grep -q ERR out/r$1.log && touch out/ok_$1; }
export -f one; seq 0 31 | xargs -P4 -I{} bash -c 'one {}'; ls out/ok_* | wc -l
