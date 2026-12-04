# 反応の声 → audio/v*.wav, audio/voices.json（全体の絶対秒）
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
SUSA, JII, HIME, BABA, ORO = 13, 42, 14, 16, 13
V = [((1, 3.2), SUSA, 'ふんっ！', 1.0, 0, 0.8), ((2, 2.0), SUSA, 'ん？', 1.0, 0, 0.9), ((2, 3.6), SUSA, 'おっ！', 1.0, 0.02, 0.9), ((3, 0.5), JII, 'うぅ…', 0.9, 0, 0.6), ((3, 1.5), HIME, 'ぐすっ', 1.0, 0, 0.6),
     ((6, 5.7), SUSA, 'よしっ', 1.0, 0, 0.8), ((9, 5.6), ORO, 'ひっく', 1.2, -0.12, 0.8), ((9, 6.6), ORO, 'ひっく！', 1.2, -0.08, 0.8), ((9, 7.6), ORO, 'ひっく', 1.2, -0.14, 0.7),
     ((10, 1.3), SUSA, 'やあっ！', 1.1, 0.03, 1.0), ((10, 2.8), SUSA, 'とりゃあっ！', 1.1, 0.03, 1.0), ((10, 5.6), SUSA, 'よしっ！', 1.0, 0.03, 1.0), ((11, 2.5), SUSA, 'ん？', 1.0, 0, 0.9), ((11, 8.7), SUSA, 'おおっ！', 1.0, 0.03, 1.0),
     ((12, 4.2), SUSA, 'はあっ！', 1.1, 0.04, 0.8), ((13, 0.3), JII, 'ほっほっほ', 1.0, 0, 0.6)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'sc': t[0], 'off': t[1], 'f': f'audio/v{i}.wav', 'vol': vol})
json.dump(out, open('audio/voices.json', 'w')); print(len(out))
