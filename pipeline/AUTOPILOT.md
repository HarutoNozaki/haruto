# 毎日の自動制作（無人実行の手順書）

毎日 16:20 (Asia/Tokyo) に予約タスクが届き、この手順を上から順に実行する。
ユーザーは見ていない前提。質問はしない（判断に迷ったら CLAUDE.md の方針で決める）。
作業ブランチ: `claude/stickman-video-director-setup-dqcujk`（ここに commit / push する。PRは作らない）。

## 0. 準備
1. `git fetch origin claude/stickman-video-director-setup-dqcujk && git checkout claude/stickman-video-director-setup-dqcujk && git pull`
2. `CLAUDE.md` を全部読む（ルール・投稿済み一覧・型の順番）。
3. `bash pipeline/setup.sh`（描画ライブラリ + VOICEVOX を /opt/vv に。数分）
   VOICEVOX: `V=/opt/vv/opt/voicevox_engine`

## A. 今日公開された本編のショートを予約（最初にやる）
0. まず今日16:00の本編が公開されたかをユーザーに短く報告（タイトル・URL）。ショート・TikTokの予約や公開は報告しない（エラー時だけ1行）。
1. Metricool `getScheduledPosts`（blogId 8503738, Asia/Tokyo, 今日〜3日後）で、CLAUDE.md「自動制作ログ」にある今日公開の本編の状態と publicUrl を確認（ログに無い話は対象外。無ければ B へ）。
   まだ PUBLISHED でなければ `send_later` 15分後に「A を再実行」して、先に B に進む。
2. 各話のショート3本（Drive に upload 済み。ID は CLAUDE.md の「自動制作ログ」）を予約。重複がないか必ず確認してから。
   - 1話目(10:00公開): 当日17:00 / 翌日12:00 / 翌々日20:00
   - 2話目(16:00公開): 当日18:00 / 翌日13:00 / 翌々日20:30
   （毎日 12:00,13:00=2本目 / 17:00,18:00=1本目 / 20:00,20:30=3本目 で同じ時刻に重ならない）
   - 説明: フック1行（答えは書かない）/ `▼答えはフル版で` + 本編URL / `毎日10時・16時に新しいもしもを公開中！チャンネル登録はこちら https://www.youtube.com/channel/UCHMqS5In3yzOJ8whZerPmZA?sub_confirmation=1` / `音声：VOICEVOX:青山龍星` / `#shorts #もしも #アニメ #雑学` ほか
   - タイトル末尾 `#shorts #もしも`、firstCommentText `フル版はこちら👉 <本編URL>`
   - type short, privacy public, category EDUCATION, madeForKids false, isAiGeneratedContent false

## B. 明日の2話を作る
### B1. テーマとタイトル
- WebSearch で今の日本のトレンド（季節行事・ニュースの話題・YouTubeで伸びている「もしも」系アニメ）を調べる。
- **テーマの選び方（ユーザー希望）: トレンドだけでなく「みんなが『あったらいいな』と思うもしも」も積極的に入れる**（夢・願望系。例: 週休4日が当たり前になったら、満員電車がなくなったら、家賃がタダになったら、寝るだけでお金がもらえたら、テストがなくなったら）。**最優先はトレンド・再生数が取れやすいもの（ユーザー指示）**。検索・季節・話題性で伸びそうな順に決め、願望系やネタ帳（CLAUDE.md「テーマ候補」）はトレンド候補と比べて伸びそうなときだけ使う。使ったら消す。
- CLAUDE.md の「投稿済みの話」と被らないテーマを2つ。お金・生活・社会・雑学・歴史・科学など。
- **扱わない**: 宗教、政治・選挙、特定の国や民族、実在の事件・事故・災害の被害、実在の人物・企業の批判、性的・暴力的な話、医療の断定。アンチが湧きそうな対立ネタは避ける。
- 構成の型は CLAUDE.md の順番を回す（直前の話と同じ型にしない）。1話目と2話目も違う型。
- タイトル: 【もしも】+ 数字/金額 + 結果が気になる形 + 【アニメ】（CLAUDE.md「タイトルの付け方」）。
- 本物の数字・事例を3つ以上。出典（官公庁・統計・大手報道）をメモして説明欄に書く。

### B2. 台本・絵
- 似た型の過去回 `pipeline/episodes/<ep>/` をコピーして新しいフォルダ `pipeline/episodes/<slug>/`。
- `audio/lines.txt` 32〜40行（3〜4.5分）。**1行目は必ず「もしも、〇〇したら、何が起きる？」**。
- **登録者・本編再生を増やす工夫（ユーザー指示: 全部入れる）**:
  - 2〜3行目で一番の結論・オチを少しだけ見せる（例「最後には、まさかの結末が…」「答えは、想像の100倍ヤバかった」）。最初の30秒で離脱させない。
  - 最後から2行目あたりで次回予告: 1話目は「次は今日16時、〇〇の話」（2話目のテーマ）、2話目は「明日も10時に新しいもしもを公開。チャンネル登録して待っててね」。
  - 途中で答えを言う前に「答えは、このあとすぐ」など、続きが気になる一言を入れる。
- 冒頭の絵はその話で一番衝撃的な場面。背景・色・キャストを過去回と変える（街に5人並ぶ冒頭は禁止）。
- `build_tl.py` の SECTION（話の区切り行）、`scenes.mjs`（各行の絵）、`sfx.py`、`thumb.mjs` を書き換え。キャラはオリジナル（takeru, misaki ほか）。
- 読みが怪しい語（数字+単位、人名、難読語）は `tts.py` の FIX に追加。

### B3. 音声・確認・書き出し（各話）
1. `(cd $V && ./run --host 127.0.0.1 >/dev/null 2>&1 &)` → `curl 127.0.0.1:50021/version` が返るまで待つ → `python3 tts.py` → `pkill -f voicevox_engine`
2. `node render.mjs line 1 2 ... N` で全行の静止画を出し、PIL で4x4程度のコンタクトシートにして**全部目で確認**。
   直す: 文字とキャラの重なり、浮いている/めり込んでいる人物、画面外、吹き出しのはみ出し、誤字。直したら再確認。
3. `bash build.sh` → `bash ../../../ending/append.sh out/<slug>-main.mp4 out/<slug>-end.mp4`
4. `node thumb.mjs`（1280x720、白文字に白フチを付けない）→ 目で確認
5. 本編圧縮: `bash pipeline/short/compress_main.sh out/<slug>-end.mp4 out/<slug>-up.mp4`（7.3MB 未満であること）
6. ショート3本: `pipeline/short/configs/shorts/<x>.json` を参考に config を作り `python3 pipeline/short/mkshort.py cfg.json`
   （**ショートは予告編にする**: 冒頭行＋盛り上がる区間で、答え・結果・オチの直前で切る。最後に自動で「続きは本編で！＋もしもアニメ研究所 毎日10時・16時＋チャンネル登録」のカード4.3秒と声が付く。`outro_text` で「答えは本編で！」「結果は本編で！」などに変える。各25〜50秒）
7. TikTok: `python3 pipeline/short/tiktok_split.py audio/timeline.json out/<slug>-main.mp4 out/tiktok "<話のタイトル短縮>"` で長さに応じたパート数のconfigを自動作成（約65秒ずつ、余り20秒以上は独立パート、20秒未満は前にくっつける）。各configを mkshort.py で書き出し、ffprobe で長さを確認。パート数 = 予約するTikTok本数。
8. 全ファイルを Drive「YouTube投稿」(1r98g3kOhxtEOwTsZ38LZ7r5Qlpe8DOS9) へ `create_file`（base64Content は `sha256:<hex>:<絶対パス>`、disableConversionToGoogleType true）。

### B4. 予約（明日の日付）
- YouTube本編: 1話目 **10:00**、2話目 **16:00**。type video, public, EDUCATION, madeForKids false, isAiGeneratedContent false,
  videoThumbnailUrl（サムネ Drive）, 説明（要約 / 目次=チャプター / 「毎日10時・16時に新しいもしもを公開中！」＋登録リンク / 出典 / 音声：VOICEVOX:青山龍星 / ハッシュタグ）, タグ, firstCommentText（問いかけ＋「毎日10時・16時更新！登録して待っててね」）。
- TikTok（本編と同じ日）: 1話目 10:30 から1時間おき（10:30/11:30/12:30/…）、2話目 16:30 から1時間おき（16:30/17:30/18:30/…）。
  キャプション `【PartN】フック 続きはPartN+1（今日HH時）#もしも #アニメ #雑学 …`、最終パートは「あなたならどうする？コメントで教えて」。
  tiktokData.title 必須, privacyOption PUBLIC_TO_EVERYONE, isAigc false。
- メディアURLは `https://drive.google.com/uc?export=download&id=<DriveID>`。
- 予約後 `getScheduledPosts` で全件入ったか確認。

## C. バズ狙いの単発ショート（毎日1本、本編とは無関係）
**ユーザー方針: バズショート最優先。A の直後、B より先に作って予約まで終わらせる。** 分析に一番時間をかける。
1. 分析: WebSearch で今の日本の YouTube ショート / TikTok で伸びている動画の傾向（話題・最初の1秒のつかみ・長さ・テロップ・オチの型）を調べ、伸びる理由を3行でメモ（CLAUDE.md の「バズショートログ」に残す）。過去のバズショートログで伸びた型も参考にする。
2. テーマは「もしも」に限らない（雑学、衝撃の数字、比較、クイズ、あるある、豆知識ランキングなど）。扱わないテーマは B1 と同じ。
   **他人の動画・画像・音源・キャラは使わない**。分析は傾向だけ参考にして、台本・絵はすべてオリジナル。数字は本物で、説明欄に出典。
3. 作り方: 縦 1080x1920 で一から描く（`pipeline/viral/` に描画を作る。`pipeline/viral/ichien/` をコピーして作る（render.mjs=縦描画・字幕、tts.py=ずんだもん speaker 3、sfx.py、build.sh）。毎回、色・背景・レイアウトは変える）。
   30〜55秒、1秒目に結論か一番強い絵、テロップ大きく、最後にコメント誘導。ナレーションは VOICEVOX（青山龍星以外の声も可）。
   本編ショートとは見た目（背景・色・字幕位置）をはっきり変える。Shorts UI に隠れないよう重要な文字は y 300〜1400。
4. 6.4MB 以下に圧縮 → Drive → 予約: YouTube short 翌日 **14:00**（タイトル末尾 #shorts、説明に出典・音声クレジット）、TikTok 翌日 **18:00**（キャプション＋ハッシュタグ、tiktokData.title）。
   最後の1〜2秒は「保存して友だちに教えてね」「フォローで毎日雑学」など登録・保存の一言を必ず入れる。
5. 完成報告に「バズショート: タイトル」を1行足し、動画も SendUserFile で送る。翌日以降、再生数を getAnalytics 系で見られたら バズショートログ に追記。

### B5. 記録と報告（C の後に実行）
- 報告の最後に「今日公開されたショートの関連動画に本編を設定してね（ショート名→本編名）」を一覧で入れる（Metricoolでは設定できないためユーザーの手作業）。
- ショートのネタ・冒頭は「身近なモノの値段・生活の変化」を1秒目に見せる型を優先（12/4 分析）。
1. CLAUDE.md の「投稿済みの話」表と「自動制作ログ」に、タイトル・型・公開日・uuid・Drive ID（本編/サムネ/ショート3/TikTok）を追記。
2. `git add -A pipeline CLAUDE.md && git commit` → `git push -u origin claude/stickman-video-director-setup-dqcujk`
3. 最後の返信（ユーザーのスマホに通知される）は日本語で短く:
   「明日の予約済み: ①タイトル 10:00 ②タイトル 16:00」（ショート・TikTokの件数は書かない。失敗時だけ書く）
   **続けて「明日の投稿スケジュール」の表を必ず付ける（ユーザー希望）**: getScheduledPosts で翌日の全予約を取得し、時間順に「時間 / YouTube / TikTok」の表（本編・ショート①②③・バズショート・TikTokパート）。予約と表がずれていたら直してから送る。
   サムネ2枚と本編2本（圧縮版 out/<slug>-up.mp4、約7MB）を SendUserFile で送る（ユーザー希望: 毎日完成動画を送る）。
失敗した工程があれば、何が予約できていないかをそのまま書く（成功したふりをしない）。

## D. アフィリエイト用リール（Instagram/Threads、もしもとは別。12/4からユーザー許可済み。**1日2本**＝テーマ違いで翌日分を2本）
### D1. 商品えらび（毎日、その日のベストを選ぶ）
- WebSearch で次の4つを見る（同じ日付のものを優先）:
  1. Amazon売れ筋の集計（例: matchinfo-rank.com の当日カテゴリ別ランキング）
  2. 楽天のデイリー/キーワードランキング（防寒・あったか・季節の悩みワード）
  3. TikTok Shop・SNSの話題（月次ランキング記事、日経トレンディ等）
  4. 季節・天気・行事（寒波、乾燥、クリスマス、年末大掃除、帰省、受験 など）
  5. **期間を絞らない累計の売れ数**（ユーザー指示 12/4）: 「累計販売〇万個」「長年ランキング1位」「ロングセラー」の記事・表示。直近の売れ筋と累計の両方で強い商品を最優先。
- 選ぶ基準: ①今まさに困っている悩みを1語で言える（寒さ/乾燥/大掃除…） ②1,000〜5,000円台で衝動買いしやすい ③絵で一目でわかる ④本当の数字が1つ言える（例: 電気毛布1時間1〜2円）
- 3商品で「〇〇消えすぎて逆に怖くなる神商品」型。3位→2位→1位、1位は数字のインパクト。
- ブランドが特定できないものは「商品ジャンル」で紹介し、リンクはAmazon検索リンク（tag=fpsgearlab-22）。誇大表現・効果の断定はしない。#PR 必須。
### D2. 量産判定を避けるルール（ユーザー指示 12/4）
- 1日2本・毎日で **同じ型を続けない**。次の5つの型を順番に回す（直前2本と被らせない）:
  1. ランキング型「〇〇消えすぎて逆に怖くなる神商品 挙げてく」
  2. 損得型「〇〇の人、これ知らずに冬をこすのは損です」
  3. NG→正解型「やりがちNG → こっちが正解」（ビフォーアフター）
  4. クイズ型「これ1時間いくらだと思う？」→答え→商品
  5. 比較型「AとB どっちが得？」→結論
- 毎回変える: 背景（夜景／雪の窓／部屋／キッチン など）、配色、冒頭のキャラのポーズ、ナレーションの声（つむぎ8・めたん2・ひまり14 を回す）、最後の呼びかけ（保存／どれ派？コメント／友だちに送って）。
- キャプションも毎回書き下ろす（定型文のコピペ禁止）。ハッシュタグは5〜8個で毎回入れ替える。#PR・アソシエイト文・「音声：VOICEVOX:話者名」だけは毎回必須。
- 同じ商品は2週間あけて再登場。
### D3. 制作
- `pipeline/affiliate/reel_kanso/`（1本目）・`reel_kanso2/`（2本目）を型にする（lines.txt / render.mjs の RANK / art.mjs に商品イラスト追加）→ `build.sh`。**いいところは各商品3つ**（RANK.good に短い3行、ナレーションも3つ言う。箱は1つずつ表示される）。
- 見た目: ぼかし夜景背景、赤い極太明朝＋金のDela、冒頭に驚くキャラ＋花火、最後「冬が終わる前に保存してね」。
### D4. 予約（getScheduledPosts で重複確認してから）
- Drive「YouTube投稿」へ上げて anyoneWithLink。Instagram REEL 12:00・20:00（キャプションに #PR＋アソシエイト文、リンクは「プロフのリンク（サイト https://kurashiraku-navi.site/today/）」へ誘導、firstComment でコメント誘導）。
- Threads 12:30・20:30: 動画＋短い本文、descendants の自己リプに3商品のリンク＋サイト記事URL（選び方・楽天リンク）＋#PR＋アソシエイト文（12/4に descendants で予約できることを確認）。
### D4.5 サイト更新（暮らしらくナビ WordPress, 12/4〜）
- `pipeline/affiliate/site/data/<公開日>.json` に2セット（slot, slug=YYYYMMDD-英字, title, lead, img, items[rank,name,kw,good=いいところ2〜3個のリスト,bad,tip]）を書き、アイキャッチはリール2.2秒目のフレーム（`ffmpeg -ss 2.2 -i reel.mp4 -frames:v 1 img/<名前>_frame.png`）＋ "eye"{frame,label,sub,color1,color2,items[rank,name短く]} を書けば publish.py が eyecatch.mjs で読みやすい1200x630を自動生成（ぼかし版は使わない）。
- `python3 pipeline/affiliate/site/publish.py data/<日付>.json` → リール1本＝記事1本（3商品）で2本公開し、`/today/`（プロフのリンク先）はリールごとのカード（タップでその場に3商品が開くアコーディオン）＋過去記事一覧に差し替え。認証はプロキシが自動付与（ユーザー kurasiraku、パスワードはコードに書かない）。同じslugなら上書き。
- Threads の自己リプにも記事URLを入れてよい。商品の事実（年・本数など）は調べて確かなものだけ書く。
### D5. 報告
- 夜の完成報告に「今日の商品3つ＋リンク」を添える（3件売れるまでユーザーが実物写真を撮る用）。
