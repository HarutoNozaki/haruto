import json,sys,urllib.request,urllib.parse,wave,io,subprocess,numpy as np
D=sys.argv[1]; J=json.load(open(f'{D}/lines.json')); H='http://127.0.0.1:50021'; SR=24000; FPS=30
SPK={'shinjin':12,'kacho':21,'senpai':2,'news':11}; SPD={'shinjin':1.2,'kacho':1.1,'senpai':1.15,'news':1.15}
FIX={'田中':'たなか','山頂':'さんちょう','一曲':'いっきょく','隕石':'いんせき','早退':'そうたい','火星':'かせい','仙人':'せんにん','知事':'ちじ','速報':'そくほう','定時':'ていじ'}
def voice(spk,text,speed):
  s=text.replace('（','').replace('）','')
  for a,b in FIX.items(): s=s.replace(a,b)
  q=json.loads(urllib.request.urlopen(urllib.request.Request(H+'/audio_query?speaker=%d&text=%s'%(spk,urllib.parse.quote(s)),method='POST')).read())
  q['speedScale']=speed; q['outputSamplingRate']=SR; q['intonationScale']=1.3; q['prePhonemeLength']=0.05; q['postPhonemeLength']=0.08
  w=urllib.request.urlopen(urllib.request.Request(H+'/synthesis?speaker=%d'%spk,data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
  with wave.open(io.BytesIO(w)) as f: return np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
t=0.5; out=[]; segs=[]
k=lambda d:np.arange(int(d*SR))/SR
for l in J['lines']:
  if 'card' in l: out.append(dict(l,s=round(t,3),d=1.6)); t+=1.8; continue
  x=voice(SPK[l['who']],l['text'],SPD[l['who']]); d=len(x)/SR; n=SR//FPS
  e=[float(np.sqrt(np.mean(x[j:j+n]**2))) for j in range(0,len(x),n)]; pk=np.percentile(e,95) or 1
  out.append(dict(l,s=round(t,3),d=round(d,3),env=[round(min(1,v/pk),2) for v in e])); segs.append((t,x)); t+=d+0.18+l.get('hold',0)
T=round(t+1.5,2); y=np.zeros(int(T*SR)+SR,np.float32)
for s,x in segs: a=int(s*SR); y[a:a+len(x)]+=x
def put(tt,z):
  a=int(tt*SR)
  if a>=len(y): return
  z=z[:len(y)-a]; y[a:a+len(z)]+=z
for l in out:
  if 'card' in l:  # 場面転換「チャン♪」
    tt=k(.6); put(l['s'],.15*(np.sin(2*np.pi*880*tt)+np.sin(2*np.pi*1320*tt))*np.exp(-tt*6))
  fx=l.get('fx','')
  if fx.startswith('shake'): tt=k(.4); put(l['s'],.35*np.sin(2*np.pi*(80+40*np.exp(-tt*20))*tt)*np.exp(-tt*8))
  if fx=='zoom': tt=k(.3); put(l['s'],.2*np.sin(2*np.pi*(400+2000*tt)*tt)*np.exp(-tt*6))
# 軽いBGM（ピアノ風のループ）
mel=[392,0,330,0,349,392,0,262]; bt=0.0; tt=k(.35)
while bt<T-1:
  for i,f in enumerate(mel):
    if f: put(bt+i*.3,.04*np.sin(2*np.pi*f*tt)*np.exp(-tt*7))
  put(bt,.05*np.sin(2*np.pi*131*k(.6))*np.exp(-k(.6)*4)); bt+=len(mel)*.3
y=y[:int(T*SR)]; y=y/np.abs(y).max()*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','48000',f'{D}/audio/mix.wav'],input=y.astype(np.float32).tobytes())
json.dump(dict(title=J['title'],T=T,lines=out),open(f'{D}/timeline.json','w'),ensure_ascii=False); print('T',T)
