# 歴史: audio/narr.json + audio/timing.json から mkshort 用の audio/timeline.json を作る
import json, sys, re
d = sys.argv[1]
N = json.load(open(f'{d}/audio/narr.json')); T = json.load(open(f'{d}/audio/timing.json'))
ST = T['ST']; lines = []
for x in N:
    s = ST[x['scene']] + x['off']; e = s + x['dur']
    parts = [p for p in re.findall(r'[^、。！？]*[、。！？]?', x['text']) if p]
    tot = sum(len(p) for p in parts) or 1; caps = []; c = s
    for p in parts:
        w = x['dur'] * len(p) / tot; caps.append({'s': c, 'e': c + w, 'text': p}); c += w
    lines.append({'start': s, 'end': e, 'text': x['text'], 'caps': caps})
json.dump({'duration': T['ND'] if not isinstance(T['ND'], list) else ST[-1], 'lines': lines}, open(f'{d}/audio/timeline.json', 'w'), ensure_ascii=False)
print(d, len(lines))
