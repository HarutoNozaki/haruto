# hatsumei の話の読み確認: python3 yomi_h.py <話のフォルダ> [0.85] … audio/NN.wav を聞き取り、せりふとくらべる
import sys,json,subprocess,difflib,numpy as np
from faster_whisper import WhisperModel; import pykakasi,re
D=sys.argv[1];TH=float(sys.argv[2]) if len(sys.argv)>2 else .85;K=pykakasi.kakasi()
def kana(s): return ''.join(x['hira'] for x in K.convert(re.sub(r'[、。！？!?…「」『』/・\s,.]','',s)))
L=json.load(open(D+'/tl.json'))['lines'];R=[l.rstrip('\n').split('|') for l in open(D+'/lines.txt',encoding='utf-8') if l.strip() and l[0]!='#']
M=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=2);n=0
for i,l in enumerate(L):
    p=subprocess.run(['ffmpeg','-v','quiet','-i',f'{D}/audio/{i:02d}.wav','-f','f32le','-ac','1','-ar','16000','-'],capture_output=True).stdout
    h=''.join(s.text for s in M.transcribe(np.frombuffer(p,np.float32),language='ja',beam_size=5)[0]);T=(R[i][2] or l['text']) if R[i][2][:1]!='=' else l['text']
    r=max(difflib.SequenceMatcher(None,kana(T),kana(h)).ratio(),difflib.SequenceMatcher(None,kana(l['text']),kana(h)).ratio())
    if len(kana(T))>5 and r<TH: n+=1;print(f'{i} {r:.0%} 台本:{l["text"]} 読み:{T} / 聞こえ:{h}',flush=True)
print('チェック',len(L),'要確認',n)
