# 反応の声 → audio/v*.wav, audio/voices.json
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
NARR = json.load(open('audio/narr.json')); off = lambda sc, k: [n['off'] for n in NARR if n['scene'] == sc][k]
NJ, LD, FM = 13, 42, 39
V = [((2, 3.0), LD, 'さんせいじゃ！', 1.1, 0, 0.5), ((2, 3.6), NJ, 'はんたいだ！', 1.1, 0, 0.5), ((3, off(3, 2) + 1.0), FM, 'すごーい！', 1.1, 0, 0.45)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.6; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'sc': t[0], 'off': t[1], 'f': f'audio/v{i}.wav', 'vol': vol})
json.dump(out, open('audio/voices.json', 'w')); print(len(out))
