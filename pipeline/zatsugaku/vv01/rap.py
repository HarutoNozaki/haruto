# 無料版ラップ: VOICEVOX（読み上げ）の1モーラ＝16分音符にそろえてビートに乗せる。伴奏は fluidsynth（GM音源）。
# python3 rap.py <lead_id>   → audio/mix.wav, score.json
import json, sys, urllib.request, urllib.parse, numpy as np, soundfile as sf, subprocess, mido, io
BPM = 98; ST = 60 / BPM / 4; SR = 24000
LEAD = int(sys.argv[1]) if len(sys.argv) > 1 else 40
GRP = [3, 8, 32, 83, 39]  # ずんだもん・つむぎ・虎太郎わーい・龍星喜び・武宏喜び
# (声, かな, 1モーラの長さ(16分音符の数), 画面の文字, 前の休み) ― sec は小節頭にそろえる
SEQ = [
 ('sec',), ('L', 'あしたから', 2, '明日から', 0), ('G', 'あしたから', 1, '明日から！', 0),
 ('sec',), ('L', 'あしたから', 2, '明日から', 0), ('G', 'あしたから', 1, '明日から！', 0),
 ('sec',), ('L', 'ほんきだすのは', 1, '本気 出すのは', 0), ('G', 'せーの', 2, 'せーの！', 1), ('L+G', 'あしたから', 2, '明日から！', 2),
 ('sec',), ('L', 'きょうのぶんはたべときな', 1, '今日の 分は 食べときな', 0), ('G', 'たべときな', 1, '食べときな！', 0),
 ('L', 'あしたのじぶんにまかせときな', 1, '明日の 自分に 任せときな', 0), ('G', 'まかせときな', 1, '任せときな！', 0),
 ('sec',), ('L', 'こんやはたべるよ', 1, '今夜は 食べるよ', 0), ('L', 'あしたはなしだから', 1, '明日は なしだから', 0), ('G', 'はい', 1, 'ハイ！', 0),
 ('L', 'じむにまいつきおかねをはらった', 1, 'ジムに 毎月 お金を 払った', 0), ('G', 'はらった', 1, '払った！', 0),
 ('L', 'いったのさいしょのいっかいだった', 1, '行ったの 最初の 一回 だった', 1), ('G', 'だった', 1, 'だった！', 0),
 ('L', 'のらないたいじゅうけい', 1, '乗らない 体重計', 1), ('G', 'みない', 1, '見ない！', 0),
 ('L', 'はかるのまたらいしゅうへ', 1, 'はかるの また 来週へ', 1), ('G', 'らいしゅうへ', 1, '来週へ！', 0),
 ('sec',), ('L', 'あしたから', 2, '明日から', 0), ('G', 'あしたから', 1, '明日から！', 0),
 ('sec',), ('L', 'ほんきだすのは', 1, '本気 出すのは', 0), ('G', 'せーの', 2, 'せーの！', 1), ('L+G', 'あしたから', 2, '明日から！', 2),
 ('sec',), ('L', 'いちねんごたいじゅうけいにのったら', 1, '一年後 体重計に 乗ったら', 0), ('G', 'どうだ', 1, 'どうだ！', 1),
 ('L', 'やせてたのは', 1, 'やせてたのは', 1), ('DROP',), ('L', 'さいふ', 1, '財布', 2), ('L', 'だった', 1, 'だった', 1), ('G', 'ぺらっ', 1, 'ペラッ！', 1),
]
def post(path, q=None, body=None):
    url = 'http://127.0.0.1:50021' + path + ('?' + urllib.parse.urlencode(q) if q else '')
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body is not None else b'', headers={'Content-Type': 'application/json'}, method='POST')
    return urllib.request.urlopen(req, timeout=120).read()
def say(kana, sp, step, pitch=0.0, inton=1.35):
    q = json.loads(post('/audio_query', {'text': kana, 'speaker': sp}))
    moras = []
    for ap in q['accent_phrases']:
        moras += ap['moras']; ap['pause_mora'] = None
    dur = step * ST
    for m in moras:
        cons = min(m['consonant_length'] or 0, dur * 0.45) if m['consonant'] else None
        m['consonant_length'] = cons; m['vowel_length'] = dur - (cons or 0)
    q.update(prePhonemeLength=0.0, postPhonemeLength=0.12, intonationScale=inton, pitchScale=pitch, volumeScale=1.0, outputSamplingRate=SR, speedScale=1.0)
    w, _ = sf.read(io.BytesIO(post('/synthesis', {'speaker': sp}, q)))
    # 子音の分だけ前にずらすと母音が拍にのる
    lead_in = moras[0]['consonant_length'] or 0
    return w, len(moras), lead_in
def place(buf, w, t, gain=1.0):
    i = int(t * SR) ; i = max(0, i); n = min(len(w), len(buf) - i); buf[i:i + n] += w[:n] * gain
TOTAL = 60.0
voc = np.zeros(int(TOTAL * SR)); grp = np.zeros_like(voc)
cur = 0; lines = []; drop = None
for it in SEQ:
    if it[0] == 'sec': cur = -(-cur // 8) * 8; continue   # 半小節（8）にそろえる
    if it[0] == 'DROP': drop = cur; continue
    who, kana, step, txt, rest = it; cur += rest
    t0 = cur * ST; nm = None
    if 'L' in who:
        w, nm, li = say(kana, LEAD, step); place(voc, w, t0 - li, 1.0)
        # 行の最後の2モーラをもう1人の声で重ねる（ダブル）
    if 'G' in who:
        for j, sp in enumerate(GRP):
            w, nm, li = say(kana, sp, step, pitch=0.02 * (j - 2), inton=1.2); place(grp, w, t0 - li + 0.012 * j, 0.42)
    lines.append(dict(t=round(t0, 3), e=round((cur + nm * step) * ST, 3), s=txt, who=who, step=step * ST, n=nm))
    cur += nm * step
END = cur * ST + 1.2; bars = int(-(-cur // 16)) + 1
print('slots', cur, 'sec', round(END, 2))
# ---- beat (MIDI → fluidsynth) ----
mid = mido.MidiFile(ticks_per_beat=480); tr = mido.MidiTrack(); mid.tracks.append(tr)
tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(BPM)))
ev = []
def note(ch, n, s, l, v): ev.append((int(s * 120), 'on', ch, n, v)); ev.append((int((s + l) * 120) - 1, 'off', ch, n, 0))
tr.append(mido.Message('program_change', channel=1, program=33)); tr.append(mido.Message('program_change', channel=2, program=4))
chords = [[57, 60, 64, 67], [50, 57, 60, 65], [55, 59, 62, 65], [52, 55, 59, 64]]  # Am7 Dm7 G7 Em7
roots = [45, 38, 43, 40]
for b in range(bars):
    s0 = b * 16; dropped = drop is not None and drop <= s0 < drop + 12
    if not dropped:
        for k in [0, 7, 10]: note(9, 36, s0 + k, 1, 120)
        for k in [4, 12]: note(9, 38, s0 + k, 1, 110); note(9, 39, s0 + k, 1, 70)
        for k in range(0, 16, 2): note(9, 42, s0 + k + (0.35 if k % 4 == 2 else 0), 1, 70 if k % 4 else 90)
        note(9, 46, s0 + 14, 2, 60)
        r = roots[b % 4]; note(1, r, s0, 3, 105); note(1, r, s0 + 7, 1, 90); note(1, r + 12, s0 + 10, 2, 95); note(1, r + 7, s0 + 14, 2, 85)
    for n in chords[b % 4]: note(2, n, s0, 7, 55); note(2, n, s0 + 10, 5, 45)
ev.sort(); last = 0
for tk, kind, ch, n, v in ev:
    tr.append(mido.Message('note_on' if kind == 'on' else 'note_off', channel=ch, note=n, velocity=v, time=tk - last)); last = tk
mid.save('audio/beat.mid')
subprocess.run(['fluidsynth', '-ni', '-g', '0.9', '-r', str(SR), '-F', 'audio/beat.wav', '/usr/share/sounds/sf2/FluidR3_GM.sf2', 'audio/beat.mid'], capture_output=True)
beat, _ = sf.read('audio/beat.wav'); beat = beat.mean(1) if beat.ndim > 1 else beat
n = int(END * SR); beat = np.pad(beat, (0, max(0, n - len(beat))))[:n]; voc = voc[:n]; grp = grp[:n]
rms = lambda a: np.sqrt((a ** 2).mean() + 1e-12)
beat *= (rms(voc) / rms(beat)) * 0.55   # 伴奏は声の約55%
mix = voc + grp + beat; mix *= 0.89 / np.abs(mix).max()
f = int(0.6 * SR); mix[-f:] *= np.linspace(1, 0, f)
sf.write('audio/mix.wav', mix, SR)
json.dump({'duration': round(END, 2), 'bpm': BPM, 'lines': lines, 'drop': drop * ST if drop else None}, open('score.json', 'w'), ensure_ascii=False, indent=0)
