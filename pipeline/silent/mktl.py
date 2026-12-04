# 昔話アニメの narr.json + timing.json → mkshort/tiktok_split 用 audio/timeline.json
# usage: python3 mktl.py <episode_dir>
import json, re, sys, os
D = sys.argv[1]; N = json.load(open(f'{D}/audio/narr.json')); T = json.load(open(f'{D}/audio/timing.json')); ST = T['ST']
def chunks(s, M=22):
    parts = re.findall(r'[^、。！？]+[、。！？」]*', s) or [s]; out, cur = [], ''
    for p in parts:
        while len(p) > M: out += [cur] if cur else []; cur = ''; out.append(p[:M]); p = p[M:]
        if len(cur + p) > M and cur: out.append(cur); cur = ''
        cur += p
    return out + ([cur] if cur else [])
lines = []
for n in N:
    s = ST[n['scene']] + n['off']; e = s + n['dur']; ch = chunks(n['text']); tot = sum(map(len, ch)); caps = []; a = s
    for c in ch: b = a + n['dur'] * len(c) / tot; caps.append({'s': a, 'e': b, 'text': c}); a = b
    lines.append({'start': s, 'end': e, 'text': n['text'], 'caps': caps})
json.dump({'duration': ST[-1], 'lines': lines}, open(f'{D}/audio/timeline.json', 'w'), ensure_ascii=False)
for i, l in enumerate(lines, 1): print(i, round(l['start'], 1), l['text'][:40])
