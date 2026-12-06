# YouTubeで伸びている動画を調べる（ネタ探し用）
# usage: python3 pipeline/research/yt_trend.py "検索語" [件数] [--shorts]
# 先に: pip install -q yt-dlp（作業環境ごとに1回）
import json, subprocess, sys
q = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 and sys.argv[2].isdigit() else 20
if '--shorts' in sys.argv: q += ' #shorts'
out = subprocess.run(['yt-dlp', '--flat-playlist', '-j', f'ytsearch{n}:{q}'], capture_output=True, text=True).stdout
rows = [json.loads(l) for l in out.splitlines() if l.strip()]
rows.sort(key=lambda d: d.get('view_count') or 0, reverse=True)
for d in rows:
    print(f"{d.get('view_count') or 0:>11,} | {(d.get('duration') or 0):>5}s | {d.get('channel')} | {d.get('title')} | {d.get('url')}")
