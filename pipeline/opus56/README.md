# オーパス5.6で何ができるようになった？（12/23 ユーザー「opus5.6で何ができるようになったの動画で教えて」・約66秒・投稿用ではなく説明用）
- 作り方: `../phys` と同じ（Rapier＋three.js＋VOICEVOX）。`node sim.mjs A; node sim.mjs B` → `python3 tts.py` → `python3 build_tl.py` → `python3 audio.py` → `./build.sh opus56`。
- node_modules は ../phys のものにリンク、font.ttf は ../phys からコピー。モニターの映像は phys/out/gravity_test.mp4 を ffmpeg で out/clip/a_%03d.jpg・b_%03d.jpg に書き出したもの。
- 使い回せる仕掛け: 1500個の玉を先に計算し、最後の位置から逆に色を決めると、積もった時に絵が出る（buildB）。最後に線だけの絵＋本物のコードに変わる種明かし（frame の wx）。
- 事実の出どころ: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6 （2026/12/21）。ジグソー 5/5 と 0/5、BenchCAD 2.1（ツールあり）91.4% と 65.3%、「画像・動画専用のモデルではなく、プログラムを書いて作る」。
