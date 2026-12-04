"""ノアの方舟 — 紙の灯籠 (15 s): original music (harp, flute, glockenspiel, one small gong, frame drum) + paper/light foley + beds → mix.wav.
Run from the library root: .venv/bin/python films/noah-lantern/mix.py   (times follow src/story.js)"""
import sys, os, numpy as np, soundfile as sf
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); sys.path.insert(0, ROOT)
from core.audio import sampler as S
from core.audio.sfx import SR, t_, env_exp, bp, lp, hp, noise, norm, brown, whoosh, limit, add
D = os.path.dirname(os.path.abspath(__file__))
DUR = 15.0; N = int(DUR * SR) + SR
T = dict(click=.4, sky=.45, win=2.0, rain=(2.8, 8.3), flash=(4.1, 5.35), hush=(5.75, 6.15), burst=6.7, doveOut=6.95,
         clouds=(7.4, 7.7), gold=9.4, rainbow=(10.2, 12.0), title=11.7, pull=13.2)
S.seed(4); rng = np.random.default_rng(7)
mus = np.zeros((N, 2)); fx = np.zeros((N, 2)); amb = np.zeros((N, 2))

# ================= Music (original; D major pentatonic: D E F# A B) =================
m = lambda s: S.midi(s)
harp = lambda p, d=2.0, v=.5: S.note('harp', m(p), d, v)
glock = lambda p, d=1.5, v=.4: S.note('glockenspiel', m(p), d, v)
flute = lambda p, d, v=.45: S.note('flute', m(p), d, v, attack=.06)
# lamp on: a slow rising harp arpeggio; the window: one glockenspiel note
for i, (p, t) in enumerate(zip(['D3', 'A3', 'D4', 'F#4', 'A4'], [.55, .85, 1.15, 1.45, 1.75])): add(mus, harp(p, 3.0, .38 + i * .04), t, .7, -.3 + i * .15)
add(mus, glock('A5', 2.0, .35), T['win'], .55, .1)
# storm: low harp ostinato on D–A under the rain, a frame-drum swell before each flash; stops dead in the hush
for k, t in enumerate(np.arange(2.9, 5.75, .36)): add(mus, harp(['D2', 'A2', 'D3', 'A2'][k % 4], .8, .5), t, .55, -.2)
for t0 in T['flash']: add(mus, S.hit('frame_drum', 'large', .55), t0 - .02, .6)
# the dove: the flute sings an original phrase; harp answers
ph = [('A4', .35), ('B4', .35), ('D5', .7), ('E5', .35), ('D5', .35), ('B4', .7), ('A4', .9)]
t = T['doveOut'] + .05
for p, d in ph: add(mus, flute(p, d * 1.05, .5), t, .55, .15); t += d
for p, tt in [('D3', 7.0), ('A3', 7.7), ('B3', 8.4), ('F#3', 9.1)]: add(mus, harp(p, 2.0, .42), tt, .55, -.25)
# rainbow: one small gong, glockenspiel climbing with the bands; harp chord on the title; a last music-box note on the pull
add(mus, S.hit('gong2', 'small', .5), T['rainbow'][0], .45, 0)
for i, p in enumerate(['D5', 'E5', 'F#5', 'A5', 'B5', 'D6']): add(mus, glock(p, 1.8, .3), T['rainbow'][0] + .12 + i * .3, .7, -.35 + i * .14)
for i, p in enumerate(['D3', 'A3', 'D4', 'F#4', 'A4', 'D5']): add(mus, harp(p, 3.5, .45), T['title'] + i * .07, .85, -.3 + i * .12)
add(mus, glock('F#6', 2.0, .22), T['pull'] + .3, .4, .2); add(mus, glock('D6', 2.2, .2), T['pull'] + .9, .4, -.1)
mus = S.room(mus, size=.6, mix=.22)[:N]

# ================= Foley =================
def click(v=1.):          # the lamp's switch
    d = .08; tt = t_(d); return norm(hp(noise(d), 2500) * env_exp(d, .003) + np.sin(2 * np.pi * 1900 * tt) * env_exp(d, .006) * .5) * v
def shimmer(d=1.2):       # the light comes up through the paper
    tt = t_(d); return bp(noise(d), 4500, 11000) * np.sin(np.pi * tt / d) ** 2
def thunder(v=1.):
    d = 3.0; tt = t_(d)
    crack = hp(noise(d), 1200) * env_exp(d, .03) * (1 + (rng.random(len(tt)) > .96) * 2)
    rumble = lp(brown(d), 120) * np.minimum(1, tt / .15) * np.exp(-tt / 1.0) * (1 + .5 * np.sin(2 * np.pi * 2.5 * tt))
    return norm(crack * .5 + rumble * 2.2) * v
def wing(v=1.):
    d = .12; return norm(lp(noise(d), 1100) * np.sin(np.pi * t_(d) / d) ** 2) * v
def paper(v=1., d=.8):     # a paper sheet sliding over paper
    tt = t_(d); am = lp(rng.random(len(tt)), 30); return norm(bp(noise(d), 1500, 7000) * am * np.sin(np.pi * tt / d)) * v
def scratch(d=1.8):       # the rainbow being written: a soft dry nib
    tt = t_(d); am = .5 + .5 * np.abs(np.sin(2 * np.pi * 3.2 * tt)); return norm(bp(noise(d), 2500, 8000) * am * np.minimum(1, tt / .1) * np.minimum(1, (d - tt) / .3))
def rain_bed(d):
    tt = t_(d); x = bp(noise(d), 1200, 9000) * .6 + lp(noise(d), 900) * .5
    drops = np.zeros(len(tt))
    for _ in range(int(d * 60)): s = int(rng.random() * (len(tt) - 900)); drops[s:s + 900] += hp(noise(900 / SR), 2000) * env_exp(900 / SR, .003) * rng.random()
    return (x + drops * .6) * np.minimum(1, tt / .6) * np.minimum(1, (d - tt) / 1.0)
def waves_bed(d, k):
    tt = t_(d); sw = .55 + .45 * np.sin(2 * np.pi * tt / 2.6); return bp(noise(d), 250, 1800) * sw * k(tt)
def room_bed(d):
    tt = t_(d); return lp(brown(d), 250) * .5 * np.minimum(1, tt / .4)

add(fx, click(), T['click'], .5); add(fx, shimmer(1.3), T['sky'], .1)
for t0 in T['flash']: add(fx, thunder(1), t0 + .12, .8)
add(fx, shimmer(.8), T['burst'] - .1, .14); add(fx, whoosh(.5, 1), T['burst'] - .05, .12, .1)
for k in range(9): add(fx, wing(1 - k * .08), T['doveOut'] + .05 + k * .222, .22 * (1 - k * .07), .1 + k * .06)
add(fx, paper(1, 1.6), T['clouds'][0], .14, -.4); add(fx, paper(1, 1.6), T['clouds'][1], .12, .4)
add(fx, scratch(T['rainbow'][1] - T['rainbow'][0]), T['rainbow'][0], .045, -.1)
add(fx, paper(1, .7), T['title'], .14, 0)
add(amb, rain_bed(T['rain'][1] - T['rain'][0] + .6), T['rain'][0], .26)
storm = lambda tt: np.clip(.35 + .65 * np.minimum(1, np.maximum(0, (tt + .5 - 2.6) / 1.0)) * (1 - .7 * np.clip((tt + .5 - 7.2) / 2.8, 0, 1)), 0, 1) * np.minimum(1, tt / 1.0)
add(amb, waves_bed(DUR - .5, storm), .5, .12)
add(amb, room_bed(DUR - T['pull']), T['pull'], .12)

def gate(x, a, b, r=.015):
    i0, i1, n = int(a * SR), int(b * SR), int(r * SR); x[i0:i0 + n] *= np.linspace(1, 0, n)[:, None]; x[i0 + n:i1] = 0
for arr in (fx, amb, mus):   # the hush after the second flash: true silence
    gate(arr, *T['hush'])
mix = mus * .9 + fx + amb
tt = np.arange(N) / SR
mix[tt < T['click'] - .02] = 0
mix *= np.clip((DUR - tt) / .5, 0, 1)[:, None]
mix = np.stack([limit(mix[:, c], .95) for c in range(2)], 1)[:int(DUR * SR)]
sf.write(os.path.join(D, 'mix.wav'), mix.astype(np.float32), SR)
def rms(a, b): x = mix[int(a * SR):int(b * SR)]; return 20 * np.log10(np.sqrt((x ** 2).mean()) + 1e-9)
print('mix.wav', mix.shape, 'peak', np.abs(mix).max().round(3))
for a, b, n in [(0, .38, 'black'), (.4, 2.8, 'lamp'), (2.8, 5.7, 'storm'), (5.77, 6.13, 'hush'), (6.2, 10, 'dove'), (10, 13.2, 'rainbow'), (13.2, 15, 'pull')]: print(f'{n:8s} {rms(a, b):7.1f} dB')
print('\n'.join(S.credits(['harp', 'glockenspiel', 'flute', 'gong2', 'frame_drum'])))
