import json,sys,urllib.request,urllib.parse,wave,subprocess,numpy as np,os
D=sys.argv[1]; L=json.load(open(f'{D}/lines.json')); H='http://127.0.0.1:50021'; SR=24000
FIX={'片側空け':'かたがわあけ','両側立ち':'りょうがわだち','109秒':'ひゃくきゅうびょう','160秒':'ひゃくろくじゅうびょう','51秒':'ごじゅういちびょう','2列':'にれつ','歩く派':'あるくは','止まる派':'とまるは'}
caps=[]; T=0; segs=[]
for i,l in enumerate(L):
  t=l['text']
  for a,b in FIX.items(): t=t.replace(a,b)
  q=json.loads(urllib.request.urlopen(urllib.request.Request(H+'/audio_query?speaker=%d&text=%s'%(l['spk'],urllib.parse.quote(t)),method='POST')).read())
  q['speedScale']=1.15; q['outputSamplingRate']=SR
  w=urllib.request.urlopen(urllib.request.Request(H+'/synthesis?speaker=%d'%l['spk'],data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
  p=f'{D}/audio/l{i:02d}.wav'; open(p,'wb').write(w)
  with wave.open(p) as f: x=np.frombuffer(f.readframes(f.getnframes()),dtype=np.int16).astype(np.float32)/32768
  d=len(x)/SR; segs.append((l['t'],x)); print(i,round(l['t'],1),round(d,2),'end',round(l['t']+d,2))
  if l['cap']: caps.append({'s':l['t'],'e':l['t']+d+0.2,'text':l['cap']})
  T=max(T,l['t']+d)
T=round(T+1.0,2); y=np.zeros(int(T*SR)+SR,dtype=np.float32)
def tone(f,dur,a=0.25):
  n=int(dur*SR); tt=np.arange(n)/SR; return a*np.sin(2*np.pi*f*tt)*np.exp(-tt*6)
for s,x in segs: a=int(s*SR); y[a:a+len(x)]+=x
for g in [26.3,36.5]:
  a=int(g*SR); z=tone(1318,0.6)+tone(1760,0.6,0.15); y[a:a+len(z)]+=z
# ゆるいBGM（低いパルス）
tt=np.arange(len(y))/SR; bgm=0.04*np.sin(2*np.pi*110*tt)*(0.5+0.5*np.sign(np.sin(2*np.pi*2*tt)))
y=y+bgm; y=y[:int(T*SR)]; y=y/np.abs(y).max()*0.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','48000',f'{D}/audio/mix.wav'],input=y.astype(np.float32).tobytes())
json.dump({'T':T,'caps':caps},open(f'{D}/timeline.json','w'),ensure_ascii=False); print('T',T)
