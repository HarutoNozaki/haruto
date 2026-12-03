import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'119番': 'ひゃくじゅうきゅうばん', '10分の1': 'じゅうぶんのいち', '7時': 'しちじ', '第1位': 'だいいちい', '第2位': 'だいにい', '第3位': 'だいさんい', '第4位': 'だいよんい', '第5位': 'だいごい', '日本の': 'ニホンの', '栄えある': 'はえある', '3日': 'みっか', '1か月後': 'いっかげつご', '手元': 'てもと', '一斉': 'いっせい'}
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
