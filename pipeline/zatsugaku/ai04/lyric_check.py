# 歌詞がちゃんと聞き取れるかの自動チェック: whisper の書き起こしを歌詞と「読み（ひらがな）」で比べる。合格 0.80 以上（12/15 冷蔵庫0.77=ユーザーNG、ゴミ0.83）
import sys, json, re, difflib, importlib.util
from faster_whisper import WhisperModel
import pykakasi, soundfile as sf, scipy.signal as ss
kk = pykakasi.kakasi()
def yomi(s):
    s = re.sub(r'\d+', lambda m: {'10': '十', '100': '百'}.get(m.group(), ''.join('〇一二三四五六七八九'[int(d)] for d in m.group())), s).replace('%', 'パーセント')
    return re.sub(r'[^ぁ-ん]', '', ''.join(w['hira'] for w in kk.convert(s)))
src = open('gen.py').read(); NOI = ''; SONGS = eval(src[src.index('SONGS='):].split('\n}\n')[0][6:] + '\n}')
m = WhisperModel('small', compute_type='int8')
for k in sys.argv[1:]:
    lyr = re.sub(r'\[.*?\]', '', SONGS[k.rstrip('0123456789')][1]); a, sr = sf.read(k + '_cut.wav'); a = ss.resample_poly(a.mean(1), 160, 441).astype('float32'); segs, _ = m.transcribe(a, language='ja')
    heard = ''.join(s.text for s in segs)
    r = difflib.SequenceMatcher(None, yomi(lyr), yomi(heard)).ratio()
    print(k, round(r, 2), 'OK' if r >= 0.80 else 'NG(作り直し)')
