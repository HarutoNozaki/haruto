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

# scene-specific (smartphone ranking episode)
def siren(d=2.0): t = T(d); f = np.where((t * 2.5) % 1 < 0.5, 880, 660); return np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3 * np.minimum(1, t / 0.1) * np.minimum(1, (d - t) / 0.2)
def train(d): t = T(d); return noise(d, 120) * 2.0 * (0.7 + 0.3 * np.abs(np.sin(2 * np.pi * 1.6 * t))) * np.minimum(1, t / 0.3) * np.minimum(1, (d - t) / 0.5)
def fanfare():
    seq = [(523, 0.12), (659, 0.12), (784, 0.12), (1046, 0.5)]; x = []
    for f, d in seq: t = T(d); x.append((np.sign(np.sin(2 * np.pi * f * t)) * 0.3 + np.sin(2 * np.pi * f * 2 * t) * 0.2) * np.exp(-t / (d * 0.8)))
    return np.concatenate(x)
def drumroll(d=2.0): t = T(d); return noise(d, 4) * 0.6 * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 18 * t))) * (0.4 + 0.6 * t / d)
def rain(d): return noise(d, 3) * 0.3 * np.minimum(1, T(d) / 0.4) * np.minimum(1, (d - T(d)) / 0.4)
def buzz(): t = T(0.5); return np.sign(np.sin(2 * np.pi * 110 * t)) * 0.3 * (t < 0.45)
def ring(d=1.5): t = T(d); return np.sin(2 * np.pi * 1300 * t) * 0.25 * (np.sin(2 * np.pi * 20 * t) > 0) * ((t % 0.8) < 0.5)
# scene-specific (サンタ クイズ型)
def bells(d=2.0):
    x = np.zeros(int(d * SR))
    for k in range(int(d / 0.12)):
        t = T(0.25); f = [1568, 1760, 2093][k % 3]; v = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t / 0.06); i = int(k * 0.12 * SR); x[i:i + len(v)] += v[:len(x) - i] * 0.5
    return x
def quiz(): return np.concatenate([ding(784)[:int(0.18 * SR)], ding(988)[:int(0.18 * SR)], ding(1175)])
def correct(): return np.concatenate([ding(1046)[:int(0.15 * SR)], ding(1318)])
add(0.1, bells(2.5), 0.10); add(b(1, 0.6), rise(0.8), 0.05)
add(b(2, 0.2), bells(1.5), 0.06)
add(b(3, 0.7), fanfare(), 0.08)
for q in (5, 10, 15, 20, 25): add(cut(q) + 0.1, quiz(), 0.08)
for a in (11, 16, 21): add(b(a, 0.98), drumroll(0.9), 0.07)
add(b(6, 0.98), drumroll(0.9), 0.07)
for a in (7, 12, 17, 22, 26): add(cut(a) + 0.25, correct(), 0.09); add(cut(a) + 0.4, cheer(1.6), 0.12)
add(b(9, 0.75), chime(), 0.05)
add(b(14, 0.6), rise(0.9), 0.05)
for k in range(10): add(cut(18) + 0.2 + k * 0.1, tick(), 0.2)
add(b(19, 0.9), buzz(), 0.06)
add(b(24, 0.6), sad(), 0.07)
add(b(25, 0.98), drumroll(0.8), 0.07)
add(cut(27) + 0.6, ring(1.5), 0.06)
add(b(28, 0.7), bells(1.2), 0.05)
add(b(30, 0.6), sad(), 0.05)
add(cut(31), bells(2.5), 0.07)
for k in range(4): add(b(32, 0.35 + k * 0.12), pop(), 0.12)
add(cut(33), cheer(2.0), 0.2); add(cut(33), bells(2.0), 0.06)

out += noise(len(out) / SR, 200) * 0.003
out = np.clip(out, -1, 1)[:int(D * SR)]
w = wave.open('audio/sfx.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype(np.int16).tobytes()); w.close()
print('sfx', D)
