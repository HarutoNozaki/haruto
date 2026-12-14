# narr.py と同じ台本・間の取り方で、声だけ fal（MiniMax speech-02-hd）で作る → audio/n*.wav, audio/narr.json
# 1,809字で約0.18ドル（2026/12 時点 1,000字0.10ドル）。キーはプロキシが付与。usage: python3 narr_fal.py [行番号...]
import json, sys, urllib.error, wave, subprocess, urllib.request, concurrent.futures as cf
src = open('narr.py', encoding='utf-8').read(); exec(src[:src.index('SPD = ')])   # LINES, FIX, N/GOD/... を読む
VOICE = {N: ('eleven:Alice', 1.07, 0),   # 語りは ElevenLabs v3（12/14 ユーザー「アリスが読み間違いもなくていい」）。速さは atempo で
          GOD: ('Japanese_DominantMan', 1.0, -1), NOAH: ('Japanese_IntellectualSenior', 1.05, 0),
         WIFE: ('Japanese_DependableWoman', 1.08, 0), SEM: ('Japanese_LoyalKnight', 1.1, 0), MOB: ('Japanese_GenerousIzakayaOwner', 1.12, 0)}
ONLY = set(map(int, sys.argv[1:]))
def one(i):
    sc, gap, s, spk = LINES[i]; r = s
    for k in sorted(FIX, key=len, reverse=True): r = r.replace(k, FIX[k])
    v, sp, pi = VOICE[spk]
    if v.startswith('eleven:'): ep, body = 'fal-ai/elevenlabs/tts/eleven-v3', {"text": r, "voice": v[7:], "stability": 0.5}
    else: ep, body = 'fal-ai/minimax/speech-02-hd', {"text": r, "language_boost": "Japanese", "output_format": "url", "voice_setting": {"voice_id": v, "speed": sp, "pitch": pi}}
    req = urllib.request.Request('https://fal.run/' + ep, data=json.dumps(body).encode(), headers={'Content-Type': 'application/json', 'Authorization': 'Key proxy-injected'})
    url = json.loads(urllib.request.urlopen(req, timeout=180).read())['audio']['url']
    open(f'audio/f{i}.mp3', 'wb').write(urllib.request.urlopen(url, timeout=120).read())
    af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,adelay=40,apad=pad_dur=0.08' + (f',atempo={sp}' if v.startswith('eleven:') else '')
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'audio/f{i}.mp3', '-af', af, '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', f'audio/n{i}.wav'], check=True)
    return i
import os
def safe(i):
    try: return one(i)
    except urllib.error.HTTPError as e: print('NG', i, LINES[i][2], e.read()[:200].decode('utf-8', 'ignore')[:120]); return None
todo = [i for i in range(len(LINES)) if (not ONLY or i in ONLY) and (ONLY or not os.path.exists(f'audio/f{i}.mp3'))]
with cf.ThreadPoolExecutor(6) as ex: bad = [i for i, r in zip(todo, ex.map(safe, todo)) if r is None]
if bad: sys.exit(f'NG {bad}')
out = []; prev = {}
for i, (sc, gap, s, spk) in enumerate(LINES):
    w = wave.open(f'audio/n{i}.wav'); d = round(w.getnframes() / w.getframerate(), 2)
    off = gap if isinstance(gap, (int, float)) else prev[sc] + (0.7 if gap == P else 0.3); prev[sc] = off + d
    out.append({'scene': sc, 'off': round(off, 2), 'text': s, 'f': f'audio/n{i}.wav', 'dur': d, 'spk': spk})
json.dump(out, open('audio/narr.json', 'w'), ensure_ascii=False)
print('done', len(LINES), sum(len(x[2]) for x in LINES), 'chars', round(sum(x['dur'] for x in out), 1), 's')
