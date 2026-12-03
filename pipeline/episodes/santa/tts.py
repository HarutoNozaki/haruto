import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
# 長い語から順に置換（例: 約9000軒 を 9000軒 より先に）
FIX = {'15歳未満': 'じゅうごさいみまん', '200億人': 'にひゃくおくにん', '約20億人': 'やくにじゅうおくにん', '20億人': 'にじゅうおくにん', '2億人': 'におくにん',
       '4人に1人': 'よにんにひとり', '約1366万人': 'やくせんさんびゃくろくじゅうろくまんにん', '日本': 'にほん', '1つの家': 'ひとつのいえ', '2人': 'ふたり',
       '約10億軒': 'やくじゅうおくけん', '第1問': 'だいいちもん', '第2問': 'だいにもん', '第3問': 'だいさんもん', '第4問': 'だいよんもん',
       '1晩の10時間': 'ひとばんのじゅうじかん', '24時間': 'にじゅうよじかん', '約31時間': 'やくさんじゅういちじかん', '1秒9000軒': 'いちびょうきゅうせんけん',
       '1秒で何軒': 'いちびょうでなんげん', '1秒に': 'いちびょうに', '約9000軒': 'やくきゅうせんけん', '9000軒': 'きゅうせんけん', '900軒': 'きゅうひゃっけん', '9軒': 'きゅうけん',
       '1万分の1秒': 'いちまんぶんのいちびょう', '1軒': 'いっけん', '1つ1キロ': 'ひとつイチキロ', '何トン': 'なんトン', '約200万トン': 'やくにひゃくまんトン',
       '200万トン': 'にひゃくまんトン', '2万トン': 'にまんトン', '2億トン': 'におくトン', '約10隻': 'やくじゅっせき', '9頭': 'きゅうとう',
       '1955年': 'せんきゅうひゃくごじゅうごねん', '一晩': 'ひとばん', '煙突': 'えんとつ', '司令部': 'しれいぶ', '現在地': 'げんざいち', '何人': 'なんにん', '何時間': 'なんじかん',
       '正解は、B': 'せいかいは、ビー', '正解は、C': 'せいかいは、しい', 'A、': 'エー、', 'B、': 'ビー、', 'C、': 'しい、'}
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
