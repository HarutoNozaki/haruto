import json,sys,subprocess,numpy as np
D=sys.argv[1]; L=json.load(open(f'{D}/audio/lines.json')); SR=48000
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32)
t=0.3; segs=[]
for i,l in enumerate(L):
  x=load(f'{D}/audio/l%02d.wav'%i); segs.append((t,x)); t+=l['dur']+0.15
  n=SR//30; e=np.array([np.sqrt(np.mean(x[j:j+n]**2)) for j in range(0,len(x),n)]); p=np.percentile(e,90) or 1
  l['env']=[round(float(min(1,v/p)),2) for v in e]
json.dump(L,open(f'{D}/audio/lines.json','w'),ensure_ascii=False,indent=0)
segs.append((t,load('../short/outro_song_moshimo.wav'))); T=t+3.5
y=np.zeros(int(T*SR)+SR,dtype=np.float32)
for s,x in segs: a=int(s*SR); y[a:a+len(x)]+=x[:len(y)-a]
y=y[:int(T*SR)]; y=y/max(1e-6,np.abs(y).max())*0.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'{D}/audio/mix.wav'],input=y.tobytes()); print(T)
