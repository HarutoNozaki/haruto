import wave, numpy as np
SR = 48000; D = 11.5; out = np.zeros(int(SR * D))
def rd(p):
    w = wave.open(p); sr = w.getframerate(); y = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    return np.interp(np.arange(int(len(y) * SR / sr)) * sr / SR, np.arange(len(y)), y)
def put(y, t, g=1.0):
    i = int(t * SR); n = min(len(y), len(out) - i); out[i:i + n] += y[:n] * g
for i, t in enumerate([0.4, 3.06, 8.3], 1): put(rd(f'audio/o{i}.wav'), t)
tt = lambda d: np.arange(int(SR * d)) / SR
def pop(): t = tt(0.12); return np.sin(2 * np.pi * (500 + 1800 * t / 0.12) * t) * np.exp(-t * 30) * 0.35
def click(): t = tt(0.05); return np.random.randn(len(t)) * np.exp(-t * 120) * 0.4
def chime(): t = tt(0.9); return sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 5) for f in (1318, 1976)) * 0.18
def ding(): t = tt(1.0); return (np.sin(2 * np.pi * 1568 * t) + 0.5 * np.sin(2 * np.pi * 2093 * t)) * np.exp(-t * 4) * 0.2
for t in (0.2, 3.3, 4.3, 8.3): put(pop(), t)
put(click(), 5.4); put(chime(), 5.42); put(click(), 6.7); put(ding(), 6.72)
fade = np.ones_like(out); n = int(SR * 1.0); fade[-n:] = np.linspace(1, 0, n); out *= fade
w = wave.open('audio/outro_mix.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
