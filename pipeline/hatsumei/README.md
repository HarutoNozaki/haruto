# 発明ものがたり（1日1発明）の試作
「どうやって出来上がったか」を調べて、説明ではなくコントのアニメにする。3D（three.js）をアニメ塗りで描く。1920x1080・30fps。
- `people.js` 人物の体・顔・口・演技（Act）／`sets.js` 舞台と小道具／`<話>/scene.js` カット割り・演技・文字
- `<話>/lines.txt` 台本（声の記号|字幕（/で改行）|読み）→ `python3 tts.py <話>` で声と口の動き（VOICEVOX）
- `./sheet.sh <話> 名前 秒 秒 …` で静止画の一覧を見る（1分以内）
- 書き出し: `export NODE_PATH=$(npm root -g)`、`node render.mjs <話> part k 4` を4つ同時に（裏で）→ つなぐ
- `python3 <話>/audio.py` 声・効果音・BGM（全部プログラムで作った音。素材なし）
- `<話>/research.md` 事実・出典・演出（創作）・再生数の根拠
声: VOICEVOX 青山龍星／白上虎太郎／ずんだもん／玄野武宏／もち子さん／小夜/SAYO
## 5分版の作り方（森永太一郎・`morinaga/`。次の話はこれをコピーする）
- `lines.txt`（116行・場面の名前つき）と `voice.json`（役→VOICEVOX番号）→ `python3 tts.py morinaga`（同じ行は作り直さない）
- `world.js` 舞台と小道具／`acts.js` 1行ごとのカット割りと演技の表／`scene.js` 表を読んで動かす本体（カメラ・持ち物・口・涙・文字）
- `python3 shotsheet.py morinaga 0 23` で0〜23行の絵を一覧（約7秒）。手が口にかぶる・人が前をふさぐ所を先に直す
- `synth.py` 効果音・楽器・まぜる部品（どの話でも使える）。`morinaga/audio.py` は場面ごとの曲と効果音の表
- 書き出しは4つ同時で約17分。一部だけ直すときは `PRE=q node render.mjs morinaga part k 16` → 差しかえてつなぐ
- 人名・文字の小道具は大きく出して漢字を確認する（大郎を大朗と書いていた）
