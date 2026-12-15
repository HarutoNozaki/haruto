# 前奏・長い間奏を自動カット: whisper の単語時刻で歌の始まり0.25秒前から、1.6秒以上の間は0.7秒に詰める
import sys, json, subprocess, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
SR=44100
def load(p):
    raw=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.float32).reshape(-1,2)
def words(a, m):
    mono=a.mean(1)[::1]; 
    import scipy.signal as ss
    x=ss.resample_poly(mono,160,441).astype(np.float32)
    segs,_=m.transcribe(x,language='ja',word_timestamps=True,vad_filter=False)
    out=[]
    for s in segs:
        for w in s.words: out.append((w.start,w.end,w.word))
    return out
m=WhisperModel('small',compute_type='int8')
res={}
for name in sys.argv[1:]:
    a=load(name+'.mp3'); W=words(a,m)
    st=max(0,W[0][0]-0.25); en=min(len(a)/SR, W[-1][1]+1.2)
    cuts=[]; cur=st
    for (s0,e0,_),(s1,e1,_) in zip(W,W[1:]):
        if s1-e0>1.6: cuts.append((cur,e0+0.35)); cur=s1-0.35
    cuts.append((cur,en))
    xf=int(0.06*SR); out=None
    for (s,e) in cuts:
        seg=a[int(s*SR):int(e*SR)].copy()
        if out is None:
            f=int(0.02*SR); seg[:f]*=np.linspace(0,1,f)[:,None]; out=seg
        else:
            r=np.linspace(0,1,xf)[:,None]
            out=np.concatenate([out[:-xf], out[-xf:]*(1-r)+seg[:xf]*r, seg[xf:]])
    f=int(0.8*SR); out[-f:]*=np.linspace(1,0,f)[:,None]
    sf.write(name+'_cut.wav',out,SR)
    W2=words(out,m)
    res[name]={'cuts':cuts,'dur':len(out)/SR,'words':[(round(s,2),round(e,2),w) for s,e,w in W2]}
    print(name,'cuts',[(round(s,2),round(e,2)) for s,e in cuts],'->',round(len(out)/SR,2),'s, first word',W2[0][0] if W2 else None)
json.dump(res,open('cut_words.json','w'),ensure_ascii=False,indent=0)
