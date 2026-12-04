import json, sys, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'; SPK = 11  # 玄野武宏
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'1.5センチ': 'いってんごセンチ', '直径4ミリ': 'ちょっけいよんミリ', '45センチ': 'よんじゅうごセンチ', '約1.6メートル': 'やくいってんろくメートル', '約176メートル': 'やくひゃくななじゅうろくメートル', '約8分20秒': 'やくはっぷんにじゅうびょう', '大玉': 'おおだま', '所': 'ところ', '直径': 'ちょっけい', '宇宙': 'うちゅう', '本物': 'ほんもの'}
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
