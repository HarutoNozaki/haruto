# Concatenate VOICEVOX line wavs into narration.wav and write timeline.json with caption timing.
import json, re, wave, numpy as np
SR = 24000; GAP = 0.45; SECTION = {4, 8, 12, 15, 20, 23, 27, 31, 33}; LEAD = 0.5
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
def parts(s): return re.findall(r'[^、。？！]+[、。？！」]*|[、。？！」]+', s) or [s]
def chunks(s):
    out, cur, idx, ci = [], '', [], []
    for k, p in enumerate(parts(s)):
        if cur and len(cur + p) > 24: out.append((cur, ci)); cur, ci = p, [k]
        else: cur += p; ci.append(k)
    if cur: out.append((cur, ci))
    return out
audio, t, TL = [np.zeros(int(LEAD * SR), np.int16)], LEAD, []
for i, s in enumerate(lines, 1):
    if i in SECTION: audio.append(np.zeros(int(0.5 * SR), np.int16)); t += 0.5
    q = json.load(open(f'audio/q{i}.json')); w = wave.open(f'audio/l{i}.wav'); assert w.getframerate() == SR
    x = np.frombuffer(w.readframes(w.getnframes()), np.int16); dur = len(x) / SR
    # accent phrase timings
    tt = q['prePhonemeLength']; bounds = []  # times where a new punctuation segment starts
    for ap in q['accent_phrases']:
        for m in ap['moras']: tt += (m.get('consonant_length') or 0) + m['vowel_length']
        if ap.get('pause_mora'): tt += ap['pause_mora']['vowel_length']; bounds.append(tt)
    st, en = t + q['prePhonemeLength'], t + dur - q['postPhonemeLength']
    P = parts(s); segstart = [q['prePhonemeLength']] + bounds
    if len(segstart) < len(P):  # fallback proportional
        tot = sum(len(p) for p in P); acc = 0; segstart = []
        for p in P: segstart.append(q['prePhonemeLength'] + (dur - q['prePhonemeLength'] - q['postPhonemeLength']) * acc / tot); acc += len(p)
    caps = []
    for k, (txt, ci) in enumerate(chunks(s)):
        cs = t + segstart[ci[0]]; caps.append({'s': cs, 'text': re.sub('、$', '', txt)})
    for k in range(len(caps)): caps[k]['e'] = caps[k + 1]['s'] if k + 1 < len(caps) else en
    TL.append({'text': s, 'start': st, 'end': en, 'caps': caps})
    audio.append(x); audio.append(np.zeros(int(GAP * SR), np.int16)); t += dur + GAP
audio.append(np.zeros(int(1.5 * SR), np.int16)); t += 1.5
y = np.concatenate(audio); o = wave.open('audio/narration.wav', 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes(y.tobytes()); o.close()
json.dump({'duration': t, 'voice': 'VOICEVOX 青山龍星 ノーマル (speaker 13), default params', 'lines': TL}, open('audio/timeline.json', 'w'), ensure_ascii=False, indent=1)
print('duration', round(t, 2))
