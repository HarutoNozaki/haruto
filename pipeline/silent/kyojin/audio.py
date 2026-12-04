# 巨人 効果音・BGM・声・ナレーション → audio/mix_raw.wav
import json, wave, numpy as np
TM = json.load(open('audio/timing.json')); ST = TM['ST']
NARR = json.load(open('audio/narr.json')); NW = [(ST[n['scene']] + n['off'], ST[n['scene']] + n['off'] + n['dur']) for n in NARR]
SR = 48000; D = ST[-1]; N = int(D * SR); rng = np.random.default_rng(5)
sfx = np.zeros(N); bgm = np.zeros(N); vox = np.zeros(N); t = np.arange(N) / SR
def add(buf, t0, x, g=1.0):
    i = int(t0 * SR); n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += g * x[:n]
def env(n, a=0.005, r=0.1):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR)); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, k):
    y = np.empty_like(x); s = 0.0; a = 1 - k
    for b in range(0, len(x), 4096):
        blk = x[b:b + 4096]; n = len(blk); p = a ** np.arange(1, n + 1)
        y[b:b + n] = p * s + k * np.convolve(blk, a ** np.arange(n))[:n]; s = y[b + n - 1]
    return y
def noise(d): return rng.standard_normal(int(d * SR))
def tone(f, d, dec=6, a=0.3): tt = np.arange(int(d * SR)) / SR; return a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * dec)
def gate(a, b, fade=0.5): g = np.zeros(N); i0, i1 = int(a * SR), int(min(b, D) * SR); g[i0:i1] = 1; k = int(fade * SR); return np.convolve(g, np.ones(k) / k, 'same')
S = ST
splash = lambda d=0.7: lp(noise(d), 0.25) * np.exp(-np.arange(int(d * SR)) / SR * 6)
def sting(base=440, d=1.0): tt = np.arange(int(d * SR)) / SR; return 0.16 * sum(np.sin(2 * np.pi * f * tt) for f in (base, base * 1.19, base * 1.5, base * 2)) * np.exp(-tt * 3)
whoosh = lambda d=0.4: (lambda x: x - lp(x, 0.1))(noise(d) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 2) * 0.5
pon = lambda f=880: tone(f, 0.25, 14, 0.3) + tone(f * 1.5, 0.25, 18, 0.12)
def sparkle(d=1.0, base=1500, n=8):
    x = np.zeros(int(d * SR))
    for k in range(n):
        i = int(k / n * (d - 0.3) * SR); y = tone(base * (1 + (k % 5) * 0.25), 0.3, 12, 0.11); x[i:i + len(y)] += y[:len(x) - i]
    return x
def growl(d=2.5, f0=70):
    tt = np.arange(int(d * SR)) / SR; f = f0 * (1 + 0.3 * np.sin(2 * np.pi * 3 * tt)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.6 * np.sin(2 * ph) + 0.4 * np.sin(3.1 * ph)) * (0.6 + 0.4 * lp(noise(d), 0.01) * 4)
    return 0.35 * x * np.sin(np.linspace(0, np.pi, len(tt))) ** 0.6
def thunder(d=3.0): x = lp(noise(d), 0.01) * 6; e = np.exp(-np.arange(len(x)) / SR * 1.5); e[:int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR)); return x * e
def thud(): return tone(55, 0.6, 6, 0.9) + np.pad(lp(noise(0.3), 0.05) * np.exp(-np.arange(int(0.3 * SR)) / SR * 15) * 2, (0, int(0.3 * SR)))
def clang(): tt = np.arange(int(1.6 * SR)) / SR; return 0.22 * sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in ((1870, 3), (2630, 4), (3470, 5), (4210, 6), (5130, 8)))
def growl(d=2.5, f0=70):
    tt = np.arange(int(d * SR)) / SR; f = f0 * (1 + 0.3 * np.sin(2 * np.pi * 3 * tt)); ph = 2 * np.pi * np.cumsum(f) / SR
    x = (np.sin(ph) + 0.6 * np.sin(2 * ph) + 0.4 * np.sin(3.1 * ph)) * (0.6 + 0.4 * lp(noise(d), 0.01) * 4)
    return 0.35 * x * np.sin(np.linspace(0, np.pi, len(tt))) ** 0.6
def thunder(d=3.0): x = lp(noise(d), 0.01) * 6; e = np.exp(-np.arange(len(x)) / SR * 1.5); e[:int(0.05 * SR)] *= np.linspace(0, 1, int(0.05 * SR)); return x * e
def thud(): return tone(55, 0.6, 6, 0.9) + np.pad(lp(noise(0.3), 0.05) * np.exp(-np.arange(int(0.3 * SR)) / SR * 15) * 2, (0, int(0.3 * SR)))
def clang(): tt = np.arange(int(1.6 * SR)) / SR; return 0.22 * sum(np.sin(2 * np.pi * f * tt) * np.exp(-tt * d) for f, d in ((1870, 3), (2630, 4), (3470, 5), (4210, 6), (5130, 8)))
def gulp(): tt = np.arange(int(0.18 * SR)) / SR; return 0.3 * np.sin(2 * np.pi * (180 - 300 * tt) * tt) * np.exp(-tt * 18)
def snore(d=3.0): tt = np.arange(int(d * SR)) / SR; return lp(noise(d), 0.03) * 3 * (np.sin(2 * np.pi * 0.45 * tt) ** 8)
def knock(): return tone(420, 0.12, 40, 0.4) + np.pad(lp(noise(0.05), 0.2) * 0.5, (0, int(0.12 * SR) - int(0.05 * SR)))
fire = lambda d: lp(noise(d), 0.05) * 1.2 + (rng.random(int(d * SR)) > 0.9995) * rng.standard_normal(int(d * SR)) * 0.8
NO = lambda sc, k: S[sc] + [n['off'] for n in NARR if n['scene'] == sc][k]
step = lambda: thud() * 1.3
# 0 巨人の足音
for a in (0.6, 2.0, 3.4, 4.8, 6.2, 7.6, 9.0): add(sfx, a, step(), 1.0)
add(sfx, 6.6, sting(523, 1.2))
add(sfx, S[1] + 0.4, pon(700)); add(sfx, S[1] + 1.0, pon(800)); add(sfx, S[1] + 1.6, pon(900))
for k in range(6): add(sfx, S[2] + 0.6 + k * 1.4, step(), 0.6)
add(sfx, S[2] + 7.0, sparkle(1.0, 1400)); add(sfx, S[2] + 8.6, lp(noise(1.2), 0.1) * np.exp(-np.arange(int(1.2 * SR)) / SR * 3) * 1.5)
add(sfx, S[3] + 2.0, pon(600)); add(sfx, S[4] + 0.2, whoosh(0.8)); add(sfx, S[4] + 1.4, pon(800))
for k in range(10): add(sfx, NO(4, 1) + 0.5 + k * 0.7, knock(), 0.8)
add(sfx, S[5] + 4.8, thud(), 1.0); add(sfx, S[5] + 4.8, sting(440))
add(sfx, S[6] + 6.0, sting(392, 1.2)); add(sfx, S[7] + 0.3, pon(500)); add(sfx, S[7] + 5.6, whoosh(0.5)); add(sfx, NO(7, 1) + 0.6, sting(587))
add(sfx, S[8] + 0.4, tone(660, 0.6, 4, 0.2)); add(sfx, S[8] + 3.4, thud(), 1.2); add(sfx, S[8] + 3.4, sparkle(1.2, 1500, 10))
add(sfx, S[9] + 3.2, sting(523)); add(sfx, S[10] + 0.6, pon(600)); add(sfx, S[10] + 2.0, thud(), 0.9); add(sfx, S[10] + 3.6, pon(900))
add(sfx, S[11] + 4.5, whoosh(2.0), 0.7); add(sfx, S[11] + 7.0, pon(700)); add(sfx, S[11] + 7.4, pon(850))
add(sfx, NO(12, 1) + 3.2, thud(), 1.2); add(sfx, NO(12, 1) + 3.2, sting(330, 1.4)); add(sfx, NO(12, 2) + 2.0, thud(), 1.0)
add(sfx, S[13] + 3.0, whoosh(0.6)); add(sfx, S[13] + 4.0, pon(800))
for a in (4.0, 4.2, 7.0, 9.6, 10.2): add(sfx, S[14] + a, pon(600 + a * 30))
add(sfx, S[15] + 2.0, whoosh(2.5), 0.8); add(sfx, S[15] + 5.6, thud(), 1.5); add(sfx, S[15] + 5.7, tone(1800, 0.2, 30, 0.5))
for k, a in enumerate((5.0, 6.0, 7.4)): add(sfx, S[16] + a, pon(700 + k * 100))
add(sfx, S[17] + 0.3, pon(800)); add(sfx, S[17] + 3.0, pon(1000))
sfx += lp(noise(D), 0.04) * 0.5 * (gate(S[4] + 6, S[5]) + gate(S[6], S[7]))  # 波
# ---------- BGM ----------
def koto(f, d=1.5, a=0.2):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return a * out * env(n, 0.001, 0.3)
KC = {}
def kc(f, d, a):
    k = (round(f, 1), d, a)
    if k not in KC: KC[k] = koto(f, d, a)
    return KC[k]
D4 = 293.66; st = lambda n: D4 * 2 ** (n / 12)
YO = [0, 2, 5, 7, 9, 12, 14, 17, 19]; IN = [0, 1, 5, 7, 8, 12, 13, 17, 19]
def part(t0, t1, scale, bpm, mel, low, vol=1.0, oct=2):
    x = np.zeros(int((t1 - t0 + 3) * SR)); beat = 60 / bpm; k = 0; tt = 0
    while tt < t1 - t0:
        n = mel[k % len(mel)]
        if n is not None: y = kc(st(scale[n]) * oct, 1.4, 0.2); i = int(tt * SR); x[i:i + len(y)] += y[:len(x) - i]
        if k % 4 == 0: y = kc(st(scale[low[(k // 4) % len(low)]]) / 2, 2.0, 0.24); i = int(tt * SR); x[i:i + len(y)] += y[:len(x) - i]
        tt += beat; k += 1
    e = np.ones(len(x)); fi = int(0.5 * SR); end = int((t1 - t0) * SR); e[:fi] = np.linspace(0, 1, fi); e[end:] = 0; e[end - fi:end] *= np.linspace(1, 0, fi)
    add(bgm, t0, x * e * vol)
part(0.0, S[1] - 0.3, YO, 104, [0, None, 2, None, 3, None, 4, 3, None, 2, None, None], [0, 0, 3, 0], 0.9, 1)
part(S[1], S[6] - 0.3, YO, 96, [4, 3, 2, None, 3, 4, 5, None, 6, 5, 4, None, 3, 2, 0, None], [0, 3, 0, 2], 0.8)
part(S[6], S[8] - 0.3, IN, 100, [2, 3, 4, None, 4, 3, 2, None, 1, 2, 0, None], [0, 1, 0, 2], 0.85)
part(S[8] + 3.2, S[12] - 0.3, YO, 112, [2, 3, 4, None, 4, 5, 6, None, 5, 4, 3, None, 4, 3, 2, None], [0, 2, 3, 0], 0.8)
part(S[12], S[14] - 0.3, IN, 90, [0, None, None, 1, None, None, 0, None, 3, None, 2, None], [0, 0, 1, 0], 0.8, 1)
part(S[14], S[16] - 0.3, YO, 100, [4, None, 3, 2, None, 3, 4, None, 5, None, 4, 3, None, 2, 0, None], [0, 3, 2, 0], 0.7)
part(S[16], S[18] - 0.5, YO, 88, [4, None, 3, 2, None, 3, 4, None, 5, None, 4, 3, None, 2, 0, None], [0, 3, 2, 0], 0.6)
# ---------- 声・ナレーション ----------
def readwav(p):
    w = wave.open(p); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    if w.getnchannels() == 2: a = a[::2]
    return np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
for v in json.load(open('audio/voices.json')):
    v['t'] = ST[v['sc']] + v['off']; under = any(a - 0.1 <= v['t'] <= b for a, b in NW); add(vox, v['t'], readwav(v['f']), v['vol'] * (0.45 if under else 1.0))
nar = np.zeros(N); duck = np.ones(N)
for n, (a, b) in zip(NARR, NW):
    add(nar, a, readwav(n['f']), 1.0); i0, i1 = int(a * SR), min(N, int(b * SR)); duck[i0:i1] = 0.25
duck = np.convolve(duck, np.ones(int(0.3 * SR)) / int(0.3 * SR), 'same')
sfx = np.tanh(sfx * 2) / 2  # 効果音のピークを抑える
mix = sfx * 0.4 * (0.4 + 0.6 * duck) + bgm * 0.3 * duck + vox * 0.8 + nar * 3.2
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-6, np.abs(mix).max()) / 0.9
o = wave.open('audio/mix_raw.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); o.close(); print('ok')
