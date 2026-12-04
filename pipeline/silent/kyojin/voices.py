# 反応の声 → audio/v*.wav, audio/voices.json
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
NARR = json.load(open('audio/narr.json')); off = lambda sc, k: [n['off'] for n in NARR if n['scene'] == sc][k]
GI, VIL, VIL2, CYC, SCI, MAN = 13, 39, 14, 13, 42, 39
V = [((0, 0.7), VIL, 'うわあっ！', 1.1, 0.05, 0.7), ((0, 1.6), VIL2, 'きゃあっ！', 1.1, 0.05, 0.6), ((2, 2.6), GI, 'よいしょっ', 1.0, -0.05, 0.8),
     ((4, off(4, 1) + 1.0), GI, 'もぐもぐ', 1.0, -0.05, 0.7), ((6, 1.0), CYC, 'ガハハハ！', 1.0, -0.1, 0.8), ((9, 3.2), SCI, 'おおっ！？', 1.0, 0, 0.9),
     ((12, 0.8), MAN, 'すげえ！', 1.1, 0.03, 0.7), ((12, off(12, 1) + 0.6), VIL2, 'ええっ！？', 1.0, 0.05, 0.8), ((15, 5.7), GI, 'いたたたっ！', 1.0, -0.05, 1.0)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'sc': t[0], 'off': t[1], 'f': f'audio/v{i}.wav', 'vol': vol})
json.dump(out, open('audio/voices.json', 'w')); print(len(out))
