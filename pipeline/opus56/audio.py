import json,numpy as np,wave
SR=48000; TL=json.load(open('tl.json')); SA=json.load(open('simA.json')); N=int(TL['dur']*SR)+SR; rng=np.random.default_rng(3)
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
def inv(shot,s):   # sim時刻→動画時刻
    m=shot['map']
    for a,b in zip(m,m[1:]):
        if a[1]<=s<=b[1]: return shot['t']+a[0]+(s-a[1])/(b[1]-a[1])*(b[0]-a[0])
sh={s['id']:s for s in TL['shots']}; nar=np.zeros(N); sfx=np.zeros(N); bgm=np.zeros(N)
def put(buf,x,t,g=1.):
    if t is None: return
    i=int(t*SR); x=x[:max(0,N-i)]; buf[i:i+len(x)]+=x*g
T=lambda d:np.arange(int(d*SR))/SR
def lp(x,f): 
    X=np.fft.rfft(x); q=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(X/(1+(q/f)**4),len(x))
def hp(x,f): return x-lp(x,f)
nz=lambda d:rng.standard_normal(int(d*SR))
def crash(g=1,big=1):
    t=T(1.3); y=np.sin(2*np.pi*(38+70*np.exp(-t*18))*t)*np.exp(-t*7)*1.3*big+lp(nz(1.3),1500)*np.exp(-t*9)*1.6+hp(nz(1.3),2500)*np.exp(-t*16)*.4
    for f in rng.uniform(420,2900,7): y+=np.sin(2*np.pi*f*t+rng.uniform(0,6))*np.exp(-t*rng.uniform(9,20))*.13
    return y*g
def boing(d=.9,f=170): t=T(d); return np.sin(2*np.pi*(f*t+(f*.9/9)*np.sin(2*np.pi*9*t*np.exp(-t*.6))*np.exp(-t*2)+f*.8*t*t))*np.exp(-t*3.2)
def beep(f,d=.16): t=T(d); return (np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t))*np.minimum(1,(d-t)*30)*np.minimum(1,t*400)
def sweep(a,b,d): t=T(d); return np.sin(2*np.pi*np.cumsum(a*(b/a)**(t/d))/SR)*np.sin(np.pi*np.minimum(1,t/d*.9+.1))
def whoosh(d=.7): t=T(d); return lp(nz(d),900)*np.sin(np.pi*t/d)**2*2.2
def bonk(f=300): t=T(.25); return np.sin(2*np.pi*f*t*(1-t*.8))*np.exp(-t*22)
for l,i in zip(TL['lines'],range(99)):
    x=rd(f'audio/{i:02d}.wav'); x/=np.sqrt((x[np.abs(x)>.01]**2).mean()); put(nar,x*.13*(1.12 if l['who']=='t' else 1),l['t'])
sm=TL['smash']; at=TL['at']; S={k:v['t'] for k,v in sh.items()}
m=[[0,0],[.5,.5],[1.25,.8],[2.45,2.3],[2.6,3.1]]
def ta(s):
    for a,b in zip(m,m[1:]):
        if a[1]<=s<=b[1]: return sm+a[0]+(s-a[1])/(b[1]-a[1])*(b[0]-a[0])
def wood(f,d=.12): t=T(d); return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.7*t))*np.exp(-t*45)
def click(): return hp(nz(.03),2500)*np.exp(-T(.03)*160)
put(sfx,whoosh(.6),sm-.05,.35); put(sfx,crash(1,1.1),sm+.44,.34); put(sfx,sweep(300,60,.8),sm+.5,.14)
for h in SA['hits']:
    if h>.45 and rng.random()<.6: put(sfx,wood(rng.uniform(500,1100)),ta(h),.05)
for k in range(34): put(sfx,wood(700+k*22),sm+3.05+k*.022+rng.uniform(0,.02),.07)
put(sfx,beep(1320,.3),sm+3.95,.1); put(sfx,beep(1760,.4),sm+4.05,.1)
b=S['B']; n=0
for k in range(900):   # 玉の音: 出ている間は多く、だんだん減る
    u=rng.beta(1.6,2.4)*6.6; put(sfx,wood(rng.uniform(1700,3600),.05),b+.35+u,.014*rng.uniform(.4,1.5))
put(sfx,boing(.7,230),at[4],.2); put(sfx,beep(880,.12),S['C']+.5,.06)
d=S['D']
for i in range(96):
    p=d+.55+5.9*(i/96)**.62+(.42 if i<5 else .3); put(sfx,wood(520 if i%2 else 610,.08),p,.11); put(sfx,click(),p-.02,.10)
for k in range(5): put(sfx,beep(880*2**(k*2/12),.12),at[7]+2.35+k*.05,.05)
put(sfx,sweep(420,180,.4),at[7]+4.6,.10)
e=S['E']
for k in range(9): put(sfx,lp(nz(.17),3200)*np.sin(np.pi*T(.17)/.17)*.6,e+.2+k*.2,.10)
put(sfx,sweep(180,620,1.2),e+2.1,.10); put(sfx,bonk(420),e+3.7,.12)
for i,(f0,f1) in enumerate([(300,560),(300,840)]): put(sfx,sweep(f0,f1,1.0),e+4.0+i*1.35,.11)
put(sfx,beep(1568,.4),e+6.4,.10); f=S['F']
for i in range(8):
    x=f+.75+i*.42+(1.0 if i>5 else 0)
    if i==5: put(sfx,beep(330,.2),x,.12); x+=1.0
    put(sfx,bonk(360),x+.14,.22); put(sfx,beep(1175,.12),x+.15,.05)
for k in 'BCDEFG': put(sfx,whoosh(.7),S[k]-.03,.2)
for k in range(4): put(sfx,wood(800+k*120),S['G']+.6+k*.2,.1)
w=at[12]+3.0; put(sfx,sweep(200,1400,1.5),w,.07)
for k in range(110): put(sfx,click(),w+.1+k*.075+rng.uniform(0,.05),.07)
put(sfx,boing(.8,200),at[15]+.05,.25)
mid=lambda n:440*2**((n-69)/12)
def pl(n,d=.5,k=6): t=T(d); f=mid(n); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*20))*np.exp(-t*k)*np.minimum(1,t*500)
def kick(): t=T(.22); return np.sin(2*np.pi*(48*t+60*(1-np.exp(-t*30))/30))*np.exp(-t*16)
def hat(): return hp(nz(.05),6000)*np.exp(-T(.05)*90)
CH=[[62,65,69,72],[55,59,62,65],[60,64,67,71],[57,60,64,67]]; st=60/112/4*2; t=.15; k=0; P1=[0,2,1,3,2,3,1,2]
while t<TL['dur']-.9:
    c=CH[(k//8)%4]; quiet=t<sm+2.5 or w-.2<t
    if not (sm-.35<t<sm+2.4) and t<at[15]-.3:
        put(bgm,pl(c[P1[k%8]]+12,.4,8),t,.45)
        if k%4==0: put(bgm,pl(c[0]-24+12,.5,5),t,.9)
        if not quiet:
            if k%2==0: put(bgm,kick(),t,.7 if k%4==0 else .25)
            else: put(bgm,hat(),t,.22)
    t+=st; k+=1
for n in(60,64,67,71,74): put(bgm,pl(n,1.4,2.6),at[15]+.45,.5)
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.42*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.27/rms(bgm); mix=nar+sfx+bgm*duck
v=np.abs(nar)>.01; print('BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v]**2).mean()/(nar[v]**2).mean())),1),'dB')
mix=np.tanh(mix*1.25)*.86; mix=mix[:int(TL['dur']*SR)]; w=wave.open('out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',np.abs(mix).max())
