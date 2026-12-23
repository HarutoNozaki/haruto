import json,numpy as np,wave
SR=48000; TL=json.load(open('tl.json')); SIM=json.load(open('sim.json')); N=int(TL['dur']*SR)+SR; rng=np.random.default_rng(3)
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
put(sfx,beep(880,.1),.05,.12); z=inv(sh['A'],0); put(sfx,sweep(900,60,.75),z,.3); put(sfx,whoosh(1.0),z,.3); put(sfx,boing(),z+.05,.28)
put(sfx,whoosh(),sh['B']['t']-.2,.25); bo=sh['C']['t']+sh['C']['boing']; put(sfx,boing(1.2,150),bo,.42); put(sfx,bonk(700),sh['C']['t']+.5,.2)
put(sfx,whoosh(),sh['D']['t']-.15,.25); put(sfx,bonk(620),sh['E']['t']+1.7,.22); put(sfx,whoosh(),sh['E']['t']-.15,.2)
for k,s in enumerate((7,8,9)): put(sfx,beep(740 if k<2 else 740),inv(sh['F'],s+.0) or None,.2)
on=inv(sh['G'],10.0); put(sfx,beep(1480,.5),on,.2); put(sfx,sweep(1500,170,1.25),on+.05,.16); put(sfx,whoosh(1.2),on+.1,.35)
for it in SIM['items']:
    if it.get('hit'): put(sfx,crash(1,1.3 if it['name']=='truck' else 1),inv(sh['G'],it['hit']),.36)
for e in SIM['events']:
    g=inv(sh['G'],e['t']) if e['t']<=13.6 else None
    if e['kind'] in('orange','cone','box','melon') and g: put(sfx,bonk(rng.uniform(280,600)),g,.03)
    if e['kind']=='part' and e['name']=='takeru' and 10.35<e['t']<11.9: put(sfx,boing(.6,210),inv(sh['H'],e['t']),.3)
for k in range(5): put(sfx,bonk(170-12*k),(inv(sh['G'],12.0) or 0)+.32*k,.16/(1+k*.4))
put(sfx,bonk(520),sh['I']['t']+1.0,.2); put(sfx,bonk(700),sh['I']['t']+2.5,.2)
# BGM: マリンバ風。無重力の間はゆっくりふわふわ、落下で止まり、最後にもどる
mid=lambda n:440*2**((n-69)/12)
def pl(n,d=.5,k=6): t=T(d); f=mid(n); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*4*f*t)*np.exp(-t*20))*np.exp(-t*k)*np.minimum(1,t*500)
def pad(ns,d): t=T(d); return sum(np.sin(2*np.pi*mid(n)*t+.6*np.sin(2*np.pi*.35*t+n)) for n in ns)*np.sin(np.pi*t/d)**.7
CH=[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,65]]
t=z+.3; k=0
while t<sh['G']['t']-.3:
    c=CH[(k//8)%4]; put(bgm,pl(c[[0,2,1,3,2,1,3,2][k%8]]+12,.8,4),t,.5)
    if k%8==0: put(bgm,pad(c,2.7),t,.14); put(bgm,pl(c[0]-12,1.2,3),t,.7)
    t+=.3; k+=1
t=sh['I']['t']+.1; k=0
while t<TL['dur']-1.0:
    c=CH[(k//8)%4]; put(bgm,pl(c[[0,2,3,2,1,2,3,1][k%8]]+12,.4,8),t,.5)
    if k%4==0: put(bgm,pl(c[0]-12,.5,6),t,.9)
    t+=.2; k+=1
for n in(60,64,67,72): put(bgm,pl(n+12,1.2,3),TL['dur']-.95,.5)
env=np.convolve(np.abs(nar),np.ones(SR//5)/(SR//5),'same'); duck=1-.42*np.clip(env/.03,0,1)
rms=lambda x:np.sqrt((x[np.abs(x)>1e-3]**2).mean()); bgm*=.13*.27/rms(bgm); mix=nar+sfx+bgm*duck
v=np.abs(nar)>.01; print('BGM/声',round(20*np.log10(np.sqrt(((bgm*duck)[v]**2).mean()/(nar[v]**2).mean())),1),'dB')
mix=np.tanh(mix*1.25)*.86; mix=mix[:int(TL['dur']*SR)]; w=wave.open('out/mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); print('peak',np.abs(mix).max())
