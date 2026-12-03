# Synthesized SFX (no third-party samples). Uses audio/timeline.json (or estimate) + audio/cues.json.
import json, sys, wave, numpy as np
SR = 48000
cues = json.load(open('audio/cues.json')); tl = json.load(open('audio/tl_dump.json'))
L = tl['lines']; D = tl['duration']
b = lambda i, f: L[i - 1]['start'] + f * (L[i - 1]['end'] - L[i - 1]['start'])
cut = lambda i: cues['cuts'][i - 1]
out = np.zeros(int(D * SR) + SR); rng = np.random.default_rng(11)
def add(t0, x, g):
    k = int(max(0, t0) * SR)
    if k >= len(out): return
    out[k:k + len(x)] += g * x[:len(out) - k]
T = lambda d: np.arange(int(d * SR)) / SR
def env(d, a, r): t = T(d); return np.minimum(1, t / a) * np.exp(-t / r)
def noise(d, smooth=6): return np.convolve(rng.normal(0, 1, int(d * SR)), np.ones(smooth) / smooth, 'same')
def pop(): t = T(0.08); return np.sin(2 * np.pi * np.cumsum(900 - 5000 * t) / SR) * env(0.08, 0.002, 0.02)
def boing(): t = T(0.35); return np.sin(2 * np.pi * np.cumsum(220 + 180 * np.sin(t * 40) * np.exp(-t * 6)) / SR) * env(0.35, 0.005, 0.12)
def coin():
    t = T(0.45); x = np.where(t < 0.08, np.sign(np.sin(2 * np.pi * 988 * t)), np.sign(np.sin(2 * np.pi * 1319 * t))); return x * 0.35 * np.exp(-np.maximum(0, t - 0.08) / 0.12)
def whoosh(d=0.35): t = T(d); return noise(d, 30) * np.sin(np.pi * t / d) ** 2
def ding(f=880): t = T(1.0); return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * f * 1.5 * t)) * np.exp(-t / 0.3)
def thud(): t = T(0.3); return (np.sin(2 * np.pi * 80 * t) + 0.4 * rng.normal(0, 1, len(t)) * np.exp(-t / 0.015)) * np.exp(-t / 0.08)
def cheer(d=2.5):
    x = np.zeros(int(d * SR))
    for k in range(40):
        f0 = rng.uniform(250, 600); st = rng.uniform(0, d - 0.5); dd = rng.uniform(0.25, 0.5); t = T(dd)
        v = np.sin(2 * np.pi * np.cumsum(f0 * (1 + 0.25 * np.sin(np.pi * t / dd))) / SR) * np.sin(np.pi * t / dd) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 30 * t)))
        i = int(st * SR); x[i:i + len(v)] += v * 0.08
    return x + noise(d, 4) * 0.05 * np.sin(np.pi * T(d) / d)
def clap(): return noise(0.07, 6) * env(0.07, 0.001, 0.015)
def crowd(d): return noise(d, 40) * 0.6 * np.minimum(1, T(d) / 0.5) * np.minimum(1, (d - T(d)) / 0.5)
def sad(): # descending two-note "womp"
    t = T(0.9); f = np.where(t < 0.4, 392, 330); return np.sign(np.sin(2 * np.pi * f * t)) * 0.25 * np.exp(-((t % 0.45)) / 0.25) * np.minimum(1, (0.9 - t) / 0.1)
def rise(d=1.2): t = T(d); return np.sin(2 * np.pi * np.cumsum(300 + 900 * t / d) / SR) * 0.5 * np.minimum(1, t / 0.05) * np.minimum(1, (d - t) / 0.1)
def register(): return np.concatenate([clap() * 0.5, np.zeros(int(0.03 * SR)), coin()])
def rain(d): return noise(d, 3) * 0.3 * np.minimum(1, T(d) / 0.4) * np.minimum(1, (d - T(d)) / 0.4)
def rumble(): t = T(1.6); return noise(1.6, 300) * 6 * np.exp(-t / 0.5)
def creak(d=1.2): t = T(d); return np.sign(np.sin(2 * np.pi * np.cumsum(90 + 40 * np.sin(2 * np.pi * 3 * t)) / SR)) * 0.2 * np.sin(np.pi * t / d)
def tick(): t = T(0.03); return np.sin(2 * np.pi * 2400 * t) * np.exp(-t / 0.006)
def chime(): # two-tone pleasant
    return np.concatenate([ding(784)[:int(0.25 * SR)], ding(1046)])
def merge(ts, gap=0.25):
    r = []
    for t in ts:
        if not r or t - r[-1] > gap: r.append(t)
    return r

# generic: whoosh on cuts, pops, stamps
for c in cues['cuts'][1:]: add(c - 0.12, whoosh(0.3), 0.06)
for p in merge(cues['pop']): add(p, pop(), 0.10)
for s in merge(cues['stamp'], 0.6): add(s, thud(), 0.35)

# scene-specific
for k in range(5): add(b(1, 0.55) + k * 0.06, coin(), 0.06)
add(b(1, 0.62), boing(), 0.10)
for k in range(4): add(b(2, 0.78) + 0.35 + k * 0.05, coin(), 0.06)
add(b(2, 0.86), ding(1046), 0.06)
add(cut(3), chime(), 0.05)
add(cut(5), cheer(3.0), 0.45); add(cut(5), crowd(4.0), 0.04)
add(b(6, 0.72), boing(), 0.14)
add(cut(7), crowd(cut(8) - cut(7)), 0.05); add(b(7, 0.62), cheer(2.0), 0.35)
for k in range(8): add(cut(7) + 0.3 + k * 0.35, clap(), 0.05)
add(b(8, 0.3), sad(), 0.10); add(cut(8), rain(cut(9) - cut(8)), 0.02)
add(b(9, 0.55), thud(), 0.25); add(b(9, 0.62), boing(), 0.08)
add(cut(10) + 0.3, ding(660), 0.06)
for k in range(9): add(cut(12) + k * 0.35 + 0.3, tick(), 0.12)
for k in range(12): add(b(13, 0.1) + k * 0.2, tick(), 0.08)
add(b(14, 0.8), sad(), 0.08)
add(b(15, 0.75), ding(988), 0.05)
add(cut(17) + 0.3, ding(660), 0.06)
add(b(19, 0.4), sad(), 0.07)
for k in range(6): add(b(20, 0.3) + k * 0.12, coin(), 0.05)
add(b(21, 0.55), rise(1.6), 0.06)
for f in (0.0, 0.28, 0.45): add(b(22, f), register(), 0.10)
add(b(22, 0.75), boing(), 0.10)
add(b(23, 0.35), whoosh(1.2), 0.06); add(b(23, 0.6), sad(), 0.07)
for k in range(5): add(b(25, 0.5) + k * 0.2, whoosh(0.25), 0.05)
add(b(26, 0.55), chime(), 0.05)
for k in range(5): add(cut(28) + 0.2 + k * 0.35, whoosh(1.2), 0.05)
add(cut(29), crowd(cut(30) - cut(29)), 0.04); add(b(29, 0.6), rise(1.4), 0.05)
add(cut(31) + 0.3, rumble(), 0.25); add(cut(31) + 2.5, rumble(), 0.18); add(cut(31), rain(cut(32) - cut(31)), 0.03)
add(b(33, 0.5), sad(), 0.06)
add(cut(34) + 0.3, whoosh(0.5), 0.08); add(cut(34) + 1.4, thud(), 0.15)
add(b(37, 0.0), chime(), 0.05)
add(b(41, 0.5), creak(1.4), 0.08)
add(b(44, 0.45), chime(), 0.05)
add(b(45, 0.55), ding(1175), 0.06)
add(cut(47), cheer(2.5), 0.3)

out += noise(len(out) / SR, 200) * 0.003
out = np.clip(out, -1, 1)[:int(D * SR)]
w = wave.open('audio/sfx.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('sfx', D)
