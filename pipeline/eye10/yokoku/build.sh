#!/bin/bash
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); mkdir -p out
one(){ [ -f out/ok_$1 ] && exit 0; node render.mjs part $1 8 > out/r$1.log 2>&1 && ! grep -q ERR out/r$1.log && touch out/ok_$1; }
export -f one; seq 0 7 | xargs -P3 -I{} bash -c 'one {}'; ls out/ok_* | wc -l
