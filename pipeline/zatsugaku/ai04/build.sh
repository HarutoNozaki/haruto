# usage: bash build.sh <song>
set -e; S=$1; cd "$(dirname "$0")"; N=$(python3 -c "import json,math;print(math.ceil(json.load(open('${S}_score.json'))['duration']*30))"); rm -f seg_${S}_*.mp4 list_$S.txt
for a in $(seq 0 450 $((N-1))); do b=$((a+450)); node render.mjs $S frames $a $b | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1080x1920 -r 30 -i - -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p seg_${S}_$(printf %05d $a).mp4; echo "file seg_${S}_$(printf %05d $a).mp4" >> list_$S.txt; done
ffmpeg -v error -y -f concat -i list_$S.txt -i ${S}_cut.wav -c:v copy -c:a aac -b:a 192k -shortest ${S}_full.mp4
bash ../../short/compress_main.sh ${S}_full.mp4 ${S}_up.mp4 4.4 >/dev/null 2>&1; rm -f seg_${S}_*.mp4 list_$S.txt
bash ../../short/check_quality.sh ${S}_up.mp4
