#!/bin/bash
# sheet.sh <話> <出力名> t1 t2 ...  … 静止画を4つ同時に書き出して一覧にする
ep=$1;o=$2;shift 2;T=("$@");n=${#T[@]};export NODE_PATH=$(npm root -g)
for k in 0 1 2 3;do L="";for((i=k;i<n;i+=4));do L+="${T[$i]},";done;[ -n "$L" ]&&node render.mjs $ep still ${L%,}&done;wait
A="";for t in "${T[@]}";do A+="-i $ep/out/s_$t.jpg ";done;C=${COLS:-3};R=$(((n+C-1)/C));F="";for((i=0;i<n;i++));do F+="[$i]scale=$((1920/C)):-1[a$i];";done;for((i=0;i<n;i++));do F+="[a$i]";done
if [ $n -gt 1 ];then LY="";for((i=0;i<n;i++));do LY+="$((i%C*(1920/C)))_$((i/C*(1080/C)))|";done;ffmpeg -v error -y $A -filter_complex "${F}xstack=inputs=$n:layout=${LY%|}:fill=black" -frames:v 1 $ep/out/$o.jpg;fi
