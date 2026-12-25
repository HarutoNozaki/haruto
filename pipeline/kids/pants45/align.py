# できた曲と、楽譜どおりのガイド（song_raw.wav）のズレを区間ごとに測る。メロディ一致＝歌の高さ（音名）が楽譜と合っている割合
import sys,json,os,numpy as np,soundfile as sf,librosa
H=os.path.dirname(os.path.abspath(__file__));tl=json.load(open(H+'/tl.json'));g,sr=sf.read(H+'/song_raw.wav',dtype='float32');NT=dict(zip(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'],range(12)))
sys.path.insert(0,H);from score import W,UP
def on(x):return librosa.onset.onset_strength(y=librosa.resample(x.mean(1),orig_sr=sr,target_sr=24000),sr=24000,hop_length=120,n_fft=1024)   # 5ms
G=on(g)
for p in sys.argv[1:]:
    x,s2=sf.read(p,dtype='float32');A=on(x);R=[]
    for a,z in((0,10),(10,18),(18,28),(34,46),(50,57),(58,66),(66,74),(74,84)):
        i,j=int(a*100),int(z*100);u=G[i:j]-G[i:j].mean();best=max((float(np.dot(u,(lambda v:v-v.mean())(A[i+k:i+k+len(u)])))/(np.linalg.norm(u)*np.linalg.norm(A[i+k:i+k+len(u)]-A[i+k:i+k+len(u)].mean())+1e-9),k*5) for k in range(-40,41) if i+k>=0 and i+k+len(u)<=len(A));R.append((a,best[1],round(best[0],2)))
    y=librosa.resample(x.mean(1),orig_sr=sr,target_sr=24000);C=librosa.feature.chroma_cqt(y=librosa.effects.harmonic(y),sr=24000,hop_length=480,fmin=librosa.note_to_hz('C4'),n_octaves=3);ok=n=0
    for w in W:
        q=C[:,int((w['b']*.5+.06)*50):int((w['b']+min(w['d'],1)*.9)*.5*50)]
        if q.shape[1]<2 or w['w']=='freeze!':continue
        k=(NT[w['n'][:-1]]+UP(w['b']))%12;m=q.mean(1);n+=1;ok+=m[k]>=np.sort(m)[-2]
    print(os.path.basename(p),'ズレ(拍,ms,一致)',R,'メロディ一致 %d/%d'%(ok,n),flush=True)
