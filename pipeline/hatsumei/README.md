# 発明ものがたり（1日1発明）の試作
「どうやって出来上がったか」を調べて、説明ではなくコントのアニメにする。3D（three.js）をアニメ塗りで描く。1920x1080・30fps。
- `people.js` 人物の体・顔・口・演技（Act）／`sets.js` 舞台と小道具／`<話>/scene.js` カット割り・演技・文字
- `<話>/lines.txt` 台本（声の記号|字幕（/で改行）|読み）→ `python3 tts.py <話>` で声と口の動き（VOICEVOX）
- `./sheet.sh <話> 名前 秒 秒 …` で静止画の一覧を見る（1分以内）
- 書き出し: `export NODE_PATH=$(npm root -g)`、`node render.mjs <話> part k 4` を4つ同時に（裏で）→ つなぐ
- `python3 <話>/audio.py` 声・効果音・BGM（全部プログラムで作った音。素材なし）
- `<話>/research.md` 事実・出典・演出（創作）・再生数の根拠
声: VOICEVOX 青山龍星／白上虎太郎／ずんだもん／玄野武宏／もち子さん／小夜/SAYO
