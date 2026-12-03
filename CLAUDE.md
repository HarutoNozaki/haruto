# もしもアニメ研究所 — 作業ルール

YouTubeチャンネル「もしもアニメ研究所」の動画を作り、Metricoolで自動投稿する。

## ユーザーへの返信
- 日本語で、短く。「何をすればいいか」だけ書く。
- 予約できた時点では「予約済み」と書く（公開完了とは分けて報告）。
- APIキーを貼らせない。メールアドレスなど個人情報を外部に出さない。PRは頼まれたときだけ。

## 毎日の量
- 1日2話の本編。毎日すべて投稿する。
- **自動制作**: 毎日16:20に予約タスク(trig_01QQC8GpQWYJcTGgjW3NuRAy, このセッションに届く)が `pipeline/AUTOPILOT.md` の手順で、今日の本編のショート予約 → 翌日の2話を制作・予約 → スマホへ報告（タイトル・サムネ・予約時間）。
- **バズショート**: 本編と無関係の縦型ショートを毎日1本（YouTube 14:00 / TikTok 18:00）。**最優先**: 毎晩いちばん最初に作る。伸びている動画を分析して作る。テーマ自由（もしもでなくてよい）。手順は AUTOPILOT.md の C。
- 扱わないテーマ: 宗教、政治・選挙、特定の国や民族、実在の事件・事故・災害の被害、実在の人物・企業の批判など、アンチが湧きそうなもの。
- 通知（ユーザー希望）: 本編の公開（10:12、16:20）、翌日分の完成報告（夜、タイトル・サムネ・本編動画＋翌日の投稿スケジュール表）、21:40のまとめ（本編URL＋ショート/TikTokは本数だけ）、投稿失敗は「⚠️投稿失敗」で必ず知らせる。10:12 = trig_01PvG1ajcVoH8kVRrErTzoqF、21:40 = trig_01BCSUbHyaZUNQX19dnNdEPF
- ユーザーが「ストップ」と言ったら自動制作の予約タスクを止める。
- 第1話 (lEoPuI8E11Y) は参照用。再投稿しない。
- 再投稿・リトライの前に必ず getScheduledPosts で予約済み・公開済みを確認し、重複させない。

## 量産判定（YouTubeの「不自然なコンテンツ」）を避けるルール
- ナレーション1行目は毎回「もしも〇〇したら、何が起きる？」で始める（チャンネルの決まり文句）。
- 冒頭の絵は毎回変える。その話で一番衝撃的な場面から始め、背景・色・キャストも話ごとに変える（街に5人が並ぶ冒頭は使用済み）。
- 構成は5つの型を順番に回し、同じ型を続けない：
  1. 時系列型（翌日→1か月後→…）※給料・税金で使用済み
  2. ランキング型（起きること ワースト5）
  3. 物語型（1人の主人公の1日を追う）
  4. 対決型（得する人 vs 損する人）
  5. クイズ型（あなたならどうする？と問いかけ）
- 本物の数字・事例を入れ、説明欄に出典を書く。
- エンディング（登録・いいね）だけは毎回同じでよい。

## 登録者・本編再生を増やす工夫（12/3 ユーザー指示「全部入れて」）
- ショートは予告編: 答え・オチの直前で切り、最後に「続きは本編で＋毎日10時・16時＋チャンネル登録」カード（mkshort が自動付与, `outro_text` で文言変更）。
- 本編: 2〜3行目でオチをチラ見せ、途中に「答えはこのあと」、終盤に次回予告（1話目→今日16時の話、2話目→明日10時）。
- 説明欄・固定コメントに「毎日10時・16時に新しいもしもを公開中！」＋登録リンク。
- バズショートも最後に保存・フォローの一言。

## 1話あたりの成果物
1. 本編 1920x1080（約4〜5分）+ 共通エンディング `ending/append.sh in.mp4 out.mp4`（毎回同じ）
2. サムネイル 1280x720（`episodes/<ep>/thumb.mjs`）
3. YouTubeショート 3本（1080x1920, `pipeline/short/mkshort.py config.json`）
4. TikTok パート（config に `"scale":720`）。**ユーザー指定: 本編を頭から約65秒ずつ区切る（1分を少し超える長さ。話の切れ目に合わせて62〜70秒で調整）。最後の余りは20秒以上なら1パートとして出し、20秒未満なら直前のパートにくっつける（例 5分30秒→65秒×5+5秒→65×4+70秒の5パート、2分30秒→65+65+20秒の3パート）**。
- Driveのアップロード上限は1回約7.5MB → ショート/TikTokは約6.4MBにする（mkshortが自動）。
- 本編は `pipeline/short/compress_main.sh` で約7MBに圧縮して自分で Drive「YouTube投稿」(1r98g3kOhxtEOwTsZ38LZ7r5Qlpe8DOS9) へ入れる（ユーザーの手作業なし）。

## 投稿スケジュール（Asia/Tokyo）
- YouTube本編: 1話目10:00・2話目16:00（12/4以降）。サムネ・チャプター・タグ・固定コメント付き。category EDUCATION, madeForKids false。
- ショート: 1話につき1日1本、最大3本。本編公開日に1本目、翌日・翌々日に2・3本目（1本目 17:00/18:00、2本目 翌日12:00/13:00、3本目 翌々日20:00/20:30）。話が違えば同じ日に何本でもOK。本編URLが出てから説明文と最初のコメントに本編リンクを入れる。
- TikTok: 本編と同じ日に全パートを1時間おき（1話目 10:30〜、2話目 16:30〜）。`tiktokData.title` 必須。
  キャプション: 【PartN】フック + 続きはPartN（今日HH時）+ ハッシュタグ。最終回はコメント誘導。

## Metricool
- brand (blogId) 8503738, timezone Asia/Tokyo
- YouTube: UCHMqS5In3yzOJ8whZerPmZA / TikTok: 野﨑大翔
- Instagram (toaru_shufu_diary) は無関係。投稿しない。
- メディアは `https://drive.google.com/uc?export=download&id=<DriveID>` で渡す（Metricoolが再ホスト）。
- updateScheduledPost は全内容が必要。id が変わり uuid は残る。
- **YouTube投稿は無料プランで「直近24時間に10本まで」（Metricool側の上限。超えると ERROR: account limit）**。予約前に直近24時間のYouTube公開数を数え、10本を超えないよう時間をずらす。通常の1日=本編2＋バズ1＋ショート最大6=9本。12/3に10本出したため、12/4の週休4日本編は10:00→11:45に移動。失敗ショート7本（給料③・税金③・スマホ②③・宝くじ①②③）は空き枠に1日1本ずつ回す。

## 制作パイプライン（`pipeline/`）
- 描画: Node + @napi-rs/canvas（`pipeline/moshimo/flat.mjs`、フォント Zen Maru Gothic）。生フレームを ffmpeg に流す。
- ナレーション: VOICEVOX engine（speaker 13 青山龍星）。同じコマンド内で `./run --host 127.0.0.1 &` → /version を待つ → 合成 → kill。
- 読み間違いは tts.py の FIX 辞書で直す（例: 日本→ニホン、分→ぶん、千八十円→センハチジュウエン）。
- 新しい話は `pipeline/episodes/zeikin/` をコピーして lines.txt / build_tl.py(SECTION) / scenes.mjs / sfx.py / thumb.mjs を書き換え、`build.sh`。
- ffmpeg でトリムを1入力に多数かけるとOOM → 区間ごとに切り出して concat（mkshortはそうしている）。
- ショートのタイトルはShorts UIに隠れない位置（bg2.mjs: タイトル y≈440/555、映像 y630、字幕 y1300）。
- キャラはオリジナル（takeru, misaki）。参考チャンネルのキャラを真似しない。

## 投稿済みの話
（直前の型を見て次の型を決める。サンタ(クイズ型)の次は 時系列型→ランキング型→物語型→…）
| 話 | YouTube本編 | 公開日 | 型 |
|---|---|---|---|
| 給料が全員同じになったら | l045ZC1dAW8 | 12/2 | 時系列型 |
| 税金がゼロになったら | ao621i3SumE | 12/3 | 時系列型 |
| スマホが消えたら | w3cL5u_C2JQ | 12/3 | ランキング型 |
| 宝くじ7億円当たった男の1年後 | Qjtz7njhJRg | 12/3 | 物語型 |
| 週休4日が当たり前になったら | (12/4 10:00 予約) | 12/4 | 対決型 |
| サンタが本当にいたら | (12/4 16:00 予約) | 12/4 | クイズ型 |

## Drive ID（スマホ回）
- shorts: 1QCXG28_gLDqCFpdW6Nvj5R5HdKb-6F6t / 1SUBq5B49vT7dzVluEiBoT-rjqNEIXKb5 / 1YketiFvMz42J1-FbCq3P9tVpoa1-Tx7h
- tiktok (2パート): 1_oHOeE74q5E36gvFW61N6tDrCJF7I7g7 / 1LVP97mTGXrAX5PR_NizQwXBTEj4eXxjT
- 本編: 1s5cFgh7bY4wgeW8mISOHxccb6JDrrdBj（YouTube 12/3 17:00 予約済み uuid 3911066511776564347）
- thumbnail: 1f05mmipxwTpFovs1X-MEGZYXo8bUcHaJ

## Drive ID（宝くじ回）
- shorts: 157TaafgxuUYlQ8yVcgfXV_MPZxk6-s9B / 1HtrhIY_nsPKo2nxIo9enwgcF9ndI5W9Z / 1N329_uAj-izLy_Vp1dKLzET2BACGnpmT
- tiktok (3パート, 75/66/63秒): 1FW7CVaYpSGxOc83wwz_uZ9OrVMKBlwdG / 12fpwiCKIwZy7U_8-q12ILpPOmDnjir0r / 1x80j5uy0idV9Kyh0ySC91FXy8r0BYosP
- thumbnail: 1zr89oGCc6UzSUurJYNB3Y_IQfvxiID8y
- 章: 0:00 / 0:12 主人公 / 0:41 銀行へ / 1:15 うわさ / 1:59 散財 / 2:27 1年後 / 2:44 どうすれば / 3:16 まとめ

## タイトルの付け方（伸びやすい型）
- 【もしも】＋数字・金額＋「〜した男の◯年後…」「〜したら…ヤバいことワースト5」など結果が気になる形＋【アニメ】
- 季節ネタを合わせる（12月=年末ジャンボ、年末年始、受験、夏休みなど）
- サムネの白文字は白フチを付けない（つぶれる）

## メモ
- 12/3はユーザーの指示で、1〜4話（給料・税金・スマホ・宝くじ）の残りを全部その日に投稿した（ショートの「1話1日1本」ルールの一時的な例外）。

## 自動制作ログ（AUTOPILOT が追記）
| 公開日 | 話 | 型 | 本編uuid | 本編/サムネ Drive | ショート Drive ①②③ | TikTok Drive |
|---|---|---|---|---|---|---|
| 12/4 10:00 | 週休4日が当たり前になったら（ショートv2=予告編: ①週休3日を試した会社 結果がヤバい…→結果は本編で ②週休4日で得する人 ベスト3→損する人は本編で ③週休4日で損する人たち 勝負の行方は…→結末は本編で） | 対決型 | -4365213410367946725 | 1bm_YYFEXp30BcjDeynNJRib34P-8sO97 / 1ILMyNFJg0yamdY6dCHwJIle-GjRG_R8T | 1gUYzN1gbRtm58JUzTVSQqxRDew4_hCJ5 / 1Xc7Ne2tSsNte9WJU-EKO7Ly6DMatVwbG / 18ldFkWk20xQ5uYWOfBfrGIa_NsCOb512 | 1osaAdtRpDcG8RSbaKYv_tR0LmSlJf-eA / 1CCeZBIn9OxcGl07vGRUgaiwR1CNQ9fdr / 1uUdV_MmiQYTbRw6oSMou3IaXgT5HX--E (予約済) |
| 12/4 16:00 | サンタが本当にいたら（ショートv2=予告編: ①サンタが本当にいたら 1秒で何軒まわる？ ②サンタのプレゼント 合計何トン？ ③サンタを本気で追う 組織がある！？ いずれも答えは本編で） | クイズ型 | 1215519055421655062 | 16n0PkTksbQXQZiZFXb1exd7_0CUUBTlS / 1m-GHx0NwvBaeTgnxDjWZGROH_3XnhDnJ | 1cKX881usmubkoH1zfk78NQC0orANY5wF / 1usZR_5iRgMQefRh46Q4N-ak6eMXkyJXh / 1weJFE1dd6e2REKkXWutEab4zQmnv8MFC | 1gaYMoWOzYfffA6hno9xtfT8TGPb7Hh4m / 1Bt0XYr4Yiet_yBuDGeYJ7WwvGfy6nQHr / 1W-dKgOdXpAAKwwrBnDDrfyPOv_kzmwdY (予約済) |

## バズショートログ（AUTOPILOT が追記）
| 公開日 | タイトル | 型 | 参考にした傾向 | 再生数 |
|---|---|---|---|---|
| 12/4 | 1円玉を作るのに何円かかる？雑学3選 (Drive 1JNrsVf7Mt3-q971s1mKISiCtgDhVincF, YT uuid 463417213915647080 14:00 / TT uuid -5017615346725796812 18:00) | クイズ+雑学3選・25秒・ずんだもん | 1秒目に問い→3択→答え→雑学→コメント誘導 | |
| 12/5 | 冬にスマホの充電が急に減る本当の理由 (Drive 1_ELspncAM0sDetQLCnA6wyMCyEY7HIQA, YT uuid -148960682430674771 14:00 / TT uuid 297277599524341183 18:00) | 知らないと損・理由解説・41秒・ずんだもん・水色雪背景 | 季節の困りごと→原因→NG行動（カイロ）で保存したくなる型 | |

## テーマ候補（願望系「あったらいいな」のもしも。使ったら消して投稿済みへ）
※ユーザー指示: テーマは「トレンド・再生数が取れやすいもの」を最優先。ネタ帳は、その日のトレンドに勝てそうなときだけ使う。
- もしもお金が発明されていなかったら（ユーザー案。時系列型に合う）
- もしも透明人間になれたら（ユーザー案。他作品の名前は出さない）
- もしも睡眠が必要なくなったら（ユーザー案）
- もしも人間とペットが入れかわったら（ユーザー案。物語型に合う。猫・犬など動物はオリジナルの絵で）
- もしも世の中から犯罪がなくなったら（ユーザー案。ランキング型「消える仕事・モノ ワースト5」向き。実在の事件は出さず、カギ・警察・保険など身近なモノの変化で描く）
- もしも満員電車がなくなったら
- もしも家賃がタダになったら
- もしも学校のテストがなくなったら
- もしも1日が30時間になったら
- もしも全国どこでも新幹線が10分で行けたら
