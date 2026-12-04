# 反応の声 → audio/v*.wav, audio/voices.json（全体の絶対秒）
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
SUSA, JII, HIME, BABA, ORO = 13, 42, 14, 16, 13
V = [(15.7, SUSA, 'ふんっ！', 1.0, 0, 0.8), (24.8, SUSA, 'ん？', 1.0, 0, 0.9), (26.4, SUSA, 'おっ！', 1.0, 0.02, 0.9), (32.6, JII, 'うぅ…', 0.9, 0, 0.6), (33.6, HIME, 'ぐすっ', 1.0, 0, 0.6),
     (70.9, SUSA, 'よしっ', 1.0, 0, 0.8), (98.4, ORO, 'ひっく', 1.2, -0.12, 0.8), (99.4, ORO, 'ひっく！', 1.2, -0.08, 0.8), (100.4, ORO, 'ひっく', 1.2, -0.14, 0.7),
     (106.1, SUSA, 'やあっ！', 1.1, 0.03, 1.0), (107.6, SUSA, 'とりゃあっ！', 1.1, 0.03, 1.0), (110.4, SUSA, 'よしっ！', 1.0, 0.03, 1.0), (115.8, SUSA, 'ん？', 1.0, 0, 0.9), (122.0, SUSA, 'おおっ！', 1.0, 0.03, 1.0),
     (130.8, JII, 'ほっほっほ', 1.0, 0, 0.8), (131.6, BABA, 'うふふ', 1.0, 0, 0.6)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'t': t, 'f': f'audio/v{i}.wav', 'vol': vol})
json.dump(out, open('audio/voices.json', 'w')); print(len(out))
