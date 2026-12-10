import os
# 本編（横）用: タイムライン（章カード・間）＋BGM（自作）＋効果音＋ミックス。python3 mix_main.py m01
import json,sys,subprocess,numpy as np
D=sys.argv[1]; L=json.load(open(f'{D}/audio/lines.json')); SR=48000; GAP=0.25; CH=1.6; OUT=4.0
def load(p): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,dtype=np.float32).astype(np.float64)
def fx(l): return dict((p.split('=')+[''])[:2] for p in l.get('fxs','').split(';') if p)
t=0.6; segs=[]
for i,l in enumerate(L):
  f=fx(l)
  if 'chapter' in f: l['cs']=t; t+=CH
  l['s']=t; x=load(f'{D}/audio/l%02d.wav'%i); segs.append((t,x)); l['e']=t+l['dur']; t=l['e']+GAP
T=t+OUT; N=int(T*SR)+SR; tt=np.arange(N)/SR
nar=np.zeros(N); sfx=np.zeros(N); bgm=np.zeros(N)
def add(buf,s,x,v=1.0): a=int(s*SR); n=min(len(x),N-a); buf[a:a+n]+=x[:n]*v
for s,x in segs: add(nar,s,x)
add(nar,t,load('../short/outro_song_moshimo.wav'))
env=lambda n,a,d: np.minimum(1,np.arange(n)/max(1,a*SR))*np.exp(-np.arange(n)/(d*SR))
def tone(f,d,a=0.3,dec=0.5,h=(1,0.5,0.25)):
  n=int(d*SR); k=np.arange(n)/SR; return a*env(n,0.005,dec)*sum(w*np.sin(2*np.pi*f*(j+1)*k) for j,w in enumerate(h))
def mixs(*xs):
  n=max(len(x) for x in xs); return sum(np.pad(x,(0,n-len(x))) for x in xs)
def noise(d,a=0.3,dec=0.1): n=int(d*SR); return a*np.random.default_rng(1).uniform(-1,1,n)*env(n,0.002,dec)
pop=mixs(tone(880,0.15,0.25,0.05),tone(1320,0.12,0.12,0.04)); don=mixs(tone(70,0.6,0.9,0.25,(1,0.3)),noise(0.3,0.3,0.06))
chime=mixs(*[np.pad(tone(f,1.2,0.22,0.5),(int(i*0.12*SR),0)) for i,f in enumerate([784,988,1175,1568])])
hit=mixs(noise(0.5,0.5,0.12),tone(110,0.5,0.6,0.2))
prev=None
for l in L:
  f=fx(l)
  if 'cs' in l: add(sfx,l['cs']+0.1,chime,0.8)
  if l['img']!=prev: add(sfx,l['s']-0.05,pop,0.6)
  prev=l['img']
  if 'stamp' in f: add(sfx,l['s']+float(f.get('st',0.6)),don,0.8)
  if 'burst' in f or 'bolt' in f or f.get('mood')=='shock' or l['img'] in('me_shock','boss_sweat','boss_gekido'): add(sfx,l['s'],hit,0.5)
# BGM: 場面の気分ごとに4小節ループ（明るい/ピンチ/逆転）
def mood(l):
  f=fx(l); m=f.get('mood') or {'boss_okoru':'tense','boss_gekido':'tense','me_shock':'tense','boss_sweat':'win','me_cry':'tense','dogeza':'win','me_guts':'win'}.get(l['img'],'')
  return {'angry':'tense','shock':'tense','win':'win'}.get(m,m) or 'light'
C=261.63; st=lambda n: C*2**(n/12)
P={'light':(100,[0,4,7,12,7,4,9,7],[0,-3,-7,-5]),'tense':(84,[0,3,7,3,8,7,3,2],[-3,-4,-7,-8]),'win':(126,[0,4,7,12,14,12,7,4],[0,5,-3,7]),'sad':(72,[0,3,7,3,5,3,0,-2],[-3,-5,-7,-5])}
blocks=[]; cur=None
for l in L:
  m=mood(l); s=l.get('cs',l['s'])
  if 'chapter' in fx(l) and l['img']=='present': m='light'
  if m!=cur: blocks.append([s,m]); cur=m
blocks.append([T,None])
for (s,m),(e,_) in zip(blocks,blocks[1:]):
  bpm,mel,bass=P[m]; b=60/bpm/2; k=0; x=np.zeros(int((e-s+2)*SR))
  while k*b<e-s:
    y=tone(st(mel[k%8]+12),0.5,0.16,0.25,(1,0.3,0.1)); i=int(k*b*SR); x[i:i+len(y)]+=y[:len(x)-i]
    if k%8==0: y=tone(st(bass[(k//8)%4]-12),1.6,0.35,0.9,(1,0.5)); x[i:i+len(y)]+=y[:len(x)-i]
    k+=1
  n=int((e-s)*SR); fade=int(0.3*SR); x[n:]=0; x[max(0,n-fade):n]*=np.linspace(1,0,min(n,fade)); x[:fade]*=np.linspace(0,1,fade)
  add(bgm,s,x)
spk=np.convolve(np.abs(nar)>0.01,np.ones(int(0.2*SR)),'same')>0
duck=np.where(spk,1.0,1.8); duck=np.convolve(duck,np.ones(int(0.15*SR))/int(0.15*SR),'same')
rms=lambda x,m: np.sqrt(np.mean(x[m]**2))+1e-9
narL=nar/np.abs(nar).max()*0.8; g=0.15*rms(narL,spk)/rms(bgm,spk); bgmL=bgm*g*duck
print('BGM/ナレ 話し中 %.0f%% 無音 %.0f%%'%(100*rms(bgmL,spk)/rms(narL,spk),100*rms(bgmL,~spk)/rms(narL,spk)))
y=narL+bgmL+sfx*0.35; y=y[:int(T*SR)]; y=y/np.abs(y).max()*0.92
subprocess.run(['ffmpeg','-v','error','-y','-f','f64le','-ar',str(SR),'-ac','1','-i','-','-ar','48000',f'{D}/audio/mix.wav'],input=y.tobytes())
json.dump(L,open(f'{D}/audio/lines.json','w'),ensure_ascii=False,indent=0); json.dump({'T':T,'outro':t},open(f'{D}/audio/tl.json','w')); print('T',round(T,1))

# 音量をYouTube基準（-14 LUFS 前後）にそろえる（ffmpeg-normalize。12/9〜。前は -23 LUFS で他の動画より小さかった）
_m = f'{D}/audio/mix.wav'; _t = f'{D}/audio/mix_raw.wav'; os.replace(_m, _t)
subprocess.run(['ffmpeg-normalize', _t, '-o', _m, '-nt', 'ebu', '-t', '-14', '-tp', '-1.5', '-c:a', 'pcm_s16le', '-ar', '48000', '-f', '-q'], check=True)
