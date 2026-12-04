# ナレーション（VOICEVOX No.7 読み聞かせ）→ audio/n*.wav, audio/narr.json
import json, wave, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'; SPK = 31
LINES = [  # (scene index, offset in scene, text)
  (0, 0.7, 'むかしむかし、ある海辺の村に、浦島太郎という若い漁師がいました。'),
  (1, 0.3, 'ある日、太郎が釣りから帰ってくると…'),
  (2, 0.2, '浜辺で子どもたちが、一匹のカメをいじめていました。'),
  (3, 0.2, '太郎は、釣った魚を子どもたちにあげて、カメを助けてやりました。'),
  (4, 0.2, 'カメはうれしそうに、海へ帰っていきました。'),
  (5, 0.3, '次の日。太郎が釣りをしていると、あのカメが現れて、ぺこりと頭を下げたのです。'),
]
FIX = {'浦島太郎': 'うらしまたろう', '海辺': 'うみべ', '一匹': 'いっぴき', '太郎': 'たろう', '次の日': 'つぎのひ', '浜辺': 'はまべ', '現れて': 'あらわれて'}
out = []
for i, (sc, off, s) in enumerate(LINES):
    r = s
    for k, v in FIX.items(): r = r.replace(k, v)
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={SPK}&text={urllib.parse.quote(r)}', method='POST')).read())
    q['speedScale'] = 1.12; q['intonationScale'] = 1.2; q['postPhonemeLength'] = 0.1
    req = urllib.request.Request(f'{B}/synthesis?speaker={SPK}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/n{i}.wav', 'wb').write(op.open(req).read())
    w = wave.open(f'audio/n{i}.wav'); d = w.getnframes() / w.getframerate()
    out.append({'scene': sc, 'off': off, 'text': s, 'f': f'audio/n{i}.wav', 'dur': round(d, 2)})
    print(i, round(d, 2), ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']))
json.dump(out, open('audio/narr.json', 'w'), ensure_ascii=False)
