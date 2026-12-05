# 歴史の教科書 第1話 効果音・BGM・声・ナレーション → audio/mix_raw.wav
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
def ma(x, k):
    c = np.concatenate(([0.0], np.cumsum(x))); h = k // 2; i = np.arange(len(x)); lo = np.clip(i - h, 0, len(x)); hi = np.clip(i - h + k, 0, len(x)); return (c[hi] - c[lo]) / k
def noise(d): return rng.standard_normal(int(d * SR))
def tone(f, d, dec=6, a=0.3): tt = np.arange(int(d * SR)) / SR; return a * np.sin(2 * np.pi * f * tt) * np.exp(-tt * dec)
def gate(a, b, fade=0.5): g = np.zeros(N); i0, i1 = int(a * SR), int(min(b, D) * SR); g[i0:i1] = 1; k = int(fade * SR); return ma(g, k)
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
def gulp(): tt = np.arange(int(0.18 * SR)) / SR; return 0.3 * np.sin(2 * np.pi * (180 - 300 * tt) * tt) * np.exp(-tt * 18)
def snore(d=3.0): tt = np.arange(int(d * SR)) / SR; return lp(noise(d), 0.03) * 3 * (np.sin(2 * np.pi * 0.45 * tt) ** 8)
def knock(): return tone(420, 0.12, 40, 0.4) + np.pad(lp(noise(0.05), 0.2) * 0.5, (0, int(0.12 * SR) - int(0.05 * SR)))
fire = lambda d: lp(noise(d), 0.05) * 1.2 + (rng.random(int(d * SR)) > 0.9995) * rng.standard_normal(int(d * SR)) * 0.8
NOFF = {}
for n in NARR: NOFF.setdefault(n['scene'], []).append(n['off'])
off = lambda sc, k: NOFF[sc][k] if k < len(NOFF[sc]) else 0
wind = lambda d: lp(noise(d), 0.02) * 3
sfx += wind(D) * 0.15 * (gate(S[9], S[12]))
def chalk(d):  # チョークのカリカリ
    n = int(d * SR); x = noise(d); x = x - lp(x, 0.3); tt = np.arange(n) / SR
    return 0.5 * x * (0.35 + 0.65 * (np.sin(2 * np.pi * 9 * tt) > 0.2)) * env(n, 0.01, 0.03)
for k in range(3): add(sfx, S[0] + 4.9 + k * 0.2, chalk(0.16), 0.9)
add(sfx, S[0] + 5.5, chalk(0.2), 0.7)
for k in range(7): add(sfx, S[0] + 0.2 + k * 0.114, chalk(0.1), 0.9)
for k in range(6): add(sfx, S[0] + 1.1 + k * 0.267, chalk(0.22), 1.0)
add(sfx, S[0] + 2.7, chalk(0.25), 1.0); add(sfx, S[0] + 2.82, chalk(0.13), 0.8)
add(sfx, S[0] + 3.0, knock(), 1.6); add(sfx, S[0] + 6.0, knock(), 1.6); add(sfx, S[0] + 6.05, sparkle(0.6, 1500, 5)); add(sfx, S[0] + 7.85, whoosh(0.3), 1.4)
for k in range(5): add(sfx, S[0] + 8.15 + k * 0.14, pon(600 + k * 120))
add(sfx, S[0] + 9.3, thud(), 1.2); add(sfx, S[0] + 9.3, sting(440, 1.0)); add(sfx, S[0] + off(0, 3) + 4.2, thud(), 0.8)
for k in range(4): add(sfx, S[1] + 0.3 + k * 0.9, pon(700 + k * 100))
add(sfx, S[2] + 0.5, whoosh(1.2), 1.2); add(sfx, S[2] + 1.6, pon(600)); add(sfx, S[2] + 2.6, sparkle(1.0, 1400)); add(sfx, S[2] + 4.2, pon(800))
add(sfx, S[3] + 1.0, whoosh(1.6), 1.0); add(sfx, S[3] + 2.6, sting(523)); add(sfx, S[3] + off(3, 1) + 1.4, pon(900)); add(sfx, S[3] + off(3, 2) + 0.4, thud(), 0.7)
sfx += fire(D) * 0.25 * (gate(S[4], S[5]) + gate(S[6], S[7]))
add(sfx, S[4] + 0.6, pon(600)); add(sfx, S[4] + 1.8, sting(392)); add(sfx, S[4] + 4.0, pon(800)); add(sfx, S[4] + 5.0, pon(900))
for a in (1.2, 2.2, 3.2): add(sfx, S[5] + a, knock(), 1.2); add(sfx, S[5] + a, clang(), 0.15)
add(sfx, S[5] + 4.0, sparkle(1.0, 1600)); add(sfx, S[5] + off(5, 1) + 0.2, thud(), 0.7)
for k in range(3): add(sfx, S[6] + 0.6 + k * 1.5, pon(600 + k * 120))
add(sfx, S[7] + 0.6, sparkle(1.0, 1400)); add(sfx, S[7] + 3.6, pon(800)); add(sfx, S[7] + off(7, 1), whoosh(2.5), 1.0); add(sfx, S[7] + off(7, 1) + 1.0, sting(523))
add(sfx, S[8] + 0.6, pon(700)); add(sfx, S[8] + 4.6, pon(800)); add(sfx, S[8] + 5.8, pon(900))
add(sfx, S[9] + 0.4, pon(700)); add(sfx, S[9] + off(9, 1) + 0.8, sting(330, 1.2)); add(sfx, S[9] + off(9, 2) + 1.6, sting(523))
for k in range(5): add(sfx, S[10] + 0.5 + k * 1.1, thud(), 0.5)
add(sfx, S[10] + off(10, 1) + 0.4, pon(700)); add(sfx, S[10] + off(10, 1) + 2.0, pon(800)); add(sfx, S[10] + off(10, 1) + 3.2, sparkle(1.0, 1500))
for k in range(3): add(sfx, S[11] + 0.8 + k * 1.0, pon(600 + k * 120))
add(sfx, S[11] + 4.8, sting(440))
add(sfx, S[12] + 0.3, sting(330, 1.4)); add(sfx, S[12] + off(12, 1), thud(), 0.8)
add(sfx, S[13] + 0.6, pon(700)); add(sfx, S[13] + 2.3, sparkle(1.2, 1600)); add(sfx, S[13] + off(13, 1) + 0.3, pon(800)); add(sfx, S[13] + off(13, 1) + 6.0, thud(), 0.9); add(sfx, S[13] + off(13, 2) + 0.4, sting(523))
add(sfx, S[14] + 0.6, pon(700)); add(sfx, S[14] + 2.0, splash(1.5), 1.2); add(sfx, S[14] + off(14, 1) + 0.3, sting(587))
add(sfx, S[15] + 1.2, sparkle(1.0, 1500)); add(sfx, S[15] + 3.4, thud(), 0.6); add(sfx, S[15] + off(15, 1) + 0.3, pon(700)); add(sfx, S[15] + off(15, 1) + 1.0, pon(800)); add(sfx, S[15] + off(15, 1) + 2.4, sting(523)); add(sfx, S[15] + off(15, 2), pon(900))
for k in range(5): add(sfx, S[16] + 0.3 + k * 0.5, pon(700 + k * 80))
add(sfx, S[16] + 8.2, sting(523))
add(sfx, S[17] + 0.3, pon(880)); add(sfx, S[17] + 1.2, pon(1000)); add(sfx, S[17] + 2.6, pon(1100)); add(sfx, S[17] + 3.4, sparkle(0.8, 1600)); add(sfx, S[17] + off(17, 1) + 1.4, sparkle(1.0, 1500)); add(sfx, S[17] + off(17, 1) + 4.4, pon(700)); add(sfx, S[17] + off(17, 1) + 5.3, pon(800)); add(sfx, S[17] + off(17, 1) + 6.2, pon(900)); add(sfx, S[17] + off(17, 2) + 0.2, sparkle(1.0, 1500))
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
part(0.0, S[2] - 0.3, YO, 120, [4, 5, 6, None, 5, 4, 3, None, 4, 5, 7, None, 6, 5, 4, None], [0, 3, 2, 0], 0.9)
part(S[2], S[4] - 0.3, YO, 100, [2, None, 3, 4, None, 3, 2, None, 1, None, 2, 3, None, 2, 0, None], [0, 3, 0, 2], 0.8)
part(S[4], S[7] - 0.3, YO, 108, [4, 3, 2, None, 3, 4, 5, None, 4, 3, 2, None, 1, 2, 0, None], [0, 2, 0, 3], 0.8)
part(S[7], S[9] - 0.3, YO, 116, [5, None, 6, 7, None, 6, 5, None, 4, None, 5, 6, None, 4, 3, None], [0, 3, 2, 0], 0.8)
part(S[9], S[12] - 0.3, YO, 96, [2, None, 1, None, 2, None, 3, None, 2, None, 1, None], [0, 0, 3, 0], 0.8, 1)
part(S[12], S[15] - 0.3, IN, 104, [2, 3, 4, None, 4, 3, 2, None, 1, 2, 3, None, 2, 1, 0, None], [0, 1, 0, 3], 0.8)
part(S[15], S[17] - 0.3, YO, 112, [4, 5, 6, None, 5, 4, 3, None, 4, 5, 7, None, 6, 5, 4, None], [0, 3, 2, 0], 0.7)
part(S[17], S[18] - 0.5, YO, 100, [5, None, 4, 3, None, 4, 5, None, 6, None, 5, 4, None, 3, 2, None], [0, 3, 2, 0], 0.7)
# ---------- 声・ナレーション ----------
def readwav(p):
    w = wave.open(p); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    if w.getnchannels() == 2: a = a[::2]
    return np.interp(np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
for v in json.load(open('audio/voices.json')):
    v['t'] = ST[v['sc']] + v['off']; under = any(a - 0.1 <= v['t'] <= b for a, b in NW); add(vox, v['t'], readwav(v['f']), v['vol'] * (0.45 if under else 1.0))
nar = np.zeros(N); duck = np.ones(N)
for n, (a, b) in zip(NARR, NW):
    add(nar, a, readwav(n['f']), 1.0); i0, i1 = int(a * SR), min(N, int(b * SR)); duck[i0:i1] = 0.45
duck = ma(duck, int(0.3 * SR))
sfx = np.tanh(sfx * 2) / 2
spk = np.zeros(N, bool)
for a, b in NW: spk[int(a * SR):min(N, int(b * SR))] = True
rms = lambda x, m: np.sqrt(np.mean(x[m] ** 2) + 1e-12)
narL = nar * 3.2; g = 0.15 * rms(narL, spk) / rms(bgm * duck, spk); bgmL = bgm * g * duck
print('BGM/ナレ 話し中 %.0f%%  無音 %.0f%%' % (100 * rms(bgmL, spk) / rms(narL, spk), 100 * rms(bgmL, ~spk) / rms(narL, spk)))
mix = sfx * 0.4 * (0.4 + 0.6 * duck) + bgmL + vox * 0.8 + narL
fo = int(1.0 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-6, np.abs(mix).max()) / 0.9
o = wave.open('audio/mix_raw.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); o.close(); print('ok')

