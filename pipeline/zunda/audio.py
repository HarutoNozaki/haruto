# python3 audio.py <話>  声＋効果音＋BGM → out/mix.wav。効果音は <話>/sfx.txt（場面id 行番号|秒 ずらし 種類 音量）
import json,numpy as np,wave,sys
ep=sys.argv[1]; SR=48000; TL=json.load(open(ep+'/tl.json')); D=TL['dur']; N=int(D*SR)+SR; rng=np.random.default_rng(5)
SH={s['id']:s for s in TL['shots']}
T=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:rng.standard_normal(int(d*SR))
def lp(x,f): X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(q/f)**4),len(x))
hp=lambda x,f:x-lp(x,f)
def thud(f=60): t=T(.5); return np.sin(2*np.pi*(f*t+30*(1-np.exp(-t*20))/20*4))*np.exp(-t*9)*1.2+lp(nz(.5),1200)*np.exp(-t*22)*1.2
def boom(): t=T(1.8); return np.sin(2*np.pi*(34*t+3*(1-np.exp(-t*14))))*np.exp(-t*2.6)*1.5+lp(nz(1.8),500)*np.exp(-t*3)*2
def ding(f=1320,d=1.1): t=T(d); return sum(a*np.sin(2*np.pi*f*m*t) for a,m in((1,1),(.5,2.01),(.25,3.02)))*np.exp(-t*4.5)
def pop(f=600): t=T(.16); return np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*20)
def whoosh(d=.45,f=1800): t=T(d); return lp(nz(d),f)*np.sin(np.pi*t/d)**2*1.8
def buzz(d=.75): t=T(d); return (np.sign(np.sin(2*np.pi*155*t))+np.sign(np.sin(2*np.pi*196*t)))*.4*np.minimum(1,t*80)*np.minimum(1,(d-t)*20)
def click(): t=T(.09); return (np.sin(2*np.pi*2600*t)+.6*np.sin(2*np.pi*900*t))*np.exp(-t*70)+hp(nz(.09),3000)*np.exp(-t*110)*.7
def sad(): # しょんぼり
    x=np.zeros(int(1.5*SR))
    for k,(f,d) in enumerate(((392,.24),(370,.24),(349,.24),(330,.75))):
        t=T(d); y=(np.sign(np.sin(2*np.pi*f*t*(1+.004*np.sin(2*np.pi*6*t))))*.35+np.sin(2*np.pi*f*t))*np.minimum(1,t*60)*np.minimum(1,(d-t)*14); i=int(k*.25*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
def tin():
    x=ding(2093,1.2)*.7; y=ding(3136,1.0)*.4; i=int(.07*SR); x[i:i+len(y)]+=y; return x
def rise(d=1.2,a=120,b=1100): t=T(d); return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/SR)*(t/d)**1.5+hp(nz(d),2000)*(t/d)**3*.3
def fall(d=.7): t=T(d); return np.sin(2*np.pi*np.cumsum(900*(.18)**(t/d))/SR)*np.exp(-t*1.5)
def rumble(d=1.6): t=T(d); return lp(nz(d),140)*6*np.minimum(1,t*2)*np.minimum(1,(d-t)*4)
def bell(d=.95): # 目覚まし
    t=T(d); return (np.sin(2*np.pi*2100*t)+np.sin(2*np.pi*2640*t))*(.5+.5*np.sign(np.sin(2*np.pi*22*t)))*.5*np.minimum(1,(d-t)*12)
def chime(): # 学校
    x=np.zeros(int(2.4*SR))
    for k,f in enumerate((659,523,587,392)): y=ding(f,1.2); i=int(k*.36*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
def semi(d=1.4): t=T(d); return hp(nz(d),3500)*(.4+.6*np.abs(np.sin(2*np.pi*2.6*t)))*np.sign(np.sin(2*np.pi*95*t))*np.minimum(1,t*5)*np.minimum(1,(d-t)*8)
def write(d=1.9):
    x=np.zeros(int(d*SR))
    for k in range(int(d*16)): y=whoosh(.05,6000)*.8; i=int(k/16*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
def chalk():
    x=np.zeros(int(1.1*SR))
    for a,d in((0,.13),(.17,.13),(.42,.14),(.6,.14),(.85,.2)): y=hp(nz(d),1800)*np.sin(np.pi*T(d)/d)*.8; i=int(a*SR); x[i:i+len(y)]+=y[:len(x)-i]; q=click(); x[i:i+len(q)]+=q[:len(x)-i]*.4
    return x
def flip(d=1.0):
    x=np.zeros(int(d*SR))
    for k in range(int(d*20)): y=hp(nz(.035),2500)*np.exp(-T(.035)*70); i=int(k/20*SR); x[i:i+len(y)]+=y
    return x
def train(d=9):
    x=np.zeros(int(d*SR)); t=0
    while t<d-.5:
        for o in(0,.16): y=thud(75)*.5; i=int((t+o)*SR); x[i:i+len(y)]+=y[:len(x)-i]
        t+=.8
    return x+lp(nz(d),260)*1.3
def run(d=1.6):
    x=np.zeros(int(d*SR))
    for k in range(int(d*5.4*2)): y=lp(nz(.06),900)*np.exp(-T(.06)*50)*2.2; i=int(k/10.8*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
def wave_(d=1.5): t=T(d); return (lp(nz(d),2500)*np.sin(np.pi*np.minimum(1,t/d*1.0))**.7*np.exp(-t*1.1))*2.2
def snore(d=2.2): t=T(d); return lp(nz(d),320)*(np.sin(np.pi*((t*.8)%1))**2)*3
def tick(d=.8):
    x=np.zeros(int(d*SR))
    for k in range(int(d*2.5)): y=click()*.5; i=int(k/2.5*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
def fan(): 
    x=np.zeros(int(1.9*SR))
    for k,n in enumerate((60,64,67,72,76)): y=pl(n+12,1.5,3); i=int(k*.07*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
mid=lambda n:440*2**((n-69)/12)
def pl(n,d=.5,k=6): t=T(d); f=mid(n); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*20))*np.exp(-t*k)*np.minimum(1,t*500)
def bass(n,d=.25): t=T(d); f=mid(n); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.minimum(1,t*300)*np.exp(-t*7)
def pad(ns,d): t=T(d); return sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*.35*t+n)) for n in ns)*np.sin(np.pi*t/d)**.7
kick=lambda:np.sin(2*np.pi*(48*T(.18)+2.2*(1-np.exp(-T(.18)*40))))*np.exp(-T(.18)*18)*1.6
hat=lambda:hp(nz(.05),7000)*np.exp(-T(.05)*80)*.5
snare=lambda:(hp(nz(.12),1500)*.7+np.sin(2*np.pi*190*T(.12))*.5)*np.exp(-T(.12)*28)
nar=np.zeros(N); sfx=np.zeros(N); bgm=np.zeros(N)
def put(b,x,t,g=1.):
    i=max(0,int(t*SR)); x=x[:max(0,N-i)]; b[i:i+len(x)]+=x*g
for i,l in enumerate(TL['lines']):
    w=wave.open(f'{ep}/audio/{i:02d}.wav'); x=np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768; x/=np.sqrt((x[np.abs(x)>.01]**2).mean()); put(nar,x*.13,l['t'])
quiet=[]
for l in open(ep+'/sfx.txt',encoding='utf-8'):
    l=l.split('#')[0].split()
    if not l: continue
    sid,ref,off,kind,*g=l; s=SH[sid]; t=float(off)+(s['t'] if ref=='s' else s['end'] if ref=='e' else (s['T'] if ref[0]=='T' else s['E'])[int(ref[1:])])
    if kind=='bgmoff': quiet.append((t,t+float(g[0]))); continue
    n,*a=kind.split(':'); x=globals()[n](*[float(v) for v in a]); put(sfx,x/np.abs(x).max(),t,float(g[0])*.62)
# BGM: 軽いポップ（ドラム＋ベース＋マリンバ）
PR={'sho1':[[60,64,67],[57,60,64],[65,69,72],[67,71,74]],'iq':[[57,60,64],[65,69,72],[60,64,67],[67,71,74]],'toki':[[62,65,69],[58,62,65],[65,69,72],[60,64,67]]}.get(ep,[[60,64,67],[57,60,64],[65,69,72],[67,71,74]])
BP={'sho1':138,'iq':126,'toki':150}.get(ep,132); st=60/BP/2; t=0.;k=0; ME=[0,2,1,2,0,2,1,0,2,1,0,2,1,2,0,1]
while t<D-.1:
    c=PR[(k//8)%4]; b=k%8
    if b in(0,4): put(bgm,kick(),t,.9)
    if b in(2,6): put(bgm,snare(),t,.55)
    put(bgm,hat(),t,.45 if b%2 else .25)
    if b in(0,3,4,6): put(bgm,bass(c[0]-24+(12 if b==6 else 0),.24),t,1.0)
    if (k*7)%16 not in(5,11): put(bgm,pl(c[ME[k%16]]+12,.35,9),t,.55)
    if b==0: put(bgm,pad(c,min(st*8,D-t)),t,.08)
    t+=st;k+=1
gate=np.ones(N)
for a,b in quiet: gate[int(a*SR):int(b*SR)]=0
gate=np.convolve(gate,np.ones(1200)/1200,'same'); bgm*=gate
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.4*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.25/rms(bgm); mix=nar+sfx+bgm*duck; v=np.abs(nar)>.01
print(ep,'BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v&(gate>.5)]**2).mean()/(nar[v]**2).mean())),1),'dB',end=' ')
mix=np.tanh(mix*1.3)*.88; mix=mix[:int(D*SR)]; w=wave.open(ep+'/out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',round(np.abs(mix).max(),2))
