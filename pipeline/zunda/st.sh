#!/bin/bash
# bash st.sh <話> t1,t2,... [列数]  → <話>/out/sheet.jpg
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); timeout 280 node render.mjs $1 still $2; cd $1/out; montage $(for t in ${2//,/ }; do echo s_$t.jpg; done) -tile ${3:-6}x -geometry ${4:-320}x+3+3 sheet.jpg
