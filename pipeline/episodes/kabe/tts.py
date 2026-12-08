import json, urllib.request, urllib.parse, sys
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'料の分': 'りょうのぶん', 'その分': 'そのぶん', '12月': 'じゅうにがつ', '3人目': 'さんにんめ', '103万円': 'ひゃくさんまんえん', '106万円': 'ひゃくろくまんえん', '130万円': 'ひゃくさんじゅうまんえん', '160万円': 'ひゃくろくじゅうまんえん', '170万円': 'ひゃくななじゅうまんえん', '129万円': 'ひゃくにじゅうきゅうまんえん', '131万円': 'ひゃくさんじゅういちまんえん', '480万円': 'よんひゃくはちじゅうまんえん', '480万1円': 'よんひゃくはちじゅうまんいちえん', '10万円': 'じゅうまんえん', '20万円': 'にじゅうまんえん', '8万円': 'はちまんえん', '2025年': 'にせんにじゅうごねん', '2026年': 'にせんにじゅうろくねん', '10月': 'じゅうがつ', '2029年度': 'にせんにじゅうきゅうねんど', '20時間': 'にじゅうじかん', '30時間': 'さんじゅうじかん', '1人': 'ひとり', '約6割': 'やくろくわり', '10日': 'とおか', '一か月後': 'いっかげつご', '半年後': 'はんとしご', '一年後': 'いちねんご', '十年後': 'じゅうねんご', '税制改正': 'ぜいせいかいせい', '厚生労働省': 'こうせいろうどうしょう', '厚生年金': 'こうせいねんきん', '国民年金': 'こくみんねんきん', '扶養': 'ふよう', '働き控え': 'はたらきびかえ', '手取り': 'てどり', '年末年始': 'ねんまつねんし', '所得税': 'しょとくぜい', '家族手当': 'かぞくてあて', '未満': 'みまん', '本題': 'ほんだい', '落とし穴': 'おとしあな', '二つ': 'ふたつ', '四つ': 'よっつ', '一つ目': 'ひとつめ', '二つ目': 'ふたつめ', '三つ目': 'みっつめ', '四つ目': 'よっつめ', 'もうけ': 'もうけ', '一気に': 'いっきに'}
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
