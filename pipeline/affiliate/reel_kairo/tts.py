import json, sys, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'; SPK = 14
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
FIX = {'A、': 'エー、', 'B、': 'ビー、', '1個30円': 'いっこさんじゅうえん', '900円': 'きゅうひゃくえん', '2000円から4000円': 'にせんえんからよんせんえん', '1か月': 'いっかげつ', '3か月': 'さんかげつ', '元がとれる': 'もとがとれる', '充電式': 'じゅうでんしき', '足先': 'あしさき', 'くつ下用': 'くつしたよう', 'どっち派': 'どっちは', '12時間': 'じゅうにじかん', '貼る': 'はる', '足元': 'あしもと', '超ロングセラー': 'ちょうロングセラー', '手荒れ': 'てあれ', '時短': 'じたん', '大容量': 'だいようりょう', '1つ': 'ひとつ', '第3位': 'だいさんい', '第2位': 'だいにい', '第1位': 'だいいちい', '卓上': 'たくじょう', '白色': 'はくしょく', '枕元': 'まくらもと', '一つ': 'ひとつ', 'プロフ': 'プロフ', '最強': 'さいきょう', '大洋製薬': 'たいようせいやく', '大容量': 'だいようりょう', 'USB': 'ユーエスビー', '小ささ': 'ちいささ', '逆に': 'ぎゃくに', '神商品': 'かみしょうひん', '裏起毛': 'うらきもう', '1枚': 'いちまい', '1時間': 'いちじかん', '1〜2円': 'いちからにえん', '防寒': 'ぼうかん', '神コスメ': 'かみコスメ', '1957年': 'せんきゅうひゃくごじゅうななねん', '1911年': 'せんきゅうひゃくじゅういちねん', '2300万本': 'にせんさんびゃくまんぼん', '青い缶': 'あおいかん', '塗って': 'ぬって', '重め': 'おもめ', '乾燥肌': 'かんそうはだ', '冬をこす': 'ふゆをこす', '損です': 'そんです', '結露': 'けつろ', '吸水': 'きゅうすい', '断熱': 'だんねつ', '1分': 'いっぷん', '貼りっぱなし': 'ハリッパナシ', '貼って': 'ハッテ', '冬の朝': 'ふゆのあさ'}
ONLY = set(map(int, sys.argv[1:]))
for i, t in enumerate(lines, 1):
    if ONLY and i not in ONLY: continue
    s = t
    for k, v in FIX.items(): s = s.replace(k, v)
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={SPK}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = 1.32; q['intonationScale'] = 1.25
    json.dump(q, open(f'audio/q{i}.json', 'w'), ensure_ascii=False)
    req = urllib.request.Request(f'{B}/synthesis?speaker={SPK}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/l{i}.wav', 'wb').write(op.open(req).read())
    print(i, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']), flush=True)
