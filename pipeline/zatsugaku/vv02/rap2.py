# 無料版ラップ v2（耳に残る版）: サビはVOICEVOXの歌（メロディ）、ラップは「3・3・2」の跳ねるリズム（言葉の頭を 0,3,6,8,11,14 拍目にそろえる）
# ビートはコードで合成（キック・スネア・クラップ・ハット・808ベース・くり返しのリード）
import json, io, wave, sys, urllib.request, urllib.parse, numpy as np, soundfile as sf
BPM = 104; ST = 60 / BPM / 4; SR = 48000; FPS = 24000 / 256
LEAD = 40; GRP = [3, 8, 32, 83, 39]; SING = [3003, 3008]   # 歌: ずんだもん＋つむぎ
GRID = [0, 3, 6, 8, 11, 14]
H = 'http://127.0.0.1:50021'
def post(p, q=None, b=None, raw=False):
    r = urllib.request.Request(H + p + ('?' + urllib.parse.urlencode(q) if q else ''), data=json.dumps(b).encode() if b is not None else b'', headers={'Content-Type': 'application/json'}, method='POST')
    d = urllib.request.urlopen(r, timeout=120).read(); return d if raw else json.loads(d)
def rd(b):
    w = wave.open(io.BytesIO(b)); x = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768; sr = w.getframerate()
    return np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
def talk(kana, sp, slots, inton=1.4, pitch=0.0):  # slots: 各モーラの長さ（16分の数）
    q = post('/audio_query', {'text': kana, 'speaker': sp}); ms = []
    for ap in q['accent_phrases']: ms += ap['moras']; ap['pause_mora'] = None
    assert len(ms) == len(slots), (kana, len(ms), len(slots))
    for m, n in zip(ms, slots):
        d = n * ST * (0.92 if n > 1 else 1.0); c = min(m['consonant_length'] or 0, ST * 0.45) if m['consonant'] else None
        m['consonant_length'] = c; m['vowel_length'] = max(0.03, d - (c or 0))
    q.update(prePhonemeLength=0.0, postPhonemeLength=0.08, intonationScale=inton, pitchScale=pitch, outputSamplingRate=24000)
    return rd(post('/synthesis', {'speaker': sp}, q, raw=True)), (ms[0]['consonant_length'] or 0)
def sing(notes, sp):  # notes: [(slot_from_phrase_start, length_slots, lyric, midi)]
    fr = lambda s: round(s * ST * FPS); nl = [{'key': None, 'frame_length': fr(4), 'lyric': ''}]; p = 0
    for s, n, ly, m in notes:
        if s > p: nl.append({'key': None, 'frame_length': fr(s - p), 'lyric': ''})
        nl.append({'key': m, 'frame_length': max(2, fr(n)), 'lyric': ly}); p = s + n
    nl.append({'key': None, 'frame_length': 20, 'lyric': ''})
    q = post('/sing_frame_audio_query', {'speaker': 6000}, {'notes': nl}); q['volumeScale'] = 1.0
    return rd(post('/frame_synthesis', {'speaker': sp}, q, raw=True)), 4 * ST
N = int(80 * SR); V = np.zeros(N); G = np.zeros(N); S = np.zeros(N)
def put(buf, t, x, g=1.0):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), len(buf) - i); buf[i:i + n] += g * x[:n]
lines = []; hook_bars = []
def mora_count(kana): return sum(len(ap['moras']) for ap in post('/audio_query', {'text': kana, 'speaker': LEAD})['accent_phrases'])
def rap_line(bar, kana, disp, call=None, calldisp=None):
    """言葉ごとに 3・3・2 の拍に頭をそろえて並べる"""
    s = bar * 16; slots_all = []; onsets = []; words = kana.split(' ')
    pos = s
    for w in words:
        n = mora_count(w)
        g = min(p for p in [s0 + b * 16 for b in range(bar, bar + 4) for s0 in GRID] if p >= pos)
        if slots_all: slots_all[-1] += g - pos   # 前の言葉の最後の音をのばす
        onsets.append(g); slots_all += [1] * n; pos = g + n
    w, li = talk(kana.replace(' ', ''), LEAD, slots_all); put(V, onsets[0] * ST - li, w)
    t0 = onsets[0] * ST; end = pos
    lines.append(dict(t=round(t0, 3), s=disp, call='', ct=99, img=None))
    if call:
        g = min(p for p in [s0 + b * 16 for b in range(bar, bar + 4) for s0 in GRID] if p >= end + 1)
        n = mora_count(call)
        for j, sp in enumerate(GRP):
            w, li = talk(call, sp, [1] * n, inton=1.2, pitch=0.02 * (j - 2)); put(G, g * ST - li + 0.01 * j, w, 0.4)
        lines[-1].update(call=calldisp, ct=round(g * ST, 3)); end = g + n
    return end
A4, C5, D5, E5, G4 = 69, 72, 74, 76, 67
def hook(bar):
    """サビ: 歌（メロディ）＋みんなの合いの手"""
    s = bar * 16
    phr = [  # (小節, [(拍, 長さ, 歌詞, 音)], 合いの手, 合いの手の拍, 画面)
        (0, [(0, 2, 'あ', E5), (2, 2, 'し', E5), (4, 2, 'た', D5), (6, 2, 'か', C5), (8, 3, 'ら', A4)], 'あしたから', 11, '明日から'),
        (1, [(0, 2, 'あ', E5), (2, 2, 'し', E5), (4, 2, 'た', D5), (6, 2, 'か', C5), (8, 3, 'ら', D5)], 'あしたから', 11, '明日から'),
        (2, [(0, 2, 'ほ', C5), (2, 1, 'ん', C5), (3, 1, 'き', D5), (4, 2, 'だ', E5), (6, 2, 'す', E5), (8, 2, 'の', D5), (10, 2, 'は', C5)], 'せーの', 13, '本気 出すのは'),
        (3, [(0, 2, 'あ', A4), (2, 2, 'し', C5), (4, 2, 'た', E5), (6, 2, 'か', D5), (8, 6, 'ら', E5)], None, 0, '明日から！'),
    ]
    for b, notes, call, cs, disp in phr:
        t = (s + b * 16) * ST
        for k, sp in enumerate(SING):
            w, off = sing(notes, sp); put(S, t - off, w, 0.55 if k == 0 else 0.4)
        lines.append(dict(t=round(t, 3), s=disp, call='', ct=99, img=None))
        if call:
            n = mora_count(call); sl = [1, 2, 1] if call == 'せーの' else [1] * n
            for j, sp in enumerate(GRP):
                w, li = talk(call, sp, sl, inton=1.2, pitch=0.02 * (j - 2)); put(G, (s + b * 16 + cs) * ST - li + 0.01 * j, w, 0.4)
            lines[-1].update(call=('明日から！' if call == 'あしたから' else 'せーの！'), ct=round((s + b * 16 + cs) * ST, 3))
        if b == 3:  # 最後はみんなで一緒に
            for j, sp in enumerate(GRP):
                w, li = talk('あしたから', sp, [2, 2, 2, 2, 4], inton=1.2); put(G, t - li + 0.01 * j, w, 0.3)
    hook_bars.append(bar)
    return bar + 4
b = 0
b = hook(b)
rap_line(b, 'きょうの ぶんは たべときな', '今日の 分は 食べときな', 'たべときな', '食べときな！'); b += 1
rap_line(b, 'あしたの じぶんに まかせときな', '明日の 自分に 任せときな', 'まかせときな', '任せときな！'); b += 2
rap_line(b, 'こんやは たべるよ', '今夜は 食べるよ'); b += 1
rap_line(b, 'あしたは なしだから', '明日は なしだから', 'はい', 'ハイ！'); b += 1
rap_line(b, 'じむに まいつき おかねを はらった', 'ジムに 毎月 お金を 払った', 'はらった', '払った！'); b += 2
rap_line(b, 'いったの さいしょの いっかい だった', '行ったの 最初の 一回 だった', 'だった', 'だった！'); b += 2
rap_line(b, 'のらない たいじゅうけい', '乗らない 体重計', 'みない', '見ない！'); b += 1
rap_line(b, 'はかるの また らいしゅうへ', 'はかるの また 来週へ', 'らいしゅうへ', '来週へ！'); b += 2
b = hook(b)
rap_line(b, 'いちねんご たいじゅうけいに のったら', '一年後 体重計に 乗ったら', 'どうだ', 'どうだ！'); b += 2
drop_bar = b
e = rap_line(b, 'やせてたのは さいふ だった', 'やせてたのは 財布 だった', 'ぺらっ', 'ペラッ！'); b += 2
punch = [l for l in lines if l['s'].startswith('やせて')][0]['t'] + 8 * ST
END = b * 16 * ST + 0.6
# ---------- beat ----------
rng = np.random.default_rng(1); Tm = lambda d: np.arange(int(d * SR)) / SR
def kick(): t = Tm(0.35); return np.sin(2 * np.pi * np.cumsum(48 + 140 * np.exp(-t / 0.025)) / SR) * np.exp(-t / 0.16)
def snare(): t = Tm(0.2); return (rng.normal(0, 1, len(t)) * 0.7 + np.sin(2 * np.pi * 185 * t) * 0.6) * np.exp(-t / 0.06)
def clap(): t = Tm(0.2); return rng.normal(0, 1, len(t)) * (np.exp(-t / 0.015) + 0.6 * np.exp(-np.maximum(0, t - 0.015) / 0.04))
def hat(o=False): t = Tm(0.25 if o else 0.05); return np.convolve(rng.normal(0, 1, len(t)), [1, -1], 'same') * np.exp(-t / (0.08 if o else 0.012))
def bass808(m, d): t = Tm(d); f = 440 * 2 ** ((m - 69) / 12); x = np.sin(2 * np.pi * np.cumsum(f * (1 + 0.6 * np.exp(-t / 0.02))) / SR); return np.tanh(2.2 * x) * np.exp(-t / (d * 0.7))
def lead(m, d): t = Tm(d); f = 440 * 2 ** ((m - 69) / 12); x = np.sign(np.sin(2 * np.pi * f * t)) * 0.5 + np.sin(2 * np.pi * 2 * f * t) * 0.3; return x * np.minimum(1, t / 0.005) * np.exp(-t / 0.18)
B = np.zeros(N); R = np.zeros(N)
RIFF = [[(0, A4), (3, A4), (6, C5), (8, A4), (11, G4), (14, E5 - 12)], [(0, A4), (3, A4), (6, C5), (8, D5), (11, C5), (14, A4)]]
ROOT = [45, 45, 41, 43]  # A A F G
nb = b
for k in range(nb):
    s = k * 16; dropped = drop_bar <= k < drop_bar + 1 and True
    t = lambda x: (s + x) * ST
    for x in [0, 6, 10]: put(B, t(x), kick(), 0.9 if not dropped else 0)
    for x in [4, 12]: put(B, t(x), snare(), 0.35 * (not dropped)); put(B, t(x), clap(), 0.25 * (not dropped))
    for x in range(0, 16, 2): put(B, t(x + (0.3 if x % 4 == 2 else 0)), hat(), 0.12 if x % 4 else 0.18)
    put(B, t(14), hat(True), 0.08)
    r = ROOT[k % 4]
    for x, d in [(0, 3), (3, 3), (6, 2), (8, 3), (11, 3), (14, 2)]: put(B, t(x), bass808(r - 12 if x else r - 12, d * ST), 0.5 * (not dropped))
    hk = any(h <= k < h + 4 for h in hook_bars)
    for x, m in RIFF[k % 2]: put(R, t(x), lead(m, 2 * ST), 0.16 if hk else 0.08)
n = int(END * SR); V, G, S, B, R = [a[:n] for a in (V, G, S, B, R)]
rms = lambda a: np.sqrt((a[np.abs(a) > 1e-4] ** 2).mean() + 1e-12)
voc = V + S * (rms(V) / rms(S)) * 0.95 + G * (rms(V) / rms(G)) * 0.8
mus = B + R; mus *= rms(voc) / rms(mus) * 0.6
mix = voc + mus; mix = np.tanh(mix / np.abs(mix).max() * 1.4) * 0.9
f = int(0.5 * SR); mix[-f:] *= np.linspace(1, 0, f)
sf.write('audio/mix.wav', mix, SR)
for i, l in enumerate(lines): l['e'] = round(lines[i + 1]['t'] - 0.05, 3) if i + 1 < len(lines) else round(END - 0.9, 3)
json.dump({'duration': round(END, 2), 'bpm': BPM, 'punch': round(punch, 3), 'lines': lines}, open('score.json', 'w'), ensure_ascii=False, indent=0)
print('dur', round(END, 2), 'lines', len(lines))
