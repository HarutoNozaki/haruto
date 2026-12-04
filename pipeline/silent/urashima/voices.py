# 反応の声（言葉ではない声だけ）。VOICEVOX → audio/v*.wav と audio/voices.json
import json, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
TARO, OLD, KID1, KID2, HIME = 39, 42, 32, 3, 16  # 玄野武宏(喜び) / ちび式じい / 白上虎太郎(わーい) / ずんだもん / 九州そら
V = [(5.6, TARO, 'ふんふふーん', 1.0, 0.04, 0.7), (11.0, TARO, 'あっ！', 1.0, 0.03, 1), (16.2, KID1, 'あはは！', 1.0, 0, 0.9), (16.6, KID2, 'えへへっ', 1.0, 0, 0.8),
     (21.6, TARO, 'ふふっ', 1.0, 0, 0.9), (25.3, TARO, 'おおっ！', 1.0, 0, 1), (26.9, TARO, 'へへっ', 1.0, 0, 0.9), (28.9, TARO, 'わあ…！', 0.9, 0.02, 1),
     (34.3, TARO, 'おおー…', 0.85, 0, 1), (38.3, HIME, 'ふふっ', 1.0, 0, 0.9), (39.9, TARO, 'あはは！', 1.0, 0, 1), (44.0, TARO, 'あははは', 1.1, 0, 0.5),
     (48.0, TARO, 'はぁ…', 0.8, -0.03, 1), (49.6, HIME, 'ん…？', 0.9, 0, 0.9), (53.3, HIME, 'んーん', 1.0, 0, 0.9), (55.0, TARO, 'うん', 1.0, 0, 1),
     (57.4, TARO, 'えっ…？', 0.9, 0, 1), (58.6, TARO, 'ん…？', 0.9, 0, 0.9), (62.6, TARO, 'わっ！', 1.1, 0.03, 1), (67.6, OLD, 'ええっ！？', 1.0, 0, 1), (69.6, OLD, 'はぁ…', 0.75, -0.02, 1)]
out = []
for i, (t, sp, s, spd, pit, vol) in enumerate(V):
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={sp}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = spd; q['pitchScale'] = pit; q['intonationScale'] = 1.5; q['prePhonemeLength'] = 0.02; q['postPhonemeLength'] = 0.05
    req = urllib.request.Request(f'{B}/synthesis?speaker={sp}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/v{i}.wav', 'wb').write(op.open(req).read()); out.append({'t': t, 'f': f'audio/v{i}.wav', 'vol': vol})
    print(i, s, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']))
json.dump(out, open('audio/voices.json', 'w'))
