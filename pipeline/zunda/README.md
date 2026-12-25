# ずんだもんの「もしも」3Dアニメ（12/26〜）
主人公＝ずんだもん（VOICEVOX 3）。相手役＝めたん ほか。縦ショート 1080x1920・24fps。three.js（CPU描画 約0.5秒/枚）。
1. 準備: `export NODE_PATH=$(npm root -g)`、`node_modules`（three 入り。`npm i three` したフォルダへのリンク）、`font.ttf`＝Zen Maru Gothic（../tv100 などと同じもの）。VOICEVOX は tts.py が起動・停止する。
2. `<話>/lines.txt`: `#場面|前の間|後の間` → `話者|字幕|読み|速さ|前の間`（字幕の「／」＝字幕の切りかえ、空白＝改行）。`python3 tts.py <話>` → audio/・tl.json。**表示される読み（カナ）を必ず目で確認**。
3. `<話>/scene.js`: `init(tl)` と `frame(t)`。部品は lib.js（chara / ZUNDA / METAN / 表情 / ポーズ / cams / caps / big / hook / title）と props.js（机・ソファ・カップめん・時計・子どもたち）。Tt[n]・E[n]＝場面の中の n 番目のセリフの始まり・終わり（秒）。
4. `bash st.sh <話> 1.2,3.4 6 250` で確認用の一覧（out/sheet.jpg）。顔・文字のかぶり・はみ出しを見る。
5. `<話>/sfx.txt`（場面 基準 ずらし 音 音量。基準 s=場面頭 e=場面終わり T0=セリフ頭 E0=セリフ終わり。`bgmoff 秒数`＝BGMを止める）→ `python3 audio.py <話>`（BGM は声の約-16dB）。
6. `bash build.sh <話>...`（8分割・3つ同時。1本 約5分）→ `../short/compress_main.sh out/full.mov out/up.mp4 5.0` → `../short/check_quality.sh`。中身を直したら `out/ok_*` を消してから。
見本: sho1（小1にもどる）/ iq（IQ無限）/ toki（時間を止める）。
