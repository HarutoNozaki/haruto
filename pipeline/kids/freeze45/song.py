import json,os,numpy as np,pyworld as pw
from scipy.signal import resample_poly,butter,sosfilt,fftconvolve
from scipy.io import wavfile
from kokoro_onnx import Kokoro
from score import *
SR=48000;N=int(BEATS*B*SR);rng=np.random.default_rng(5)
NT={n:i for i,n in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}
hz=lambda n:440*2**((NT[n[:-1]]+12*(int(n[-1])+1)-69)/12)
buf={k:np.zeros((N,2)) for k in('vox','mus','sfx')}
def put(k,x,t,g=1,pan=0):   # 最後まで行ったら頭に回す（ループのつなぎ目を消さない）
    s=int(round(t*SR));ix=(s+np.arange(len(x)))%N;np.add.at(buf[k][:,0],ix,x*g*min(1,1-pan));np.add.at(buf[k][:,1],ix,x*g*min(1,1+pan))
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f):return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
# ---------- 歌（Kokoro の声を1語ずつ → 高さと長さを楽譜に合わせる）
K=os.path.expanduser('~/.cache/kokoro');import glob
kk=Kokoro(sorted(glob.glob(K+'/onnx/*.onnx'))[0],K+'/voices.npz');PK_='/tmp/claude-0/-home-user-haruto/96b3bc3f-f4bd-5b72-b262-47b57c5dc902/scratchpad/words.pkl'
import pickle
SRC=pickle.load(open(PK_,'rb')) if os.path.exists(PK_) else {}
def word(v,t):
    if (v,t) in SRC:return SRC[v,t]
    a,sr=kk.create(t.strip('/'),voice=v,speed=.95,lang='en-us',is_phonemes=t[0]=='/');a=np.asarray(a,dtype=np.float64);e=np.convolve(np.abs(a),np.ones(240)/240,'same');i=np.where(e>e.max()*.045)[0];a=a[max(0,i[0]-200):i[-1]+500]
    f,tt=pw.dio(a,sr,f0_floor=75,f0_ceil=600);f=pw.stonemask(a,f,tt,sr)
    # 息の音（s, t, ch など）は歌の高さにしない: 低い音の強さで「声が出ている所」を決める
    e1=np.array([np.sqrt(np.mean(q**2)+1e-12) for q in (sosfilt(butter(4,900,'low',fs=sr,output='sos'),a)[max(0,int(x*sr)-180):int(x*sr)+180] for x in tt)]);v0=(f>0)&(e1>e1.max()*.16)
    ed=np.flatnonzero(np.diff(np.r_[0,v0.astype(int),0]));runs=list(zip(ed[::2],ed[1::2]))
    while len(runs)>1 and runs[0][1]-runs[0][0]<24 and runs[1][0]-runs[0][1]>8: v0[runs[0][0]:runs[0][1]]=False;runs=runs[1:]
    ix=np.where(v0)[0];f=np.where((np.arange(len(f))>=ix[0])&(np.arange(len(f))<=ix[-1])&(f>0),f,0);sp=pw.cheaptrick(a,f,tt,sr);ap=pw.d4c(a,f,tt,sr);SRC[v,t]=(f,sp,ap,sr);pickle.dump(SRC,open(PK_,'wb'));return SRC[v,t]
def sing(v,t,note,dur,form=1.0,sh=0,vib=.006,talk=.12):
    f,sp,ap,sr=word(v,t);vo=np.where(f>0)[0];on=vo[0];last=vo[-1];n=len(f);head=on;tail=n-1-last;want=int(dur/.005)
    mid=max(12,want-min(tail,16));src=np.concatenate([np.arange(0,on),np.linspace(on,last,mid),np.arange(last+1,n)[:30]])
    i0=np.floor(src).astype(int);i1=np.minimum(i0+1,n-1);fr=(src-i0)[:,None];S=sp[i0]*(1-fr)+sp[i1]*fr;A=ap[i0]*(1-fr)+ap[i1]*fr
    if form!=1:
        k=np.arange(S.shape[1]);q=np.clip(k/form,0,S.shape[1]-1);S=np.stack([np.interp(q,k,r) for r in S]);A=np.stack([np.interp(q,k,r) for r in A])
    base=np.median(f[vo]);T=hz(note)*2**(sh/12);m=np.arange(len(src));fv=f[np.minimum(np.round(src).astype(int),n-1)];F=np.zeros(len(src));z=fv>0;z[on:on+mid]=True
    x=(m-on)/200.;drift=np.interp(m,m[fv>0],np.log(fv[fv>0]/base)) if (fv>0).any() else 0
    F[z]=(T*np.exp(np.clip(drift,-.35,.35)*talk)*(1-.055*np.exp(-np.maximum(x,0)/.035))*(1+vib*np.sin(2*np.pi*5.4*np.maximum(x-.18,0))))[z]
    y=pw.synthesize(F,S.copy(order='C'),np.clip(A,0,1).copy(order='C'),sr);y=resample_poly(y,2,1);fi=int(.045*SR);y[-fi:]*=np.linspace(1,0,fi);y/=np.sqrt(np.mean(y**2))+1e-9
    return y*.1,on*.005,(on+mid)*.005
marks=[]
for x in W:
    t=x['b']*B;d=x['d']*B;U=UP(x['b']);LEAD=[('af_heart',1.12,0,.95,0)];ALL=LEAD+[('af_bella',1.24,0,.5,-.45),('am_puck',1.36,0,.5,.45),('af_heart',1.3,0,.3,.2)];SOFT=[('af_heart',1.12,0,.6,0),('af_bella',1.26,0,.25,-.3)]
    V={'lead':LEAD+[('af_bella',1.26,0,.22,.3)],'all':ALL,'soft':SOFT,'shout':ALL+[('af_heart',1.3,7,.35,0)]}[x['who']]
    for j,(v,fm,sh,g,pan) in enumerate(V):
        y,on,off=sing(v,x['s'],x['n'],d,fm,sh+U+(0 if j==0 else rng.uniform(-.12,.12)),talk=.12 if x['who']!='shout' else .4)
        put('vox',y,t-on+(0 if j==0 else rng.uniform(-.008,.012)),g,pan)
        if j==0:marks.append(dict(b=x['b'],t=t,on=round(float(t),4),off=round(float(t-on+off),4),pre=round(float(on),3),w=x['w'],m=x['m'],cap=x['cap'],col=x['col']))
# ---------- 伴奏（全部コードで合成）
def env(n,a,d):t=np.arange(n)/SR;return np.minimum(t/a,1)*np.exp(-t/d)
def mar(f,l=.5,b=1):n=int(l*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*f*t)+.35*b*np.sin(2*np.pi*f*3.93*t)*np.exp(-t/.05)+.12*b*np.sin(2*np.pi*f*9.2*t)*np.exp(-t/.02))*env(n,.002,l*.38)
def uke(f,l=.55):
    n=int(l*SR);p=int(SR/f);x=rng.uniform(-1,1,p);x=(x+np.roll(x,1)+np.roll(x,2))/3;o=np.empty(n);r=int(np.ceil(n/p));cur=x.copy();out=[]
    for _ in range(r):out.append(cur);cur=.4965*(cur+np.roll(cur,1))
    o=np.concatenate(out)[:n];return o*env(n,.002,l*.6)
def bass(f,l=.36):n=int(l*SR);t=np.arange(n)/SR;return np.tanh(1.6*(np.sin(2*np.pi*f*t)+.3*np.sin(4*np.pi*f*t)))*env(n,.004,l*.7)*np.minimum(1,(n-np.arange(n))/600)
def kick():n=int(.24*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(52*t+9*(1-np.exp(-t/.03))))*env(n,.001,.09)
def clap():n=int(.2*SR);x=bp(rng.normal(size=n),900,5200);t=np.arange(n)/SR;e=sum(np.where(t>=d,np.exp(-(t-d)/.012),0) for d in(0,.011,.021))*.5+np.where(t>.028,np.exp(-(t-.028)/.055),0);return x*e
def shk(l=.05):n=int(l*SR);return bp(rng.normal(size=n),5500,12000)*env(n,.008,.018)
CD={'C':('C3',['C4','E4','G4','C5']),'F':('F2',['C4','F4','A4','C5']),'G':('G2',['B3','D4','G4','B4']),'Am':('A2',['C4','E4','A4','C5'])}
tr=lambda b:2**(UP(b)/12)
def tom(f=110,l=.32):n=int(l*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(f*.62*t+f*.055*(1-np.exp(-t/.05))*1.0))*env(n,.001,l*.4)+.12*lp(rng.normal(size=n),1400)*env(n,.001,.018)
def snr(l=.09):n=int(l*SR);return bp(rng.normal(size=n),1400,7000)*env(n,.001,.03)
def pluck(f,l=.22):   # 明るいシンセ（サビの合いの手）
    n=int(l*SR);t=np.arange(n)/SR;x=sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*k*5) for k in(1,2,3,4,5));return x*env(n,.003,l*.5)
frz=lambda b:any(a<=b<z for a,z in FRZ);slp=lambda b:SLEEP[0]<=b<SLEEP[1]+2
HK=(4,20,36,60,68,76);CT=(12,28,44,84)
hot=lambda b:b>=60
for q in range(BEATS*4):
    b=q/4;t=b*B
    if frz(b):continue
    r,ns=CD[CH[int(b)]];k=tr(b)
    if slp(b):   # オルゴールの子もり歌（しずか）。56拍からだんだん起きる
        if q%2==0 and b<58:put('mus',mar(hz(ns[(0,2,1,2)[(q//2)%4]])*2,.9,.6),t,.11 if b<56 else .08,.25*(-1)**(q//2))
        if 56<=b<58:put('mus',snr(),t,.03+.05*(b-56))
        if b>=58 and q%4==0:put('mus',kick(),t,.62);put('mus',clap(),t,.26)
        if b>=58 and q%2==0:put('mus',bass(hz(r)),t,.26)
        continue
    if q%4==0:put('mus',kick(),t,.66)
    cnt=any(o<=b<o+3 for o in CT)
    if cnt:      # 3,2,1: 小だいこが細かく・だんだん大きく → ピタッと止まる
        o=max(o for o in CT if o<=b);u=(b-o)/3;put('mus',snr(),t,.07+.20*u,.1);
        if q%4==0:put('mus',clap(),t,.3)
        if q%4==0:
            for i,m in enumerate(ns):put('mus',pluck(hz(m)*k),t,.075,-.3+i*.2)
        if q%2==0:put('mus',bass(hz(r)*k),t,.24)
        continue
    if q%8==4:put('mus',clap(),t,.30,.1)
    put('mus',shk(.05 if q%4==2 else .03),t,.13 if q%4==2 else .05,-.3)
    if q%4==0:put('mus',bass(hz(r)*k),t,.27)
    if q%4==2:put('mus',bass(hz(r)*2*k,.2),t,.17)
    if q%4==2:
        for i,m in enumerate(ns):put('mus',uke(hz(m)*k),t+i*.006,.17,-.25+i*.12)
    if hot(b) and q%2==1:put('mus',shk(.03),t,.05,.35)
    if hot(b) and q%2==0:put('mus',mar(hz(ns[[0,2,1,3,2,3,1,2][(q//2)%8]])*2*k,.35),t,.05,.4)
for o in HK:   # おなかのたいこ ドン・ドン・ドン ＋ 合いの手
    k=tr(o)
    for i in range(3):put('mus',tom((128,150,176)[i]),(o+2+i*.5)*B,.62,(-.2,0,.2)[i])
    for i,(d,n) in enumerate(((3.5,'C5'),(3.75,'E5'))):put('mus',pluck(hz(n)*k),(o+d)*B,.10,.3)
    for i,(d,n) in enumerate(((7.5,'G5'),(7.75,'E5'))):put('mus',pluck(hz(n)*k),(o+d)*B,.08,-.3)
for x in W:   # 歌のメロディをマリンバで重ねる（まねしやすく）
    if x['who'] in('lead','all'):put('mus',mar(hz(x['n'])*2*tr(x['b']),.4,.8),x['b']*B,.07,.15)
# ---------- 効果音（小さめ。急に大きくしない）
def boing(a=300,z=720,l=.2):n=int(l*SR);t=np.arange(n)/SR;f=a+(z-a)*(t/l)**.7;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*np.minimum(t/l,1))**.6
def whoo(l=.5):n=int(l*SR);t=np.arange(n)/SR;x=rng.normal(size=n);return bp(x,500,2600)*np.sin(np.pi*t/l)**2
def thud():n=int(.22*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(74*t+5*(1-np.exp(-t/.02))))*env(n,.001,.07)+.25*lp(rng.normal(size=n),900)*env(n,.001,.03)
def tick(f):n=int(.05*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*f*t)*env(n,.001,.012)
def chirp(f=2300):n=int(.09*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*(f*t+3.2*np.sin(2*np.pi*11*t)))*np.sin(np.pi*t/.09)**2
def snore(l=.85):   # ぐぅ〜（低い音がふるえる）→ ぴゅ〜（高い笛）
    n=int(l*SR);t=np.arange(n)/SR;x=sum(np.sin(2*np.pi*78*k*t+k)/k**.7 for k in range(1,14));x=bp(x*(.55+.45*np.sin(2*np.pi*23*t)),160,900);return x/np.abs(x).max()*np.sin(np.pi*t/l)**1.3
def whistle(l=.6):n=int(l*SR);t=np.arange(n)/SR;f=1250-520*t/l;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/l)**1.2
for x in W:
    t=x['b']*B
    if x['w']=='jum':put('sfx',boing(),t,.085)
    if x['w']=='wig':put('sfx',boing(420,560,.14),t,.05)
    if x['w']=='gle':put('sfx',boing(560,420,.14),t,.05)
    if x['w']=='stom':put('sfx',thud(),t,.6)
    if x['w']=='round':put('sfx',whoo(),t,.14)
    if x['w']=='Freeze!':
        for i,n in enumerate(('C6','E6','G6','C7')):put('sfx',mar(hz(n)*tr(x['b']),1.1,.5),t+i*.045,.075,(-.4,.3,-.2,.4)[i])
for a,z in FRZ[:2]:
    for b in range(a+2,z):put('sfx',tick(1500 if b%2 else 1150),b*B,.10)
for i,b in enumerate((32.2,32.6,33.3,33.5,34.6)):put('sfx',chirp(2300+200*(i%2)),b*B,.085,.35-.07*i)      # 小鳥がとんでくる
for b in(50.2,54.3):put('sfx',snore(),b*B,.13);put('sfx',whistle(),(b+1.75)*B*1.0,.035,.2)
put('sfx',mar(hz('C6'),.4),58*B,.12);put('sfx',boing(260,900,.22),58*B,.09)                          # 鼻ちょうちんが パチン
ir=rng.normal(size=(int(.9*SR),2))*np.exp(-np.arange(int(.9*SR))/SR/.17)[:,None];ir=sosfilt(butter(1,[300,5000],'band',fs=SR,output='sos'),ir,axis=0);ir/=np.sqrt((ir**2).sum(0))
def rev(x,g):y=np.stack([fftconvolve(np.concatenate([x[-SR:,c],x[:,c]]),ir[:,c])[SR:SR+N] for c in(0,1)],1);return x+y*g   # 前の周の響きも頭に足す
v=rev(buf['vox'],.16);e=np.convolve(np.abs(v).mean(1),np.ones(2400)/2400,'same');duck=1-.32*np.clip(e/.05,0,1);m=rev(buf['mus'],.12)*duck[:,None]*.62
mix=v*1.05+m+rev(buf['sfx'],.15)*.8;mix/=np.abs(mix).max()*1.02;mix=np.tanh(mix*1.5)/np.tanh(1.5)*.9
wavfile.write('vox.wav',SR,(v/np.abs(v).max()*30000).astype(np.int16));wavfile.write('song_raw.wav',SR,(mix*32767).astype(np.int16));json.dump(dict(bpm=BPM,beats=BEATS,dur=BEATS*B,words=marks,freeze=FRZ,sleep=SLEEP),open('tl.json','w'),indent=0)
r=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1);print('rms vox/mus/sfx',r(v),r(m),r(buf['sfx']),'len',N/SR,'words',len(marks))
print({k['w']:k['pre'] for k in marks});json.dump({n:np.sqrt((v2.reshape(BEATS*2,-1,2)**2).mean((1,2))).round(5).tolist() for n,v2 in(('vox',v*1.05),('mus',m),('sfx',buf['sfx']*.8))},open('out_level.json','w'))
