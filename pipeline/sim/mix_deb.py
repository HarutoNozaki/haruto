import json,sys,urllib.request,urllib.parse,wave,subprocess,numpy as np
D=sys.argv[1]; J=json.load(open(f'{D}/lines.json')); H='http://127.0.0.1:50021'; SR=24000; FPS=30
SPK={'mc':3,'ari':11,'nashi':14}; FIX={'飲み干す':'のみほす','完食':'かんしょく','一口':'ひとくち','塩分':'えんぶん','夜職':'よるしょく','深夜番組':'しんやばんぐみ','あり派':'ありは','なし派':'なしは'}
t=0.3; out=[]; segs=[]
for i,l in enumerate(J['lines']):
  s=l['text']
  for a,b in FIX.items(): s=s.replace(a,b)
  q=json.loads(urllib.request.urlopen(urllib.request.Request(H+'/audio_query?speaker=%d&text=%s'%(SPK[l['who']],urllib.parse.quote(s)),method='POST')).read())
  q['speedScale']=1.2; q['outputSamplingRate']=SR; q['intonationScale']=1.25
  w=urllib.request.urlopen(urllib.request.Request(H+'/synthesis?speaker=%d'%SPK[l['who']],data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
  p=f'{D}/audio/l{i:02d}.wav'; open(p,'wb').write(w)
  with wave.open(p) as f: x=np.frombuffer(f.readframes(f.getnframes()),dtype=np.int16).astype(np.float32)/32768
  d=len(x)/SR; n=SR//FPS; e=[float(np.sqrt(np.mean(x[j:j+n]**2))) for j in range(0,len(x),n)]; pk=np.percentile(e,95) or 1
  out.append(dict(l,s=round(t,3),d=round(d,3),env=[round(min(1,v/pk),2) for v in e])); segs.append((t,x)); t+=d+0.25+l.get('hold',0)
T=round(t+1.2,2); y=np.zeros(int(T*SR)+SR,dtype=np.float32)
for s,x in segs: a=int(s*SR); y[a:a+len(x)]+=x
def tone(f,dur,a=0.2):
  k=np.arange(int(dur*SR))/SR; return a*np.sin(2*np.pi*f*k)*np.exp(-k*8)
def put(tt,z):
  a=int(tt*SR); y[a:a+len(z)]+=z[:len(y)-a]
rng=np.random.default_rng(1)
def thud():   # 机ドン
  k=np.arange(int(.35*SR))/SR; return .9*np.sin(2*np.pi*(70+60*np.exp(-k*30))*k)*np.exp(-k*12)+.3*rng.standard_normal(len(k))*np.exp(-k*40)
def whoosh(up=True):  # バーが動く
  k=np.arange(int(.6*SR))/SR; f=300+(900 if up else -200)*k/.6; return .25*np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*k/.6)
def ding():
  k=np.arange(int(.8*SR))/SR; return .25*(np.sin(2*np.pi*1320*k)+.5*np.sin(2*np.pi*1980*k))*np.exp(-k*5)
prev=50
for l in out:
  if l['who']!='mc': put(l['s']-0.08,tone(880 if l['who']=='ari' else 660,0.25))
  if l.get('gest')=='slam': put(l['s']+0.25,thud())
  b=l.get('bar',prev)
  if b!=prev: put(l['s']+l['d']*0.55,whoosh() if l.get('big') else 0.5*whoosh())
  if l.get('big'): put(l['s']+l['d']*0.55+0.35,ding())
  prev=b
k=np.arange(len(y))/SR; y+=0.03*np.sin(2*np.pi*98*k)*(0.6+0.4*np.sin(2*np.pi*0.5*k))
y=y[:int(T*SR)]; y=y/np.abs(y).max()*0.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-ar','48000',f'{D}/audio/mix.wav'],input=y.astype(np.float32).tobytes())
json.dump(dict(topic1=J['topic1'],topic2=J.get('topic2',''),T=T,lines=out),open(f'{D}/timeline.json','w'),ensure_ascii=False); print('T',T,[ (l['who'],l['s'],l['d']) for l in out])
