"""Mix: foley (wood, hide, bamboo, cloth, water, weather) + ambience + music → mix.wav. No voice (a wordless film).
Run from the library root: .venv/bin/python films/noah-ark/mix.py"""
import sys, os, json, numpy as np, soundfile as sf, soxr
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); sys.path.insert(0, ROOT)
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, creak, whoosh, limit, add
from scipy.signal import fftconvolve
D = os.path.dirname(os.path.abspath(__file__))
EV = json.load(open(os.path.join(D, 'events.json'))); DUR = EV['dur']; ev = EV['ev']
N = int(DUR * SR) + SR
fx = np.zeros((N, 2)); amb = np.zeros((N, 2))
rng = np.random.default_rng(5)

def room_ir(d=.7, damp=3000):
    n = int(d * SR); e = np.exp(-np.arange(n) / SR / (d / 6.9)); ir = np.stack([lp(rng.standard_normal(n), damp) * e, lp(rng.standard_normal(n), damp) * e], 1)
    ir[0] = 1; return ir / np.abs(ir).sum(0) * 6
def verb(x, ir, mix=.25):
    y = np.stack([fftconvolve(x[:, c], ir[:, c])[:len(x)] for c in range(2)], 1); return x * (1 - mix) + y * mix

# —— Foley ——
def woodclap(v=1.):       # wooden clapper on a table: opens and closes the show
    d = .5; tt = t_(d)
    x = hp(noise(d), 900) * env_exp(d, .002) * 1.2
    x += sum(a * np.sin(2 * np.pi * f * tt + rng.random() * 6) * env_exp(d, tau) for f, a, tau in [(1150, .7, .03), (2350, .5, .018), (3500, .3, .01), (620, .4, .05)])
    x += np.sin(2 * np.pi * 140 * tt) * env_exp(d, .04) * .8
    return norm(x) * v
def fwoomp(v=1., d=.8, f=900):
    tt = t_(d); e = np.minimum(1, tt / .06) * np.exp(-tt / (d / 3))
    return norm(lp(noise(d), f) * e + np.sin(2 * np.pi * 70 * tt) * e * .4) * v
def rodtap(v=1.):
    d = .12; tt = t_(d)
    x = hp(noise(d), 1500) * env_exp(d, .003) + sum(a * np.sin(2 * np.pi * f * tt) * env_exp(d, tau) for f, a, tau in [(1800, .5, .01), (3200, .3, .006)]) + lp(noise(d), 500) * env_exp(d, .015) * .6
    return norm(x) * v
def flap(v=1.):           # hide lifting off the cloth
    d = .18; tt = t_(d)
    return norm(bp(noise(d), 600, 5000) * np.sin(np.pi * tt / d) ** 2 * (1 + .6 * np.sin(2 * np.pi * 30 * tt))) * v
def step(v=1.):           # leather sole on the stage board
    d = .07; tt = t_(d)
    return norm(bp(noise(d), 900, 4000) * env_exp(d, .006) + np.sin(2 * np.pi * 380 * tt) * env_exp(d, .01) * .5) * v
def paw(v=1., k=0):       # animal step: heavier = lower and longer
    d = [.22, .14, .12, .06][k]; tt = t_(d); f0 = [70, 120, 150, 420][k]
    x = lp(noise(d), [400, 900, 1100, 3000][k]) * env_exp(d, d / 4) + np.sin(2 * np.pi * f0 * tt * (1 - .3 * tt / d)) * env_exp(d, d / 3) * [1.2, .7, .6, .3][k]
    return norm(x) * v
def knock(v=1.):          # mallet on a wooden plank
    d = .3; tt = t_(d)
    x = sum(a * np.sin(2 * np.pi * f * tt + rng.random() * 6) * env_exp(d, tau) for f, a, tau in [(240, 1, .06), (520, .6, .035), (1100, .4, .015), (1900, .2, .008)])
    return norm(x + hp(noise(d), 1200) * env_exp(d, .004) * .8) * v
def boom(v=1.):           # the door slammed home: low thud + timber
    d = 1.4; tt = t_(d)
    x = np.sin(2 * np.pi * (52 + 30 * np.exp(-tt / .05)) * tt) * env_exp(d, .25) * 1.4 + lp(noise(d), 300) * env_exp(d, .12)
    k = knock(1); x[:len(k)] += k * .6
    return norm(x) * v
def snuff(v=1.):
    d = .7; tt = t_(d)
    return norm(lp(noise(d), 700) * env_exp(d, .05) * 1.2 + hp(noise(d), 4000) * np.minimum(1, tt / .05) * env_exp(d, .25) * .35) * v
def thunder(v=1.):
    d = 3.2; tt = t_(d)
    crack = hp(noise(d), 1200) * env_exp(d, .03) * (1 + (rng.random(len(tt)) > .96) * 2)
    rumble = lp(brown(d), 120) * np.minimum(1, tt / .15) * np.exp(-tt / 1.0) * (1 + .5 * np.sin(2 * np.pi * 2.5 * tt))
    return norm(crack * .5 + rumble * 2.2) * v
def wing(v=1.):
    d = .12; f = lp(noise(d), 1100) * np.sin(np.pi * t_(d) / d) ** 2; return norm(f) * v
def chirp(v=1.):          # two small birds (synthetic)
    out = np.zeros(int(1.0 * SR))
    for k in range(4):
        d = .08 + rng.random() * .05; tt = t_(d); f = 3200 + 1500 * rng.random()
        c = np.sin(2 * np.pi * np.cumsum(f * (1 + .25 * np.sin(np.pi * tt / d))) / SR) * np.sin(np.pi * tt / d)
        s = int((k * .19 + rng.random() * .05) * SR); out[s:s + len(c)] += c * (1 - k * .15)
    return norm(out) * v
def roar(v=1.):           # a puppet lion's roar: growled noise through a vowel filter
    d = 1.0; tt = t_(d); am = 1 + .5 * np.sin(2 * np.pi * 28 * tt)
    x = (bp(brown(d), 120, 700) * 2 + bp(noise(d), 500, 1400) * .4) * am * np.minimum(1, tt / .08) * np.exp(-tt / .45)
    return norm(x) * v
def surge(v=1.):          # water strip rising: swelling wash
    d = 1.2; tt = t_(d); return norm(bp(noise(d), 300, 2500) * np.sin(np.pi * tt / d) ** 1.5 + lp(brown(d), 200) * np.sin(np.pi * tt / d) * 1.5) * v
def stripoff(v=1.):       # a water strip lifted away: hide flap + falling drips
    x = flap(1); out = np.zeros(int(.9 * SR)); out[:len(x)] += x
    for k in range(6):
        s = int((.15 + rng.random() * .6) * SR); dd = hp(noise(.02), 2500) * env_exp(.02, .004); out[s:s + len(dd)] += dd * .5
    return norm(out) * v
def cloth(v=1., d=.7):
    tt = t_(d); am = lp(rng.random(len(tt)), 25); return norm(bp(noise(d), 1500, 6500) * am * np.sin(np.pi * tt / d)) * v
def shimmer(d=1.5):       # the light appears: a faint high wash
    tt = t_(d); return bp(noise(d), 5000, 11000) * np.sin(np.pi * tt / d) ** 2
# —— Beds ——
def rain_bed(d):
    tt = t_(d); x = bp(noise(d), 1200, 9000) * .6 + lp(noise(d), 900) * .5
    drops = np.zeros(len(tt))
    for _ in range(int(d * 60)): s = int(rng.random() * (len(tt) - 900)); drops[s:s + 900] += hp(noise(900 / SR), 2000) * env_exp(900 / SR, .003) * rng.random()
    return (x + drops * .6) * np.minimum(1, tt / .5) * np.minimum(1, (d - tt) / .02)      # hard cut at the end
def wind_bed(d):
    tt = t_(d); m = lp(rng.random(len(tt)), 3); return bp(noise(d), 200, 1400) * (.3 + m) * np.minimum(1, tt / d) ** 1.5 * np.minimum(1, (d - tt) / .3)
def waves_bed(d):
    tt = t_(d); sw = .55 + .45 * np.sin(2 * np.pi * tt / 3.2); return bp(noise(d), 250, 1800) * sw * np.minimum(1, tt / 1.5) * np.minimum(1, (d - tt) / 1.0)
def room_bed(d):
    tt = t_(d); return lp(brown(d), 250) * .6 * np.minimum(1, tt / .5) * np.minimum(1, (d - tt) / .02)
def wick_bed(d):
    out = np.zeros(int(d * SR))
    for _ in range(int(d * 8)):
        s = int(rng.random() * (len(out) - 2000)); c = hp(noise(.01), 2500) * env_exp(.01, .0015) * (.3 + rng.random()); out[s:s + len(c)] += c
    return out

G = dict(clap=.9, ignite=.45, rodtap=.3, liftoff=.25, flare=.28, step=.16, paw=.32, knock=.42, boom=.9, snuff=.35, thunder=.75, wing=.2,
         chirp=.16, roar=.4, surge=.35, strip=.3, cloudin=.22, creak=.3, shimmer=.06)
for e in ev:
    ty, t, v = e['type'], e['t'], e.get('v', 1)
    if ty == 'clap': add(fx, woodclap(v), t, G[ty])
    elif ty == 'ignite': add(fx, fwoomp(v, 1.0, 900), t, G[ty], .1)
    elif ty == 'rodtap': add(fx, rodtap(v), t, G[ty])
    elif ty == 'liftoff': add(fx, flap(v), t, G[ty])
    elif ty == 'flare': i = e['i']; add(fx, fwoomp(1, .5, 1200 + i * 150), t, G[ty], -.4 + i * .12)
    elif ty == 'step': add(fx, step(v), t, G[ty], -.2)
    elif ty == 'paw': add(fx, paw(v, e.get('k', 0)), t, G[ty], -.3)
    elif ty == 'knock': add(fx, knock(v), t, G[ty], -.1)
    elif ty == 'boom': add(fx, boom(v), t, G[ty])
    elif ty == 'snuff': add(fx, snuff(v), t, G[ty], .2)
    elif ty == 'thunder': add(fx, thunder(v), t, G[ty])
    elif ty == 'wing': add(fx, wing(v), t, G[ty], .3)
    elif ty == 'chirp': add(fx, chirp(v), t, G[ty], .35)
    elif ty == 'roar': add(fx, roar(v), t, G[ty], -.2)
    elif ty == 'surge': add(fx, surge(v), t, G[ty])
    elif ty == 'strip': add(fx, stripoff(v), t, G[ty])
    elif ty == 'cloudin': add(fx, cloth(v, 1.0), t, G[ty])
    elif ty == 'shimmer': add(fx, shimmer(e['d']), t, G[ty])
    elif ty == 'creak':
        d = e.get('d', .3); k = 0.0
        while k < d: add(fx, creak(1 + k / max(d, .01) * .4), t + k, G[ty] * v, .1); k += .11
    elif ty == 'wind': add(amb, wind_bed(e['d']), t, .3)
    elif ty == 'rain': add(amb, rain_bed(e['d']), t, .32)
    elif ty == 'waves': add(amb, waves_bed(e['d']), t, .1)
    elif ty == 'room': add(amb, room_bed(e['d']), t, .1)
# lamp wick crackle while any lamp burns, except inside the silences
w = np.zeros((N, 2)); add(w, wick_bed(DUR - 1.0), .5, .1)
tt = np.arange(N) / SR
w[(tt > 33.5) & (tt < 36.0)] = 0; w[(tt > 52.0) & (tt < 52.5)] = 0; w[tt > 60.6] = 0
amb += w

mp = os.path.join(D, 'music', 'score.wav')
m, sr = sf.read(mp)
if m.ndim == 1: m = np.stack([m, m], 1)
if sr != SR: m = soxr.resample(m, sr, SR)
mus = np.zeros((N, 2)); mus[:min(N, len(m))] = m[:N]
fx = verb(fx, room_ir(.6), .18)
def gate(x, a, b, r=.02):
    i0, i1, n = int(a * SR), int(b * SR), int(r * SR)
    x[i0:i0 + n] *= np.linspace(1, 0, n)[:, None]; x[i0 + n:i1] = 0
for arr in (fx, amb):
    for a, b in [(33.5, 36.05), (52.0, 52.49)]: gate(arr, a, b)
    i = int(60.66 * SR); n = int(.4 * SR); arr[i:i + n] *= np.linspace(1, 0, n)[:, None]; arr[i + n:] = 0
mix = mus * .9 + fx + amb
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)[:int(DUR * SR)]
sf.write(os.path.join(D, 'mix.wav'), mix.astype(np.float32), SR)
def rms(a, b): x = mix[int(a * SR):int(b * SR)]; return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix.wav', mix.shape, 'peak', np.abs(mix).max().round(3))
for a, b, n in [(0, 5.5, 'open'), (5.5, 14, 'build'), (14, 22, 'parade'), (22, 26, 'door'), (26, 33.5, 'storm'), (33.55, 36, 'silence'), (36, 40, 'calm'), (40, 47, 'dove'), (47, 52, 'recede'), (52.05, 52.48, 'hush'), (52.5, 57, 'rainbow'), (57, 60.6, 'house'), (60.75, 61.3, 'after')]:
    print(f'{n:8s} {rms(a, b):6.1f} dB')
