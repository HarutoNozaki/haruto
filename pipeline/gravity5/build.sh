#!/bin/bash
# 後半（gravity5）を細かく分けて4並列で書き出し。前半（phys）も24fpsで。直した所だけなら  bash build.sh 3 7
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); mkdir -p out; P=${@:-$(seq 0 15)}
[ $# = 0 ] && sed 's/FPS=30/FPS=24/; s#out/p#out/q#g' ../phys/render.mjs > ../phys/render24.mjs && P="$P a b c d"
one(){ case $1 in a) (cd ../phys; node render24.mjs part 0 4);; b) (cd ../phys; node render24.mjs part 1 4);; c) (cd ../phys; node render24.mjs part 2 4);; d) (cd ../phys; node render24.mjs part 3 4);; *) node render.mjs part $1 16;; esac > out/r$1.log 2>&1; }
export -f one; echo $P | tr ' ' '\n' | xargs -P4 -I{} bash -c 'one {}'; echo done
