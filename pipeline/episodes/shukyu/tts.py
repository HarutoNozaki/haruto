import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'週休4日': 'しゅうきゅうよっか', '週休3日': 'しゅうきゅうみっか', '週4日': 'しゅうよっか', '3日': 'みっか', '約112日': 'やくひゃくじゅうににち', '200日': 'にひゃくにち', '1年': 'いちねん', '2019年': 'にせんじゅうきゅうねん', '2022年': 'にせんにじゅうにねん', '2025年': 'にせんにじゅうごねん', '日本マイクロソフト': 'にほんマイクロソフト', '1人あたり': 'ひとりあたり', '約4割': 'やくよんわり', '約6割': 'やくろくわり', '約2割': 'やくにわり', '61社': 'ろくじゅういっしゃ', '56社': 'ごじゅうろくしゃ', 'その1': 'そのいち', 'その2': 'そのに', 'その3': 'そのさん', '3点': 'さんてん', '3対3': 'さんたいさん', '30分': 'さんじっぷん', '1日の': 'いちにちの', '日本': 'にほん', '東京都': 'とうきょうと', '月曜': 'げつよう', '水曜': 'すいよう', '木曜': 'もくよう', '日曜': 'にちよう', '平日': 'へいじつ', '遊園地': 'ゆうえんち', '旅館': 'りょかん', '趣味': 'しゅみ', '紙は': 'かみわ'}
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
