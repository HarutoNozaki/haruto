# 声（どうぞ/いえいえ）＋効果音＋BGMを作る。VOICEVOX起動中に実行
import json,urllib.request,urllib.parse,wave,io,subprocess,numpy as np,os
D=os.path.dirname(os.path.abspath(__file__)); SR=48000; FPS=24; T=19.0; H='http://127.0.0.1:50021'
y=np.zeros(int(T*SR)+SR,np.float32)
def put(t,z,g=1.0):
  a=int(t*SR); z=z[:len(y)-a]; y[a:a+len(z)]+=z*g
def voice(spk,text,speed=1.2,pitch=0.0):
  q=json.loads(urllib.request.urlopen(urllib.request.Request(H+'/audio_query?speaker=%d&text=%s'%(spk,urllib.parse.quote(text)),method='POST')).read())
  q['speedScale']=speed; q['pitchScale']=pitch; q['outputSamplingRate']=SR; q['prePhonemeLength']=0.02; q['postPhonemeLength']=0.05
  w=urllib.request.urlopen(urllib.request.Request(H+'/synthesis?speaker=%d'%spk,data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
  with wave.open(io.BytesIO(w)) as f: return np.frombuffer(f.readframes(f.getnframes()),np.int16).astype(np.float32)/32768
A,B=12,8   # A=白上虎太郎 B=春日部つむぎ
f=lambda fr:fr/FPS
put(f(128),voice(A,'どうぞ、どうぞ',1.1,.05),.9)
put(f(144),voice(B,'いえいえ、どうぞ',1.15),.9)
lines=[(A,168,'どうぞ',1.2),(B,186,'いえいえ',1.3),(A,200,'どうぞ',1.5),(B,210,'いえいえ',1.7),(A,218,'どうぞ',1.9),(B,224,'いえ',2.0)]
for spk,fr,tx,sp in lines: put(f(fr),voice(spk,tx,sp,.08),.85)
fr=230
while fr<256:
  put(f(fr),voice(A,'どうぞ',2.2,.12),.6); put(f(fr+2),voice(B,'いえ',2.2,.12),.6); fr+=8
k=lambda d:np.arange(int(d*SR))/SR
def pluck(fq,d=.35,a=.25):
  t=k(d); return a*(np.sin(2*np.pi*fq*t)+.4*np.sin(4*np.pi*fq*t)+.15*np.sin(6*np.pi*fq*t))*np.exp(-t*9)
def peko(fq): t=k(.12); return .35*np.sin(2*np.pi*(fq+fq*2*t)*t)*np.exp(-t*30)
# おじぎの「ぺこ」：だんだん高く
bows=[168+9,186+7,200+5,210+4,218+3,224+3]
fr=230
while fr<258: bows+= [fr+2,fr+4]; fr+=4
for i,b in enumerate(bows): put(f(b),peko(500+i*35),.7)
put(f(264),peko(300),.9)  # 最後の深いおじぎ
# ねこの手「シュッ」×2・「ポン」
def swish(d=.25,up=True):
  t=k(d); n=np.random.default_rng(3).standard_normal(len(t)); env=np.sin(np.pi*t/d)**2
  return .5*n*env*np.sin(2*np.pi*(800+3000*t/d if up else 3800-3000*t/d)*t)
put(f(267),swish(),.6); put(f(281),pluck(1568,.25,.4),.8); put(f(283),swish(.3,False),.6)
# ガーン（低い和音）
t=k(1.6); g=sum(np.sin(2*np.pi*fq*t) for fq in(98,116.5,146.8,196))*np.exp(-t*2)*.18; put(f(356),g,1)
# BGM: ほのぼの→緊張→あせり（だんだん速く）→無音→おち
mel=[523,587,659,523,659,698,784,0,698,659,587,523,587,659,523,0]
bt=0.0
while bt<f(120):
  for i,n in enumerate(mel):
    tt=bt+i*.25
    if tt>=f(120): break
    if n: put(tt,pluck(n),.45)
    if i%4==0: put(tt,pluck(130.8 if (i//4)%2==0 else 98,.5,.3),.6)
  bt+=len(mel)*.25
# 緊張（S3）: 低いピチカート
for i in range(int((f(168)-f(120))/.25)): put(f(120)+i*.25,pluck([98,104,98,110][i%4],.2,.3),.6)
# おじぎ合戦: テンポアップ
tt=f(168); step=.25
while tt<f(262):
  put(tt,pluck([392,440,494,523][int(tt*8)%4],.18,.25),.5); tt+=step; step=max(.09,step*.96)
# 最後（S7）
for i,n in enumerate([523,0,392,0,330,392,262]): 
  if n: put(f(400)+i*.18,pluck(n,.5,.3),.6)
y=y[:int(T*SR)]; y=y/np.abs(y).max()*.9
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-',f'{D}/out/mix.wav'],input=y.astype(np.float32).tobytes()); print('ok')
