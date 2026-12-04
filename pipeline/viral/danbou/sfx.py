# カットごとに「ポン」、答え(2行目)に「ジャン」。 audio/sfx.wav
import json, wave, numpy as np
SR = 48000; T = json.load(open('audio/timeline.json')); D = T['duration']
y = np.zeros(int(D * SR) + SR)
def add(t, x):
    i = int(t * SR); y[i:i + len(x)] += x[:len(y) - i]
def pon(f=880, d=0.12, a=0.25):
    t = np.arange(int(d * SR)) / SR; return a * np.sin(2 * np.pi * f * t * (1 + 0.6 * np.exp(-t * 40))) * np.exp(-t * 30)
def jan():
    t = np.arange(int(0.7 * SR)) / SR; return 0.18 * sum(np.sin(2 * np.pi * f * t) for f in (523, 659, 784, 1047)) * np.exp(-t * 4)
for i, l in enumerate(T['lines']):
    add(max(0, l['start'] - 0.12), pon(700 + 60 * i))
add(T['lines'][1]['caps'][0]['s'] + 0.3, jan()); add(T["lines"][7]['caps'][0]['s'] + 1.2, jan())
o = wave.open('audio/sfx.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); o.close()
