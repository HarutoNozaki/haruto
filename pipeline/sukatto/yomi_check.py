"""読み間違いチェック: python3 yomi_check.py <dir> [しきい値0.85]
VOICEVOXで作った各行の音声(audio/lNN.wav)を faster-whisper で聞き取り、
台本(lines.json の text)とひらがなで比べて、ずれが大きい行を出す。
出た行は耳で確認 → 本当に読み間違いなら tts.py の FIX に足して作り直す。"""
import os, sys, json, re, difflib, subprocess
import numpy as np
os.environ.setdefault('HF_HUB_DISABLE_XET', '1')
from faster_whisper import WhisperModel
import pykakasi
D = sys.argv[1]; TH = float(sys.argv[2]) if len(sys.argv) > 2 else 0.85
K = pykakasi.kakasi()
FIX = {}
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tts.py')).read().split('\n')[1].split(';', 1)[1].strip())  # tts.py の FIX 辞書（作るときと同じ読みで比べる）
def kanji_num(m):
    n = int(m.group().replace(',', '')); D = '〇一二三四五六七八九'
    if n == 0: return '〇'
    out = ''
    for big, bn in ((100000000, '億'), (10000, '万'), (1, '')):
        q, n = divmod(n, big)
        if not q: continue
        t = ''
        for v, u in ((1000, '千'), (100, '百'), (10, '十'), (1, '')):
            d, q = divmod(q, v)
            if d: t += ('' if d == 1 and u else D[d]) + u
        out += t + bn
    return out
def kana(s):
    s = re.sub(r'\d[\d,]*', kanji_num, s.translate(str.maketrans('０１２３４５６７８９', '0123456789')))
    s = re.sub(r'[\s、。！？!?「」『』（）()…ー〜~・,.\-ｗw]', '', s)
    return ''.join(x['hira'] for x in K.convert(s))
L = json.load(open(f'{D}/audio/lines.json'))
M = WhisperModel('small', device='cpu', compute_type='int8')
bad = []
for i, l in enumerate(L):
    w = f'{D}/audio/l{i:02d}.wav'
    if not os.path.exists(w): continue
    pcm = subprocess.run(['ffmpeg', '-v', 'quiet', '-i', w, '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout
    segs, _ = M.transcribe(np.frombuffer(pcm, np.float32), language='ja', beam_size=5)
    heard = ''.join(s.text for s in segs)
    t = l['text']
    for x, y in FIX.items(): t = t.replace(x, y)
    a, b = kana(t), kana(heard)
    if len(a) < 6: continue  # 「えっ」など短すぎる行は判定しない
    r = difflib.SequenceMatcher(None, a, b).ratio()
    if r < TH:
        diffs = [f"{a[i1:i2]}→{b[j1:j2]}" for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b).get_opcodes() if op != 'equal']
        bad.append((i, r, l['text'], heard, diffs))
for i, r, t, h, d in bad:
    print(f"⚠️ l{i:02d} 一致{r:.0%}\n  台本: {t}\n  聞こえ: {h}\n  ちがい: {' / '.join(d[:6])}")
print(f"チェック {len(L)}行 / 要確認 {len(bad)}行")
