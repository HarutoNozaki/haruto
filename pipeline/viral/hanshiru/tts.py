# 2人のコント: ミサキ=四国めたん(ささやき36→ノーマル2→ツンツン6) / タケル=玄野武宏(11)
import json, sys, urllib.request, urllib.parse
op = urllib.request.build_opener(urllib.request.ProxyHandler({}))
B = 'http://127.0.0.1:50021'
SPK = [36, 11, 2, 11, 2, 6]
FIX = {'5分': 'ごふん', '30分': 'さんじゅっぷん', '貼られた': 'はられた', '今だ': 'いまだ'}
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
for i, t in enumerate(lines, 1):
    s = t
    for k, v in FIX.items(): s = s.replace(k, v)
    if s.startswith('……'): s = 'え。'
    spk = SPK[i - 1]
    q = json.loads(op.open(urllib.request.Request(f'{B}/audio_query?speaker={spk}&text={urllib.parse.quote(s)}', method='POST')).read())
    q['speedScale'] = 1.2; q['intonationScale'] = 1.5; q['pitchScale'] = 0.02 if spk in (2, 6, 36) else 0.0
    if i == 1: q['speedScale'] = 1.0
    if i == 5: q['speedScale'] = 0.8; q['prePhonemeLength'] = 0.5
    json.dump(q, open(f'audio/q{i}.json', 'w'), ensure_ascii=False)
    req = urllib.request.Request(f'{B}/synthesis?speaker={spk}', data=json.dumps(q).encode(), headers={'Content-Type': 'application/json'}, method='POST')
    open(f'audio/l{i}.wav', 'wb').write(op.open(req).read())
    print(i, spk, ''.join(m['text'] for ap in q['accent_phrases'] for m in ap['moras']), flush=True)
