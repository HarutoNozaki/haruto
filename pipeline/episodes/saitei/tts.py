import json, urllib.request, urllib.parse, sys
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'1,177円':'せんひゃくななじゅうななえん','1,280円':'せんにひゃくはちじゅうえん','1,085円':'センハチジュウゴエン','2000円':'にせんえん','32万円':'さんじゅうにまんえん','13万円':'じゅうさんまんえん','18万8千円':'じゅうはちまんはっせんえん','1.7倍':'いってんななばい','1.8倍':'イッテンハチバイ','26歳':'にじゅうろくさい','8時間':'はちじかん','月に20日':'つきにはつか','8万円':'はちまんえん','3万円':'さんまんえん','40時間':'よんじゅうじかん','5時間':'ごじかん','月8日':'つきようか','800円':'はっぴゃくえん','100円':'ひゃくえん','130万円':'ひゃくさんじゅうまんえん','650時間':'ろっぴゃくごじゅうじかん','15ドル':'じゅうごドル','16.4%':'じゅうろくてんよんパーセント','2018年':'にせんじゅうはちねん','10年後':'じゅうねんご','1年後':'いちねんご','1か月後':'いっかげつご','2006年度':'にせんろくねんど','673円':'ろっぴゃくななじゅうさんえん','20年前':'にじゅうねんまえ','1か月で':'いっかげつで','1日':'いちにち','1杯':'いっぱい','週5日':'しゅういつか','週3日':'しゅうみっか','5人':'ごにん','1人1時間':'ひとりいちじかん','1時間':'いちじかん','1年':'いちねん','東京都':'とうきょうと','宮崎県':'みやざきけん','扶養':'ふよう','厚生年金':'こうせいねんきん','所得税':'しょとくぜい','住民税':'じゅうみんぜい','業務改善助成金':'ぎょうむかいぜんじょせいきん','一律':'いちりつ','人件費':'じんけんひ','お小づかい':'おこづかい','俺':'おれ','私たち':'わたしたち','空いた':'あいた','接客':'せっきゃく','直す':'なおす','一番':'いちばん','全国':'ぜんこく','約':'やく','今の':'いまの','10年':'じゅうねん'}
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
