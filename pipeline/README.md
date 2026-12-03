# pipeline
- `moshimo/flat.mjs` 共通描画ライブラリ（`fonts/` はフォント）
- `episodes/<ep>/` 1話ぶんの台本・シーン・効果音・サムネ。`audio/lines.txt` が台本（1行=1セリフ）。
  手順: VOICEVOX起動 → `python3 tts.py` → `bash build.sh` → `../../../ending/append.sh out/<ep>-main.mp4 out/<ep>-5min-end.mp4` → `node thumb.mjs`
- `short/mkshort.py <config.json>` ショート/TikTok作成。config の src/timeline/work/out は作業ディレクトリからの相対パス
  （元は kyuryo5/, zeikin5/ という作業フォルダ名）。`lines` はセリフ番号の範囲。
- `short/bg2.mjs out.png タイトル1 タイトル2` ショート背景
- `brand/` アイコン・バナー・チャンネル説明
