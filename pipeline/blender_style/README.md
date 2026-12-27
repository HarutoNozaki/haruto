# Blender スタイル見本（12/28・ユーザー「blenderだとどんなスタイルの動画が作れる？」）
- `run.sh` → 6本を2つ同時に書き出し（続きから再開できる）→ `python3 join.py` → `out/blender_styles.mp4`（10秒）。
- s1 断面／s2 ミニチュア／s3 毛／s4 ねんど／s5 アニメ調／s6 物理演算。共通の部品は common.py、キャラは mame.py（オリジナル）。
- 速さ（4コアCPU・854×480・10サンプル・2本同時）: 1コマ 約11〜15秒。物理だけ約3秒。毛や街を長く作るなら PC の GPU がほしい。
- 物理（s6）は `SIM=1` で1コマずつ順番に進める（飛ばすと計算されない）。`F=0,12` で試しの1枚だけ書ける。
- 背景の光は dl.polyhaven.org（CC0）の studio_small_09 / kloofendal_48d_partly_cloudy_puresky（リポジトリには入れていない）。
