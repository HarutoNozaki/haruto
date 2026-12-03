#!/bin/bash
# 使い方: ./ending/append.sh 本編.mp4 出力.mp4   （本編の最後に共通エンディングを付ける）
set -e
E="$(dirname "$0")/outro.mp4"
ffmpeg -y -loglevel error -i "$1" -i "$E" -filter_complex "[0:v]scale=1920:1080,fps=30,setsar=1[v0];[1:v]setsar=1[v1];[0:a]aformat=channel_layouts=stereo:sample_rates=48000[a0];[1:a]aformat=channel_layouts=stereo:sample_rates=48000[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset fast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart "$2"
