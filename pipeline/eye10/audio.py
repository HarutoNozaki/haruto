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
E=lambda k,i:sh[k]['e'][i]
def pop_(f=700): t=T(.18); return np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.exp(-t*20)
def buzz(d=.5): t=T(d); return np.sign(np.sin(2*np.pi*110*t))*np.minimum(1,t*60)*np.minimum(1,(d-t)*20)*.6
def water(d): t=T(d); return lp(nz(d),600)*(.6+.4*np.sin(2*np.pi*.83*t))*np.minimum(1,t)*np.minimum(1,(d-t)*2)
def shine(): t=T(1.4); return hp(nz(1.4),6000)*np.exp(-t*3)*.25+sum(np.sin(2*np.pi*f*t)*np.exp(-t*4)*.2 for f in(2093,2637,3136,4186))
put(sfx,whoosh(2.6),at('dive')+.55,.75); put(sfx,ding(1300),at('dive')+3.0,.1)
put(sfx,pop_(),at('shop',2)-.05,.3); put(sfx,bonk(420),at('ice')+.45,.22); put(sfx,ding(1200),at('ice',2)+.7,.1)
put(sfx,sweep(1500,240,.8),at('blur',0)+.75,.13); put(sfx,buzz(.35),at('blur',0)+1.25,.1)
for k in range(6): put(sfx,ding(1500+k*60,.3),at('blur',3)+k*.21,.05)
put(sfx,ding(),at('blur',3)+1.35,.15); put(sfx,bonk(300),at('blur',4),.25)
put(sfx,water(sh['wave1']['d']),at('wave1'),.2); put(sfx,water(sh['wave2']['d']),at('wave2'),.24); put(sfx,pop_(520),at('wave1',1)+1.6,.28); put(sfx,ding(1400),at('wave2',0)+1.7,.13)
put(sfx,sweep(500,240,.9),at('pupil',0)+2.2,.1); put(sfx,ding(),at('pupil',2)+.9,.11); put(sfx,sweep(260,900,1.5),at('pupil',3)+1.2,.12); put(sfx,whoosh(.5),at('pupil',4)-.25,.3); put(sfx,ding(1500),at('pupil',4)+.3,.14)
for k in('s1','s2'): put(sfx,ding(990),at(k,0)-.1,.12)
put(sfx,ding(990),at('s3',3)-.05,.12); put(sfx,ding(990),at('s4',0),.12)
put(sfx,sweep(300,1500,sh['s1']['end']-at('s1',0)-1.1),at('s1',0)+1.0,.12); put(sfx,shine(),at('white')-.05,.7); put(sfx,ding(1600),at('white',1)+.35,.1); put(sfx,crash(.3,.6),at('black',1)-.1,.4)
for k,x in enumerate((-.55,.05,.65)): put(sfx,bonk(260-k*50),E('s2',0)+x,.5); put(sfx,boing(.6,150-k*25),E('s2',0)+x,.28)
put(sfx,bonk(130),at('omoi',0)+2.0,.4); put(sfx,ding(1200),at('omoi',2)+.4,.1); put(sfx,sweep(700,300,.7),at('omoi',3)-.05,.14)
R=sh['roll']; put(sfx,wind(R['d']),R['t'],.07)
for k in range(17): put(sfx,bonk(rng.uniform(120,210)),R['t']+.3+k*.47,.28)
for k in range(24): put(sfx,bonk(rng.uniform(300,620)),R['t']+R['d']*(.45+.55*k/24)+rng.uniform(0,.12),.12)
put(sfx,crash(1,1.5),at('crash')+.28,.5)
for k in range(12): put(sfx,bonk(rng.uniform(260,520)),at('crash')+.45+rng.uniform(0,.8),.1)
put(sfx,pop_(800),at('s3',3)+1.1,.32); put(sfx,shine(),at('s3',3)+1.15,.25)
put(sfx,sweep(500,1500,1.6),at('lens1')+.2,.07); put(sfx,ding(1700),at('lens1',0)+1.75,.14); put(sfx,buzz(.4),at('lens1',1)+1.4,.09)
put(sfx,pop_(900),at('lens2',0)+.3,.28); put(sfx,shine(),at('lens2',0)+.7,.25); put(sfx,ding(1300),at('lens2',3)+1.6,.1); put(sfx,ding(1200),at('lens2',4)+1.2,.1); put(sfx,fan(),at('lens2',6),.2)
put(sfx,whoosh(.4),at('invert')-.05,.3); put(sfx,ding(1200),at('invert',1),.1); put(sfx,boing(1.0,120),at('shake',1)+.1,.16); put(sfx,sweep(420,180,1.2),at('shake',2),.12)
for x in(.95,1.3,1.75): put(sfx,crash(.28,.4),at('s4',0)+.3+x-.05,.4); put(sfx,bonk(200),at('s4',0)+.3+x-.05,.4)
put(sfx,pop_(500),at('pipe',0)+.8,.28)
put(sfx,fan(),at('reveal',2)+.05,.32); put(sfx,shine(),at('reveal',2)+.05,.4); put(sfx,ding(1500),at('reveal',4)+1.4,.13); put(sfx,fan(),at('reveal',5),.18)
for x in(0,1.5,3.2): put(sfx,ding(1200+x*100),at('reveal',7)+x,.1)
put(sfx,crash(.4,.9),at('hist',0)+4.05,.45); put(sfx,ding(660,1.4),at('night')+.1,.1); put(sfx,shine(),at('moon')+.1,.35)
for k in range(4): put(sfx,ding(1400+k*180,.5),at('jup',0)+.95+k*.18,.1)
put(sfx,bonk(150),at('dish',0)+1.0,.4); put(sfx,ding(),at('dish',1)+.6,.12)
for k in range(60): t=T(.12); put(sfx,(np.sin(2*np.pi*rng.uniform(2600,4400)*t))*np.exp(-t*45),at('dish',2)+.35+rng.uniform(0,2.6),.09)
put(sfx,ding(880),at('calm')+.1,.1); put(sfx,whoosh(.35),at('paper',0)+.5,.35); put(sfx,ding(1500),at('paper',1)+1.0,.1); put(sfx,whoosh(.5),at('paper',2)+.5,.5)
put(sfx,crash(.4,.6),at('maji',1)-.3,.4); put(sfx,pop_(420),at('boss')+.5,.3); put(sfx,whoosh(.35),at('paper2')+.2,.4); put(sfx,ding(1300),at('paper2',1)-.1,.1); put(sfx,crash(.4,.8),at('end',2)-.08,.4); put(sfx,ding(),at('next',0)+3.6,.14)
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
bright(at('shop')+.1,at('blur',0)+.6); bright(at('blur',2),at('blur',3)+.1); floaty(at('wave1')+.1,at('s1')-.1); bright(at('s1')+.1,at('white')-.1); bright(at('white',2),at('omoi',3)-.3,.19); bright(at('roll')+.05,at('crash')+.1,.15)
floaty(at('s3')+.1,at('lens2',6)-.1); bright(at('invert')+.1,at('shake',2)-.1); bright(at('s4')+.2,at('reveal',2)-.5); floaty(at('reveal',3),at('hist')-.1); bright(at('hist')+.1,at('hist',0)+3.7,.24); floaty(at('night')+.1,at('dish',2)-.4); bright(at('dish',2)+.2,at('calm')-.1)
bright(at('calm')+.1,at('paper',2)-.1); bright(at('maji',2),at('boss')-.1,.19); bright(at('boss',1),at('paper2',1)-.4,.19); bright(at('next')+.1,TL['dur']-.5)
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.42*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.27/rms(bgm); mix=nar+sfx+bgm*duck
v=np.abs(nar)>.01; print('BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v]**2).mean()/(nar[v]**2).mean())),1),'dB')
mix=np.tanh(mix*1.25)*.86; mix=mix[:int(TL['dur']*SR)]; w=wave.open('out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',np.abs(mix).max())
