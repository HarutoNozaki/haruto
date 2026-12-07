import json, urllib.request, urllib.parse, sys
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'2年間':'にねんかん','2年後':'にねんご','10年後':'じゅうねんご','1年後':'いちねんご','1か月後':'いっかげつご','2年の間':'にねんのあいだ','4月1日': 'しがつついたち', '1日で': 'いちにちで', '2.7%': 'にてんななパーセント', '1%': 'いちパーセント', '8%': 'はちパーセント', '10%': 'じゅっパーセント', '9%': 'きゅうパーセント', '7%': 'ななパーセント', '2%': 'にパーセント', '6%': 'ろくパーセント', '3.85兆円': 'さんちょう、はっせんごひゃくおくえん', '26兆円': 'にじゅうろくちょうえん', '38兆円': 'さんじゅうはっちょうえん', '7万2千円': 'ななまんにせんえん', '3万1千円': 'さんまんいっせんえん', '2万3千円': 'にまんさんぜんえん', '23万円': 'にじゅうさんまんえん', '72万円': 'ななじゅうにまんえん', '505円': 'ごひゃくごえん', '550円': 'ごひゃくごじゅうえん', '540円': 'ごひゃくよんじゅうえん', '500円': 'ごひゃくえん', '45円': 'よんじゅうごえん', '10,800円': 'イチマンハッピャクエン', '10,100円': 'いちまんひゃくえん', '700円': 'ななひゃくえん', '6,000円': 'ろくせんえん', '1,900円': 'せんきゅうひゃくえん', '1万円': 'いちまんえん', '2万円': 'にまんえん', '3万円': 'さんまんえん', '2027年': 'にせんにじゅうななねん', '2029年': 'にせんにじゅうくねん', '2025年度': 'にせんにじゅうごねんど', '2014年': 'にせんじゅうよねん', '2019年': 'にせんじゅうくねん', '26歳': 'にじゅうろくさい', '1世帯': 'いっせたい', '1人': 'ひとり', '1回': 'いっかい', '1か月': 'いっかげつ', '2年': 'にねん', '10年': 'じゅうねん', '1年': 'いちねん', '総出': 'そうで', 'お惣菜': 'おそうざい', '店内': 'てんない', '缶づめ': 'かんづめ', '一番': 'いちばん', '約': 'やく', '食料品': 'しょくりょうひん', '人件費': 'じんけんひ', '税込み': 'ぜいこみ', '税抜き': 'ぜいぬき', '同士': 'どうし', '3月': 'さんがつ', '4月': 'しがつ', '2つ': 'ふたつ', '国のお財布': 'くにのおさいふ'}
KEYS = sorted(FIX, key=len, reverse=True)
ONLY = set(map(int, sys.argv[1:]))
for i, t in enumerate(lines, 1):
    if ONLY and i not in ONLY: continue
    sp, s = t.split('|', 1); sp = int(sp)
    for k in KEYS: s = s.replace(k, FIX[k])
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = 1.12 if sp == 3 else 1.05
    json.dump(q, open(f'audio/q{i}.json', 'w'), ensure_ascii=False)
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/l{i}.wav', 'wb').write(op.open(req).read())
    print(i, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras'])[:70], flush=True)
