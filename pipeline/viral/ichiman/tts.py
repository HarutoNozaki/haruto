import json, sys, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'; SPK = 3  # ずんだもん
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'1万円札': 'いちまんえんさつ', '1枚': 'いちまい', '約20円': 'やくにじゅうえん', '500分の1': 'ごひゃくぶんのいち', '4〜5年': 'よねんからごねん', '千円札': 'せんえんさつ', '1〜2年': 'いちねんからにねん', '3分の2': 'さんぶんのに', '1万円': 'いちまんえん', '5分の2': 'ごぶんのに', '5000円': 'ごせんえん', '3つ': 'みっつ'}
ONLY = set(map(int, sys.argv[1:]))
for i, t in enumerate(lines, 1):
    if ONLY and i not in ONLY: continue
    s = t
    for k, v in FIX.items(): s = s.replace(k, v)
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={SPK}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = 1.18; q['intonationScale'] = 1.45; q['pitchScale'] = 0.03
    json.dump(q, open(f'audio/q{i}.json', 'w'), ensure_ascii=False)
    req = urllib.request.Request(f'{B}/synthesis?speaker={SPK}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/l{i}.wav', 'wb').write(op.open(req).read())
    print(i, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']), flush=True)
