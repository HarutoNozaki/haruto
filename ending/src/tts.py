import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
L = ['最後まで見てくれて、ありがとう！', '面白かったら、チャンネル登録と、高評価、よろしくお願いします！', 'また次の動画で会いましょう！']
for i, t in enumerate(L, 1):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker=13&text={urllib.parse.quote(t)}', method='POST')).read())
    q['speedScale'] = 1.08
    req = urllib.request.Request(f'{B}/synthesis?speaker=13', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/o{i}.wav', 'wb').write(op.open(req).read()); print(i, t)
