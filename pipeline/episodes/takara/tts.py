import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'7億円': 'ななおくえん', '2000万分の1': 'にせんまんぶんのいち', '26歳': 'にじゅうろくさい', '20万円': 'にじゅうまんえん', '一睡': 'いっすい', '1等': 'いっとう', '当せん': 'とうせん', '110万円': 'ひゃくじゅうまんえん', '1億円': 'いちおくえん', '3億円': 'さんおくえん', '5000万円': 'ごせんまんえん', '贈与税': 'ぞうよぜい', '1週間後': 'いっしゅうかんご', '3か月後': 'さんかげつご', '1か月後': 'いっかげつご', '1年後': 'いちねんご', '1年間': 'いちねんかん', '1年に': 'いちねんに', '8つ': 'やっつ', '1人': 'ひとり', '2台': 'にだい', '一冊': 'いっさつ', '12月31日': 'じゅうにがつさんじゅういちにち', '何に使う': 'なににつかう', '半年後': 'はんとしご', '高級車': 'こうきゅうしゃ', 'いい方にも': 'いいほうにも'}
import sys
ONLY = set(map(int, sys.argv[1:]))
for i, t in enumerate(lines, 1):
    if ONLY and i not in ONLY: continue
    s = t
    for k, v in FIX.items(): s = s.replace(k, v)
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker=13&text={urllib.parse.quote(s)}', method='POST')).read())
    json.dump(q, open(f'audio/q{i}.json', 'w'), ensure_ascii=False)
    req = urllib.request.Request(f'{B}/synthesis?speaker=13', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/l{i}.wav', 'wb').write(op.open(req).read())
    print(i, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']), flush=True)
