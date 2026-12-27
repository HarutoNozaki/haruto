# 音: 声（10人の声は、高さと時間をずらした写しを重ねる。壁の声は、こもらせる）＋効果音＋BGM → out/mix.wav
import json,os,sys,wave,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth,tunes;from synth import *;from tunes import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(17)+.35;synth.setup(END);tunes.init()
CH=[0,3,7,12,13];WL=[15,16];voices(L,gain={**{i:.72 for i in CH},**{i:0 for i in WL}})
def rd(i):
    w=wave.open(f'audio/{i:02d}.wav');x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;return x/np.sqrt((x[np.abs(x)>.012]**2).mean())*.15
rs=lambda x,r:np.interp(np.arange(0,len(x)-1,r),np.arange(len(x)),x)
for i in CH:
    x=rd(i)
    for r,o in [(.955,.028),(1.045,.012),(.98,.055),(1.02,.04),(1.075,.03),(.93,.0)]: put(synth.nar,rs(x,r)*.30,max(0,L[i]['t']+o-(.02 if L[i]['t']>.1 else 0)))
for i in WL:
    x=rd(i);y=flt(x,150,1500);y=y/np.sqrt((y[np.abs(y)>.01]**2).mean())*.15;put(synth.nar,y*1.05,L[i]['t'])
    for k in(1,2,3): put(synth.nar,y*.22/k,L[i]['t']+.045*k)
for a,b,bpm,f in [(0,t(1)-.2,150,candB),(e(1)+.1,t(4)-.95,150,candB),(t(4)-.9,t(5)-.5,72,blue),(t(5)-.4,t(9)-1.35,138,sneak),(e(10)+.1,t(12)-.8,120,cand),(t(12)-.72,t(13)-.1,150,march),(t(13)-.05,t(14)-.4,150,candB),(e(14)+.1,t(15)-.1,84,sneak)]: seq(a,b,bpm,f)
ta=lambda s,g=.5:S(add(thud(110),.4*flt(nz(.04),1200,6000)*np.exp(-T(.04)*70)),s,g)
for k in range(5): S(whoosh(.14,3500),.05+.035*k,.16)
ta(.22,.7);S(spark(),1.35,.2);S(whoosh(.2),t(1)-.3,.3);S(add(mar(57,.7),mar(63,.7)),e(1)-.35,.25);S(ding(86),t(2)-.02,.14);S(whoosh(.2),t(3)-.15,.35);ta(t(3)+.45,.9);S(ding(91),t(3)+.47,.16)
S(sw(700,220,.7),t(4)-.9,.06);S(add(mar(48,1.5),mar(55,1.5)),t(4)-.75,.3);S(pop(600),t(4)+.35,.5)
S(brs(46,.4)+brs(52,.4)+brs(58,.4),t(5)-.35,.13);S(whoosh(.25),t(5)-.45,.4);S(whoosh(.18),t(6)-.12,.3);[S(whoosh(.12,3500),t(7)-.08+.03*k,.14) for k in range(5)];S(spark(),t(7)+.05,.15);S(whoosh(.18),t(8)-.12,.3)
S(flt(nz(1.0),300,900)*np.sin(np.pi*np.linspace(0,1,len(nz(1.0))))**2,t(9)-1.25,.10);S(mar(50,1.2),t(9)-1.25,.25);S(pop(420),t(9)-.42,.35)
S(add(mar(45,1.0),mar(51,1.0)),e(9)+.05,.28);S(ding(84),t(10)-.2,.12);S(add(thud(70),.5*flt(nz(.08),400,3000)*np.exp(-T(.08)*40)),t(11)-.75,.6);S(ding(88),t(11)-.05,.14)
for k in range(10): ta(t(12)-.72+.05*k,.45)
S(add(brs(50,.6),brs(57,.6),brs(62,.6)),t(12)-.70,.14);[S(whoosh(.12,3500),t(13)+.05+.03*k,.16) for k in range(5)];ta(t(13)+.25,.7);S(brs(45,.4)+brs(51,.4),e(13)+.05,.12)
S(flt(nz(.3),2000,8000)*np.sin(np.pi*T(.3)/.3),t(14)-.35,.18);S(flt(nz(.3),2000,8000)*np.sin(np.pi*T(.3)/.3),t(15)-.5,.22)
S(add(thud(65),thud(82)),t(15)-.12,.55);S(whoosh(.3),t(16)+.45,.5);S(pop(500),t(16)+.62,.6);S(add(mar(56,1.4),mar(62,1.4)),t(16)+.75,.25)
S(whoosh(.18,4000),t(17)-.12,.5);S(brs(48,.5)+brs(55,.5)+brs(60,.5),t(17)+.0,.15);S(boom(.5),t(17)+.45,.45)
mix('out/mix.wav',L)
