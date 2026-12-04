# 浦島太郎 後半ナレーション（No.7 読み聞かせ=31, 乙姫=九州そら16）→ audio2/n*.wav, audio2/narr.json
import json, wave, os, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({})); B = 'http://127.0.0.1:50021'
os.makedirs('audio2', exist_ok=True)
N, HIME = 31, 16
LINES = [  # (scene, offset, text, speaker)
  (0, 0.4, 'カメは、助けてもらったお礼にと、太郎を竜宮城へ連れていくことにしました。', N),
  (1, 0.4, '太郎はカメの背中に乗って、深い海の底へ。', N),
  (1, 4.9, '色とりどりの魚たちが、そばを泳いでいきます。', N),
  (2, 0.8, 'やがて見えてきたのは、きらきらと光る、竜宮城でした。', N),
  (3, 0.4, '竜宮城では、美しい乙姫さまが、太郎をあたたかく迎えてくれました。', N),
  (4, 0.3, 'ごちそうを食べ、タイやヒラメの踊りを見て、夢のように楽しい毎日。', N),
  (5, 0.4, '三年がたったころ。太郎はふと、村のことを思い出しました。', N),
  (6, 0.3, '帰りたいと言う太郎に、乙姫さまは、玉手箱をわたしました。', N),
  (6, 6.6, '決して、開けてはいけませんよ。', HIME),
  (7, 0.6, 'ところが、浜に帰ってみると、村はすっかり変わっていて、知っている人はだれもいません。', N),
  (8, 0.4, '地上では、なんと三百年もの時が、たっていたのです。', N),
  (9, 0.3, 'さびしくなった太郎は、玉手箱を開けてしまいました。', N),
  (9, 6.0, 'すると、白いけむりがもくもくと立ちのぼり、太郎は、白いひげのおじいさんになってしまいました。', N),
  (10, 0.6, 'おしまい。', N),
]
FIX = {'太郎': 'たろう', '竜宮城': 'りゅうぐうじょう', '乙姫': 'おとひめ', '背中': 'せなか', '海の底': 'うみのそこ', '色とりどり': 'いろとりどり', '踊り': 'おどり',
       '三年': 'さんねん', '玉手箱': 'たまてばこ', '決して': 'けっして', '開けて': 'あけて', '三百年': 'さんびゃくねん', '地上': 'ちじょう', '浜': 'はま', '時': 'とき', '迎えて': 'むかえて'}
out = []
for i, (sc, off, s, spk) in enumerate(LINES):
    r = s
    for k, v in FIX.items(): r = r.replace(k, v)
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={spk}&text={urllib.parse.quote(r)}', method='POST')).read())
    q['speedScale'] = 1.12 if spk == N else 0.95; q['intonationScale'] = 1.2; q['postPhonemeLength'] = 0.1
    req = urllib.request.Request(f'{B}/synthesis?speaker={spk}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio2/n{i}.wav', 'wb').write(op.open(req).read())
    w = wave.open(f'audio2/n{i}.wav'); d = w.getnframes() / w.getframerate()
    out.append({'scene': sc, 'off': off, 'text': s if spk == N else f'「{s}」', 'f': f'audio2/n{i}.wav', 'dur': round(d, 2)})
    print(i, sc, round(d, 2), ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']))
json.dump(out, open('audio2/narr.json', 'w'), ensure_ascii=False)
