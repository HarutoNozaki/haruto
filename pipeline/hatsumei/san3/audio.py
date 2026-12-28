# 音: 声＋効果音＋BGM → out/mix.wav
import json,os,sys,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth,tunes;from synth import *;from tunes import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(25)+1.35;synth.setup(END);tunes.init()
voices(L)
wh=lambda s,g=.32,d=.22:S(whoosh(d),s,g)
hit=lambda s,g=.13:S(brs(50,.3)+brs(56,.3)+brs(62,.3),s,g)
sad=lambda s,g=.25:S(add(mar(57,.9),mar(63,.9)),s,g)
def san(ev):  # 3・2・1
    for k in range(3): S(add(ding(76),.5*mar(64,.2)),ev-.32*(3-k),.24+.03*k)
def gon(s): S(add(thud(70),.5*thud(140),.25*flt(nz(.08),600,3000)*np.exp(-T(.08)*40)),s,1.0);S(boom(.25),s,.3)
G1=t(2)-.78;G2=t(7)-.72;G3=t(11)-.30;G4=t(16)-.36;G5=e(19)+.04
for a,b,bpm,f in[(t(1)-.05,e(1)+.05,132,quirk),(t(3)-.15,t(4)+.4,140,candB),(t(7)-.05,t(9)-.45,144,quirk),(t(9)-.4,e(10)+.1,118,sneak),(t(11)-.1,t(14)-.5,150,candB),(t(16)-.1,t(17)-.35,140,quirk),(t(18)-.85,e(18)+.05,118,sneak),(t(20)+.95,t(22)-.65,144,quirk),(t(22)-.1,t(24)-.7,132,candB)]: seq(a,b,bpm,f)
wh(.0,.25);[S(pop(420),.0+.3*k,.2) for k in range(4)];hit(t(1)-.1,.10);wh(t(2)-1.75,.25);san(G1);gon(G1);sad(t(2)+.5,.2)
S(add(ding(84),ding(91)),e(2)+.06,.2);wh(t(3)-.18,.3);S(ding(88),t(3)+.0,.14)
S(flt(nz(.30),700,7000)*np.exp(-T(.30)*10),t(4)+.62,.45);wh(t(4)+.36,.2)
wh(t(5)-.4,.45,.3);S(thud(90),t(5)-.18,.6);hit(t(6)-.05,.10);wh(t(7)-1.82,.2);san(G2)
for k in range(7): S(flt(nz(.18),2500,11000)*np.exp(-T(.18)*22),G2+.045*k*(1+.25*k),.55-.05*k);S(ding(96+[0,4,-3,7,2,9,5][k]),G2+.05*k,.10)
S(thud(120),G2,.6);hit(t(7)-.05,.12);S(add(mar(57,.6),mar(52,.9)),t(8)+1.2,.25);S(drip(520),t(9)+.4,.22);S(drip(460),t(9)+1.1,.22)
wh(t(11)-1.24,.2);san(G3);S(add(ding(79),ding(83)),G3,.2);S(spark(),G3+.1,.25);hit(t(12)-.05,.10)
S(add(ding(79),ding(83),ding(86)),t(13)-.05,.18);S(spark(),t(13)+.1,.2);S(sw(700,180,.45),t(14)-.55,.08);S(add(mar(45,1.4),mar(51,1.4)),t(14)-.05,.35)
wh(t(16)-1.2,.2);san(G4);S(add(pop(300),.6*flt(nz(.08),900,5000)*np.exp(-T(.08)*30)),G4,.7);S(pop(260),G4+.22,.4);sad(t(17)-.25,.30)
wh(t(18)-.9,.2);S(ding(74),t(18)-.02,.12);S(pop(500),t(19)-.02,.2);gon(G5);hit(t(20)+.95,.12);S(ding(88),t(21)-.02,.14)
S(add(ding(84),ding(88)),t(22)-.05,.14);S(ding(91),e(23)+.05,.14)
D=e(25)-t(24)+.6;S(np.sin(2*np.pi*52*T(D))*(.6+.4*np.sin(2*np.pi*3*T(D)))*np.linspace(.2,1,len(T(D))),t(24)-.55,.16)
S(add(mar(40,1.3),mar(46,1.3)),t(24)+.1,.35);[S(thud(60),t(24)+.75+.42*k,.45) for k in range(2)]
S(add(boom(.9),.7*flt(nz(.9),60,1800)*np.exp(-T(.9)*4)),e(25)+.18,1.1)
mix('out/mix.wav',L)
