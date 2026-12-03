# 本編を約65秒ずつのTikTokパートに自動で分け、mkshort用のconfigを書き出す。
# usage: python3 tiktok_split.py <timeline.json> <main.mp4(エンディング無し)> <outdir> "<タイトル1>" [target=65]
# ルール: 1パート62〜70秒（セリフの切れ目で区切る、65秒に一番近い所）。
#         最後の余りが20秒以上なら独立パート、20秒未満なら直前のパートにくっつける。
import json, sys, os
tl, src, outdir, title1 = sys.argv[1:5]; target = float(sys.argv[5]) if len(sys.argv) > 5 else 65.0
L = json.load(open(tl))['lines']; n = len(L)
dur = lambda a, b: L[b - 1]['end'] - L[a - 1]['start'] + 0.7   # mkshortは前後0.35秒足す
total = dur(1, n); np_ = max(1, int(total // 62))
if total - np_ * 65 < 20: target = total / np_       # 余りが小さい → 全パート均等(62秒以上)に
parts, a = [], 1
while a <= n:
    if dur(a, n) <= max(70, target + 5): parts.append((a, n)); break
    cands = [b for b in range(a, n) if dur(a, b) >= 60]
    if not cands: parts.append((a, n)); break
    ok = [b for b in cands if 62 <= dur(a, b) <= max(70, target + 5)]
    b = min(ok or cands[:1], key=lambda b: abs(dur(a, b) - target))
    parts.append((a, b)); a = b + 1
# 余りが20秒未満なら前にくっつける
if len(parts) > 1 and dur(*parts[-1]) < 20:
    parts[-2:] = [(parts[-2][0], parts[-1][1])]
os.makedirs(outdir, exist_ok=True); N = len(parts); res = []
for i, (a, b) in enumerate(parts, 1):
    cfg = {"src": src, "timeline": tl, "work": f"{outdir}/w{i}", "out": f"{outdir}/part{i}.mp4",
           "lines": [[a, b]], "title1": title1, "title2": f"Part{i}/{N}", "scale": 720, "outro": False}
    p = f"{outdir}/part{i}.json"; json.dump(cfg, open(p, 'w'), ensure_ascii=False)
    res.append((p, a, b, round(dur(a, b), 1)))
for r in res: print(*r)
