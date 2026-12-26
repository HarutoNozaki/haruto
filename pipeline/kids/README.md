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

## pants45（12/26〜 いちばん新しい。freeze45・dance45・tanuki.js は旧）
- ユーザー「気持ちよくてつい口ずさむ歌がいい」「メインキャラはこいつでいいの？ 何体かに増やしてもいい、ちゃんと吟味して」→ 4体（くま Dozo・うさぎ Hoppo・あひる Waddo・かえる Ribbo）と新曲「Sleepy Pants」。根拠は `pants45/research.md`。
- `friends.js`＝4体のモデル（`animal('dozo')`。同じ骨組みなので同じポーズで動く。色・体型は `friends.json`）。`lineup/`＝並べた見本。
- `pants45/score.py`（歌詞・メロディ・コード・テロップ・口）→ `song.py`（ガイドの歌。約100秒）→ ACE-Step 1.5（下）→ `align.py`（楽譜とのズレ・メロディ一致）→ `finish.py <wav>`（FREEZE で音を止める・音量・-14LUFS）→ `render.mjs pants45 part k 4`（約3分半）。`moves.js`＝振り付け、`scene.js`＝立ち位置・カメラ・演出、`check_motion.py`＝4体の動き検査。
- **ACE-Step 1.5（無料・MIT・CPU で45秒の曲が約2〜4分）**: GitHub ace-step/ACE-Step-1.5 と HF ACE-Step/Ace-Step1.5（acestep-v15-turbo・Qwen3-Embedding-0.6B・vae。計6GB）。venv に torch・transformers 4.57・diffusers 0.35.2・huggingface_hub<1・pytorch_wavelets。`pants45/gen.py`（bf16＋autocast）。**task_type="cover"・src_audio=ガイドの歌・audio_cover_strength=1.0・8 steps・shift 3** で、自作のメロディ・歌詞・120BPM のまま本物っぽい歌と演奏になる（ズレ 0〜10ms）。種（seed）を変えて何曲か作り、歌詞の聞き取り・メロディ一致・audiobox-aesthetics の点で選ぶ。映像の書き出しと同時に動かすとメモリ不足で落ちる。
- **12/26 ユーザー「もっと広角で横一列とかで踊ってる」「踊るキャラだけ真ん中に移動してからおどる」→ `pants45/stage.js`**: 4体が横一列（あひる・くま・うさぎ・かえる）、自分の番の子だけ2回ぴょんぴょんして真ん中の前へ→おどる→列へもどる。両どなりは1歩よける（gap）。ならび・カメラは `LAY`（wide=横1920x1080 `pants_wide/`、tall=縦1080x1920 `pants45/`）、移動の時間は `MOVE`（拍）。3分の本編は wide を使う。検査は `check_motion.py pants_wide`。
