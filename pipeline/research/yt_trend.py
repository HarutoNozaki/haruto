# YouTubeで伸びている動画を調べる（ネタ探し用）
# usage: python3 pipeline/research/yt_trend.py "検索語" [件数] [--week|--month] [--short]
#   --week: 今週アップ / --month: 今月アップ / --short: 4分未満（ショート向け）
# 先に: pip install -q yt-dlp（作業環境ごとに1回）
import base64, json, subprocess, sys, urllib.parse
a = sys.argv[1:]; q = a[0]; n = next((int(x) for x in a[1:] if x.isdigit()), 20)
f = bytes([0x10, 0x01])  # type=video
if '--week' in a: f = bytes([0x08, 0x03]) + f
if '--month' in a: f = bytes([0x08, 0x04]) + f
if '--short' in a: f += bytes([0x18, 0x01])
sp = base64.b64encode(bytes([0x12, len(f)]) + f).decode()
url = 'https://www.youtube.com/results?search_query=' + urllib.parse.quote(q) + '&sp=' + urllib.parse.quote(sp)
out = subprocess.run(['yt-dlp', '--flat-playlist', '-j', '--playlist-end', str(n), url], capture_output=True, text=True).stdout
rows = [json.loads(l) for l in out.splitlines() if l.strip()]
rows.sort(key=lambda d: d.get('view_count') or 0, reverse=True)
for d in rows:
    print(f"{d.get('view_count') or 0:>11,} | {int(d.get('duration') or 0):>5}s | {d.get('channel')} | {d.get('title')} | https://youtu.be/{d.get('id')}")
