import json,numpy as np,wave
SR=48000; TL=json.load(open('tl.json')); N=int(TL['dur']*SR)+SR; rng=np.random.default_rng(3)
def rd(p):
    w=wave.open(p); return np.frombuffer(w.readframes(w.getnframes()),np.int16).astype(float)/32768
nar=np.zeros(N); sfx=np.zeros(N); bgm=np.zeros(N); TT,EE,B=TL['T'],TL['E'],TL['boom']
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

def pop_(f=700): t=T(.18); return np.sin(2*np.pi*(f*t+f*2.2*t*t))*np.exp(-t*20)
def buzz(d=.5): t=T(d); return np.sign(np.sin(2*np.pi*110*t))*np.minimum(1,t*60)*np.minimum(1,(d-t)*20)*.6
def water(d): t=T(d); return lp(nz(d),600)*(.6+.4*np.sin(2*np.pi*.83*t))*np.minimum(1,t)*np.minimum(1,(d-t)*2)
def shine(): t=T(1.4); return hp(nz(1.4),6000)*np.exp(-t*3)*.25+sum(np.sin(2*np.pi*f*t)*np.exp(-t*4)*.2 for f in(2093,2637,3136,4186))
def tick(f=2300): t=T(.05); return np.sin(2*np.pi*f*t)*np.exp(-t*90)
def chat(d,n=14): # 電球がなだれる音
    x=np.zeros(int(d*SR))
    for k in range(int(n*d)):
        t=T(.1); y=np.sin(2*np.pi*rng.uniform(1300,3600)*t)*np.exp(-t*50)*rng.uniform(.3,1); i=int(rng.uniform(0,d-.12)*SR); x[i:i+len(y)]+=y
    return x
def hum(d,f=120): t=T(d); return (np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t)+.2*np.sin(2*np.pi*f*1.51*t))*np.minimum(1,t*6)*np.minimum(1,(d-t)*8)
def foot(): return bonk(150)
def scan(d,a=6,b=60): # だんだん速くなる走査の音
    x=np.zeros(int(d*SR)); t=0.
    while t<d-.06: y=tick(1700); i=int(t*SR); x[i:i+len(y)]+=y; t+=1/(a*(b/a)**(t/d))
    return x
T0=TT
put(sfx,crash(.4,.8),.0,.4); put(sfx,ding(1200),T0[1]+.5,.12); put(sfx,crash(.3,.6),T0[2]+.55,.3); put(sfx,boing(.6,190),T0[3]+.2,.13); put(sfx,crash(.4,.8),T0[3]+2.3,.42)
put(sfx,bonk(160),T0[4],.5); put(sfx,wind(1.9),T0[5],.3); put(sfx,bonk(140),T0[6],.45); put(sfx,scan(4.4,14,60),T0[7]+.3,.17); put(sfx,shine(),T0[9]-.1,.35)
put(sfx,sweep(520,240,.9),T0[9]+1.0,.14); put(sfx,rumble(4.2),T0[10]+.1,.35); put(sfx,sweep(700,160,1.3),T0[11],.12); put(sfx,crash(1,1.5),B-.03,.55); put(sfx,chat(1.6,60),B-.05,.16)
put(sfx,pop_(420),T0[12]+.2,.25); put(sfx,crash(.4,.8),T0[13]-.04,.35); put(sfx,ding(740),T0[14]+.1,.09); put(sfx,scan(TL['kend']-TL['k0'],9,16),TL['k0'],.2); put(sfx,hum(4.4,80),TL['k0'],.06)
put(sfx,crash(.6,1),T0[15]-.05,.45); put(sfx,bonk(140),T0[8],.45); put(sfx,ding(1300),T0[16]+.1,.12); put(sfx,crash(.6,1.1),T0[17]-.05,.45); put(sfx,ding(1700),EE[17]+.1,.1)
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
bright(.05,TT[2]+.4,.18); bright(TT[3],TT[4]-.1,.18); bright(TT[5],TT[6]-.1,.18); floaty(TT[7],TT[9]-.1); bright(TT[9]+.1,B-.1,.15); bright(TT[12],TT[13]-.1,.18); floaty(TT[14],TT[15]-.2,0); bright(TT[17],TL['dur']-.3,.18)
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.42*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.27/rms(bgm); mix=nar+sfx+bgm*duck
v=np.abs(nar)>.01; print('BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v]**2).mean()/(nar[v]**2).mean())),1),'dB')
mix=np.tanh(mix*1.25)*.86; mix=mix[:int(TL['dur']*SR)]; import os; os.makedirs('out',exist_ok=True); w=wave.open('out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',np.abs(mix).max())
