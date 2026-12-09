#!/bin/bash
# アップ前の画質チェック（12/10 ユーザー「今後こんな画質にならないようにしてね」）。usage: check_quality.sh file.mp4
# 1画素あたりのビット数(bpp)が低すぎるとブロックノイズになる。歴史 第3・4話は 1080p・40kbps で bpp≈0.0007 だった。
# 合格ライン: bpp >= 0.006（540p15fps・約100kbps で ≈0.013、ショート1080x1920・30fps・約700kbps で ≈0.011）。
set -e
F=$1
read W H FR VB <<<$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,bit_rate -of csv=p=0 "$F" | tr ',' ' ')
FPS=$(python3 -c "print(eval('$FR'))")
BPP=$(python3 -c "print(round($VB/($W*$H*$FPS),4))")
if python3 -c "import sys; sys.exit(0 if $BPP>=0.006 else 1)"; then
  echo "OK 画質 ${W}x${H} ${FPS}fps ${VB}bps bpp=$BPP"
else
  echo "NG 画質が低すぎる ${W}x${H} ${FPS}fps ${VB}bps bpp=$BPP → 4分以上の本編は compress_long.sh を使う。アップ禁止" >&2; exit 1
fi
