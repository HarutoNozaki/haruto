# 反応の声（言葉ではない声だけ）
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
TARO, KID1, KID2, KID3, TURT = 39, 32, 7, 3, 76  # 玄野武宏喜び / 白上虎太郎わーい / ずんだもんツンツン / ずんだもん / ずんだもんなみだめ
V = [(4.5, TARO, 'ふんふふーん', 1.0, 0.04, 0.6), (8.8, KID2, 'へっへっへー', 1.0, 0.03, 0.8), (9.6, KID1, 'うりうりー', 1.1, 0.0, 0.7),
     (10.8, TURT, 'うぅ…ぐすっ', 0.85, 0, 1.0), (12.65, TARO, 'えっ！？', 1.0, 0.03, 1.0), (13.7, TARO, 'むっ！', 1.0, -0.02, 0.9),
     (15.35, KID1, 'うわっ！', 1.1, 0, 0.9), (15.5, KID3, 'ひゃっ！', 1.1, 0, 0.8), (16.6, TARO, 'ふふっ', 1.0, 0, 0.9), (17.05, KID1, 'わあっ！', 1.0, 0.02, 1.0), (17.2, KID3, 'わあっ！', 1.0, 0.02, 0.8),
     (18.4, KID3, 'えへへっ', 1.0, 0, 0.8), (19.2, KID1, 'あはははっ！', 1.0, 0, 0.8), (22.05, TURT, 'えへへ…', 0.9, 0, 1.0), (22.7, TARO, 'ふふっ', 1.0, 0, 0.9),
     (25.8, TARO, 'ふわぁ〜', 0.8, -0.02, 0.8), (27.3, TARO, 'うわっ！？', 1.1, 0.04, 1.0), (28.3, TURT, 'えへっ', 1.0, 0.04, 0.8), (28.95, TARO, 'おおーっ！', 1.0, 0.03, 1.0)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'t': t, 'f': f'audio/v{i}.wav', 'vol': vol})
    print(i, s, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']))
json.dump(out, open('audio/voices.json', 'w'))
