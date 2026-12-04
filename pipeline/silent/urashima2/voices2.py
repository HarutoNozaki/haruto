# 後半の反応の声 → audio2/v*.wav, audio2/voices.json （時刻は後半の絶対秒）
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
TARO, TURT, HIME, OLD, VIL = 39, 76, 16, 42, 13
V = [(0.9, TURT, 'えへへっ', 1.0, 0.03, 0.7), (1.6, TARO, 'えっ！？', 1.0, 0.03, 0.9), (2.2, TARO, 'わーい！', 1.0, 0.03, 0.8), (3.2, TARO, 'よっ！', 1.1, 0.03, 0.9),
     (9.8, TARO, 'わぁ…！', 0.8, 0.02, 0.9), (20.2, TARO, 'おおーっ！', 1.0, 0.03, 1.0), (28.1, HIME, 'うふふっ', 1.0, 0.0, 0.8), (29.9, TARO, 'えへへ', 1.0, 0, 0.8),
     (34.3, TARO, 'あはははっ！', 1.0, 0, 0.8), (38.2, TARO, 'もぐもぐ', 1.1, 0, 0.7), (43.9, TARO, 'はぁ…', 0.8, -0.03, 0.9), (53.2, TARO, 'あ…', 0.9, 0, 0.7),
     (62.2, TARO, 'あれ？', 1.0, 0.02, 1.0), (63.2, TARO, 'えっ…？', 0.9, 0, 0.9), (65.1, VIL, 'ん？', 1.0, -0.02, 0.8), (72.3, TARO, 'ぐすっ…', 0.9, 0, 0.8),
     (77.8, TARO, 'ごくり', 1.0, 0, 0.8), (80.3, TARO, 'うわぁっ！', 1.1, 0.03, 1.0), (82.4, TARO, 'げほっ、げほっ', 1.1, 0, 0.6), (87.4, OLD, 'ええーっ！？', 1.0, 0, 1.0), (91.8, OLD, 'はぁ…', 0.8, 0, 0.9)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio2/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'t': t, 'f': f'audio2/v{i}.wav', 'vol': vol})
json.dump(out, open('audio2/voices.json', 'w')); print(len(out))
