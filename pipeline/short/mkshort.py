# Build a <=7.3MB vertical Short from a main video.  usage: python3 mkshort.py config.json
import json, subprocess, sys, os
C = json.load(open(sys.argv[1]))
for _k in ('src', 'timeline', 'work', 'out'): C[_k] = os.path.abspath(C[_k])
T = json.load(open(C['timeline'])); Ls = T['lines']; W = C['work']; os.makedirs(W, exist_ok=True)
segs = [(max(0, Ls[a - 1]['start'] - 0.35), min(T['duration'], Ls[b - 1]['end'] + 0.35)) for a, b in C['lines']]
IN = C.get('intro')   # [start, end]: 本編の冒頭（タイトル）を先頭に付ける（歴史チャンネル）。字幕なし
if IN: segs.insert(0, tuple(IN))
def ts(t): return f"{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}"
ev, off = [], 0
for si, (a, b) in enumerate(segs):
    for l in ([] if IN and si == 0 else Ls):
        for c in l['caps']:
            s, e = max(c['s'], a), min(c['e'], b)
            if e - s > 0.2: ev.append([s - a + off, e - a + off, c['text']])
    off += b - a
for i in range(len(ev) - 1): ev[i][1] = min(ev[i][1], ev[i + 1][0] - 0.01)
def wrap(t):
    if len(t) <= 13: return t
    m = len(t) / 2; cands = [i + 1 for i, ch in enumerate(t) if ch in '、。' and 3 < i + 1 < len(t) - 2]
    k = min(cands, key=lambda i: abs(i - m)) if cands and min(abs(i - m) for i in cands) < 5 else len(t) // 2
    return t[:k] + r'\N' + t[k:]
with open(f'{W}/caps.ass', 'w') as f:
    f.write("[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Cap,Zen Maru Gothic,64,&H00FFFFFF,&H00FFFFFF,&H002A2B2B,&H00000000,-1,0,0,0,100,100,0,0,1,9,0,5,40,40,0,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n")
    for s, e, t in ev: f.write(f"Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{{\\pos(540,1280)}}{wrap(t)}\n")
here = os.path.dirname(os.path.abspath(__file__))
subprocess.run(['node', f'{here}/bg2.mjs', f'{W}/bg.png', C['title1'], C['title2'], C.get('badge', 'もしも'), C.get('theme', 'moshimo'), C.get('sub', ''), C.get('sched', '毎日10時・16時に新作！'), C.get('name', '伝説・昔話のなぞ'), ','.join(C.get('pal', [])), C.get('tagline', '▶ 続きは本編で｜チャンネル登録してね')], check=True, cwd=here)
run = lambda *a: subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', *a], check=True)
HK = C.get('hook', C.get('outro', True))   # 1秒目の派手な表紙（ショートのみ。TikTokパートは outro:false で無し）
if HK:
    run('-ss', str(segs[1 if IN else 0][0] + C.get('hook_at', 0.6)), '-i', C['src'], '-frames:v', '1', '-vf', 'crop=1920:950:0:0', f'{W}/hookf.png')
    subprocess.run(['node', f'{here}/hook.mjs', f'{W}/hook.png', C.get('hook1', C['title1']), C.get('hook2', C['title2']), f'{W}/hookf.png', C.get('theme', 'nazo'), C.get('sub', ''), C.get('sched', '毎日10時・16時に新作！'), ','.join(C.get('pal', []))], check=True, cwd=here)
lst = []
for i, (a, b) in enumerate(segs):
    d = b - a; p = f'{W}/seg{i}.mkv'; lst.append(p)
    run('-ss', str(a), '-i', C['src'], '-t', str(d), '-vf', 'crop=1920:950:0:0,scale=1080:534', '-af', f'afade=t=in:d=0.05,afade=t=out:st={d-0.12}:d=0.12', '-r', '30', '-c:v', 'libx264', '-preset', 'fast', '-crf', '17', '-c:a', 'pcm_s16le', '-ar', '48000', '-ac', '2', p)
open(f'{W}/list.txt', 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in lst))
run('-f', 'concat', '-safe', '0', '-i', f'{W}/list.txt', '-c', 'copy', f'{W}/cat.mkv')
sc = C.get('scale', 1080)
OD = C.get('outro_dur', 4.3) if C.get('outro', True) else 0   # 最後に「続きは本編で＋チャンネル登録」カード（ショート用。TikTokパートは outro:false）
vb = min(2500, int((6.3e6 * 8 / (off + OD) - 130e3) / 1000))
HD = C.get('hook_dur', 1.1)
fc = f"[0:v][1:v]overlay=0:640:shortest=1,subtitles={W}/caps.ass:fontsdir={here}/../fonts[b];" + (f"[2:v]format=rgba[h];[b][h]overlay=x='if(lt(t,0.35),(random(0)-0.5)*44,0)':y='if(lt(t,0.35),(random(0)-0.5)*44,0)':enable='lt(t,{HD})':shortest=1[c];[c]" if HK else "[b]") + f"scale={sc}:-2:flags=lanczos,format=yuv420p[v]"
X = ['-r', '30', '-c:v', 'libx264', '-profile:v', 'high', '-preset', 'slow', '-b:v', f'{vb}k', '-c:a', 'aac', '-b:a', '128k', '-ar', '48000', '-ac', '2']
body = f'{W}/body.mp4' if OD else C['out']
for p in (1, 2):
    run('-threads', '2', '-loop', '1', '-framerate', '30', '-i', f'{W}/bg.png', '-i', f'{W}/cat.mkv', *(['-loop', '1', '-framerate', '30', '-i', f'{W}/hook.png'] if HK else []), '-filter_complex', fc, '-map', '[v]', '-map', '1:a', *X,
        '-pass', str(p), '-passlogfile', f'{W}/pass', *(['-f', 'null', '/dev/null'] if p == 1 else ['-movflags', '+faststart', body]))
if OD:  # カードを別に作って、同じ設定のままつなぐ
    subprocess.run(['node', f'{here}/outro_card.mjs', f'{W}/outro.png', C.get('outro_text', '続きは本編で！'), C.get('badge', 'もしも'), C.get('name', 'アニメ研究所'), C.get('sched', '毎日 10時・16時に新作！'), C.get('pitch1', ''), C.get('pitch2', '')], check=True, cwd=here)
    run('-loop', '1', '-framerate', '30', '-t', str(OD), '-i', f'{W}/outro.png', '-i', C.get('outro_voice', f'{here}/outro_voice.wav'), '-filter_complex', f'[0:v]scale={sc}:-2,format=yuv420p[v];[1:a]apad=whole_dur={OD}[a]',
        '-map', '[v]', '-map', '[a]', '-t', str(OD), *X, f'{W}/outro.mp4')
    open(f'{W}/l2.txt', 'w').write(f"file '{body}'\nfile '{W}/outro.mp4'\n")
    run('-f', 'concat', '-safe', '0', '-i', f'{W}/l2.txt', '-c', 'copy', '-movflags', '+faststart', C['out'])
for p in lst + [f'{W}/cat.mkv']: os.remove(p)
print(C['out'], round(off + OD, 1), 's', os.path.getsize(C['out']))
