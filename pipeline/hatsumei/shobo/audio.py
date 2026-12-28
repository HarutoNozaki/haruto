# 音: 声＋効果音＋BGM → out/mix.wav
import json,os,sys,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth,tunes;from synth import *;from tunes import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(22)+1.75;synth.setup(END);tunes.init()
voices(L)
wh=lambda s,g=.32,d=.22:S(whoosh(d),s,g)
hit=lambda s,g=.13:S(brs(50,.3)+brs(56,.3)+brs(62,.3),s,g)
sad=lambda s,g=.25:S(add(mar(57,.9),mar(63,.9)),s,g)
U=e(16)-.35
for a,b,bpm,f in[(.0,e(0)+.05,150,march),(t(2)-.1,e(2),150,march),(t(3)-.3,t(5)-.1,144,candB),(t(6)-.1,t(8)-.2,132,quirk),(t(8)-.15,e(8)-.5,150,march),(t(9)-.2,t(10)-1.0,132,quirk),(t(12)-.1,t(14)+.6,118,sneak),(t(17)-.1,t(20)-.35,152,candB),(t(20)-.1,e(20)+.1,132,quirk),(t(21)-.1,t(22)-.4,150,candB),(e(22)+.6,END-.2,132,quirk)]: seq(a,b,bpm,f)
wh(.0,.25);S(sw(300,900,.35),.35,.07);S(pop(600),.42,.3);wh(1.0,.2);sad(t(1)-.05,.22);hit(t(2)-.05,.10);wh(t(2)+.55);S(add(ding(84),ding(91)),t(2)+.70,.24)
S(add(ding(84),ding(88),ding(91)),e(2)+.08,.2);S(spark(),t(3)+.0,.25);S(ding(95),t(4)+.05,.15);S(add(mar(48,1),mar(54,1)),t(5)+.75,.28);S(drip(480),t(6)-.25,.25)
S(ding(86),t(7)-.05,.14);hit(t(8)-.08,.12);sad(e(8)-.5,.28);S(add(thud(110),pop(500)),t(9)-.05,.5)
# 隕石: 低いうなり
D=t(17)-.4-t(10)+1.0;n=len(T(D));S(np.sin(2*np.pi*46*T(D))*(.6+.4*np.sin(2*np.pi*5*T(D)))*np.linspace(.35,1,n),t(10)-1.0,.13);S(flt(nz(1.1),100,900)*np.linspace(.1,1,len(T(1.1))),t(10)-1.0,.5);hit(t(10)-.08,.18)
for k in range(4): S(add(ding(80),.6*ding(74)),t(11)-.1+.32*k,.10)
S(drip(420),t(12)-.15,.2);wh(t(13)+.55);S(drip(500),t(14)+.55,.2);hit(t(15)-.08,.16);S(ding(91),t(15)+.02,.12)
wh(t(16)-.62);S(thud(80),t(16)-.12,.8);S(boom(.3),t(16)-.1,.35);S(sw(200,700,.8),t(16)-.05,.08)
wh(U,.35,.3);S(sw(900,500,1.0),U+.05,.05);S(add(pop(260),thud(120)),U+1.05,.9);S(add(ding(84),ding(91)),U+1.1,.26)
S(flt(nz(1.5),250,3500)*np.sin(np.pi*T(1.5)/1.5)**2,U+1.3,.55);S(sw(1300,300,1.1),U+1.75,.06);S(spark(),U+2.6,.22)
hit(t(19)-.05,.12);S(add(ding(79),ding(83),ding(86)),t(19)-.02,.2);S(add(ding(88),ding(95)),t(20)-.05,.16);S(spark(),t(21)-.1,.22);S(add(mar(45,1.4),mar(51,1.4)),t(22)-.35,.3)
wh(e(22)+.10,.22);S(add(pop(700),ding(96)),e(22)+.62,.45);S(spark(),e(22)+.66,.35);S(add(mar(60,1.2),mar(64,1.2),mar(67,1.2)),e(22)+1.05,.28)
mix('out/mix.wav',L)
