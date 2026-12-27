# python3 audio.py … 声＋効果音＋BGM → out/mix.wav（先に song.py と ../tts.py）
import json,os,sys,wave,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth,tunes;from synth import *;from tunes import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(139)+6.2;synth.setup(END);tunes.init()
DARK,ON,CLOSE,OPEN,SCO=e(45)+1.0,e(134)+1.25,t(48)-1.95,t(82)-1.5,t(131)-1.05
voices(L,gain={6:.9,31:.75,59:.75,106:.9,107:.95,72:.9})
def wav(f): w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.
def tel(x): return flt(x,400,3400)
# 留守電の声は電話の音にする
for i in(5,6,124):
    a=int(t(i)*SR);b=int(e(i)*SR)+800;synth.nar[a:b]=tel(synth.nar[a:b])*1.5
# めたんとおばあちゃんの笑い声（最初の留守電のうしろ＝ラストの笑い声）
WA=wav('audio/65.wav')[:int(1.55*SR)];WA=WA/np.abs(WA).max()
for s,g in((t(5)+1.7,.13),(t(6)+.05,.15),(t(124)-.1,.14)): S(tel(WA),s,g)
for s,g in((e(130)-.10,.34),(e(130)+1.55,.20)): S(WA,s,g)
CR=lambda n,s,g:S(wav(f'out/cr_{n}.wav'),s,g)
for a,b,bpm,f in[(0,e(3)+.05,138,sneak),(e(3)+.1,t(4)-1.05,126,candB),(t(4)-.6,t(5)-.2,92,cand),(t(7)-.1,t(9)-.4,112,quirk),(t(9)-.3,t(12)-.2,132,quirk),(t(12)-.1,t(13)-.4,84,blue),(t(13)-.4,t(17)-.3,118,rag),(t(17)-.2,t(19)-1.5,88,cand),
 (t(19)-1.3,t(19)-.35,108,quirk),(t(20)-1.9,t(27)-.5,152,candB),(t(28)-.4,t(29)+.6,126,candB),(t(29)+1.0,t(30)-.9,80,blue),(t(30)-.7,t(31)-1.5,104,quirk),(t(33)-.7,t(37)-.1,118,rag),(t(39)-.05,t(41)-1.1,140,quirk),(t(41)-.9,t(44)-1.9,76,haha),
 (t(44)-1.7,t(44)+.8,132,tick),(t(49)-2.1,t(53)-1.8,124,candB),(t(54)-.4,t(57)-.7,120,quirk),(t(57)-.5,t(59)-2.6,126,candB),(t(62)-.9,t(65)-.1,108,quirk),(t(65)+.1,t(68)-1.4,84,haha),(t(72)-1.3,t(73)-1.6,66,hahaF),(t(73)-1.3,t(75)-1.5,78,blue),
 (t(77)-.9,t(81)-1.9,136,sneak),(t(81)-1.7,OPEN,156,march),(t(83)-.9,t(84)-.9,76,haha),(t(84)-.8,t(87)-6.5,96,cand),(t(87)-6.4,t(89)-.2,132,matsuri),(t(90)-.7,t(91)-1.4,64,hahaF),(t(91)-1.2,t(96)-1.2,76,haha),(t(96)-1.0,t(99)-.6,74,haha),
 (t(100)+.1,t(105)-1.3,126,rag),(t(105)-1.2,t(106)-.3,132,matsuri),(t(109)-1.2,t(111)-1.4,128,matsuri),(t(113)-.5,t(115)-.2,112,quirk),(t(115)-.1,t(116)+.2,120,tick),(t(118)+.1,t(120)-1.1,144,quirk),(t(121)-.4,t(122)-1.1,112,cand),(t(122)-.9,t(124)-.5,74,haha),
 (t(126)-.6,t(129)-1.2,66,hahaF),(t(132)+.2,ON-.1,70,haha),(t(135)-1.6,t(138)-1.6,78,hahaF),(t(138)-1.3,END-1.6,92,cand)]: seq(a,b,bpm,f)
for q,ns in((0,(48,55,60,64)),(.35,(60,64,67,72)),(.7,(72,76,79,84))):
    for n in ns: put(synth.bgm,add(piz(n,1.4),mar(n+12,1.5)),END-2.4+q,.26)
bang=lambda s,g=.8:(S(thud(58),s,g),S(flt(nz(.22),120,1400)*np.exp(-T(.22)*22),s,g*.7))
hit=lambda s,g=.13:S(brs(50,.3)+brs(56,.3)+brs(62,.3),s,g)
sad=lambda s,g=.2:S(add(mar(57,1.6),mar(60,1.6)),s,g)
wh=lambda s,g=.32,d=.25:S(whoosh(d),s,g)
clk=lambda s,g=.4:S(flt(nz(.03),1500,7000)*np.exp(-T(.03)*120),s,g)
beep=lambda s,f=880,g=.08,d=.12:S(np.sin(2*np.pi*f*T(d))*np.minimum(1,(d-T(d))/.02),s,g)
humm=lambda a,b,g=.03:S(env(np.sin(2*np.pi*100*T(b-a))+.5*np.sin(2*np.pi*200*T(b-a))+.2*nz(b-a),.1,.1),a,g)
# つかみ
for k in(0,.33,.66,.95): bang(.02+k,.45)
hit(t(1)-.1,.1);S(ding(88),t(1)+1.3,.2);wh(t(2)-.15);wh(t(3)-.15);S(boom(.3),e(3)+.12,.5);S(ding(84),e(3)+.52,.2);S(ding(91),e(3)+.72,.2);wh(t(4)-1.05,.35,.4)
for k in range(2):
    for j in range(8): beep(t(4)-.95+k*.9+j*.055,1320 if j%2 else 1050,.05,.05)
beep(t(5)-.15,1000,.08,.25);hit(t(5)+1.6,.1)
for i in(6,124): beep(e(i)+.02,480,.12,.09);clk(e(i),.6)
wh(t(8)-.15);S(ding(79),t(8)+1.0,.14);wh(t(9)-.4);wh(t(10)-.15,.2);hit(t(11)-.08,.12);wh(t(13)-.45,.3);S(ding(86),t(14)+2.0,.15);S(spark(),t(14)+2.6,.16);hit(t(16)-.08,.12);sad(e(18)+.08)
# お金
wh(t(19)-1.45);S(flt(nz(.35),1500,9000)*np.exp(-T(.35)*12),t(19)-.28,.6);bang(t(19)-.28,.5)
for k in range(9): S(ding(88+(k*5)%12)*np.exp(-T(len(ding(88))/SR)[:len(ding(88))]*9),t(19)-.2+k*.07,.07)
wh(t(20)-2.0,.4)
for i in(20,21,22,23,24,25): wh(t(i)-.2,.35,.2);S(pop(780+60*i%400),t(i)-.02,.22)
for i in(21,23,25): S(spark(),t(i)+.1,.16)
S(sw(300,520,.7),t(25)+.1,.05);S(drip(500),e(26)+.45,.22);S(ding(93),t(27)+.55,.10);wh(t(28)-.45);S(add(ding(88),ding(95)),t(28)+1.3,.2);S(flt(nz(.12),900,5000)*np.exp(-T(.12)*30),t(28)+1.15,.3);S(ding(88),t(29)-.05,.2);sad(t(29)+.95)
# 練習: 手回しラジオ
def crank(a,b,g=.10,r=.17):
    s=a
    while s<b: S(add(flt(nz(.04),700,3200)*np.exp(-T(.04)*70),.3*thud(300)),s,g);s+=r
wh(t(30)-.85);crank(t(31)-1.3,t(31)+1.6);crank(t(31)+1.6,e(31)-.4,.08,.30);sad(t(32)+.6,.18)
# 見学
wh(t(33)-.75);humm(t(33)-.7,t(37)-.1,.02);[beep(t(33)+x,1500,.06) for x in(1.1,2.2,3.2)];S(spark(),t(34)+.05,.16);wh(t(37)+.8,.4);S(add(mar(48,1.6),mar(54,1.6)),t(37)+.95,.34);hit(t(39)-.08,.13);wh(t(41)-1.05,.3,.4);sad(t(43)+.4,.16)
# 停電
wh(t(44)-1.85,.35);clk(t(44)+.75,.8);S(ding(79),t(44)+.8,.22);S(drip(420),t(45)-1.0,.2);S(drip(380),t(45)-.5,.2)
clk(t(46)-1.45,.9);S(boom(.6),DARK,.9);bang(DARK,1.0);S(sw(420,40,1.1),DARK,.16);CR('oo',DARK+.35,.0);hit(t(47)-.05,.1)
wh(CLOSE-.02,.5,.8);bang(CLOSE+.8,1.3);S(boom(.5),CLOSE+.8,.8);S(add(mar(45,2.0),mar(51,2.0)),t(48)+1.2,.34)
gong=lambda s:(S(boom(.3),s,.4),S(add(ding(72),ding(79),ding(84)),s+.12,.16))
gong(t(49)-2.15);gong(t(52)-1.75);gong(t(59)-2.45)
S(spark(),t(49)+.1,.16);wh(t(50)-.6);sad(t(50)+1.0,.16);hit(t(51)+1.75,.09)
pt=lambda s,win=1:(S(pop(900),s,.35),S(add(ding(84),ding(88),ding(91)),s+.03,.2))
pt(e(51)+.05);S(clk and flt(nz(.05),1500,6000)*np.exp(-T(.05)*60),t(52)+.6,.2);[clk(t(53)-1.5+k*.22,.35) for k in range(3)];sad(t(53)-.7,.22);hit(t(53)-.05,.14);wh(t(54)-.5);sad(t(56)-.45,.2);S(ding(91),t(57)-.5,.18);S(spark(),t(57)+.75,.24);pt(e(57)+.05)
crank(t(59)-.9,e(60)-.1,.07);hit(t(61)-.08,.16);wh(t(62)-.9);clk(t(62)-.75,.5);S(drip(460),t(62)+.2,.2);S(drip(520),t(63)-.4,.18);pt(t(67)+.75);[clk(t(68)-1.35+k*.11,.5) for k in range(5)];S(sw(300,60,.5),t(68)-.75,.12);clk(t(68)-.75,.8)
# 扉があかない
alarm=lambda a,b,g=.022:[S(env(np.sin(2*np.pi*(520 if k%2 else 440)*T(.55)),.1,.2),a+k*.6,g) for k in range(int((b-a)/.6))]
alarm(CLOSE+1.4,t(49)-2.2);alarm(t(70)-.9,t(72)-1.4)
for k in range(3): beep(t(70)+.75+k*.85,220,.12,.22)
[S(pop(500+90*k),t(71)-1.7+k*.55,.2) for k in range(3)];wh(t(72)-1.45,.25,.5);wh(t(73)-1.55,.25,.4);S(spark(),t(74)+1.2,.12)
for k in(0,.42): bang(t(75)-1.15+k,1.1)
hit(t(76)-.08,.1);[S(flt(nz(.10),1500,7000)*np.exp(-T(.10)*30),t(77)-.85+k*.16,.2) for k in range(5)];S(spark(),t(77)-.02,.2);S(ding(88),t(78)+.95,.24);hit(t(79)-.05,.1);hit(t(80)-.05,.1)
clk(t(81)-1.55,.8);S(sw(500,900,.3),t(81)-1.5,.05);crank(t(81)-.9,OPEN,.22,.19);bang(OPEN,.8);S(flt(nz(1.3),60,500)*np.linspace(.4,1,int(1.3*SR)),OPEN,.45);bang(OPEN+1.3,.9);tada(OPEN+1.4,.13);pt(t(82)+.15);sad(e(83)+.2,.1)
# お肉・広場
wh(t(84)-.85);S(ding(86),t(86)+.5,.18);wh(t(87)-6.45,.4,.4)
for k in range(16): S(thud(150+20*(k%3)),t(87)-6.3+k*.19,.22)
def fire(a,b,g=.035):
    S(env(flt(nz(b-a),1800,9000)*(.6+.4*np.sin(2*np.pi*3.1*T(b-a))),.3,.3),a,g)
    for s in np.arange(a,b,.23): S(flt(nz(.02),1500,8000)*np.exp(-T(.02)*160),s+.1*np.sin(s*37),g*3*(.5+.5*np.sin(s*91)))
fire(t(87)-3.2,t(89)-1.0);fire(t(91)-1.3,t(111)-1.4,.02);fire(t(113)-.5,t(129)-1.1,.012)
CR('wara',t(87)-2.6,.14);S(add(ding(86),ding(91)),t(87)-3.0,.15);S(flt(nz(.08),2000,8000)*np.exp(-T(.08)*40),t(89)-.75,.55);S(pop(500),t(89)-.7,.3);sad(e(89)+.05,.24)
S(spark(),t(90)-.5,.24);S(sw(1800,700,.6),t(90)-.05,.03);S(spark(),t(90)+1.7,.14);sad(t(94)-.3,.10);CR('ojama',t(100),.42)
wh(t(101)-.15);clk(t(102)-.75,.5);wh(t(102)-.95,.25);CR('wara',t(103)-1.6,.42);S(pop(700),t(104)+.0,.25);CR('wara',e(104)+.15,.26)
crank(t(105)-.1,e(107)+.3,.08);CR('oo',t(107)-.35,.2);S(spark(),t(107)+.1,.2);CR('wara',e(107)+.1,.26);S(ding(84),t(109)-1.1,.14);S(add(ding(84),ding(88),ding(91),ding(96)),e(110)-.02,.20);S(boom(.25),e(110)-.02,.3);CR('wara',e(110)+.1,.2)
# どんでん1
wh(t(111)-1.35,.25,.4);S(add(mar(60,1.6),mar(66,1.6)),t(112)-1.0,.26);hit(t(112)-.05,.1);wh(t(113)-.6);S(ding(86),t(114)+.4,.16);[S(add(mar(52+k,.5)),t(115)+1.0+k*.8,.2) for k in range(4)]
for k in range(4): S(thud(80),t(117)-2.3+k*.55,.5)
S(drip(430),t(117)-.45,.24);hit(t(118)-.35,.18);S(boom(.3),t(118)-.3,.45);wh(t(119)+1.6,.35);[clk(t(119)+1.8+k*.21,.45) for k in range(8)];sad(t(120)-.95,.2);S(ding(88),t(121)+.0,.16);CR('wara',e(121)+.05,.32)
# どんでん2・ラスト
wh(t(122)-1.05,.25,.4);S(add(mar(48,2.0),mar(55,2.0)),t(125)-.4,.24);beep(e(126)+.35,880,.10,.2);beep(e(126)+.62,1175,.10,.3);clk(t(129)-1.1,.5);beep(t(129)-.35,1000,.08,.28)
clk(SCO,.9);beep(SCO+.03,480,.14,.12);S(boom(.15),SCO,.25)
clk(ON,.9);S(spark(),ON,.3);S(add(ding(84),ding(88),ding(91)),ON+.03,.24);CR('oo',ON+.15,.45);CR('aa',ON+1.35,.42);wh(t(135)-.7,.15);S(thud(140),t(136)+1.55,.3);S(ding(88),t(136)+1.6,.14);S(spark(),t(137)+.1,.12)
wh(t(138)-1.55,.25,.5);S(spark(),t(138)-1.2,.2);S(ding(91),e(139)+.55,.16)
mix('out/mix.wav',L)
