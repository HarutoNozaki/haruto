import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'声が出そう': 'こえがでそう', '年末ジャンボ': 'ねんまつジャンボ', '7億円': 'ななおくえん', '10億円': 'じゅうおくえん', '1枚300円': 'いちまいさんびゃくえん', '1等': 'いっとう', '前後賞': 'ぜんごしょう',
       '12月25日': 'じゅうにがつにじゅうごにち', '12月31日': 'じゅうにがつさんじゅういちにち', '大みそか': 'おおみそか', '2000万分の1': 'にせんまんぶんのいち',
       '32歳': 'さんじゅうにさい', '1月1日': 'いちがつついたち', '1月8日': 'いちがつようか', '1週間後': 'いっしゅうかんご', '1週間': 'いっしゅうかん', '1か月後': 'いっかげつご',
       '1年後': 'いちねんご', '1年以内': 'いちねんいない', '1年に110万円': 'いちねんにひゃくじゅうまんえん', '1年': 'いちねん', '本支店': 'ほんしてん', '当せん金': 'とうせんきん', '当せん者': 'とうせんしゃ',
       'その1': 'そのいち', 'その2': 'そのに', '2つ': 'ふたつ', '16時': 'じゅうろくじ', '100万円': 'ひゃくまんえん', '贈与税': 'ぞうよぜい', '非課税': 'ひかぜい', '時効': 'じこう', '一切': 'いっさい', '本人確認': 'ほんにんかくにん', '翌日': 'よくじつ', '当日': 'とうじつ', '抽選': 'ちゅうせん', 'ばく大': 'ばくだい', '税理士': 'ぜいりし'}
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
