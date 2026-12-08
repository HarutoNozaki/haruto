import json, urllib.request, urllib.parse, sys
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {"1989年": "せんきゅうひゃくはちじゅうきゅうねん", "1997年": "せんきゅうひゃくきゅうじゅうななねん", "2014年": "にせんじゅうよねん", "2019年": "にせんじゅうきゅうねん", "2050年": "にせんごじゅうねん", "2089年": "にせんはちじゅうきゅうねん", "3%": "さんパーセント", "5%": "ごパーセント", "8%": "はちパーセント", "10%": "じゅっパーセント", "17%": "じゅうななパーセント", "26%": "にじゅうろくパーセント", "30年": "さんじゅうねん", "500円": "ごひゃくえん", "550円": "ごひゃくごじゅうえん", "585円": "ごひゃくはちじゅうごえん", "630円": "ろっぴゃくさんじゅうえん", "本編": "ほんぺん", "7%": "ななパーセント"}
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
