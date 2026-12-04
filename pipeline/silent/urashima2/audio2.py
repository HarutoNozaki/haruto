# 後半の効果音・BGM・声・ナレーション → audio2/mix_raw.wav
import json, wave, numpy as np
TM = json.load(open('audio2/timing.json')); ST = TM['ST']
NARR = json.load(open('audio2/narr.json')); NW = [(ST[n['scene']] + n['off'], ST[n['scene']] + n['off'] + n['dur']) for n in NARR]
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
# 波（浜辺のシーン）・海中の音
w = lp(noise(D), 0.02) * 3 * (0.5 + 0.5 * np.sin(2 * np.pi * t / 4.0) ** 2); sfx += w * 0.32 * (gate(0, ST[1]) + gate(ST[7], D))
uw = lp(noise(D), 0.004) * 10 * (0.7 + 0.3 * np.sin(2 * np.pi * t / 6)); sfx += uw * 0.25 * gate(ST[1], ST[3])
def blub(): x = np.arange(int(0.1 * SR)) / SR; f = 500 + rng.random() * 800; return 0.12 * np.sin(2 * np.pi * f * x * (1 + x * 6)) * np.exp(-x * 30)
for k in range(60): add(sfx, ST[1] + rng.random() * (ST[3] - ST[1]), blub(), 0.7)
for k in range(12): add(sfx, 7.4 + k * 0.07, blub())
splash = lambda d=0.7: lp(noise(d), 0.25) * np.exp(-np.arange(int(d * SR)) / SR * 6)
add(sfx, 7.4, splash(1.0), 1.3)
tt = np.arange(int(0.35 * SR)) / SR; boing = 0.28 * np.sin(2 * np.pi * (200 * tt + 900 * tt ** 2)) * np.exp(-tt * 8); add(sfx, 3.2, boing); add(sfx, 3.9, tone(120, 0.3, 12, 0.5))
def sting(base=440, d=1.0): tt = np.arange(int(d * SR)) / SR; return 0.16 * sum(np.sin(2 * np.pi * f * tt) for f in (base, base * 1.19, base * 1.5, base * 2)) * np.exp(-tt * 3)
whoosh = lambda d=0.4: (lambda x: x - lp(x, 0.1))(noise(d) * np.sin(np.linspace(0, np.pi, int(d * SR))) ** 2) * 0.5
pon = lambda f=880: tone(f, 0.25, 14, 0.3) + tone(f * 1.5, 0.25, 18, 0.12)
def sparkle(d=1.0, base=1500, n=8):
    x = np.zeros(int(d * SR))
    for k in range(n):
        i = int(k / n * (d - 0.3) * SR); y = tone(base * (1 + (k % 5) * 0.25), 0.3, 12, 0.11); x[i:i + len(y)] += y[:len(x) - i]
    return x
add(sfx, 1.5, sting(523)); add(sfx, 20.1, sparkle(1.6, 1400, 14), 1.3); add(sfx, 20.0, whoosh(0.6)); add(sfx, ST[3] + 2.4, pon(700)); add(sfx, ST[3] + 3.0, pon(880)); add(sfx, ST[3] + 4.5, sparkle(1.0, 1700))
for k in range(6): add(sfx, ST[4] + 0.5 + k * 1.2, pon(900 + (k % 3) * 120), 0.5)
add(sfx, ST[5] + 2.4, tone(660, 0.5, 5, 0.15) + tone(990, 0.5, 6, 0.08))  # 思い出し
add(sfx, ST[6] + 4.8, pon(600)); add(sfx, ST[6] + 6.4, sting(330, 1.6), 0.8)
add(sfx, ST[7] + 2.6, pon(500), 0.8); add(sfx, ST[7] + 3.0, pon(450), 0.8); add(sfx, ST[7] + 5.4, pon(480), 0.6)
add(sfx, ST[8] + 1.5, sting(220, 2.0), 1.1); add(sfx, ST[8] + 1.45, whoosh(0.6))
add(sfx, ST[9] + 4.0, tone(300, 0.2, 20, 0.3)); add(sfx, ST[9] + 4.6, sting(392)); smk = lp(noise(3.0), 0.05) * 3 * np.sin(np.linspace(0, np.pi, int(3 * SR))) ** 0.5; add(sfx, ST[9] + 4.6, smk, 1.0); add(sfx, ST[9] + 4.6, whoosh(1.5), 1.5)
add(sfx, ST[9] + 10.3, sparkle(1.2, 900, 8), 0.8); add(sfx, ST[9] + 11.6, sting(277, 1.4))
add(sfx, ST[10] + 0.6, sparkle(1.5, 1100, 10), 0.8)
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
part(0.0, 7.6, YO, 104, [4, 3, 2, None, 3, 4, 5, None, 6, 5, 4, None, 3, 2, 0, None], [0, 3, 0, 2])
part(7.6, 19.9, YO, 84, [5, None, 4, 6, None, 5, 3, None, 4, None, 2, 3, None, None, 0, None], [0, 2], 0.9, 2)
part(20.0, ST[5], YO, 126, [4, 5, 6, 5, 4, None, 7, 6, 5, 4, 3, None, 4, 5, 3, None, 6, 7, 8, 7, 6, 5, 4, None], [0, 3, 2, 0], 1.0)
part(ST[5], ST[7] - 0.2, IN, 66, [4, None, 3, None, 2, None, 1, None, 2, None, 0, None, None, None], [0, 1], 0.9)
part(ST[7] + 0.3, ST[9] + 4.4, IN, 78, [2, None, 3, 2, None, 1, None, None, 2, 4, None, 3, 1, None, 0, None], [0, 0, 1, 0], 0.9)
part(ST[9] + 10.4, ST[10] + 5.2, IN, 60, [4, None, 3, None, 2, None, 1, None, 0, None, None, None], [0], 0.9)
# ---------- 声・ナレーション ----------
def readwav(p):
    w = wave.open(p); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    if w.getnchannels() == 2: a = a[::2]
    return np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
for v in json.load(open('audio2/voices.json')):
    under = any(a - 0.1 <= v['t'] <= b for a, b in NW); add(vox, v['t'], readwav(v['f']), v['vol'] * (0.45 if under else 1.0))
nar = np.zeros(N); duck = np.ones(N)
for n, (a, b) in zip(NARR, NW):
    add(nar, a, readwav(n['f']), 1.0); i0, i1 = int(a * SR), min(N, int(b * SR)); duck[i0:i1] = 0.45
duck = np.convolve(duck, np.ones(int(0.3 * SR)) / int(0.3 * SR), 'same')
mix = sfx * 0.7 * (0.5 + 0.5 * duck) + bgm * 0.5 * duck + vox * 1.0 + nar * 1.25
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-6, np.abs(mix).max()) / 0.9
o = wave.open('audio2/mix_raw.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); o.close(); print('ok')
