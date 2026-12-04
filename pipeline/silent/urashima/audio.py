# 効果音とBGM（すべてプログラムで合成・無料）＋反応の声 → audio/mix.wav
import json, wave, numpy as np
SR = 48000; D = 74.0; N = int(D * SR); rng = np.random.default_rng(7)
sfx = np.zeros(N); bgm = np.zeros(N); vox = np.zeros(N)
def add(buf, t, x, g=1.0):
    i = int(t * SR); n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += g * x[:n]
def env(n, a=0.005, r=0.1):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def lp(x, k):  # simple one-pole lowpass, k in (0,1)
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s += k * (x[i] - s); y[i] = s
    return y
def noise(d): return rng.standard_normal(int(d * SR))
def tone(f, d, dec=6, a=0.3): t = np.arange(int(d * SR)) / SR; return a * np.sin(2 * np.pi * f * t) * np.exp(-t * dec)
# --- 波（浜辺の場面）
wav_base = lp(noise(D), 0.02) * 3
t = np.arange(N) / SR; mod = 0.5 + 0.5 * np.sin(2 * np.pi * t / 4.2) ** 2
waves = wav_base * mod
mask = ((t < 28.3) | (t > 55.7)).astype(float); mask = np.convolve(mask, np.ones(SR) / SR, 'same')
sfx += waves * mask * 0.35
# --- 泡（海の中）
um = ((t > 27.8) & (t < 37.8)).astype(float); um = np.convolve(um, np.ones(SR) / SR, 'same'); sfx += lp(noise(D), 0.01) * 4 * um * 0.25
for k in range(40): add(sfx, 28 + rng.random() * 9.5, (lambda f: (lambda tt: 0.12 * np.sin(2 * np.pi * f * tt * (1 + tt * 6)) * np.exp(-tt * 30))(np.arange(int(0.12 * SR)) / SR))(500 + rng.random() * 900))
# --- 足音
step = lambda: lp(noise(0.09), 0.08) * env(int(0.09 * SR), 0.002, 0.07) * 1.6
for k in range(7): add(sfx, 5.0 + k * 0.45, step())
for k in range(3): add(sfx, 14.0 + k * 0.38, step())
for k in range(10): add(sfx, 16.4 + k * 0.22, step(), 0.7)
# --- 棒でつつく（コツコツ）
for k in range(6): add(sfx, 9.8 + k * 0.7, tone(1400, 0.06, 60, 0.25) + tone(900, 0.06, 50, 0.15))
# --- ポン（魚を渡す・箱をもらう）
pon = lambda f=880: tone(f, 0.25, 14, 0.3) + tone(f * 1.5, 0.25, 18, 0.12)
add(sfx, 15.6, pon(700)); add(sfx, 51.7, pon(990))
# --- 水しぶき
splash = lambda: lp(noise(0.7), 0.25) * np.exp(-np.arange(int(0.7 * SR)) / SR * 6) * 0.9
add(sfx, 21.4, splash()); add(sfx, 23.8, splash()); add(sfx, 56.4, splash(), 0.7)
# --- ジャンプ（ボヨン）
tt = np.arange(int(0.35 * SR)) / SR; add(sfx, 26.8, 0.3 * np.sin(2 * np.pi * (200 * tt + 900 * tt ** 2)) * np.exp(-tt * 8))
# --- キラキラ（竜宮城・ごちそう・おしまい）
def sparkle(d=1.2, base=1500, n=10):
    x = np.zeros(int(d * SR))
    for k in range(n): i = int(k / n * (d - 0.3) * SR); y = tone(base * (1 + (k % 5) * 0.25), 0.3, 12, 0.12); x[i:i + len(y)] += y[:len(x) - i]
    return x
add(sfx, 33.6, sparkle(1.6)); add(sfx, 38.4, sparkle(1.0, 1800, 8)); add(sfx, 70.9, sparkle(1.4, 1200, 8))
# --- たいこ（宴）
for k in range(8): add(sfx, 38.6 + k * 0.55, tone(110, 0.3, 14, 0.5) + np.pad(lp(noise(0.05), 0.2) * 0.3, (0, int(0.25 * SR))))
# --- 季節が変わるシュッ
for k in range(4): x = noise(0.5) * np.sin(np.linspace(0, np.pi, int(0.5 * SR))) ** 2; add(sfx, 43.0 + k * 0.87, x - lp(x, 0.08), 0.12)
# --- 頭にもくもく（思い出す）
add(sfx, 47.0, tone(520, 0.4, 6, 0.12) + tone(780, 0.4, 6, 0.08))
# --- フタ・ボフン（煙）
add(sfx, 62.2, tone(300, 0.2, 10, 0.2)); boom = lp(noise(2.5), 0.05) * np.exp(-np.arange(int(2.5 * SR)) / SR * 1.6) * 3 + tone(70, 2.5, 3, 0.6)
add(sfx, 62.6, boom)
# --- 年をとる（下がっていく音）
tt = np.arange(int(1.6 * SR)) / SR; add(sfx, 65.8, 0.18 * np.sin(2 * np.pi * (1200 * tt - 330 * tt ** 2)) * np.exp(-tt * 1.5))
# --- カモメ
for t0 in (68.5, 69.1): tt = np.arange(int(0.35 * SR)) / SR; add(sfx, t0, 0.08 * np.sin(2 * np.pi * (1800 - 900 * tt) * tt) * np.sin(np.pi * tt / 0.35))
# ---------- BGM（琴っぽい音・和の音階） ----------
def koto(f, d=1.6, a=0.22):
    n = int(d * SR); p = max(2, int(SR / f)); buf = rng.uniform(-1, 1, p); out = np.zeros(n)
    for i in range(n): out[i] = buf[i % p]; buf[i % p] = 0.996 * 0.5 * (buf[i % p] + buf[(i + 1) % p])
    return a * out * env(n, 0.001, 0.3)
def pad(f, d, a=0.05):
    tt = np.arange(int(d * SR)) / SR; return a * (np.sin(2 * np.pi * f * tt) + 0.5 * np.sin(2 * np.pi * f * 2.003 * tt)) * env(len(tt), 1.0, 1.5)
D4 = 293.66; st = lambda n: D4 * 2 ** (n / 12)
YO = [0, 2, 5, 7, 9, 12, 14, 17]; IN = [0, 1, 5, 7, 8, 12, 13, 17]
def part(t0, t1, scale, bpm, mel, low, seq_pad=None, vol=1.0):
    x = np.zeros(int((t1 - t0 + 3) * SR)); beat = 60 / bpm; k = 0; tt = 0
    while tt < t1 - t0:
        nidx = mel[k % len(mel)]
        if nidx is not None:
            y = koto(st(scale[nidx]) * 2, 1.5, 0.2); i = int(tt * SR); x[i:i + len(y)] += y[:len(x) - i]
        if k % 4 == 0:
            y = koto(st(scale[low[(k // 4) % len(low)]]) / 2, 2.0, 0.22); i = int(tt * SR); x[i:i + len(y)] += y[:len(x) - i]
        tt += beat; k += 1
    if seq_pad:
        for (a, b, n) in seq_pad: y = pad(st(scale[n]), b - a); i = int(a * SR); x[i:i + len(y)] += y[:len(x) - i]
    e = np.ones(len(x)); fi, fo = int(1.0 * SR), int(1.0 * SR); e[:fi] = np.linspace(0, 1, fi); end = int((t1 - t0) * SR); e[end:] = 0; e[end - fo:end] *= np.linspace(1, 0, fo)
    add(bgm, t0, x * e * vol)
part(0.0, 28.5, YO, 92, [4, 3, 2, None, 3, 4, 5, None, 4, 2, 1, None, 2, 3, 0, None], [0, 3, 0, 2])
part(27.5, 51.5, YO, 66, [5, None, 7, 6, None, 4, 5, None, 3, None, 4, 2, None, None, 3, None], [0, 2, 3, 0], [(0, 8, 0), (8, 16, 3), (16, 24, 2)])
part(50.5, 62.4, IN, 60, [4, None, 3, None, 2, None, 1, 2, None, None, 0, None], [0, 1])
part(64.5, 74.0, IN, 54, [2, None, 1, None, 0, None, None, None, 4, None, 3, 2], [0, 0], [(0, 9, 0)], 0.9)
# ---------- 声 ----------
def readwav(p):
    w = wave.open(p); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    if w.getnchannels() == 2: a = a[::2]
    return np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
for v in json.load(open('audio/voices.json')): add(vox, v['t'], readwav(v['f']), v['vol'])
mix = sfx * 0.8 + bgm * 0.55 + vox * 1.0
mix /= max(1e-6, np.abs(mix).max()) / 0.9
o = wave.open('audio/mix_raw.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
print('ok')
