#!/bin/bash
# rall.sh <話> … 4つ同時に全部書き出して、音とつなぐ
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g); for k in 0 1 2 3;do node render.mjs $1 part $k 4 & done; wait; ./join.sh $1 && ls -la $1/out/$1.mp4
