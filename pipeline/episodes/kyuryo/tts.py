import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
for i, t in enumerate(lines, 1):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker=13&text={urllib.parse.quote(t)}', method='POST')).read())
    json.dump(q, open(f'audio/q{i}.json', 'w'), ensure_ascii=False)
    req = urllib.request.Request(f'{B}/synthesis?speaker=13', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/l{i}.wav', 'wb').write(op.open(req).read())
    print(i, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']), flush=True)
