# 音の部品（効果音・楽器・曲・ミックス）。使い方: from synth import *; import synth; synth.setup(秒); ... synth.mix("out/mix.wav",L)
import numpy as np,wave
SR=48000; rng=np.random.default_rng(5); N=0; nar=sfx=bgm=None
def setup(sec):
    global N,nar,sfx,bgm
    N=int(sec*SR);nar,sfx,bgm=np.zeros(N),np.zeros(N),np.zeros(N)
T=lambda d:np.arange(int(d*SR))/SR; nz=lambda d:rng.standard_normal(int(d*SR))
def flt(x,lo=0,hi=1e9):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR)+1e-9;return np.fft.irfft(X/np.sqrt(1+(f/hi)**6)/np.sqrt(1+(lo/f)**6),len(x))
def put(b,x,s,g=1.):
    i=int(s*SR)
    if i<0: x=x[-i:];i=0
    x=x[:max(0,N-i)];b[i:i+len(x)]+=x*g
env=lambda x,a=.005,r=.02:x*np.minimum(1,np.arange(len(x))/SR/a)*np.minimum(1,(len(x)-np.arange(len(x)))/SR/r)
sw=lambda a,b,d,p=1:env(np.sin(2*np.pi*np.cumsum(a*(b/a)**((T(d)/d)**p))/SR),.01,.05)
def pop(f): x=T(.11);return np.sin(2*np.pi*(f*x+f*4*x*x))*np.exp(-x*38)+.5*flt(nz(.11),1500)*np.exp(-x*90)
def bell(d=1.9): x=T(d);return sum(a*np.sin(2*np.pi*f*x)*np.exp(-x*k) for f,a,k in((2093,1,2.6),(2099,.6,2.4),(4310,.45,5),(5630,.28,8),(7900,.12,14)))*np.minimum(1,x*3000)
def boom(big=1): x=T(1.6);return (np.sin(2*np.pi*(36*x+5.5*(1-np.exp(-x*16))))*np.exp(-x*4)*1.5+flt(nz(1.6),40,1100)*np.exp(-x*6)*1.6+flt(nz(1.6),2000)*np.exp(-x*18)*.45)*big
def splat(): x=T(.5);return flt(nz(.5),250,1900)*np.exp(-x*13)*(1+.7*np.sin(2*np.pi*(22-20*x)*x))*1.4
whoosh=lambda d=.35,hi=2400:flt(nz(d),250,hi)*np.sin(np.pi*T(d)/d)**2*1.4
def drip(f=900): x=T(.13);return np.sin(2*np.pi*(f*x+f*3*x*x))*np.exp(-x*30)
def thud(f=70): x=T(.35);return np.sin(2*np.pi*(f*x+3*(1-np.exp(-x*30))))*np.exp(-x*13)+.3*flt(nz(.35),100,900)*np.exp(-x*35)
def spark(): x=T(1.1);return sum(np.where(x>k*.05,np.sin(2*np.pi*f*x)*np.exp(-np.maximum(0,x-k*.05)*7),0)*.3 for k,f in enumerate((1568,2093,2637,3136,4186)))
m=lambda n:440*2**((n-69)/12)
def mar(n,d=.5): x=T(d);f=m(n);return (np.sin(2*np.pi*f*x)+.32*np.sin(2*np.pi*3.93*f*x)*np.exp(-x*22)+.1*np.sin(2*np.pi*9.2*f*x)*np.exp(-x*60))*np.exp(-x*7.5)*np.minimum(1,x*900)
def piz(n,d=.4): x=T(d);f=m(n);return sum(np.sin(2*np.pi*f*k*x)*np.exp(-x*(6+3.2*k))/k**1.1 for k in range(1,9))*np.minimum(1,x*700)
def cla(n,d): x=T(d);f=m(n);v=1+.004*np.sin(2*np.pi*5.2*x)*np.minimum(1,x*3);p=2*np.pi*np.cumsum(f*v)/SR;return env((np.sin(p)+.33*np.sin(3*p)+.12*np.sin(5*p)+.04*np.sin(2*p))*.6,.03,.06)
def brs(n,d): x=T(d);f=m(n);return env(flt(sum(np.sin(2*np.pi*f*k*x+k)/k for k in range(1,14)),0,2600),.02,.08)*.55
def pad(ns,d): x=T(d);return env(sum(np.sin(2*np.pi*m(n)*x*(1+.0007*j))+.3*np.sin(4*np.pi*m(n)*x) for n in ns for j in(-1,1)),.25,.4)*.16
hat=lambda:flt(nz(.06),7000)*np.exp(-T(.06)*70); kick=lambda:thud(58)*.9; snare=lambda:flt(nz(.14),1200,9000)*np.exp(-T(.14)*30)
# ---- BGM
def seq(a,b,bpm,f):
    s=60/bpm/2;k=0
    while a+k*s<b-.05: f(a+k*s,k,s);k+=1
MIN=[[45,57,60,64],[45,57,60,64],[41,53,57,60],[40,52,56,59]]
def sneak(at,k,s):
    c=MIN[(k//8)%4];q=k%8
    if q%2==0: put(bgm,piz(c[0] if q%4==0 else c[0]+7,.4),at,.5)
    else: put(bgm,piz(c[1+(q//2)%3],.3),at,.3)
    M=[69,None,72,71,69,None,64,None,69,None,72,76,75,None,None,None,65,None,69,67,65,None,64,None,62,64,68,71,69,None,None,None][k%32]
    if M: put(bgm,mar(M,.5),at,.42)
def panic(at,k,s):
    c=[[45,57,60,64],[46,58,62,65],[47,59,62,66],[48,60,64,67]][(k//16)%4]
    put(bgm,piz(c[0]+(12 if k%2 else 0),.25),at,.45);put(bgm,mar(c[1+k%3]+12+(12 if k%6>3 else 0),.25),at,.4);put(bgm,hat(),at,.12)
    if k%4==2: put(bgm,snare(),at,.2)
    if k%4==0: put(bgm,kick(),at,.4)
MAJ=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]]
def wonder(at,k,s):
    c=MAJ[(k//8)%4]
    if k%8==0: put(bgm,pad(c,s*8),at,.9)
    put(bgm,mar(c[1+[0,1,2,1][k%4]]+12*(1+(k%8)//4),.6),at,.32)
def march(at,k,s):
    c=MAJ[(k//8)%4];q=k%8
    if q%2==0: put(bgm,piz(c[0]-(0 if q%4==0 else 5),.4),at,.6);put(bgm,kick(),at,.35)
    else: put(bgm,piz(c[1],.25),at,.3);put(bgm,piz(c[2],.25),at,.3);put(bgm,snare(),at,.13)
    M=[67,None,72,None,76,74,72,None,69,None,72,None,76,None,74,None,77,None,76,74,72,None,69,None,71,72,74,None,67,None,None,None][k%32]
    if M: put(bgm,brs(M,s*1.7),at,.34);put(bgm,mar(M+12,.4),at,.2)
def quirk(at,k,s):
    c=[[50,62,65,69],[43,58,62,67],[50,62,65,69],[45,57,61,64]][(k//8)%4];q=k%8
    if q in(0,3,6): put(bgm,piz(c[0]-0,.4),at,.5)
    if q in(2,4,7): put(bgm,piz(c[1+q%3],.25),at,.3)
    M=[74,None,73,74,None,69,None,None,70,None,69,70,None,67,None,None,74,None,77,76,None,74,None,69,73,None,76,None,69,None,None,None][k%32]
    if M: put(bgm,cla(M-12,s*1.3),at,.3)
def cycle(at,k,s):
    c=[[43,59,62,67],[48,60,64,67],[43,59,62,67],[50,57,62,66]][(k//8)%4];q=k%8
    if q%4==0: put(bgm,piz(c[0],.5),at,.6);put(bgm,kick(),at,.25)
    if q%2==1: put(bgm,piz(c[1+(q//2)%3],.3),at,.32);put(bgm,hat(),at,.12)
    M=[74,None,71,74,79,None,78,76,76,None,72,76,79,None,None,None,74,None,71,74,79,None,81,79,78,None,76,74,None,None,None,None][k%32]
    if M: put(bgm,cla(M,s*1.5),at,.24);put(bgm,mar(M,.4),at,.22)
def waltz(at,k,s):
    c=[[45,60,64,69],[41,60,65,69],[48,60,64,67],[43,59,62,67]][(k//6)%4]
    if k%6==0: put(bgm,pad(c,s*6),at,1.0);put(bgm,piz(c[0],.6),at,.4)
    if k%2==0 and k%6: put(bgm,mar(c[1+(k//2)%3]+12,.8),at,.3)
def S(x,s,g): put(sfx,x,s,g)
def voices(L,D='audio',gain={}):
    for i,l in enumerate(L):
        w=wave.open(f'{D}/{i:02d}.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;x=x/np.sqrt((x[np.abs(x)>.012]**2).mean())*.15;put(nar,x*gain.get(i,1.0),l['t'])
def mix(out,L):
    global bgm,sfx
    # ---- まぜる: 声があるところはBGMを下げる
    box=lambda x,n:(lambda c:(c[n:]-c[:-n])/n)(np.concatenate([[0],np.cumsum(np.pad(x,(n//2,n-n//2-1)))]))
    k=int(.03*SR);p=box(np.abs(nar),k)>.008;k2=int(.35*SR);sp=box(p.astype(float),k2);sp=np.clip(sp*2.2,0,1)
    a=np.sqrt((bgm[np.abs(bgm)>.002]**2).mean());bgm*=.042/a;bgm*=1-.52*sp;sfx*=1-.48*sp;bgm=flt(bgm,45)
    on=sp>.8;print('BGM/声 dB',20*np.log10(np.sqrt((bgm[on]**2).mean())/np.sqrt((nar[on]**2).mean())))
    # かるい部屋のひびき（音楽と効果音だけ）
    ir=rng.standard_normal(int(.5*SR))*np.exp(-T(.5)*11);ir=flt(ir,300,5000);ir/=np.sqrt((ir**2).sum());M=1<<int(np.ceil(np.log2(N+len(ir))));w=bgm+sfx*.6;wet=np.fft.irfft(np.fft.rfft(w,M)*np.fft.rfft(ir,M),M)[:N]
    mx=nar+bgm+sfx+.13*wet;mx=np.tanh(mx*1.15)/1.15;mx[-int(.25*SR):]*=np.linspace(1,0,int(.25*SR))
    o=(np.clip(mx/np.abs(mx).max()*.9,-1,1)*32767).astype(np.int16);W=wave.open(out,'wb');W.setnchannels(1);W.setsampwidth(2);W.setframerate(SR);W.writeframes(o.tobytes());print('sec',N/SR)
    for i,l in enumerate(L):
        a,b=int(l['t']*SR),int((l['t']+l['d'])*SR);v=20*np.log10(np.sqrt((nar[a:b]**2).mean())/(np.sqrt((sfx[a:b]**2).mean())+1e-9))
        if v<6: print('効果音が声に近い',i,l['text'],round(v,1),'dB')
