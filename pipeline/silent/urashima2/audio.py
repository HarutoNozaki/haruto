# 効果音・BGM（プログラム合成）＋反応の声 → audio/mix_raw.wav
import json, wave, numpy as np
TM = json.load(open('audio/timing.json')); OS = [0, 4, 8.5, 14.5, 21, 25.5]
def rm(t0):
    i = max(k for k in range(6) if t0 >= OS[k] - 1e-6); u = t0 - OS[i]; m = TM['MODE'][i]
    u = u * TM['ND'][i] / TM['OLD'][i] if m == 'stretch' else u + (TM['ND'][i] - TM['OLD'][i]) if m == 'delay' else u
    return TM['ST'][i] + u
NARR = json.load(open('audio/narr.json')); NW = [(TM['ST'][n['scene']] + n['off'], TM['ST'][n['scene']] + n['off'] + n['dur']) for n in NARR]
SR = 48000; D = TM['ST'][-1]; N = int(D * SR); rng = np.random.default_rng(3)
sfx = np.zeros(N); bgm = np.zeros(N); vox = np.zeros(N); t = np.arange(N) / SR
def add(buf, t0, x, g=1.0, raw=False):
    if not raw: t0 = rm(t0)
    i = int(t0 * SR); n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += g * x[:n]
def env(n, a=0.005, r=0.1):
    e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR)); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, k, it=1):
    # fast-ish one-pole via cumulative trick in blocks
    y = np.empty_like(x); s = 0.0; a = 1 - k
    for b in range(0, len(x), 4096):
        blk = x[b:b + 4096]; n = len(blk); p = a ** np.arange(1, n + 1)
        y[b:b + n] = p * s + k * np.convolve(blk, a ** np.arange(n))[:n]; s = y[b + n - 1]
    return y
def noise(d): return rng.standard_normal(int(d * SR))
def tone(f, d, dec=6, a=0.3): tt = np.arange(int(d * SR)) / SR; return a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * dec)
# 波
w = lp(noise(D), 0.02) * 3 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 4.0) ** 2); sfx += w * 0.32
# 足音
step = lambda: np.pad(lp(noise(0.08), 0.1), (0, 10)) * env(int(0.08 * SR) + 10, 0.002, 0.06) * 1.8
for k in range(8): add(sfx, 4.1 + k * 0.4, step())
for k in range(8): add(sfx, 14.5 + k * 0.11, step(), 1.2)
for k in range(12): add(sfx, 19.1 + k * 0.16, step(), 0.6)
# つつく
for k in range(6): add(sfx, 8.6 + k * 0.35, tone(1300, 0.06, 60, 0.25) + tone(800, 0.06, 50, 0.15))
# 震え（カメ）
tt = np.arange(int(1.9 * SR)) / SR; add(sfx, 10.6, 0.05 * np.sin(2 * np.pi * 180 * tt) * (0.5 + 0.5 * np.sin(2 * np.pi * 14 * tt)))
# ジャーン！（気づく・びっくり）
def sting(base=440):
    tt = np.arange(int(1.0 * SR)) / SR; return 0.16 * sum(np.sin(2 * np.pi * f * tt) for f in (base, base * 1.19, base * 1.5, base * 2)) * np.exp(-tt * 3)
whoosh = lambda d=0.4: (lambda x: x - lp(x, 0.1))(noise(d) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 2) * 0.5
add(sfx, 12.6, sting(415)); add(sfx, 12.55, whoosh()); add(sfx, 27.25, sting(523)); add(sfx, 27.2, whoosh())
add(sfx, 14.5, whoosh(0.8), 1.2); add(sfx, 15.35, tone(90, 0.4, 10, 0.6))
# ポン・キラキラ
pon = lambda f=880: tone(f, 0.25, 14, 0.3) + tone(f * 1.5, 0.25, 18, 0.12)
add(sfx, 16.35, pon(700)); add(sfx, 16.5, pon(880))
def sparkle(d=1.0, base=1500, n=8):
    x = np.zeros(int(d * SR))
    for k in range(n):
        i = int(k / n * (d - 0.3) * SR); y = tone(base * (1 + (k % 5) * 0.25), 0.3, 12, 0.11); x[i:i + len(y)] += y[:len(x) - i]
    return x
add(sfx, 17.0, sparkle()); add(sfx, 22.3, sparkle(1.0, 1700)); add(sfx, 28.9, sparkle(1.2, 1300, 10))
# なでなで
for k in range(4): add(sfx, 21.2 + k * 0.28, np.pad(lp(noise(0.06), 0.15), (0, 10)) * 0.5)
# 水しぶき
splash = lambda d=0.7: lp(noise(d), 0.25) * np.exp(-np.arange(int(d * SR)) / SR * 6) * 1.0
add(sfx, 24.4, splash()); add(sfx, 27.2, splash(1.0), 1.4)
# 泡
for k in range(10): add(sfx, 26.4 + k * 0.08, (lambda f: (lambda x: 0.12 * np.sin(2 * np.pi * f * x * (1 + x * 6)) * np.exp(-x * 30))(np.arange(int(0.1 * SR)) / SR))(600 + rng.random() * 700))
# ボヨン（ジャンプ）
tt = np.arange(int(0.35 * SR)) / SR; add(sfx, 27.35, 0.28 * np.sin(2 * np.pi * (200 * tt + 900 * tt ** 2)) * np.exp(-tt * 8))
# ---------- BGM ----------
def koto(f, d=1.5, a=0.2):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return a * out * env(n, 0.001, 0.3)
D4 = 293.66; st = lambda n: D4 * 2 ** (n / 12)
YO = [0, 2, 5, 7, 9, 12, 14, 17, 19]; IN = [0, 1, 5, 7, 8, 12, 13, 17, 19]
def part(t0, t1, scale, bpm, mel, low, vol=1.0, oct=2):
    t0, t1 = rm(t0), rm(min(t1, 29.999)) if t1 < 30 else D
    x = np.zeros(int((t1 - t0 + 3) * SR)); beat = 60 / bpm; k = 0; tt = 0
    while tt < t1 - t0:
        n = mel[k % len(mel)]
        if n is not None: y = koto(st(scale[n]) * oct, 1.4, 0.2); i = int(tt * SR); x[i:i + len(y)] += y[:len(x) - i]
        if k % 4 == 0: y = koto(st(scale[low[(k // 4) % len(low)]]) / 2, 2.0, 0.24); i = int(tt * SR); x[i:i + len(y)] += y[:len(x) - i]
        tt += beat; k += 1
    e = np.ones(len(x)); fi = int(0.4 * SR); end = int((t1 - t0) * SR); e[:fi] = np.linspace(0, 1, fi); e[end:] = 0; e[end - fi:end] *= np.linspace(1, 0, fi)
    add(bgm, t0, x * e * vol, raw=True)
part(0.0, 12.6, YO, 100, [4, 3, 2, None, 3, 4, 5, None, 6, 5, 4, None, 3, 2, 0, None], [0, 3, 0, 2])
part(12.6, 16.3, IN, 132, [1, 0, 1, 0, 3, 2, 1, 0], [0, 1], 0.9, 1)
part(16.3, 25.6, YO, 112, [4, 5, 6, 5, 4, None, 7, 6, 5, 4, 3, None, 4, 5, 3, None], [0, 2, 3, 0])
part(25.5, 27.25, YO, 70, [2, None, 1, None, 0, None], [0], 0.8)
part(27.9, 30.0, YO, 132, [3, 4, 5, 6, 7, 8, 7, None], [0, 3], 1.0)
# ---------- 声 ----------
def readwav(p):
    w = wave.open(p); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    if w.getnchannels() == 2: a = a[::2]
    return np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
for v in json.load(open('audio/voices.json')):
    nt = rm(v['t']); under = any(a - 0.1 <= nt <= b for a, b in NW); add(vox, nt, readwav(v['f']), v['vol'] * (0.45 if under else 1.0), raw=True)
nar = np.zeros(N); duck = np.ones(N)
for n, (a, b) in zip(NARR, NW):
    add(nar, a, readwav(n['f']), 1.0, raw=True); i0, i1 = int(a * SR), min(N, int(b * SR)); duck[i0:i1] = 0.45
duck = np.convolve(duck, np.ones(int(0.3 * SR)) / int(0.3 * SR), 'same')
mix = sfx * 0.7 * (0.5 + 0.5 * duck) + bgm * 0.5 * duck + vox * 1.0 + nar * 1.25
fo = int(0.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-6, np.abs(mix).max()) / 0.9
o = wave.open('audio/mix_raw.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); o.close(); print('ok')
