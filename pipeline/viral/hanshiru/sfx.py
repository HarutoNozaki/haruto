# コント用: セリフ頭に「ポン」、計算の黒板に「ピコン」、「……え。」に下降音、オチに「ジャン」。 audio/sfx.wav
import json, wave, numpy as np
SR = 48000; T = json.load(open('audio/timeline.json')); D = T['duration']
y = np.zeros(int(D * SR) + SR)
def add(t, x):
    i = int(t * SR); y[i:i + len(x)] += x[:len(y) - i]
def pon(f=880, d=0.12, a=0.22):
    t = np.arange(int(d * SR)) / SR; return a * np.sin(2 * np.pi * f * t * (1 + 0.6 * np.exp(-t * 40))) * np.exp(-t * 30)
def down():
    t = np.arange(int(0.8 * SR)) / SR; f = 600 * np.exp(-t * 1.5); return 0.2 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 2)
def jan():
    t = np.arange(int(0.8 * SR)) / SR; return 0.18 * sum(np.sin(2 * np.pi * f * t) for f in (523, 659, 784, 1047)) * np.exp(-t * 4)
L = T['lines']
for i, l in enumerate(L):
    if i != 4: add(max(0, l['start'] - 0.12), pon(700 + 60 * i))
add(L[3]['start'] + 0.1, pon(1400, 0.15, 0.25)); add(L[3]['start'] + 1.3, pon(1600, 0.15, 0.25))
add(L[4]['start'], down()); add(L[5]['start'] + 0.55, jan())
o = wave.open('audio/sfx.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
