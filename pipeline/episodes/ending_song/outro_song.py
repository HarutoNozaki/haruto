# Funny ending jingle: ずんだもん sings (VOICEVOX sing) + synthesized backing + たける spoken punchline.
# Writes audio/song.wav (48k), audio/timeline.json, audio/tl_dump.json.
import json, wave, io, urllib.request, urllib.parse, numpy as np
H = 'http://127.0.0.1:50021'; BPM = 180; E = 60 / BPM / 2  # eighth note sec
def post(path, body=None, raw=False):
    req = urllib.request.Request(H + path, data=json.dumps(body).encode() if body is not None else b'', headers={'Content-Type': 'application/json'}, method='POST')
    r = urllib.request.urlopen(req).read(); return r if raw else json.loads(r)
R = None
# (lyric, midi, eighths); None lyric = rest. Phrases = caption lines.
P = [('チャンネルとうろく よろしくなのだ～', [('チャ',72,1),('ン',72,1),('ネ',72,1),('ル',69,1),('ト',72,1),('ウ',72,1),('ロ',74,1),('ク',72,1), ('ヨ',74,1),('ロ',74,1),('シ',74,1),('ク',72,1),('ナ',71,1),('ノ',71,1),('ダ',72,3)])]
CH = {'C':[48,60,64,67],'G':[43,59,62,67],'Am':[45,60,64,69],'F':[41,60,65,69],'G7':[43,59,62,65]}
# chords per half bar (4 eighths)
CHORDS = ['F','F','G','G','C'] # ['C','C','G','C'] + ['Am','Am','F','G'] + ['C','C','F','G'] + ['Am','Am','F','G'] + ['F','F','G','G','C','C'] + ['C','C','F','G','C','C']
INTRO = 1; FPS = 24000 / 256
notes = [{'key': None, 'frame_length': 0, 'lyric': ''}]; k = INTRO; caps = []; pochi = []
for text, ns in P:
    s = k
    prev = None
    for ly, m, n in ns:
        if ly is None and prev == 'チ': pochi.append(k * E)
        prev = ly
        notes.append({'key': None if ly is None else m, 'frame_length': 0, 'lyric': '' if ly is None else ly, '_s': k, '_n': n}); k += n
    caps.append({'s': s * E, 'e': k * E, 'text': '♪ ' + text})
SONG_END = k
# frame lengths from absolute positions (no drift)
notes[0]['frame_length'] = round(INTRO * E * FPS)
for nt in notes[1:]: nt['frame_length'] = round((nt['_s'] + nt['_n']) * E * FPS) - round(nt['_s'] * E * FPS)
notes.append({'key': None, 'frame_length': 30, 'lyric': ''})
score = {'notes': [{x: v for x, v in nt.items() if not x.startswith('_')} for nt in notes]}
q = post('/sing_frame_audio_query?speaker=6000', score)
q['volumeScale'] = 1.0
wav = post('/frame_synthesis?speaker=3003', q, raw=True)
w = wave.open(io.BytesIO(wav)); SRV = w.getframerate(); voc = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
tk = np.zeros(1); TKR = 24000
SR = 48000
def up(x, sr): return np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
voc = up(voc, SRV)
TK_AT = SONG_END * E; D = SONG_END * E + 0.5
out_b = np.zeros(int(D * SR) + SR)
T = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(t, x, g):
    i = int(t * SR); out_b[i:i + len(x)] += g * x[:len(out_b) - i]
rng = np.random.default_rng(3)
def tone(m, d, kind):
    t = T(d); f = hz(m)
    if kind == 'bass': x = np.sign(np.sin(2*np.pi*f*t)) * 0.5 + np.sin(2*np.pi*f*t); e = np.exp(-t / 0.18)
    elif kind == 'stab': x = sum(np.sin(2*np.pi*f*h*t)/h for h in (1,2,3,4)); e = np.exp(-t / 0.07)
    elif kind == 'bell': x = np.sin(2*np.pi*f*t) + 0.3*np.sin(2*np.pi*f*3.01*t); e = np.exp(-t / 0.25)
    return x * e * np.minimum(1, t / 0.004)
def kick(): t = T(0.25); return np.sin(2*np.pi*np.cumsum(50 + 120*np.exp(-t/0.03))/SR) * np.exp(-t/0.1)
def snare(): t = T(0.18); return (rng.normal(0,1,len(t))*0.6 + np.sin(2*np.pi*190*t)*0.5) * np.exp(-t/0.05)
def hat(): t = T(0.05); return np.convolve(rng.normal(0,1,len(t)), [1,-1], 'same') * np.exp(-t/0.012)
def click(): t = T(0.06); return np.sin(2*np.pi*np.cumsum(2200 - 15000*t)/SR) * np.exp(-t/0.012)
def slide(): t = T(0.5); return np.sin(2*np.pi*np.cumsum(900 - 1200*t)/SR) * np.exp(-t/0.25) * 0.6   # comedic "pyuu"
nE = len(CHORDS) * 4
for j in range(max(nE, int((D - 1) / E))):
    tt = j * E; c = CH[CHORDS[min(j // 4, len(CHORDS) - 1)]]; final = j >= nE
    if final: continue
    if j % 4 == 0: put(tt, kick(), 0.55); put(tt, tone(c[0], 0.35, 'bass'), 0.22)
    if j % 4 == 2: put(tt, tone(c[0] + 12 if j % 8 == 2 else c[0] + 7, 0.3, 'bass'), 0.18)
    if j % 8 == 4: put(tt, snare(), 0.25)
    if j % 2 == 1:  # off-beat "ウンチャ" stabs
        for m in c[1:]: put(tt, tone(m, 0.15, 'stab'), 0.05)
    put(tt, hat(), 0.05 if j % 2 else 0.03)
# melody doubled quietly on bell
for nt in notes[1:-1]:
    if nt['key']: put(nt['_s'] * E, tone(nt['key'] + 12, min(0.6, nt['_n'] * E), 'bell'), 0.05)
for t in pochi: put(t, click(), 0.35)
# final chord hit under "だ～" end + after punchline
put(SONG_END * E, tone(48, 0.8, 'bass'), 0.25); put(SONG_END * E, kick(), 0.5)
mix = out_b.copy(); put2 = lambda t, x, g: mix.__setitem__(slice(int(t*SR), int(t*SR)+len(x)), mix[int(t*SR):int(t*SR)+len(x)] + g*x[:len(mix)-int(t*SR)])
put2(0, voc, 1.0)
# duck backing under talk
mix = mix[:int(D * SR)]; mix /= np.max(np.abs(mix)) * 1.05
fe = np.minimum(1, (len(mix) - np.arange(len(mix))) / (0.4 * SR)); mix *= fe
o = wave.open('../../short/outro_song_moshimo.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix * 32767).astype(np.int16).tobytes()); o.close()
print('outro dur', round(D, 2))
