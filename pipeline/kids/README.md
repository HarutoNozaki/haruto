# 海外向けキッズ動画（英語・タヌキの主人公。12/26 ユーザー依頼）
- 段階ごとにユーザーのOKを取る: 1 キャラクターシート（v1 提出・返事待ち）→ 2 英語の歌詞・セリフと構成 → 3 45秒ダンスパイロット → 4 3分本編（1920x1080）＋45秒ショート（1080x1920）＋投稿文。
- **名前「Ponta」はロイヤリティ マーケティングの Ponta（同じくタヌキ）と重なるので使わない案を提案中**。候補 Tumbo。避ける: Bunta（平成狸合戦ぽんぽこ）、Poco（うどんの国の金色毛鞠）。
- `palette.json`＝色はここだけ。`tanuki.js`＝主人公の3Dモデル（`tanuki().set({...})`。手 hL/hR・足 fL/fR は床の座標で指定＝足の y=0 が接地、sq＝つぶれ/のび、face＝normal smile laugh surprise trouble pose sleepy sleep、mouth＝rest m a A e o O など、blink）。`sheet/scene.js`＝シート。
- 描く: `node_modules`（three）と `font.ttf` を ../zunda からリンク → `NODE_PATH=$(npm root -g) node render.mjs sheet still 0`。1枚 約0.6秒。
- キッズ向けなので投稿時は madeForKids=true。どのチャンネルに出すかは未定（いらすと小劇場には出さない）。
