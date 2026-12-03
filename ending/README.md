# 共通エンディング（チャンネル登録・高評価）

毎回の動画の最後に付ける、11.5秒のエンディングです。

- `outro.mp4` … 完成したエンディング（1920×1080・30fps）
- `append.sh` … 本編の最後にエンディングを付けるスクリプト
  `./ending/append.sh 本編.mp4 出力.mp4`
- `src/` … 作り直し用の元データ
  - `outro.mjs` 絵と動き（`node outro.mjs frames` で生のフレームを出力。`still 秒数` で静止画）
  - `audio/o1〜o3.wav` ナレーション（VOICEVOX 青山龍星）
  - `audio.py` ナレーションと効果音を合わせる
  - `tts.py` ナレーションを作り直す（VOICEVOXエンジン起動中に実行）
  - `fonts/ZenMaruGothic-Bold.ttf`（SIL Open Font License）

再書き出し:
```
cd ending/src && python3 audio.py && ffmpeg -y -i audio/outro_mix.wav -af loudnorm=I=-15:TP=-1.5 -ar 48000 audio/outro_norm.wav
node outro.mjs frames | ffmpeg -y -f rawvideo -pix_fmt rgba -s 1920x1080 -framerate 30 -i - -i audio/outro_norm.wav \
  -c:v libx264 -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest ../outro.mp4
```
