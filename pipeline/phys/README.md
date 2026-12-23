# もしも×物理演算（12/23 試作・ユーザー「もしもの動画のもっとクオリティ上げてつくるのはどう？物理演算とかできるならもしも重力がとか」）
- 作り方: `npm i three @dimforge/rapier3d-compat`（node_modules は入れない）→ `node sim.mjs`（剛体シミュレーション→sim.json）→ `python3 tts.py`（lines.txt→audio/）→ `python3 build_tl.py`（カット割り→tl.json）→ `python3 audio.py`（効果音・BGM→out/mix.wav）→ `node render.mjs still 0.6,9.5`（確認用）→ `./build.sh`（全編 1080p・4分割）。font.ttf は ../moshimo/fonts/ZenMaruGothic-Bold.ttf をコピー。
- 物理の中身: 車＝車体＋4本のばね（重さでのちぢみ 13〜17cm・減衰比0.30・車輪の重さの分 0.89倍）。重力0の間は、地球の自転で見かけ上うく加速度 0.0222 m/s²（東京の緯度の上向き成分 ω²R cos²φ）だけをかける → 10秒で ½×0.0222×100＝1.11m（シミュレーションのオレンジ 1.11〜1.14m と一致）。車は10秒で約8m（7.8〜8.7m）、落下の最高 時速44.5km。
- 演出（計算ではない部分）: タイヤが外れて転がる・車体がつぶれる・起き上がる人と犬・ほこり。人の歩く勢い（上向き0.5m/s）は仮の値。
## 需要（12/23 yt-dlp）
- うちのロング: もしも系 337・320・154・100・91・75・12・7回／佐藤さん系 0〜8回。
- 今月: 100x Gravity（海外 Miko）520万回、隕石（もしもシミュレーター）7.9万回、シャコのパンチ（こーじ）5.6万回、ソファ問題（物理エンジンくん）8.8万回。重力だけの解説アニメ（国内の小さいチャンネル）は 7〜658回 → **「重力」という話題ではなく、本当に動かして見せる映像が伸びている**。
- 「もしも物理ラボ」「もしもの実験室」「もしもラボ」は同名チャンネルがあるので使わない。
## Blender 版（12/23 ユーザー「Blender skillsとかwan2.2とかつなげてよりクオリティたかく」）
- 入れ方: `uv venv -p 3.13 v && uv pip install -p v/bin/python bpy`（Blender 5.3.1・無料）。GPUなし・CPU 4コアの Cycles で 1280×720・10サンプル 約9秒/コマ（1080p・32サンプルは56秒/コマ）。EEVEE は xvfb-run でも約15秒/コマで遅い → Cycles を使う。
- 流れ: `node render.mjs glb 0.2 town.glb`（町）→ `node render.mjs dump 開始,終了,24 フォルダ`（動き anim.json＋文字の透明PNG ov_*.png）→ `./blender_clip.sh フォルダ v/bin/python town.glb 10`（b_*.png・途中から再開できる）→ ffmpeg で 1080p に拡大して文字を重ねる。静止画（サムネ）は blender_still.py。
- 8分全部だと30時間以上かかるので、見せ場（1本10〜20秒）とサムネだけ Blender。
- スキル集 EL4CTEO/blender-skills（MIT）を /home/user/el4cteo/blender-skills に clone（ユーザー許可・リポジトリには入れない）。
- Wan2.2: 720p は GPU メモリ 24GB 以上が目安（公式README）→ ここでは動かない。fal だと A14B 720p が1秒 $0.08（16fps換算）。お金がかかるのでユーザーの OK 待ち。
