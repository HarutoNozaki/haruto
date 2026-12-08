import json, urllib.request, urllib.parse, sys
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {"500円": "ごひゃくえん", "365日": "さんびゃくろくじゅうごにち", "18万2500円": "じゅうはちまんにせんごひゃくえん", "10年": "じゅうねん", "182万円": "ひゃくはちじゅうにまんえん", "1杯": "いっぱい", "1年": "いちねん", "1日": "いちにち", "本編": "ほんぺん", "100円": "ひゃくえん", "3万6500円": "さんまんろくせんごひゃくえん"}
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
