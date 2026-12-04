"""Original score for the wordless shadow play "Noah's Ark": gong-and-drum percussion + an erhu-like fiddle
(erhu samples brightened, pitch curves for slides) + a bamboo-flute colour (flute samples, breath, softened) + a sanxian-like pluck.
Run from the library root:  .venv/bin/python films/noah-ark/music/score.py   →  music/score.wav, music/score.json
Times follow story.js (96 BPM, 1 beat = 0.625 s; storm 120 BPM; dove 72 BPM). All melodies are original. Mode: G pentatonic (G A B D E)."""
import sys, os, json
import numpy as np, soundfile as sf
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '../../..'))
sys.path.insert(0, ROOT)
from core.audio import sampler as S, pluck as PL
from core.audio.sfx import SR, add, bp, hp, lp

DUR = 61.4
N = int(DUR * SR)
S.seed(11)
B = .625
T = dict(heaven=2.2, pose=2.8, titleSet=3.8, parts=[6.25, 7.5, 8.75, 10.0, 11.25], hammer1=12.5, parade0=14.0, pairs=[14.2, 15.45, 16.7, 17.95],
         doorShut=22.5, snuff=[23.6, 24.6], flash=[26.0, 28.9, 31.3, 32.6], rise=[26.4, 27.9, 29.4, 30.9], stop=33.5, flute=36.2,
         shutter=40.5, doveHome=44.4, relight1=44.5, fall=[47.0, 47.7, 48.4, 49.1], relight2=49.0, relight3=51.5, hush=52.0, rainbow=52.5,
         glory=[52.5, 52.8, 53.1], lookUp=53.6, arms=56.0, pull0=57.0, clap2=60.6)
G4 = 67   # tonic G4
stems = {k: np.zeros((N, 2), np.float32) for k in ['luogu', 'erhu', 'flute', 'pluck', 'bass']}


def warp(x, semis):
    x = np.asarray(x, np.float64); n = len(x); out_n = int(n * 1.6) + SR
    t = np.arange(out_n) / SR; r = 2 ** (semis(t) / 12.0); ph = np.concatenate([[0], np.cumsum(r[:-1])]); ph = ph[ph < n - 1]
    i = ph.astype(int); f = ph - i
    return (x[i] * (1 - f) + x[i + 1] * f).astype(np.float32)
def fade(x, fi=.01, fo=.05):
    x = x.copy(); a, b = int(fi * SR), int(fo * SR)
    if a: x[:a] *= np.linspace(0, 1, a)
    if b and b < len(x): x[-b:] *= np.linspace(1, 0, b)
    return x
def trim(x, d, fo=.06):
    n = int(d * SR); x = x[:n].copy() if len(x) > n else np.pad(x, (0, n - len(x)))
    return fade(x, 0, fo)

# ================= Percussion =================
def big_gong(vel=.8, bend=-3.0, choke=None):
    y = warp(S.hit('gong2', 'big', vel), lambda t: bend * np.clip(t / .4, 0, 1) ** .7); y = y + .35 * lp(y, 260)
    return trim(y, choke, .12) if choke else y
def small_gong(vel=.7, rise=1.6): return warp(S.hit('gong2', 'small', vel), lambda t: rise * np.clip(t / .12, 0, 1))
def cymbal(vel=.7, d=.9): return trim(S.hit('sus_cymbal', 'stick', vel), d, .3)
def crash(vel=.8, d=2.5): return trim(S.hit('crash', None, vel), d, .8)
def clapper(vel=.6): return trim(S.hit('woodblock', 'b', vel), .22, .05)
def muyu(vel=.4, var='hi'): return trim(S.hit('log_drum', var, vel), .35, .05)
def drum(vel=.6, d=1.0):
    x = S.hit('frame_drum', 'large', vel); y = S.hit('bass_drum', None, vel * .7)
    n = max(len(x), len(y)); return trim(np.pad(x, (0, n - len(x))) + .6 * np.pad(y, (0, n - len(y))), d, .3)
def tap(vel=.5): return trim(S.hit('frame_drum', 'small', vel), .3, .08)

L = stems['luogu']
# C0 (0–5.5) free time: a rising small gong for the light, gong + cymbal on the pose, title set
add(L, small_gong(.45, 2.2), T['heaven'], .55, -.2)
add(L, small_gong(.7, 1.8), T['pose'], .8, -.2); add(L, cymbal(.55, 1.2), T['pose'], .55, .25)
add(L, big_gong(.6, -1.5), T['titleSet'], .6, 0)
for t in [4.4, 4.7, 5.0, 5.2, 5.35, 5.5, 5.62, 5.74, 5.85, 5.95]: add(L, tap(.25 + .4 * (t - 4.4) / 1.6), t, .5, -.1)   # roll into the beat
# C1 (5.95–13.75) building: muyu on every off-beat, small drum on bars, one clapper per part
for k in range(13):
    b = T['parts'][0] + k * B
    add(L, muyu(.32, 'hi' if k % 2 else 'lo'), b + B / 2, .45, .2)
    if k % 4 == 0: add(L, drum(.35, .6), b, .45, 0)
for p in T['parts']: add(L, clapper(.6), p, .55, .15); add(L, cymbal(.3, .5), p, .25, .3)
add(L, small_gong(.55, 1.4), 12.5, .5, -.2)
# C2 (14–22) the procession: march (drum on 1 and 3, clapper on 2 and 4, cymbal on bar), one small gong per pair
t = 14.0
while t < 22.0 - 1e-6:
    k = round((t - 14.0) / B)
    if k % 2 == 0: add(L, drum(.45 + .1 * (k % 4 == 0), .7), t, .6, 0)
    else: add(L, clapper(.45), t, .5, .15)
    if k % 4 == 0: add(L, cymbal(.35, .45), t, .35, .3)
    add(L, tap(.18), t + B / 2, .3, -.15)
    t += B
for p in T['pairs']: add(L, small_gong(.4, 1.2), p + .9, .35, -.25)
add(L, crash(.4, 1.0), 19.4, .3, .2); add(L, drum(.8, 1.4), 19.4, .7, 0)          # the lion's roar
# C3 (22–26) the door: one huge drum, then a slowing heartbeat
add(L, drum(1.0, 2.0), T['doorShut'], 1.0, 0); add(L, big_gong(.6, -4, choke=1.6), T['doorShut'] + .02, .55, 0)
for t in [23.3, 24.3, 25.15, 25.75]: add(L, drum(.45, .8), t, .5, 0); add(L, drum(.3, .6), t + .24, .35, 0)
# C4 (26–33.5) the storm at 120 BPM: drum + cymbal grid, a descending big gong on each lightning, rolls accelerating into the stop
for t in np.arange(26.0, 33.5, .5):
    add(L, drum(.5, .5), t, .55, -.05); add(L, clapper(.4), t + .25, .45, .15)
for t in np.arange(26.0, 33.5, 1.0): add(L, cymbal(.45, .6), t, .4, .3)
for i, f in enumerate(T['flash']): add(L, big_gong(.95, -3.0 - .6 * i), f + .02, 1.05, 0); add(L, crash(.85, 2.2), f, .75, .2)
t, dt = 31.5, .2
while t < 33.45:
    add(L, tap(.3 + .5 * (t - 31.5) / 2), t, .4 + .4 * (t - 31.5) / 2, -.1); t += dt; dt = max(.045, dt * .9)
# C7/C8 (44.5–52) light returns: soft small gongs on each relight
for t in [T['relight1'], T['relight2'], T['relight3']]: add(L, small_gong(.45, 1.6), t, .4, -.2)
for f in T['fall']: add(L, muyu(.3, 'hi'), f, .35, .2)
# C9 (52.5–57) the rainbow: one rising-then-held big gong, cymbal swell before it, gentle drum
add(L, fade(trim(S.hit('sus_cymbal', 'cresc', .6), 1.0, .05), .6, .05), T['rainbow'] - 1.0, .45, .25)
add(L, big_gong(1.0, +1.0), T['rainbow'], 1.15, 0); add(L, crash(.9, 3.0), T['rainbow'], .8, .2)
for g in T['glory'][1:]: add(L, small_gong(.55, 2.0), g, .45, -.2)
for t in np.arange(53.75, 56.9, 2 * B): add(L, drum(.3, .6), t, .35, 0)
add(L, small_gong(.5, 1.4), T['arms'], .5, -.2); add(L, cymbal(.4, 1.6), T['arms'], .4, .25)
add(L, big_gong(.55, -1.0), 58.6, .55, 0)

# ================= Erhu-like fiddle =================
def erhu(midi, dur, vel=.6, slide=None, vib=(5.6, .22, .25), fall=None):
    x = S.note('erhu', midi, dur + .3, vel, release=.25)
    so, st = slide if slide else (0, .01); fo, ft = fall if fall else (0, .01); hz, dep, v0 = vib
    def semis(t):
        s = so * np.clip(1 - t / st, 0, 1) ** 1.6
        s = s + dep * np.clip((t - v0) / .3, 0, 1) * np.sin(2 * np.pi * hz * t)
        return s + fo * np.clip((t - (dur - ft)) / ft, 0, 1) ** 2
    return trim(warp(x, semis), dur + .22, .2)
def bright(x):
    y = x + .7 * hp(x, 2400) + .6 * bp(x, 950, 1450) + .35 * bp(x, 2300, 3300)
    return np.tanh(y * 1.5) / 1.5
EH = stems['erhu']
sc = {'G': 0, 'A': 2, 'B': 4, 'D': 7, 'E': 9, 'g': 12, 'a': 14, 'b': 16, 'd': 19, 'e': 21}
def phrase(t0, notes, beat, gain=.42, vel=.58, pan=-.15):
    t = t0
    for n, d, *opt in notes:
        if n != '-':
            sl = opt[0] if opt else ((-2, .08) if d >= 1 else None)
            add(EH, bright(erhu(G4 + sc[n], d * beat - .02, vel, sl)), t, gain, pan)
        t += d * beat
# C1 building theme (bright, G pentatonic), from the first part
phrase(6.25, [('D', 1), ('E', .5), ('g', .5), ('a', 1, (-2, .1)), ('g', .5), ('E', .5), ('D', 2), ('B', .5), ('D', .5), ('E', 1), ('D', .5), ('B', .5), ('A', 1), ('G', 2, (-3, .2))], B, .4)
# C2 march theme (one phrase per pair), with the elephant's trumpet as a big upward slide
phrase(14.0, [('G', .5), ('B', .5), ('D', 1), ('E', .5), ('D', .5), ('B', 1), ('A', .5), ('B', .5), ('D', .5), ('E', .5), ('g', 2),
              ('E', .5), ('g', .5), ('a', 1), ('g', .5), ('E', .5), ('D', 1), ('B', .5), ('A', .5), ('G', .5), ('A', .5), ('B', 2)], B, .36)
add(EH, bright(trim(warp(S.note('erhu', G4 - 5, 1.1, .7, release=.2), lambda t: 14 * np.clip(t / .55, 0, 1) ** 1.8 + .5 * np.sin(2 * np.pi * 7 * t)), .95, .25)), 15.9, .45, .3)
# C3 door/clouds: low, sorrowful long notes (ku-yin colour: a lowered 7th, a raised 4th)
for t, m, d, fall in [(22.6, 64, 1.5, (-1.5, .5)), (24.2, 66.5, 1.6, (-1, .4))]:
    x = erhu(m, d, .45, (-1, .25), vib=(7.2, .3, .1), fall=fall)
    add(EH, bright(x * (1 + .3 * np.sin(2 * np.pi * 10 * np.arange(len(x)) / SR))), t, .3, -.15)
# C4 storm: fiddle stabs falling with the water rising
for i, r in enumerate(T['rise']):
    add(EH, bright(trim(warp(S.note('erhu', G4 + 12 - i * 2, .7, .7, release=.1), lambda t: -5 * np.clip(t / .5, 0, 1) ** 1.4), .6, .15)), r, .34, -.15)
# C9 rainbow: the building theme returns, broadened, and resolves on G
phrase(52.75, [('D', 1, (-3, .2)), ('E', .5), ('g', .5), ('a', 1.5, (-2, .12)), ('g', .5), ('E', .5), ('D', .5), ('E', 1), ('g', 2, (-2, .15)), ('a', .5), ('g', .5), ('E', .5), ('D', .5), ('E', 1), ('G', 3, (-3, .3))], B, .44, .6)
add(EH, bright(erhu(G4 + 12, 2.6, .5, (-2, .35), vib=(4.6, .2, .6))), 57.4, .32, -.1)

# ================= Bamboo-flute colour (flute samples, breath noise, softened top) =================
def bamboo(midi, dur, vel=.5, slide=(-1.5, .15)):
    x = S.note('flute', midi, dur + .3, vel, release=.3)
    so, st = slide
    y = warp(x, lambda t: so * np.clip(1 - t / st, 0, 1) ** 1.5 + .18 * np.clip((t - .35) / .4, 0, 1) * np.sin(2 * np.pi * 5.2 * t))
    y = trim(y, dur + .25, .3)
    br = bp(np.random.default_rng(3).standard_normal(len(y)).astype(np.float32), 1800, 6000) * np.abs(y).max() * .05
    return lp(y, 5200) + br * np.minimum(1, np.arange(len(y)) / SR / .08)
FL = stems['flute']
add(FL, bamboo(G4 + 14, 2.8, .45, (-2, .3)), T['flute'], .5, .1)            # the one note inside the silence
dv = [(40.6, 'D', 1), (41.4, 'E', .5), (41.8, 'g', 1.5), (43.0, 'a', .5), (43.4, 'b', 1), (44.2, 'a', .5), (44.6, 'g', 1.5), (45.9, 'E', .5), (46.3, 'D', 1)]
for t, n, d in dv: add(FL, bamboo(G4 + sc[n], d * .833 - .03, .45), t, .38, .1)

# ================= Sanxian-like pluck (shamisen preset, lower, damped) =================
PK = stems['pluck']
def pl(midi, t, v=.55, g=.35, pan=.25):
    x = PL.pluck('shamisen', int(midi), 1.2, vel=v)
    add(PK, lp(x.astype(np.float32), 3800), t, g, pan)
# dove (72 BPM): a calm ostinato G–D–E–D under the flute; rising steps as each water strip lifts off
bt = .833
for k in range(14):
    t = 40.0 + k * bt
    if t > 51.9: break
    pl(G4 - 12 + [0, 7, 9, 7][k % 4], t, .45, .26)
for i, f in enumerate(T['fall']): pl(G4 + [0, 2, 4, 7][i], f + .05, .6, .38, .3)
for i, t in enumerate(np.arange(49.5, 51.9, .3)): pl(G4 + [7, 9, 12, 14, 12, 9, 7, 9][i % 8], t, .4, .22, .2)
for t, m in [(53.0, G4 - 12), (54.25, G4 - 5), (55.5, G4 - 12), (56.75, G4 - 10)]: pl(m, t, .5, .3, .2)

# ================= Low bed (very quiet) =================
BA = stems['bass']
def pad(inst, m, t, d, g, att=.8):
    add(BA, trim(S.note(inst, m, d, .35, attack=att, release=.8), d + .6, .6), t, g, 0)
pad('contrabass', G4 - 24 - 3, 22.6, 3.4, .2)          # E1-ish under the clouds
pad('contrabass', G4 - 24, 26.0, 7.5, .22)              # storm drone
pad('cellos', G4 - 12, 52.6, 5.0, .12, 1.0)              # rainbow

# ================= Reverb, silences, hard stop =================
rv = {'luogu': (.5, .2), 'erhu': (.45, .22), 'flute': (.6, .3), 'pluck': (.45, .2), 'bass': (.5, .15)}
for k in stems: stems[k] = S.room(stems[k], size=rv[k][0], mix=rv[k][1])
t = np.arange(N) / SR
gate = np.ones(N, np.float32)
s0 = int(T['stop'] * SR); gate[s0:s0 + int(.025 * SR)] = np.linspace(1, 0, int(.025 * SR)); gate[s0 + int(.025 * SR):int(36.0 * SR)] = 0   # the storm cut dead
h0 = int(T['hush'] * SR); gate[h0:h0 + int(.03 * SR)] = np.linspace(1, 0, int(.03 * SR)); gate[h0 + int(.03 * SR):int((T['rainbow'] - .01) * SR)] = 0   # breath before the rainbow
gate[int((T['clap2'] - .02) * SR):] = 0                                                                     # hard stop at the final clapper
gate[:int(2.0 * SR)] = 0
for k in stems: stems[k] *= gate[:, None]
# drums and gongs whose tails would leak back after the stop are removed for good from 33.5 to 40
for k in ['luogu', 'erhu', 'bass']: stems[k][s0 + int(.025 * SR):int(40.0 * SR)] = 0
stems['luogu'][int((T['rainbow'] - 1.0) * SR):h0] *= 1   # (the cymbal swell sits before the hush gate)

stems['erhu'] *= 1.7; stems['flute'] *= 1.6; stems['pluck'] *= 1.3
mix = sum(stems.values())
g = .89 / np.abs(mix).max(); mix *= g
sf.write(os.path.join(HERE, 'score.wav'), mix.astype(np.float32), SR, subtype='FLOAT')
cues = [('C0 light', 0, 5.5), ('C1 building', 5.5, 14), ('C2 procession', 14, 22), ('C3 door/clouds', 22, 26), ('C4 storm', 26, 33.5),
        ('C5 silence', 33.5, 40), ('C6 dove', 40, 47), ('C7 receding', 47, 52), ('C8 rainbow', 52, 57), ('C9 house', 57, 61.4)]
json.dump(dict(dur=DUR, bpm=96, beat=B, key='G pentatonic (G A B D E)', hits=dict(pose=T['pose'], doorShut=T['doorShut'], lightning=T['flash'], hardStop=T['stop'],
               flute=T['flute'], hush=[T['hush'], T['rainbow']], rainbow=T['rainbow'], clap2=T['clap2']), cues=[dict(name=n, t0=a, t1=b) for n, a, b in cues]),
          open(os.path.join(HERE, 'score.json'), 'w'), ensure_ascii=False, indent=1)
mono = mix.mean(1)
def rms(a, b): x = mono[int(a * SR):int(b * SR)]; return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
print('peak dBFS', round(20 * np.log10(np.abs(mix).max()), 2))
for n, a, b in cues: print(f'{n:18s} {a:5.1f}-{b:5.1f} RMS {rms(a, b):7.1f} dB')
print('silence 33.55-36.0', round(rms(33.55, 36.0), 1), '| hush 52.05-52.49', round(rms(52.05, 52.49), 1))
used = ['gong2', 'sus_cymbal', 'crash', 'woodblock', 'frame_drum', 'bass_drum', 'log_drum', 'erhu', 'flute', 'cellos', 'contrabass']
open(os.path.join(HERE, 'credits.txt'), 'w').write('\n'.join(S.credits(used)) + '\n')
print('\n'.join(S.credits(used)))
