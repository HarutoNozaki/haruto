import json,numpy as np,wave
SR=48000; TL=json.load(open('tl.json')); N=int(TL['dur']*SR)+SR; rng=np.random.default_rng(3)
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
sh={s['id']:s for s in TL['shots']}; nar=np.zeros(N); sfx=np.zeros(N); bgm=np.zeros(N); at=lambda k,i=None:sh[k]['t'] if i is None else sh[k]['l'][i]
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

def wind(d): return lp(nz(d),700)*np.minimum(1,T(d)/1.2)*np.minimum(1,(d-T(d))/.15)
def rumble(d): t=T(d); return lp(nz(d),180)*4*np.minimum(1,t*3)*np.exp(-t*.9)
def ding(f=1320,d=.9): t=T(d); return sum(a*np.sin(2*np.pi*f*m*t) for a,m in((1,1),(.5,2.01),(.25,3.02)))*np.exp(-t*5)
def fan(): # 正体が出たときの明るい音
    x=np.zeros(int(2.4*SR))
    for k,n in enumerate((60,64,67,72,76)):
        y=pl(n+12,1.8,2.2); i=int(k*.09*SR); x[i:i+len(y)]+=y[:len(x)-i]
    return x
mid=lambda n:440*2**((n-69)/12)
def pl(n,d=.5,k=6): t=T(d); f=mid(n); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*20))*np.exp(-t*k)*np.minimum(1,t*500)
def pad(ns,d): t=T(d); return sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*.35*t+n)) for n in ns)*np.sin(np.pi*t/d)**.7
for i,l in enumerate(TL['lines']):
    x=rd(f'audio/{i:02d}.wav'); x/=np.sqrt((x[np.abs(x)>.01]**2).mean()); put(nar,x*.13*(1.12 if l['who']=='t' else 1),l['t'])
for k in('top','plane0','tower','pad'): put(sfx,whoosh(),at(k)-.15,.25)
for k,t in(('top',at('top',0)-.3),('plane0',at('plane0',0)+.25),('tower',at('tower',0)-.1),('pad',at('pad',2)-.05)): put(sfx,ding(990),t,.12)
for k in range(3): put(sfx,bonk(260),at('cars',4)+.25+k*.28,.3)
put(sfx,ding(),at('cars',4)+1.8,.14); put(sfx,bonk(620),at('top',2)+.6,.25)
put(sfx,sweep(1400,220,1.0),at('fall')+.02,.13); put(sfx,wind(sh['fall']['d']),at('fall')+.1,.07); put(sfx,boing(),at('fall',1)+.25,.3); put(sfx,ding(1500),at('fall',4)+.05,.14)
put(sfx,crash(1,1.5),at('pit')+.36,.5)
for k in range(26): put(sfx,bonk(rng.uniform(260,620)),at('pit')+.55+rng.uniform(0,1.9),.07)
put(sfx,wind(sh['arc']['d']),at('arc'),.05); put(sfx,ding(1200),at('cabin')+.3,.1); put(sfx,ding(1500),at('cabin',1)+2.6,.12)
put(sfx,crash(.8,1.4),at('heavy')+.36,.45)
for k in range(20): put(sfx,bonk(rng.uniform(300,560)),at('heavy')+.42+rng.uniform(0,.9),.05)
put(sfx,bonk(700),at('tower',0)+2.5,.22)
for k,d in(('throw2',2.6),('throw7',3.0)): put(sfx,whoosh(.6),at(k)+.35,.35); put(sfx,bonk(420),at(k)+.5+d,.4); put(sfx,ding(1300),at(k)+.7+d,.1)
put(sfx,ding(),at('round')+1.1,.14); put(sfx,whoosh(.7),at('orbit')+1.1,.4); put(sfx,ding(1500),at('orbit',1),.12); put(sfx,ding(1760),at('orbit',2)+1,.13)
put(sfx,whoosh(.9),at('wait',3)-.55,.8); put(sfx,ding(),at('wait',4)+.1,.13)
for i in(1,3,5): put(sfx,bonk(230),at('ride',i)+.55,.32)
put(sfx,boing(),at('ride')+.5,.2); put(sfx,bonk(160),at('pad',0)+2.9,.4); put(sfx,rumble(3.2),at('pad',2)+.3,.55)
for k in range(12): put(sfx,bonk(480+k*22),at('build')+(.04+k/13*.8+.13)*sh['build']['d']/1.02,.16)
for k in('fb1','fb2','fb3'): put(sfx,whoosh(.35),at(k)-.1,.4); put(sfx,ding(1100 if k=='fb1' else 1300 if k=='fb2' else 1550,.7),at(k)+.05,.14)
put(sfx,fan(),at('reveal',1)+.05,.3); put(sfx,ding(1500),at('reveal',1)+1.5,.1); put(sfx,bonk(520),at('room',2)+.7,.2)
for d in(2.1,3.9): put(sfx,ding(1200+d*80),at('scale',0)+d,.12)
put(sfx,crash(.35,.5),at('maji'),.4); put(sfx,ding(),at('calm',0)+2.0,.12)
put(sfx,wind(at('home',2)+.4-at('home')),at('home'),.09); put(sfx,whoosh(.6),at('home',2)+.35,.7); put(sfx,ding(),at('home',2)+1.1,.12)
put(sfx,sweep(300,900,1.2),at('next')+.1,.05); put(sfx,ding(880,1.4),at('next',1)+1.6,.14); put(sfx,ding(1320),at('next',2),.14)
# BGM: 場面ごとに 明るい／ふわふわ(宇宙・無重力)／止まる
CH=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]
def bright(a,b,step=.2):
    t=a;k=0
    while t<b-.25:
        c=CH[(k//8)%4]; put(bgm,pl(c[[0,2,3,2,1,2,3,1][k%8]]+12,.4,8),t,.5)
        if k%4==0: put(bgm,pl(c[0]-12,.5,6),t,.9)
        t+=step;k+=1
def floaty(a,b,up=12):
    t=a;k=0
    while t<b-.4:
        c=CH[(k//8)%4]; put(bgm,pl(c[[0,2,1,3,2,1,3,2][k%8]]+up,.8,4),t,.5)
        if k%8==0: put(bgm,pad(c,min(2.7,b-t)),t,.14); put(bgm,pl(c[0]-12,1.2,3),t,.7)
        t+=.3;k+=1
bright(at('cars')+.1,at('fall')-.1); floaty(at('fall')+1.2,at('pit')); bright(at('pit',0),at('cabin')); floaty(at('cabin')+.2,at('heavy')); bright(at('heavy',2),at('heavy',6)-.2)
bright(at('tower'),at('orbit')+.8); floaty(at('orbit')+1.4,at('wait',3)-.7); bright(at('wait',4),at('build')-.1); floaty(at('build')+.1,at('fb1')-.1,12); floaty(at('reveal',1)+1.6,at('maji')-.2); floaty(at('calm')+.1,at('home')-.1); bright(at('home',2)+1.0,at('next')-.2); floaty(at('next')+.4,TL['dur']-.6,0)
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.42*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.27/rms(bgm); mix=nar+sfx+bgm*duck
v=np.abs(nar)>.01; print('BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v]**2).mean()/(nar[v]**2).mean())),1),'dB')
mix=np.tanh(mix*1.25)*.86; mix=mix[:int(TL['dur']*SR)]; w=wave.open('out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',np.abs(mix).max())
