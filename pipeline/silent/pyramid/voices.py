# 反応の声 → audio/v*.wav, audio/voices.json
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
A, Bm = 13, 11
V = [((0, 0.5), A, 'せーのっ！', 1.0, 0, 0.7), ((0, 3.0), Bm, 'よいしょー！', 1.0, 0, 0.6), ((6, 1.5), A, 'パン焼けたぞー', 1.1, 0, 0.6), ((11, 4.2), Bm, 'ほいっ', 1.0, 0, 0.6)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'sc': t[0], 'off': t[1], 'f': f'audio/v{i}.wav', 'vol': vol})
json.dump(out, open('audio/voices.json', 'w')); print(len(out))
