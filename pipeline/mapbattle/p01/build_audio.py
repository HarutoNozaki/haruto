# ナレーション（ずんだもん）＋効果音→ timeline.json と mix.wav
import json,urllib.request,urllib.parse,wave,io,subprocess,numpy as np,os
D=os.path.dirname(os.path.abspath(__file__)); SR=48000; H='http://127.0.0.1:50021'; SPK=3
P=json.load(open(D+'/../data/pop.json'))
FIX={'東京23区':'とうきょうにじゅうさんく','13県':'じゅうさんけん','999万人':'きゅうひゃくきゅうじゅうきゅうまんにん','52万人':'ごじゅうにまんにん','鳥取':'とっとり','徳島':'とくしま','佐賀':'さが'}
def voice(text,speed=1.2):
  s=text
  for a,b in FIX.items(): s=s.replace(a,b)
  q=json.loads(urllib.request.urlopen(urllib.request.Request(H+'/audio_query?speaker=%d&text=%s'%(SPK,urllib.parse.quote(s)),method='POST')).read())
  q['speedScale']=speed; q['outputSamplingRate']=SR; q['intonationScale']=1.2; q['prePhonemeLength']=0.03; q['postPhonemeLength']=0.05
  w=urllib.request.urlopen(urllib.request.Request(H+'/synthesis?speaker=%d'%SPK,data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
  with wave.open(io.BytesIO(w)) as f: return np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
segs=[]; caps=[]; items=[]
def say(t,text,cap=None,speed=1.2):
  x=voice(text,speed); segs.append((t,x)); d=len(x)/SR
  if cap is not None: caps.append(dict(s=t,e=t+d+.2,text=cap))
  return t+d
t=say(.3,'東京23区の人口は、約999万人。人口が少ない県から足していくと、何県で追いつくのだ？','人口が少ない県から足すと\n何県で23区に追いつく？')
t+=.4; t=say(t,'まずは、鳥取県。52万人。','まずは鳥取県')
items.append(dict(i=0,s=t-1.0)); t+=.25
short={'島根県':'島根','高知県':'高知','徳島県':'徳島','福井県':'福井','山梨県':'山梨','佐賀県':'佐賀','和歌山県':'和歌山','秋田県':'秋田','香川県':'香川','富山県':'富山','山形県':'山形'}
seq=P['seq']
for i in range(1,12):
  n=seq[i]['n']; items.append(dict(i=i,s=t)); t=say(t,short[n]+'！',None,1.5); t=max(t,items[-1]['s']+.55)+.05
  if n=='佐賀県': t+=.15; t=say(t,'まだ、半分にも、届かないのだ…','まだ半分にも届かない…'); t+=.2
t+=.2; t=say(t,'あと、ちょっと…！','あと少し…！'); t+=.5
items.append(dict(i=12,s=t)); t=say(t,'宮崎県で、ついに逆転！','宮崎県で\nついに逆転！'); rev=t
t+=.3; t=say(t,'答えは、13県！13県を全部足して、やっと東京23区なのだ。','答えは13県！'); t+=.3
t=say(t,'あなたの県は、入ってた？コメントで教えてほしいのだ！','あなたの県は入ってた？\nコメントで教えて！')
T=t+1.0; y=np.zeros(int(T*SR)+SR,np.float32)
for s,x in segs: a=int(s*SR); y[a:a+len(x)]+=x
k=lambda d:np.arange(int(d*SR))/SR
def pop(fq): tt=k(.15); return .3*np.sin(2*np.pi*fq*tt)*np.exp(-tt*25)
for j,it in enumerate(items):
  a=int(it['s']*SR); z=pop(400+j*40); y[a:a+len(z)]+=z
a=int(items[-1]['s']*SR); tt=k(1.2); fan=sum(np.sin(2*np.pi*f*tt) for f in(523,659,784,1047))*np.exp(-tt*2.5)*.12; y[a:a+len(fan)]+=fan
# 小さめのBGM（チクタク）
tt=np.arange(len(y))/SR; tick=np.zeros_like(y)
for b in np.arange(0,T,.5): a=int(b*SR); z=pop(1800)*.25; tick[a:a+len(z)]+=z
y+=tick*.6+0.025*np.sin(2*np.pi*110*tt)*(.5+.5*np.sin(2*np.pi*.25*tt))
y=y[:int(T*SR)]; y=y/np.abs(y).max()*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',D+'/audio/mix.wav'],input=y.astype(np.float32).tobytes())
json.dump(dict(T=round(T,2),items=items,caps=caps,rev=rev,ku=P['ku'],seq=seq,date=P['date']),open(D+'/timeline.json','w'),ensure_ascii=False); print('T',T,len(items))
