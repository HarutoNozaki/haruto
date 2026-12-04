import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'100万円': 'ひゃくまんえん', '44万6000円': 'よんじゅうよんまんろくせんえん', '2026年冬': 'にせんにじゅうろくねんふゆ', '2倍以上': 'にばいいじょう', '第5位': 'だいごい', '第4位': 'だいよんい', '第3位': 'だいさんい', '第2位': 'だいにい', '第1位': 'だいいちい',
       '8割前後': 'はちわりぜんご', '80万円': 'ハチジュウまんえん', '20万円': 'にじゅうまんえん', '社員1000人': 'しゃいんせんにん', '10億円': 'じゅうおくえん', '6月ごろ': 'ろくがつごろ', '10時': 'じゅうじ',
       '三菱UFJリサーチアンドコンサルティング': 'みつびしユーエフジェイリサーチアンドコンサルティング', '手取り': 'てどり', '明細': 'めいさい', '大混雑': 'だいこんざつ', '殺到': 'さっとう', '悲鳴': 'ひめい', '一斉': 'いっせい', '住民税': 'じゅうみんぜい', '所得税': 'しょとくぜい', '厚生年金': 'こうせいねんきん', '何に使う': 'なににつかう'}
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
