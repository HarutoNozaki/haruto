#!/bin/bash
# blender_clip.sh <作業フォルダ> <blだけのpython> <シーンglb> <samples> — コマ落ちなく再開できる
D=$1; PY=$2; G=$3; SP=${4:-10}; H="$(cd "$(dirname "$0")"&&pwd)"
for try in 1 2 3; do $PY $H/blender_seq.py $G $D $SP 1280 720 > $D/log.txt 2>&1 && break; done
ls $D/b_*.png | wc -l; grep '^F' $D/log.txt | tail -1
