# 海外向けキッズ動画（英語・タヌキの主人公。12/26 ユーザー依頼）
- 段階ごとにユーザーのOKを取る: 1 キャラクターシート（v1 提出・返事待ち）→ 2 英語の歌詞・セリフと構成 → 3 45秒ダンスパイロット → 4 3分本編（1920x1080）＋45秒ショート（1080x1920）＋投稿文。
- **12/26 ユーザー「全部許可するから試しに作った動画みしてみて」→ 名前は Tumbo・サビの決めの動きは freeze で決定。45秒パイロット（dance45）を提出、3分本編は返事待ち。**
- **名前「Ponta」はロイヤリティ マーケティングの Ponta（同じくタヌキ）と重なるので使わない**。避ける: Bunta（平成狸合戦ぽんぽこ）、Poco（うどんの国の金色毛鞠）。
- `palette.json`＝色はここだけ。`tanuki.js`＝主人公の3Dモデル（`tanuki().set({...})`。手 hL/hR・足 fL/fR は床の座標で指定＝足の y=0 が接地、sq＝つぶれ/のび、face＝normal smile laugh surprise trouble pose sleepy sleep、mouth＝rest m a A e o O など、blink）。`sheet/scene.js`＝シート。
- 描く: `node_modules`（three）と `font.ttf` を ../zunda からリンク → `NODE_PATH=$(npm root -g) node render.mjs sheet still 0`。1枚 約0.6秒。
- キッズ向けなので投稿時は madeForKids=true。どのチャンネルに出すかは未定（いらすと小劇場には出さない）。

## 45秒ダンス（dance45/）の作り方
1. `score.py`＝拍の表（120BPM・90拍）。歌詞・音・口・テロップ・色を全部ここで決める。
2. `python3 song.py`（約90秒）→ song_raw.wav・vox.wav・tl.json。声は Kokoro（無料・英語・~/.cache/kokoro）を pyworld で楽譜の高さと長さに合わせて歌にする。母音の出だしが拍ちょうど。伴奏・効果音はコードで合成 → `ffmpeg loudnorm I=-14:TP=-1.5` で song.wav。
3. **v2（12/26 ユーザー「動きが微妙すぎる もっとアニメっぽく」「うでが不自然にのびてる」→ 作り直し）**
   - 絵: `tanuki.js` の `cel`（2段のかげ・色はパレットそのまま）と `outline`（線のふちどり）。3D のツヤツヤした質感には戻さない。
   - 動き: `anim.js`＝キメのポーズを拍に置く（ため→加速→行きすぎて戻る。頭・手・耳・しっぽが遅れてついてくる）。`choreo.js`＝ポーズと振り付けの部品。新しい動きはポーズを足すだけ。
   - **腕は長さ固定（ARM）＋ひじ、足も LEG まで。手足をゴムのように伸ばさない。**
   - 演出: 鼻ちょうちん・集中線・手の残像・こおりのふち・星・汗（`dance45/scene.js` の fx）。`garden.js`＝庭と小鳥 Pico。
4. 検査: `render.mjs dance45 probe` → `dance45/check_motion.py`（飛び・足のすべり・浮き・口）、`dance45/check_audio.py`（歌と拍のズレ・音量・つなぎ目）。
5. 書き出し: `render.mjs dance45 part k 4` を4つ同時（約2分）→ つなげて song.wav を付ける。
- 気をつけること: 手は前後のコマとならす（飛び防止）、手で口を隠さない、テロップは1〜2語（長いと小さくなる）。

## freeze45（12/26〜 こちらが最新の歌。dance45 は旧）
`freeze45/`＝「Boom Boom Freeze」。根拠は `freeze45/research.md`。`score.py`（歌詞・拍・コード。`/…/` は発音記号）→ `song.py`（約95秒）→ loudnorm → `node render.mjs freeze45 …`。検査は `dance45/check_motion.py freeze45`・`check_audio.py`（freeze45 の中で実行）。3分版のダンス部分もこの歌を使う。
