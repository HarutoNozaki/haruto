# 英語版の聞き取りチェック: 各セリフの音声を Whisper で書き起こして台本と比べる。python3 en_check.py <dir> [0.85]
import json,sys,re,subprocess,difflib,numpy as np
from faster_whisper import WhisperModel
D=sys.argv[1]; TH=float(sys.argv[2]) if len(sys.argv)>2 else 0.85
L=json.load(open(f'{D}/audio/lines.json')); m=WhisperModel('small',compute_type='int8')
from num2words import num2words
N=lambda s:re.sub(r'[^a-z]','',re.sub(r'\d+',lambda m:num2words(int(m.group())),s.lower().replace(',','')))  # 空白・記号を無視し数字は英単語に（every one/everyone, 4,000/four thousand を同じに）
bad=0
for i,l in enumerate(L):
  a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'{D}/audio/l%02d.wav'%i,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
  h=' '.join(s.text for s in m.transcribe(a,language='en')[0])
  r=difflib.SequenceMatcher(None,N(l['text']),N(h)).ratio()
  if r<TH: bad+=1; print(f'NG {i:02d} {r:.2f}\n  台本: {l["text"]}\n  聞こえ: {h.strip()}')
print('NG',bad,'/',len(L))
