#!/bin/bash
# vsheet.sh <話> <出力名> t…  … 縦動画の静止画を4つ同時に書き出して横1列×2段の一覧にする
ep=$1;o=$2;shift 2;T=("$@");n=${#T[@]};export NODE_PATH=$(npm root -g)
for k in 0 1 2 3;do L="";for((i=k;i<n;i+=4));do L+="${T[$i]},";done;[ -n "$L" ]&&node render.mjs $ep still ${L%,}&done;wait
A="";for t in "${T[@]}";do A+="$ep/out/s_$t.jpg ";done;C=${COLS:-6};python3 - $ep/out/$o.jpg $C $A <<'P'
import sys
from PIL import Image
o,c,*f=sys.argv[1:];c=int(c);w=1920//c;h=w*16//9;r=(len(f)+c-1)//c;I=Image.new('RGB',(1920,r*h))
for i,p in enumerate(f):I.paste(Image.open(p).resize((w,h)),(i%c*w,i//c*h))
I.save(o,quality=88)
P
