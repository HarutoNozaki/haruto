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
K='kotatsu'
put(sfx,crash(.3,.5),at(K)+.02,.4); put(sfx,ding(1200),at(K,1)+.35,.1); put(sfx,wind(1.0),at(K,2)-.1,.14); put(sfx,shine(),at(K,3)+.1,.35); put(sfx,pop_(),at(K,4)+.2,.25)
for k in range(8): put(sfx,foot(),at(K,5)+.1+(k+1)*1.1/8.99,.34)
put(sfx,wind(1.8),at(K,6),.13)
put(sfx,crash(.4,.8),at('kabe',0)+.6,.45); put(sfx,wind(3.6),at('kabe',1)-.1,.3); put(sfx,bonk(160),at('kabe',2),.5)
for k in('s1','s2','s3'): put(sfx,ding(990),at(k,1 if k=='s2' else 0)-.05,.12)
put(sfx,scan(.7,20,50),at('s1',1)+.2,.2); put(sfx,pop_(),at('s1',3),.25); put(sfx,pop_(800),at('s1',3)+.75,.25); put(sfx,ding(1500),at('s1',3)+1.55,.12); put(sfx,crash(.4,1),at('s1',5)+.45,.4)
put(sfx,boing(.7,200),at('cable',0)-.05,.2); put(sfx,ding(1300),at('cable',1)+.3,.1); put(sfx,sweep(520,260,.8),at('cable',2)+1.1,.13); put(sfx,rumble(2.6),at('cable',3)+.2,.35)
put(sfx,sweep(700,160,1.2),at('fall'),.12); put(sfx,crash(1,1.4),at('fall')+1.2,.5); put(sfx,chat(2.4,60),at('fall')+1.1,.16); put(sfx,chat(1.5,10),at('ume')+.1,.1); put(sfx,pop_(420),at('ume',0),.25)
put(sfx,scan(2.6,10,14),at('s2',1)+1.2,.16); put(sfx,ding(880,1.3),at('s2',2)+1.1,.1); put(sfx,shine(),at('s2',3)+1.4,.25)
for k in range(6): put(sfx,whoosh(.28),at('wa')+.2+k*.3,.2)
put(sfx,scan(5.2,5,90),at('wa',2),.17); put(sfx,shine(),at('wa',2)+5.0,.35); put(sfx,boing(.6,190),at('wa',3),.15)
for k in range(12): put(sfx,whoosh(.2),at('te')+.6+k*.2,.22)
put(sfx,ding(1200),at('te',1)+.1,.09); put(sfx,ding(1400),at('te',1)+1.5,.09); put(sfx,crash(.3,.7),at('te',1)+2.9,.35); put(sfx,boing(.8,110),at('te',2),.2)
put(sfx,sweep(260,1100,1.3),at('disk',0),.1); put(sfx,ding(1300),at('disk',0)+1.0,.1); put(sfx,scan(4.2,9,9.6),at('disk',1)+.7,.2); put(sfx,shine(),at('disk',1)+4.9,.3); put(sfx,hum(sh['disk']['end']-at('disk',3)),at('disk',3),.05)
for k in range(4): put(sfx,buzz(.14),at('disk',4)+.2+k*.17,.12)
put(sfx,sweep(180,900,2.4),at('spin',0)+.95,.12); put(sfx,boing(1.0,140),at('spin',0)+1.3,.2); put(sfx,hum(sh['spin']['end']-at('spin',1),170),at('spin',1),.05); put(sfx,crash(.2,.4),at('spin',2),.3)
put(sfx,ding(1046,1.6),at('nip')+.1,.09); put(sfx,ding(1318,1.6),at('nip')+.45,.07); put(sfx,pop_(700),at('nip',1)+.8,.2)
for k in range(4): put(sfx,ding(1300+k*160,.4),at('nip',2)+1.2+k*.15,.08)
put(sfx,crash(.4,.8),at('nip',3)-.05,.4)
put(sfx,hum(5,95),at('dark'),.06); put(sfx,sweep(500,170,.9),at('dark',1)-.05,.12); put(sfx,pop_(500),at('dark',1)+1.2,.25); put(sfx,bonk(220),at('dark',4)+.5,.5); put(sfx,shine(),at('dark',4)+.52,.4); put(sfx,fan(),at('dark',5)-.05,.2)
put(sfx,sweep(400,2200,1.2),at('s3',0)+2.0,.09); put(sfx,ding(2093,.7),at('s3',1)+.75,.22); put(sfx,ding(1700),at('s3',2)+2.3,.15); put(sfx,shine(),at('s3',3),.25); put(sfx,hum(4,150),at('s3',4),.06)
put(sfx,whoosh(.5),at('mag',0)+.9,.3); put(sfx,boing(.8,210),at('mag',1)+.1,.2); put(sfx,ding(1300),at('mag',2)+1.0,.1); put(sfx,scan(4.6,8,110),at('mag',2)+1.2,.17); put(sfx,shine(),at('mag',2)+5.3,.35); put(sfx,fan(),at('mag',3)-.05,.22); put(sfx,pop_(),at('mag',5),.25)
for k,x in enumerate((0,.25,.5,.75,1.0)): put(sfx,bonk(330-k*30),at('reveal',0)+.1+(x+.45)/1.15,.4)
put(sfx,rumble(2.2),at('reveal',1),.2); put(sfx,pop_(600),at('reveal',2)+.3,.25); put(sfx,crash(.6,1),at('reveal',3)-.02,.45); put(sfx,fan(),at('reveal',3)+.03,.34); put(sfx,shine(),at('reveal',3)+.05,.4); put(sfx,boing(.6,150),at('reveal',4)+.75,.18); put(sfx,pop_(),at('reveal',6)+.6,.25)
put(sfx,ding(660,1.8),at('hist')+.1,.09); put(sfx,crash(.3,.5),at('hist',2),.3); put(sfx,scan(1.1,12,60),at('hist',5),.15); put(sfx,ding(1568,1.6),at('hist',5)+.9,.12); put(sfx,pop_(500),at('hist',6),.25); put(sfx,shine(),at('hist',8)+2.0,.25)
put(sfx,scan(1.0,40,41),at('line',0)+.1,.2); put(sfx,ding(1300),at('line',1)+.4,.1); put(sfx,sweep(300,1900,1.2),at('line',2)+1.2,.12); put(sfx,shine(),at('line',2)+2.4,.35); put(sfx,ding(1500),at('line',2)+3.2,.1)
put(sfx,scan(1.6,14,14),at('watch',1)-.35,.16)
for k in range(3): put(sfx,sweep(130,95,.8),at('watch',2)+2.6+k*1.25,.16)
put(sfx,crash(.4,.8),at('asa',0)-.05,.42); put(sfx,ding(740),at('asa',1)+.1,.09); put(sfx,crash(.2,.8),at('asa',3)+1.0,.4)
put(sfx,scan(.8,12,14),at('kao',1)-.7,.17); put(sfx,scan(1.0,10,12),at('kao',3)-.9,.17); put(sfx,scan(1.0,10,12),at('kao',4)-.9,.17); put(sfx,hum(12,70),at('kao')+.3,.05); put(sfx,scan(.45,30,60),at('maji'),.2)
put(sfx,crash(.6,1),at('maji',0)-.06,.5)
for k in range(8): put(sfx,foot(),at('maji',1)+.1+(k+.5)*.25,.32)
put(sfx,boing(.6,180),at('maji',2),.15); put(sfx,ding(1500),at('maji',3)+.9,.13); put(sfx,crash(.3,.6),at('maji',4),.32)
put(sfx,ding(1300),at('nande',1)+.3,.1)
for k in range(5): put(sfx,pop_(500+k*60),at('nande',2)+.15+k*.1,.18)
put(sfx,ding(1700),at('nande',2)+1.3,.14); put(sfx,crash(.6,1),at('nande',3)-.05,.45); put(sfx,ding(),at('next',1)+.1,.14)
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
bright(at(K,1)-.1,at('kabe',1)-.2); bright(at('s1')+.1,at('cable',3)-.1,.19); floaty(at('s2')+.1,at('wa')-.1); bright(at('wa')+.1,at('wa',2)-.2,.17); floaty(at('wa',2),at('te')-.1); bright(at('te')+.1,at('te',2)-.1,.15); floaty(at('disk')+.1,at('spin',0)+.9); bright(at('spin',0)+1.3,at('nip')-.1,.15)
floaty(at('nip')+.5,at('nip',3)-.2); floaty(at('dark')+.1,at('dark',4)+.4,0); bright(at('dark',5),at('s3')-.1); floaty(at('s3')+.1,at('mag',2)+5.2); bright(at('mag',3),at('reveal',1)-.1,.18); bright(at('reveal',3)+1.6,at('hist')-.1)
floaty(at('hist')+.3,at('hist',4)-.2); floaty(at('hist',5)+.8,at('line')-.1); bright(at('line')+.1,at('watch')-.1); floaty(at('watch')+.1,at('watch',3)+1.5,0); bright(at('asa',1),at('asa',3)-.1,.18); bright(at('maji',1),at('maji',3)-.1,.18); bright(at('nande')+.1,at('nande',3)-.1,.18); bright(at('next')+.1,TL['dur']-.5)
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.42*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.27/rms(bgm); mix=nar+sfx+bgm*duck
v=np.abs(nar)>.01; print('BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v]**2).mean()/(nar[v]**2).mean())),1),'dB')
mix=np.tanh(mix*1.25)*.86; mix=mix[:int(TL['dur']*SR)]; w=wave.open('out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',np.abs(mix).max())
