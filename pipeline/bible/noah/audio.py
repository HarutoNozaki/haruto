# 聖書アニメ「ノアの方舟」効果音・映画風BGM（すべて合成のオリジナル）・ナレーション → audio/mix_raw.wav
import json, wave, numpy as np
TM = json.load(open('audio/timing.json')); S = TM['ST']
NARR = json.load(open('audio/narr.json'))
SR = 48000; D = S[-1]; N = int(D * SR); rng = np.random.default_rng(7)
NOFF = {}
for n in NARR: NOFF.setdefault(n['scene'], []).append(n['off'])
off = lambda sc, k: NOFF[sc][k] if k < len(NOFF[sc]) else 0
sfx = np.zeros(N); mus = np.zeros(N)
def add(buf, t0, x, g=1.0):
    i = int(t0 * SR)
    if i < 0: x = x[-i:]; i = 0
    n = min(len(x), N - i)
    if n > 0: buf[i:i + n] += g * x[:n]
def ma(x, k):
    k = max(1, int(k)); c = np.concatenate(([0.0], np.cumsum(x))); h = k // 2; i = np.arange(len(x)); lo = np.clip(i - h, 0, len(x)); hi = np.clip(i - h + k, 0, len(x)); return (c[hi] - c[lo]) / k
def lp(x, k): return ma(ma(x, k), k)
def noise(d): return rng.standard_normal(int(d * SR))
def gate(a, b, fade=1.0):
    g = np.zeros(N); i0, i1 = int(max(0, a) * SR), int(min(b, D) * SR); g[i0:i1] = 1; return ma(g, fade * SR)
def env(n, a, r): e = np.ones(n); na, nr = max(1, int(a * SR)), max(1, int(r * SR)); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
# ---------- 環境音 ----------
def slow_noise(d, k):  # ゆっくり変わる量
    return np.interp(np.arange(int(d * SR)), np.linspace(0, int(d * SR), int(d * 4) + 2), rng.random(int(d * 4) + 2)) ** k
rainb = noise(D); rain_hi = rainb - lp(rainb, 6); rain_lo = lp(rainb, 40)
ext = gate(S[0], S[0] + off(0, 4) - 0.4) + gate(S[7] + off(7, 3), S[9] - 0.3) + gate(S[1], S[2] - 0.5) * 0.3
inside = gate(S[0] + off(0, 4) - 0.4, S[1]) + gate(S[9], S[10])
sfx += rain_hi * 0.22 * ext + rain_lo * 0.5 * ext + lp(rainb, 120) * 1.4 * inside
sea = lp(noise(D), 300) * 6 * (0.5 + 0.5 * np.sin(2 * np.pi * np.arange(N) / SR * 0.12))
sfx += sea * (gate(S[0], S[0] + off(0, 4)) + gate(S[8] + off(8, 2), S[9]) + 0.4 * gate(S[10], S[11]))
wind = lp(noise(D), 60) * 2.5 * (0.6 + 0.4 * np.sin(2 * np.pi * np.arange(N) / SR * 0.2))
sfx += wind * (gate(S[3], S[4]) * 0.4 + gate(S[4], S[5]) * 0.5 + gate(S[10], S[11]) * 0.9 + gate(S[13], S[14]) * 0.4)
crowd = (noise(D) - lp(noise(D), 3)); crowd = lp(crowd, 2) * (0.4 + 0.6 * lp(rng.random(N) > 0.9995, 2000) * 20)
sfx += crowd * 0.25 * (gate(S[2], S[3]) + gate(S[5] + off(5, 4) - 0.4, S[6]))
def thunder(d=4.0, big=1.0):
    x = lp(noise(d), 30) * 8; e = np.exp(-np.arange(len(x)) / SR * 1.1) * (1 + 0.6 * np.sin(np.arange(len(x)) / SR * 9)); e[:int(0.03 * SR)] *= np.linspace(0, 1, int(0.03 * SR))
    crack = (noise(0.25) - lp(noise(0.25), 4)) * np.exp(-np.arange(int(0.25 * SR)) / SR * 12) * 1.5
    out = x * e * big; out[:len(crack)] += crack * big; return out
for a in (5.2, 13.6, 24.0): add(sfx, S[0] + a, thunder(4.5), 1.0)
for a in (1.2, 9.5, 17.0, 26.0): add(sfx, S[8] + a, thunder(4.5), 1.0)
add(sfx, S[2] + off(2, 3) + 2.5, thunder(5, 0.6))
add(sfx, S[7] + off(7, 3), thunder(6, 0.5))
def knock(f=180, d=0.18): tt = np.arange(int(d * SR)) / SR; return (0.6 * np.sin(2 * np.pi * f * tt) + 0.5 * (lp(noise(d), 2))) * np.exp(-tt * 28)
t5a, t5b = S[5], S[5] + off(5, 4) - 0.4
tk = (np.pi / 2 + 2 * np.pi * np.arange(2000)) / 9
for t in tk:
    if t5a + 0.3 < t < t5b: add(sfx, t, knock(170), 0.5); add(sfx, t + 0.31, knock(210), 0.35)
def thud(f=55, d=0.9): tt = np.arange(int(d * SR)) / SR; return 0.9 * np.sin(2 * np.pi * f * (1 - 0.3 * tt) * tt) * np.exp(-tt * 5) + lp(noise(d), 8) * np.exp(-tt * 14) * 2
add(sfx, S[7] + off(7, 1) + 7.45, thud(48, 2.0), 2.2)
for k in range(40): add(sfx, S[6] + 1.5 + k * 0.62, thud(40, 0.5), 0.25)  # 足音
def flap(d=0.12): tt = np.arange(int(d * SR)) / SR; return (noise(d) - lp(noise(d), 3)) * np.sin(np.pi * tt / d) * 0.6
for k in range(26): add(sfx, S[11] + 1.0 + k * 0.33, flap(), 0.6)
for k in range(14): add(sfx, S[11] + off(11, 1) + k * 0.35, flap(), 0.5)
for k in range(14): add(sfx, S[11] + off(11, 3) + 0.5 + k * 0.35, flap(), 0.6)
gush = lp(noise(S[8 + 1] - S[8]), 4) * 1.5; add(sfx, S[8] + 0.6, gush * env(len(gush), 1.0, 2.0), 0.5)
fire = lp(noise(D), 5) * 1.5 + (rng.random(N) > 0.9993) * rng.standard_normal(N) * 1.2
sfx += fire * 0.35 * gate(S[12] + off(12, 1) + 1, S[13])
creak_t = np.arange(N) / SR; creak = np.sin(2 * np.pi * (90 + 20 * np.sin(creak_t * 0.7)) * creak_t) * (np.sin(creak_t * 0.7) > 0.95) * 0.15
sfx += creak * inside
def whoosh(d=1.2): x = noise(d); x = x - lp(x, 6); return x * np.sin(np.linspace(0, np.pi, len(x))) ** 2 * 0.6
add(sfx, S[1] + 0.3, whoosh(1.8), 0.8)
# ---------- 音楽（低い弦・ティンパニ・合唱風パッド・ハープ） ----------
MS = 12000
def hz(n): return 440 * 2 ** ((n - 69) / 12)
NAMES = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def ch(name, base=50):  # 'Dm','Bb','F','C','Gm','A' → MIDI notes
    r = NAMES[name[0]] + (-1 if len(name) > 1 and name[1] == 'b' else 0); minor = name.endswith('m')
    root = base + ((r - base) % 12); return [root - 12, root, root + (3 if minor else 4), root + 7, root + 12]
def pad(t0, t1, chords, per, vol=1.0, bright=4, vib=0.0, att=1.5):
    d = t1 - t0; n = int(d * MS); tt = np.arange(n) / MS; y = np.zeros(n)
    for ci in range(int(np.ceil(d / per))):
        a = ci * per; notes = ch(chords[ci % len(chords)]); i0, i1 = int(a * MS), min(n, int((a + per + 1.2) * MS))
        if i0 >= n: break
        seg = tt[i0:i1] - a; e = np.minimum(1, seg / att) * np.minimum(1, np.maximum(0, (per + 1.2 - seg) / 1.2))
        for m in notes:
            f = hz(m)
            for dt in (-0.12, 0.12):
                ph = 2 * np.pi * f * (1 + dt / 100) * seg + vib * np.sin(2 * np.pi * 5.2 * seg) * 0.003 * f * 2 * np.pi / 5.2
                y[i0:i1] += e * sum(np.sin(h * ph) / h ** 1.5 for h in range(1, bright + 1)) * 0.11
    y *= np.minimum(1, tt / 2) * np.minimum(1, (d - tt) / 2.5)
    add(mus, t0, np.interp(np.arange(int(d * SR)) / SR, tt, y), vol)
def ostinato(t0, t1, roots, bpm=96, vol=1.0):
    d = t1 - t0; beat = 60 / bpm / 2; x = np.zeros(int((d + 1) * SR)); k = 0; tt = 0.0
    while tt < d:
        f = hz(roots[(k // 8) % len(roots)] - 12 + (12 if k % 4 == 2 else 0)); n = int(beat * 0.95 * SR); s = np.arange(n) / SR
        y = (np.sin(2 * np.pi * f * s) + 0.5 * np.sin(4 * np.pi * f * s) + 0.25 * np.sin(6 * np.pi * f * s)) * np.exp(-s * 6) * 0.25 * (1.2 if k % 8 == 0 else 0.85)
        i = int(tt * SR); x[i:i + n] += y[:len(x) - i]; tt += beat; k += 1
    e = np.minimum(1, np.arange(len(x)) / SR / 2) * np.clip((d - np.arange(len(x)) / SR) / 2, 0, 1); add(mus, t0, x * e, vol)
def timp(t, g=1.0): d = 2.0; s = np.arange(int(d * SR)) / SR; y = np.sin(2 * np.pi * 62 * (1 - 0.06 * s) * s) * np.exp(-s * 2.5) + lp(noise(d), 10) * np.exp(-s * 20) * 1.5; add(mus, t, y * 0.7, g)
def harp(t0, t1, chords, per, vol=1.0, step=0.25):
    tt = t0; k = 0
    while tt < t1 - 1:
        notes = ch(chords[int((tt - t0) / per) % len(chords)], 62)[1:]; seq = notes + notes[-2:0:-1]; m = seq[k % len(seq)] + (12 if (k // len(seq)) % 2 else 0)
        d = 1.6; s = np.arange(int(d * SR)) / SR; f = hz(m); y = (np.sin(2 * np.pi * f * s) + 0.3 * np.sin(4 * np.pi * f * s) + 0.1 * np.sin(6 * np.pi * f * s)) * np.exp(-s * 3.2) * 0.12
        add(mus, tt, y, vol); tt += step; k += 1
# シーンごとに
pad(S[0], S[1] + 2, ['Dm', 'Bb', 'Gm', 'A'], 6.0, 0.9, 5); ostinato(S[0] + 3, S[0] + off(0, 4) - 0.2, [50, 46, 43, 45], 92, 0.9)
for a in (5.2, 13.6, 24.0): timp(S[0] + a, 1.0)
timp(S[1] + 0.9, 1.4); pad(S[1], S[2] + 1, ['Dm'], 9, 0.7, 3, vib=1)
pad(S[2], S[3] + 1, ['Dm', 'Bb', 'Gm', 'Dm', 'Bb', 'A'], 7.0, 0.7, 4)
pad(S[3], S[4] + 1, ['F', 'C', 'Dm', 'Bb'], 7.5, 0.65, 3)
pad(S[4], S[5] + 1, ['D', 'G', 'D', 'A', 'Bm' if False else 'G', 'D'], 9.0, 0.6, 3, vib=1); harp(S[4] + off(4, 1), S[4] + off(4, 4), ['D', 'G'], 6, 0.5, 0.5)
pad(S[5], S[6] + 1, ['Dm', 'C', 'Bb', 'C'], 5.0, 0.6, 4); ostinato(S[5] + 1, S[5] + off(5, 4) - 0.4, [50, 48, 46, 48], 104, 0.55)
pad(S[6], S[7] + 1, ['Bb', 'F', 'C', 'Dm'], 6.0, 0.75, 4); harp(S[6] + 2, S[7] - 1, ['Bb', 'F', 'C', 'Dm'], 6.0, 0.45, 0.3)
pad(S[7], S[8] + 1, ['Dm', 'Dm', 'Bb', 'A'], 6.5, 0.6, 3); timp(S[7] + off(7, 1) + 7.45, 1.2)
pad(S[8], S[9] + 1, ['Dm', 'Bb', 'Gm', 'A'], 4.5, 1.0, 5); ostinato(S[8], S[9] - 0.5, [50, 46, 43, 45], 108, 1.0)
for a in (1.2, 9.5, 17.0, 26.0): timp(S[8] + a, 1.1)
pad(S[9], S[10] + 1, ['Dm', 'Gm', 'Dm', 'A'], 7.0, 0.5, 3)
pad(S[10], S[11] + 1, ['F', 'Gm', 'Bb', 'C'], 6.0, 0.6, 3); harp(S[10] + 4, S[11] - 1, ['F', 'Gm', 'Bb', 'C'], 6.0, 0.4, 0.4)
pad(S[11], S[12] + 1, ['F', 'C', 'Dm', 'Bb'], 6.0, 0.55, 3); harp(S[11] + off(11, 3), S[12] - 1, ['F', 'C', 'Dm', 'Bb'], 6.0, 0.5, 0.28)
pad(S[12], S[13] + 1, ['Bb', 'F', 'C', 'F'], 5.0, 0.6, 3)
pad(S[13], S[14] + 1.5, ['F', 'C', 'Dm', 'Bb', 'F', 'C', 'F'], 4.5, 0.95, 5, vib=1); harp(S[13] + 2, S[14] - 1, ['F', 'C', 'Dm', 'Bb'], 4.5, 0.5, 0.22); timp(S[13] + off(13, 2), 0.6)
harp(S[14] + 1, S[15] - 1, ['F', 'Dm', 'Bb', 'C'], 8.0, 0.35, 0.6); pad(S[14], S[15] + 1, ['F', 'Dm', 'Bb', 'C'], 8.0, 0.35, 2)
pad(S[15], S[16], ['Dm', 'Bb', 'A'], 5.0, 0.8, 4); timp(S[15] + 1.0, 1.0)
# ---------- ナレーション（神の声はエコー） ----------
def readwav(p):
    w = wave.open(p); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    if w.getnchannels() == 2: a = a[::2]
    return np.interp(np.arange(int(len(a) * sr / SR * SR / sr * SR / SR)) * sr / SR if False else np.arange(int(len(a) * SR / sr)) * sr / SR, np.arange(len(a)), a)
def reverb(x):
    y = np.concatenate([x, np.zeros(int(1.6 * SR))]); out = y.copy()
    for dl, g in ((0.043, 0.45), (0.071, 0.38), (0.113, 0.3), (0.167, 0.24), (0.241, 0.18), (0.331, 0.13), (0.47, 0.09), (0.63, 0.06)):
        i = int(dl * SR); out[i:] += g * lp(y[:-i], 3)
    return out * 0.8
nar = np.zeros(N); duck = np.ones(N); spk = np.zeros(N, bool)
for n in NARR:
    a = S[n['scene']] + n['off']; x = readwav(n['f'])
    if n['spk'] == 13: x = reverb(x) * 1.1
    add(nar, a, x, 1.0); i0, i1 = int(a * SR), min(N, int((a + n['dur']) * SR)); duck[i0:i1] = 0.5; spk[i0:i1] = True
duck = ma(duck, 0.4 * SR)
rms = lambda x, m: np.sqrt(np.mean(x[m] ** 2) + 1e-12)
narL = nar * 3.0; mus *= 0.18 * rms(narL, spk) / rms(mus * duck, spk); sfx *= 0.10 * rms(narL, spk) / rms(sfx * duck, spk)
musL = mus * duck; sfxL = np.tanh(sfx * duck * 3) / 3
print('BGM/ナレ 話し中 %.0f%%  無音 %.0f%%  効果音 %.0f%%' % (100 * rms(musL, spk) / rms(narL, spk), 100 * rms(musL, ~spk) / rms(narL, spk), 100 * rms(sfxL, spk) / rms(narL, spk)))
mix = musL + sfxL + narL
fo = int(1.5 * SR); mix[-fo:] *= np.linspace(1, 0, fo)
mix /= max(1e-6, np.abs(mix).max()) / 0.9
o = wave.open('audio/mix_raw.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(mix, -1, 1) * 32767).astype(np.int16).tobytes()); o.close(); print('ok', round(D, 1))
