# 毎日の自動制作（無人実行の手順書）

毎日 19:52 (Asia/Tokyo) に予約タスクが届き、この手順を上から順に実行する。
ユーザーは見ていない前提。質問はしない（判断に迷ったら CLAUDE.md の方針で決める）。
作業ブランチ: `claude/stickman-video-director-setup-dqcujk`（ここに commit / push する。PRは作らない）。

## ⭐ 12/8〜 毎晩の手順（もしも＋歴史。これが最優先。なぞ・バズ雑学・IG・Threads・アフィリエイトはやらない。旧手順は pipeline/archive/）
0. **A0 分析→勝ち型を増やす（毎回いちばん最初。12/8 ユーザーOK「うん」）**: Metricool の分析ツール（getAnalyticsAvailableMetrics → getAnalyticsDataByMetrics。YouTube・TikTok、brand 8503738 と 8611011）で直近3日の全投稿の再生・平均視聴時間（維持率）・高評価・登録を取る。取れないものは「取得不可」と書き、数字は捏造しない。① `pipeline/analysis/YYYYMMDD.md` に表で保存。② 型（値段1秒目・思考実験・クイズ・比較・コント・切り抜き場面など）ごとに1本あたりの再生を比べ、`pipeline/analysis/README.md` の勝ち／負けパターンを更新。③ **明日のもしもショート8本のうち約半分を勝ち型の続編・別バージョン**（同じ型で別テーマ。同じ内容の連投はしない）にし、負け型は減らす。本編のテーマ・サムネ・冒頭も勝ち型に寄せる。歴史もショート2本の場面選びに反映。④ **毎日1つだけA/Bテスト**（タイトルの形 or サムネの文字・色など1か所だけ変える）を README の「試験中」に書き、3日後に判定して勝ちを採用。⑤ 夜の報告に「📊 勝ち型: ○○（1本平均○回）／明日の反映: ○○」を1行。大きな方針変更（本数・時間・チャンネルの方向）はしないで、提案だけ報告に書く。
1. **M0 リサーチ（毎回・全投稿）**: `pip install -q yt-dlp`。`python3 pipeline/research/yt_trend.py "検索語" 20 --month`（本編）／`--week --short`（ショート）で、明日のテーマ候補と同じ系統（お金・仕事・社会制度・ニュースの話題）の伸びている動画を見る。今日のニュース・話題（法改正、給付金、ボーナス、税制、物価、季節行事）も WebSearch で確認。候補3つ＋★→ 根拠（参考動画と再生数）を `pipeline/moshimo_pkg/NN_テーマ.md` に書く。数字は捏造しない。
2. **M1 本編（16:00, brand 8503738）**: `pipeline/MOSHIMO_RULES.md` どおり（タイトル・サムネ10案→上位2、台本3稿→事実チェック→自己チェック、約8分、たける＋ずんだもん）。見本 `pipeline/episodes/saitei/`。サムネ `pipeline/moshimo/thumb_tpl.mjs`。最後に `pipeline/episodes/ending_song/out/ending_song.mp4` をつなぐ → 540p・15fps・x264 veryslow・-tune animation・2pass・映像45k・AAC モノ32k（約5.4MB、5.5MB超は Drive 失敗）→ Drive → 予約（チャプター・出典・固定コメント）。
3. **M2 ショート8本（バズ8。12/8 ユーザーOK「うん！」）（12/9 ユーザー「スカッと系じゃなくてもおもろければいいよ」: **いらすとや画像の早切りショート（型名: いらすとや劇場）を12/10分からバズ8本のうち6本（12/9 変更。下記）で試す**。中身は**「もしも」でなくてよい**（12/9 ユーザー「もしもじゃなくてもいいよ。とにかく面白いとかスカッとするとかバズりそうな話で」）。職場・学校・お店・家族・ご近所などのオリジナルの話で、オチがおもしろい・スカッとする・バズりそうなもの（スカッと・あるある・ズッコケ・どんでん返し・意外な事実など）。作る前に yt_trend.py で今週伸びている同系統（例「スカッと 職場」「あるある」「いらすとや」 --week --short）を見て型を決める。扱わないテーマのルール（宗教・政治・実在の事件や人物・特定の国や民族など）はそのまま。事実を言うときは本物の数字で。作り方は `pipeline/sukatto/`（fetch.py でいらすとやから取得 → s01 をコピーして lines.txt・config.json → tts.py → mix.py → render.mjs）。**口パクはしない（12/9 試したが不自然 → ユーザー「そうしよ」で止め絵に戻す。render.mjs は config に "kuchipaku":true のときだけ口が動く＝ふだんは付けない）**。上に赤帯タイトル（head1/head2）、画面いっぱいのキャラのアップ、左上に白フチの大きなテロップ、1〜3秒で切り替え、集中線・イナズマ・!?。**いらすとやは1本20点まで（21点以上は有料）・右下に「イラスト：いらすとや」・素材はリポジトリに入れない**。タイトルは「もしも〜」でなくてよい（いらすとや劇場は例外。例「給料半分にされかけた結果www」）。**12/9 ユーザー「いいね！そういう感じでこれからもつくってね！」: いらすとや劇場の作り方の基本＝ネットで伸びている短編の「型」を yt_trend.py で調べる（例「2ch 面白スレ」「面白いレス」「スカッと 職場」--week）→ 型だけ借りて、人物・場所・セリフ・流れはオリジナルで書く（文章の流用・翻訳・実在の人や事件はNG）→ 参考にした動画と再生数を各フォルダの research.md に残す。見本 pipeline/sukatto/s04（「言われた通りにやった結果ｗｗ」お弁当屋・からあげ多め）。ジャンルはスカッと・コント・ほっこり・あるある何でもOK（12/9 ユーザー「イラストやのアニメならどんなジャンルでもいいよ」）。上司・店長役はスーツの絵（boss_gekido/boss_sweat）で店員と見分ける。**最後は「長編版は本編で」でなく歌の「チャンネル登録よろしくなのだ」で終わる。3日後に今の絵柄のバズと1本あたり再生を比べて、勝てば増やす）**12/9 ユーザー「そんな離れるほど登録者おらんて笑」→ 12/10分からバズ8本のうち6本をいらすとや劇場、2本をもしも（数字の思考実験など）にする。時間は いらすとや: 8:00/12:00/14:00/17:30/21:00/22:00、もしも: 10:00/19:00。12/13の自動制作で1本あたり再生を比べ、いらすとやが勝てば8本全部、負ければ4本に戻す。いらすとや劇場は毎回ちがう話・ちがう場所（職場・お店・学校・家族・ご近所など）にし、同じ話の連投はしない。**（12/9 ユーザーOK「うん！」: **本編切り抜きは12/10分から廃止**。切り抜き2本が1回・105回で伸びず、本編と同じ映像の再利用と判定された可能性。17:30はバズ⑧（新しい絵・ナレーションの1本完結）。本編の話題を使うときも本編の映像は使わず作り直す）**: バズ④ 8:00／バズ① 10:00／バズ② 12:00／バズ⑤ 14:00／バズ⑧ 17:30／バズ③ 19:00／バズ⑥ 21:00／バズ⑦ 22:00（YouTube short）。TikTok は各30分後（8本とも）。同じ内容の連投はしない。**バズのタイトルは全部「もしも〜」で始める（12/8 ユーザー「そろえたほうが伸びやすくならない？」→そろえる。中身の型は変える）**。バズ8本は型を変える（数字の思考実験／仕事コント／クイズ・比較など。例「もしもボーナス60万円なら手取りは？」「もしも年金を70歳まで待ったら？」）、完結させて最後「長編版は本編で」。config は `"outro_voice":"../../short/outro_song_moshimo.wav","outro_dur":3.5`。`compress_main.sh in out 4.4` で約5MB。見本 `pipeline/episodes/nenmatsu/`・`shukyu3/`。
4. **E 歴史チャンネル**（下の E のとおり、中学12:00・高校17:00＋ショート4本）。
5. 予約の前後に getScheduledPosts（両ブランド）で重複確認 → CLAUDE.md のもしも投稿ログ・歴史ログに追記 → commit/push。
6. **軽く確認する（トークン節約・品質は同じ）**: getScheduledPosts は明日1日分だけ取る。画面チェックは静止画をコンタクトシート1枚にまとめて見る（1枚ずつ開かない）。yt_trend は上位20件まで。長いログは `| tail` で必要な行だけ。ファイルは必要な範囲だけ読む。
7. 通知は最後の1回だけ: 明日の投稿スケジュール表＋リサーチ根拠1行＋改善案1行。IG・Threads・アフィリエイト・なぞは一切やらない。

## 0. 準備
1. `git fetch origin claude/stickman-video-director-setup-dqcujk && git checkout claude/stickman-video-director-setup-dqcujk && git pull`
2. `CLAUDE.md` を全部読む（ルール・投稿済み一覧・型の順番）。
3. `bash pipeline/setup.sh`（描画ライブラリ + VOICEVOX を /opt/vv に。数分）
   VOICEVOX: `V=/opt/vv/opt/voicevox_engine`

## S. 歴史チャンネルの作り方（silent パイプライン。旧なぞと同じ手順。なぞ用のテーマ・キャラ・時間の指定は読み替える）
- **12/6 ユーザーOK: BGM音量はナレーションの約15%（しゃべっている間、RMSで -16dB前後）、声が止まったところは25〜30%に。** ピラミッド回は約1%（-40dB）でほぼ聞こえなかった。audio.py の `bgm * 0.3 * duck`・`duck[...] = 0.25` を調整し、ミックス後に bgm/nar の RMS 比を測って確認してから書き出す。
### B2. 台本・絵（見本: `pipeline/silent/kyojin/`（巨人）、`pipeline/silent/orochi/`（ヤマタノオロチ））
- `pipeline/silent/kyojin/` をコピーして `pipeline/silent/<slug>/`。`narr.py`（LINES = (scene, gap, 文, 話者)。ナレーターは **ずんだもん speaker 3, speed 1.08**、FIX辞書で読み修正。**12/5〜 解説役との掛け合い（ユーザーOK・量産判定対策）**: ずんだもんが聞き役・ツッコミ（「えっ、本当なのだ？」など）、解説役が説明（全体の4〜6割）。解説役は話ごとに替える＝四国めたん 2 / 春日部つむぎ 8 / 玄野武宏 11 / 青山龍星 13 / 冥鳴ひまり 14 から前の話と違う人（LINES の4番目に speaker を入れる）。1行目の問いはずんだもん）、`render.mjs`（SC=場面ごとの描画、MIN=最短秒）、`art.mjs`（その話の小物・背景）、`voices.py`（キャラの一言）、`audio.py`（効果音・BGMのきっかけ）、`thumb.mjs` を書き換える。
- 3.5〜5分・15〜23場面・ナレーション25〜35行。1行目でタイトルの問いを出し、2行目で「今回は〜をひとつずつ調べていきます」。途中に「では、本当に〜？答えは…」の山場。最後は「一番おどろいた〇〇は？コメントで」。
- キャラは eli.mjs のオリジナル（白い丸顔）。新しい人物は SPEC に足す。他作品のキャラ・絵は使わない。
- 冒頭は一番インパクトのある場面（巨人が山をまたぐ等）＋タイトルの大文字。
### B3. 音声・確認・書き出し
1. VOICEVOX起動 → `python3 narr.py` → `python3 voices.py` → 停止。`node render.mjs dur`（audio/timing.json を作る）
2. `node render.mjs still <秒...>` で各場面の中ほどと終わりの静止画 → コンタクトシートで**全部目で確認**（はみ出し・重なり・キャラ切れ・誤字）。
3. `python3 audio.py && ffmpeg -i audio/mix_raw.wav -af loudnorm=I=-14:TP=-1.5 -ar 48000 audio/mix_n.wav`。ナレーションは nar*3.2・効果音は tanh で抑える（12/5 ユーザー「ナレーションが小さい」）。
4. `node render.mjs frames | ffmpeg ... out/video.mp4` → 音声と mux → `out/<slug>-main.mp4`（時間がかかるので run_in_background）
5. `node thumb.mjs` → 1280x720。**派手に（12/5 ユーザー「目を引くように派手に」）**: `pipeline/short/flashy.mjs` の `FX.big`（白明朝＋金グラデのDela、黒の極太フチ＋立体）で問いの文字を画面上半分いっぱいに（2行、1行8文字以内、size 190〜260）＋上部を暗くするグラデ＋主役キャラ＋`FX.tag('正体は…')` の赤帯。文字が顔に重ならないか目で確認。見本 pipeline/silent/orochi/thumb.mjs・kyojin/thumb.mjs。
6. `python3 pipeline/silent/mktl.py pipeline/silent/<slug>`（ショート/TikTok用 timeline.json）
7. ショート3本（予告編。答えの直前で切る、各30〜55秒）: config に `"badge":"なぞ","theme":"nazo","name":"伝説・昔話のなぞ","sched":"毎日10時・16時に新作！","outro_voice":"../../short/outro_voice_nazo2.wav","outro_dur":4.6` ＋**`"title1":"ヤマタノオロチは","title2":"実在した？"`（その話のタイトルで3本とも統一。12/5 ユーザー指示）＋`"sub":"しっぽから何が出た！？"`（そのショートだけのひとこと。下の赤帯に出る）**を付けて `mkshort.py`＋**`"pal":["#明るい色","#暗い色"]`（背景色を話ごとに変える。例 紫 #4a1a78/#12052e・緑 #1f7a3a/#04200c・赤 #8a1020/#200408・青 #1a4f9a/#050f26・茶 #7a4a12/#1e0f02。前の話と同じ色にしない）**（1秒目に集中線＋本編の1コマ＋画面いっぱいのタイトル＋sub＋毎日更新の帯が自動で入る。本編は横を切らずに全幅、上にチャンネル名、下に sub・「毎日10時・16時に新作！」・「続きは本編で｜チャンネル登録」。表紙の絵は `hook_at`（区間の頭から何秒目）で、主役がよく見えるコマを選ぶ。例 `pipeline/silent/kyojin/out/shorts/s1.json` は out/ なので git に無い → 下の例を見る）。
   例: `{"src":"out/kyojin-main.mp4","timeline":"audio/timeline.json","work":"out/shorts/w_s1","out":"out/shorts/s1.mp4","lines":[[3,7]],"title1":"富士山を作った巨人","title2":"その正体は…！？","outro_text":"正体は本編で！", ...上の5項目}`
8. TikTok: `python3 pipeline/short/tiktok_split.py audio/timeline.json out/<slug>-main.mp4 out/tiktok "<タイトル>"` → 各 part を mkshort。7.3MB を超えたら `-b:v 520k` で再圧縮。
9. 本編圧縮 `bash pipeline/short/compress_main.sh out/<slug>-main.mp4 out/<slug>-up.mp4` → Drive「YouTube投稿」へ本編・サムネ・ショート3・TikTok を create_file。

## E. 歴史チャンネル「アニメでわかる歴史の教科書」（12/6〜 毎晩、もしものあとに。作り方は上の S）
1. CLAUDE.md の歴史チャンネルのルールと投稿ログを読む。翌日の中学 第N話（12:00）と高校 第N話（17:00）を1本ずつ作る。
2. 前の話のフォルダ（中学 `pipeline/silent/rekishiNN/`・高校 `pipeline/silent/rekishi_kNN/`）をコピーし、narr.py（台本）・render.mjs（シーン）・voices.py・audio.py（効果音・BGM）・thumb.mjs・description.txt を書き換える。冒頭（黒板チョーク）とさいご（チャンネル紹介・12時/17時・次回予告）の形は毎回同じ。
3. 作る前に教科書の太字用語リストを作り、全部出たか確認。中学版は中学の教科書の用語だけ。年代・人名は公的資料で確認し、説明欄の▼参考に書く。重要な年号は語呂合わせ。
4. 静止画でレイアウト確認（文字の重なり・字幕との重なり）→ 書き出し → `compress_main.sh` → Drive「YouTube投稿」へ本編・サムネ → anyoneWithLink → brand 8611011 に YouTube video で予約（目次・まとめノート・登録リンク・固定コメント）。
5. **ショート（1話2本）**: `NOCAP=1 node render.mjs frames | ffmpeg ...` で字幕なしの `out/<d>-nocap.mp4` を作り、`audio/timeline.json`（narr.json＋timing.json から）を作る。話の中で一番「えっ！？」となる2か所（各3行前後）を `out/shorts/s1.json`・`s2.json`（rekishi01 と同じ形: badge 歴史・theme nazo・outro_voice `../../short/outro_voice_rekishi2.wav`・outro_dur 8.6・pitch1「中学・高校の歴史の教科書を」・pitch2「まるごとアニメで解説中！」・intro [0.0, つむぎ「中学/高校教科書版、」の読み終わり+0.15秒]（本編冒頭の黒板タイトル＋カードを頭に。n1.wav の最初の無音で切れ目を探す。今の台本なら4.35）・hook false・pal 中学=緑/高校=紺）にして `pipeline/short/mkshort.py` で作る → 目で確認 → Drive → brand 8611011 に YouTube short で予約。**時間: 中学 13:00・19:00 / 高校 18:00・20:00**。タイトル末尾 #shorts、説明に「本編は今日12時（17時）公開」＋「本編では、中学・高校の歴史の教科書をまるごとアニメでわかりやすく解説しています！ぜひ本編で見てください」＋登録リンク、最初のコメントで本編へ誘導。
6. タイトル・サムネ（videoThumbnailUrl）・説明・タグ・固定コメントは本編予約に毎回入れる。
7. CLAUDE.md の歴史チャンネル投稿ログに追記し、夜の表に本編2行＋ショート4行を足す。


（旧 A〜D・F〔なぞ・バズ雑学・IG/Threads・アフィリエイト・英語〕と全文は pipeline/archive/AUTOPILOT_old_1207.md）
