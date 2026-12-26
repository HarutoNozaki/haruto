# python3 audio.py … 声＋効果音＋BGM（全部プログラムで作った音）→ out/mix.wav
import json,os,sys,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth;from synth import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(115)+3.6;synth.setup(END);bgm=synth.bgm
voices(L,gain={5:.95,54:.92,31:1.05})
def add(*x):
    n=max(map(len,x));return sum(np.pad(a,(0,n-len(a))) for a in x)
# ---- 曲。キャンディーのテーマ（cand）を、つかみ・公園・ラストでくり返す
def koto(n,d=.7): return add(piz(n,d),.35*piz(n+12,d*.6))
C1=[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,57,60,65],[48,60,64,67],[41,57,60,65],[43,59,62,67],[48,60,64,67]]
THEME=[76,None,79,None,84,None,None,83,81,None,79,None,None,None,76,None,77,None,81,None,79,None,None,76,74,None,72,None,None,None,None,None]
def cand(at,k,s,soft=0):   # やさしいワルツではなく4拍子のオルゴール
    c=C1[(k//8)%8 if not soft else (k//8)%4*1];q=k%8
    if q==0: put(bgm,pad(c,s*8),at,.9)
    put(bgm,mar(c[1+[0,1,2,1][q%4]]+12,.7),at,.2)
    if q%4==0: put(bgm,piz(c[0],.7),at,.4)
    M=THEME[k%32]
    if M: put(bgm,mar(M+12,1.1),at,.34);put(bgm,cla(M,s*1.7),at,.12)
def candB(at,k,s):         # にぎやかなテーマ
    c=C1[(k//8)%8];q=k%8
    if q%4==0: put(bgm,kick(),at,.4)
    if q%4==2: put(bgm,snare(),at,.17)
    put(bgm,hat(),at,.1 if q%2 else .05)
    if q%2==0: put(bgm,piz(c[0]+(0 if q%4==0 else 7),.35),at,.55)
    else: put(bgm,mar(c[1]+12,.25)+mar(c[2]+12,.25),at,.16)
    M=THEME[k%32]
    if M: put(bgm,brs(M,s*1.8),at,.3);put(bgm,mar(M+12,.5),at,.24)
PEN=[69,None,72,74,76,None,74,72,69,None,67,None,64,None,None,None,67,None,69,72,74,None,72,69,67,64,62,None,64,None,None,None]
def furusato(at,k,s):      # 九州の家: 琴ふう
    q=k%8;b=[45,52,43,50][(k//8)%4]
    if q in(0,4): put(bgm,koto(b+(0 if q==0 else 7),1.0),at,.5)
    if q in(2,6): put(bgm,koto(b+12+(3 if b in(45,52) else 4),.6),at,.18)
    M=PEN[k%32]
    if M: put(bgm,koto(M,1.0),at,.42)
def rag(at,k,s):           # アメリカ: ラグタイム
    c=[[48,60,64,67],[45,57,61,67],[50,57,60,66],[43,59,62,65]][(k//8)%4];q=k%4
    if q==0: put(bgm,piz(c[0]-(0 if k%8<4 else 5),.3),at,.6)
    if q==2:
        for n in c[1:]: put(bgm,mar(n+12,.25),at,.16)
    M=[76,79,None,81,None,79,76,None,73,76,None,79,None,81,79,None,78,81,None,84,None,81,78,None,79,77,76,74,71,None,None,None][k%32]
    if M: put(bgm,add(piz(M,.35),.5*mar(M+12,.35)),at,.36)
def blue(at,k,s):          # しょんぼり
    c=[[45,57,60,64],[41,57,60,65],[38,57,62,65],[40,56,59,64]][(k//8)%4]
    if k%8==0: put(bgm,pad(c,s*8),at,.9);put(bgm,piz(c[0],.9),at,.45)
    M=[69,None,None,71,72,None,None,None,69,None,None,67,65,None,None,None,65,None,None,67,69,None,None,None,68,None,None,71,64,None,None,None][k%32]
    if M: put(bgm,cla(M,s*2.6),at,.26)
MAT=[72,None,72,74,76,None,79,None,76,74,72,None,74,None,None,None,69,None,69,72,74,None,76,None,74,72,69,None,67,None,None,None]
def matsuri(at,k,s):       # 博覧会: おまつり
    q=k%8;c=[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,59,62,67]][(k//8)%4]
    if q in(0,3,4,6): put(bgm,thud(82 if q in(0,4) else 120),at,.5 if q in(0,4) else .28)
    if q in(2,6): put(bgm,flt(nz(.05),3500)*np.exp(-T(.05)*80),at,.3)
    if q%2==0: put(bgm,piz(c[0],.3),at,.42)
    M=MAT[k%32]
    if M: put(bgm,cla(M+12,s*1.2),at,.26);put(bgm,mar(M+12,.4),at,.26)
def tick(at,k,s):          # くふう中・考え中
    c=[[50,62,65,69],[48,60,64,67],[46,58,62,65],[45,57,61,64]][(k//8)%4];q=k%8
    if q%2==0: put(bgm,piz(c[0]+(0 if q%4==0 else 7),.35),at,.5)
    put(bgm,mar(c[1+k%3]+12,.3),at,.22 if q%2==0 else .14)
    if q in(3,7): put(bgm,hat(),at,.12)
BM=[
 (1.2,t(3)-.3,100,cand),(t(3)-.1,e(4)+.1,112,cand),(t(6)-.3,t(8)-.6,92,furusato),(t(10)-.0,t(13)-.1,92,furusato),(t(13)+.0,t(15)-.55,92,furusato),(t(15)-.3,e(15)+.1,96,blue),(t(17)-.05,t(19)-.8,132,rag),(t(20)+.05,t(21)-.1,132,rag),(t(21),t(22)-.8,88,blue),(t(22)-.6,t(23)-.7,84,blue),
 (t(24)-.05,t(26)+.2,104,cand),(t(27)+.7,t(28)-.55,126,candB),(t(28)-.3,t(29)-.3,132,rag),(t(35)-.6,t(38)-.1,118,quirk),(t(39)-.0,t(40)-.15,118,quirk),(t(41)-.25,t(42)-.2,144,rag),(t(42),t(43)-.15,92,cand),(t(43)-.05,t(44)-1.05,126,candB),
 (t(44)-.7,t(45)-.75,108,furusato),(t(46)-.0,t(48)-.2,112,quirk),(t(48)-.05,t(52)-.75,112,quirk),(t(53),t(54)-.2,126,candB),(t(55)-.1,t(57)-.7,84,blue),(t(57)-.1,t(58)-.4,88,cand),(t(60)-.3,t(62)-.2,128,march),(t(64)-.1,t(65)-.2,132,candB),(t(67)-.1,t(68)-1.05,128,candB),
 (t(68)-.8,t(72)-1.1,116,quirk),(t(74)-.1,t(75)-.1,100,sneak),(t(75)+.0,t(77)-.3,120,tick),(t(79)-.2,t(80)-.85,120,tick),(t(80)-.75,t(83)-.7,120,candB),(t(83)-.4,t(87)-.35,138,matsuri),(t(88)+1.2,t(89)-.45,138,matsuri),(t(90)-.1,t(92)-.35,150,panic),(t(93)+.4,t(94)-1.0,138,matsuri),
 (t(94)-.8,t(96)-1.0,112,tick),(t(97)-.1,t(98)-.7,88,cand),(t(98)+.3,t(99)-.75,120,tick),(t(99)-.6,t(100)-1.35,124,candB),(t(100)+.0,t(102)+.6,124,candB),(t(104)-1.9,t(107)-1.2,84,furusato),(t(107)-.0,t(110)-.35,104,cand),(t(110)-.2,t(112)-.6,104,cand),(t(114)+1.1,END-1.9,96,cand)]
for a,b,bpm,f in BM: seq(a,b,bpm,f)
for q,ns in((0,(48,55,60,64)),(.24,(43,55,59,65)),(.5,(48,60,64,72))):
    for n in ns: put(bgm,add(piz(n,1.0),mar(n+12,1.2)),END-1.75+q,.36)
# ---- 効果音
sob=lambda f=520:sw(f,f*.62,.22)*.7
brassup=lambda *n:add(*[brs(q,.5) for q in n])
ding=lambda n=88:add(mar(n,.9),.5*mar(n+7,.9))
clap=lambda:flt(nz(.09),900,6000)*np.exp(-T(.09)*55)
def cheer(d=1.6): x=T(d);return env(flt(nz(d),400,2600)*(.6+.4*np.sin(2*np.pi*7*x+np.cumsum(nz(d))*.002)),.25,.6)
def foot(a,b,st,g): 
    s=a
    while s<b: S(thud(110),s,g);s+=st
def tada(s,g=.13): S(brassup(60,64,67),s,g);S(brassup(65,69,72),s+.16,g);S(spark(),s+.1,.18)
for k in range(5): S(sob(560-20*k),.05+k*.31,.07)
S(whoosh(.2),t(1)-.1,.3);S(sw(420,200,.4),t(1)+1.0,.06);S(sob(),e(1)-.3,.07);S(ding(86),t(2)+.1,.2);S(spark(),t(3)-.05,.2);S(whoosh(.25,3800),t(3)+1.65,.45);S(ding(91),t(3)+1.75,.2)
tada(t(4)+.32);S(whoosh(.4),e(4)+.12,.5);[S(pop(700+110*k),e(4)+.3+k*.1,.3) for k in range(4)];S(brassup(60,64,67,72),e(4)+.64,.13);S(clap(),e(4)+.64,.3);S(spark(),e(4)+1.1,.22);S(whoosh(.35),t(5)-.45,.4)
foot(t(5)-.2,e(5)+.1,.435,.10);S(whoosh(.3),t(6)-.3,.3)
def scrib(s,n,g=.12): [S(flt(nz(.13),1800,7000)*np.sin(np.pi*T(.13)/.13)**2,s+k*.22,g) for k in range(n)]
scrib(t(7)-1.15,4);S(ding(84),t(7)-.12,.22);S(whoosh(.2),t(8)-.55,.35);S(sw(300,170,.4),t(8)-.45,.1);S(drip(600),t(9)-.06,.2);S(pop(900),t(9),.3);S(whoosh(.2),t(10)+.55,.3);S(ding(79),t(10)+2.3,.12);scrib(t(11)+.3,5,.07);S(sw(500,250,.3),t(11)+1.6,.06)
S(ding(93),t(12)+2.15,.2);S(sw(400,800,.2),t(13)+.7,.06);S(brs(45,.5)+brs(52,.5),t(14)-.05,.12);S(whoosh(.35),t(15)-.5,.35)
for k in range(7): S(add(flt(nz(.03),2500,8000)*np.exp(-T(.03)*90),.6*mar(98,.12)),t(15)+.2+k*.55,.10)
S(whoosh(.2),t(16)-.05,.3)
S(whoosh(.4),e(16)+.05,.5);x=T(1.1);S(env(flt(nz(1.1),100,800)*(.6+.4*np.sin(2*np.pi*1.4*x)),.2,.3),e(16)+.2,.12);S(env((np.sin(2*np.pi*155*x)+np.sin(2*np.pi*208*x))*.5,.05,.3),e(16)+.35,.10);S(whoosh(.35),t(17)-.3,.45)
S(ding(88),t(18)-.05,.16);S(whoosh(.3),t(19)-.7,.35);S(sw(700,300,.45),t(19)+.0,.08);S(brs(50,.3)+brs(56,.3),t(19)-.05,.14);[S(whoosh(.14),t(20)+.35+k*.17,.25) for k in range(3)]
S(sw(400,180,.7),t(21)+1.55,.08);S(whoosh(.3),t(22)-.8,.3);d=t(23)-t(22)-.0;x=T(d);S(env(flt(nz(d),1200,6000)*.5,.2,.2),t(22)-.7,.035);[S(drip(700+80*k),t(22)-.55+k*.3,.10) for k in range(3)]
for k in range(3): S(sob(540-20*k),t(23)-.65+k*.3,.06)
S(ding(86),t(23)-.05,.18);S(pop(1000),t(24)-.95,.3);S(thud(200),t(24)-.72,.3);S(whoosh(.5,5000),t(24)-.35,.45);S(spark(),t(24)-.02,.3);S(brassup(60,64,67,72),t(24)-.0,.10);S(whoosh(.25),t(25)-.15,.3);S(ding(88),t(26)-.05,.14);S(whoosh(.22),t(27)+.65,.35);S(clap(),t(27)+.85,.3)
# ドア3回
for j,g in((29,.6),(31,.6),(33,.8)): S(whoosh(.14,3000),t(j)-.12,.5);S(brs(48,.25)+brs(54,.25),t(j)-.02,.12);S(thud(95),e(j)+(.05 if j==31 else .12)+.06,.95*g);S(flt(nz(.2),200,2500)*np.exp(-T(.2)*22),e(j)+(.05 if j==31 else .12)+.06,.6*g)
S(sw(350,900,.18),t(34)-.05,.08);S(whoosh(.35),t(35)-.8,.35)
for k in range(11): S(flt(nz(.2),1500,6500)*np.sin(np.pi*T(.2)/.2)**2,t(36)-1.2+k*.42,.16)
S(spark(),t(36)-.7,.2);S(ding(90),t(37)+.5,.12);S(brs(50,.3),t(38)-.05,.10);S(sw(300,500,.3),t(39)-.05,.05);S(whoosh(.2,4000),t(40)-.1,.5);S(clap(),t(40)+.5,.35)
S(whoosh(.35),t(41)-.45,.4)
for k in range(11): S(mar(72+[0,2,4,5,7,9,11,12,14,16,19][k],.35),t(41)+k*.29,.17)
S(spark(),t(41)+2.9,.24);S(clap(),t(42)+.3,.18);S(clap(),t(43)-.05,.3);S(whoosh(.45),t(44)-1.05,.45);S(sw(300,900,.3),t(44)+2.5,.06)
def gon(s,g=1): S(thud(62),s,1.2*g);S(add(bell(1.2)*.5,mar(60,.8)),s,.28*g);S(boom(.5),s,.3*g);[S(mar(96+k%3*2,.3),s+.35+k*.12,.08) for k in range(5)]
gon(t(45)-.33);S(whoosh(.35),t(46)-.1,.2);[S(thud(150),t(46)+.0+k*.12,.25) for k in range(4)]
S(whoosh(.35),t(47)-.75,.35);S(spark(),t(47)+.4,.22);S(sw(300,520,.25),t(48)+.8,.07);S(whoosh(.16),t(49)-.08,.4);S(sw(900,500,.8),t(50)-.3,.04);S(whoosh(.16),t(51)-.08,.4);S(pop(850),t(52)-.05,.35)
S(whoosh(.5,5000),t(52)+.45,.3);S(brassup(60,66),t(52)+.85,.12);S(clap(),t(53)-.05,.35);S(brs(48,.35)+brs(53,.35),t(54)+.28,.13)
for k in range(13): S(thud(120-3*k),t(55)-.1+k*.17+.2,.3)
S(sw(500,200,.6),t(55)+1.6,.08);S(whoosh(.35),t(56)-.6,.3);S(sw(240,330,.5),t(56)-.05,.05);S(ding(84),t(57)-.05,.10);S(sw(400,760,.22),t(58)+.55,.07);S(sw(420,190,.7),t(59)+1.1,.07)
s=t(60)-.5
while s<t(62)+.1: S(flt(nz(.12),120,900)*np.exp(-T(.12)*18),s,.22);s+=.36
foot(t(60)-.4,t(62)-.1,.5,.10);[S(whoosh(.2),t(62)-.45+k*.2,.25) for k in range(4)];S(flt(nz(.25),700,4000)*np.exp(-T(.25)*9),t(62)+.0,.3);S(spark(),t(62)+1.2,.15);S(ding(84),t(63)-.05,.12);S(whoosh(.2,4000),t(64)-.12,.45);S(clap(),t(64)-.02,.35);S(brs(55,.3)+brs(61,.3),t(65)-.03,.13);S(sw(400,700,.2),t(65)+.7,.06);S(whoosh(.18,4000),t(66)-.12,.6);S(clap(),t(66)-.02,.5)
for k in range(9): S(pop(600+70*k),t(67)+.35+k*.22,.22)
S(whoosh(.4),t(68)-1.05,.4);S(ding(86),t(68)-.5,.14);S(clap(),t(69)+.6,.25);S(spark(),t(70)+.9,.16);S(sw(500,200,.4),t(72)-.95,.05);S(whoosh(.2),t(72)-.7,.4);S(thud(48),t(72)-.33,1.3);S(boom(.35),t(72)-.33,.35);S(whoosh(.18,4000),t(73)-.12,.55);S(clap(),t(73)-.02,.45)
x=T(3.4);S(env(sum(np.sin(2*np.pi*f*x+2*np.sin(2*np.pi*31*x)) for f in(3900,4150))*(.5+.5*np.sin(2*np.pi*13*x)),.4,.4),t(74)-.1,.012);S(sw(500,130,1.6),t(74)+1.2,.05);[S(drip(300-10*k),t(74)+.9+k*.25,.10) for k in range(8)]
S(ding(88),t(75)-.02,.16);S(add(mar(98,.5),mar(105,.4)),t(75)+.35,.14);[S(mar(96+5*k,.3),t(76)+.4+k*.09,.14) for k in range(3)];S(add(flt(nz(.1),2000,8000)*np.exp(-T(.1)*30),.5*mar(103,.1)),t(77)+.95,.35);S(whoosh(.18,4000),t(78)-.12,.55);S(clap(),t(78)-.02,.45)
[S(flt(nz(.03),1800,6000)*np.exp(-T(.03)*120),t(79)-.1+k*.45,.25) for k in range(5)];S(whoosh(.35,5000),t(80)-.85,.45);S(spark(),t(80)-.7,.3);S(sw(400,760,.22),t(80)-.05,.07);S(ding(90),t(81)+.8,.16);S(thud(190),t(81)+2.05,.35);S(ding(88)+ding(95),t(82)+.35,.14)
S(whoosh(.4),t(83)-.75,.4);S(cheer(2.2),t(83)+1.7,.06);S(pop(900),t(84)-.1,.25);[S(pop(600+90*k),t(85)+k*.45,.25) for k in range(3)];S(cheer(3.4),t(86)-.3,.07);S(pop(850),t(87)-.08,.3);S(brassup(60,66),t(88)-.03,.12);S(ding(91),t(89)+.6,.2);S(whoosh(.2,4000),t(90)-.2,.5);S(brs(50,.3)+brs(56,.3),t(91)-.03,.15);S(whoosh(.25),t(92)-.4,.4);S(brs(48,.25),t(92)-.12,.12);S(drip(600),t(92)+.4,.12)
S(sw(330,300,.6),t(93)-.8,.05);tada(t(93)-.05,.12)
S(whoosh(.4),t(94)-1.0,.4);S(ding(76),t(94)+1.0,.14);S(whoosh(.18),t(95)-.1,.45);S(flt(nz(.09),1800,7000)*np.exp(-T(.09)*35)*1.5,t(96)-.5,.55);S(brs(46,.5)+brs(52,.5)+brs(47,.5),t(96)+.32,.11);S(sw(900,200,.5),t(96)+.3,.07);S(ding(79),t(97)-.05,.10);S(sw(400,900,.18),t(98)+.4,.07)
S(whoosh(.35),t(99)-.8,.35);d=t(100)-1.35-t(99)+.7;x=T(d);S(env(flt(nz(d),80,700)*(.5+.5*np.sign(np.sin(2*np.pi*4.2*x))*.6),.3,.2),t(99)-.7,.14);[S(thud(180),t(99)-.5+k*.476,.16) for k in range(int(d/.476))];tada(t(99)+3.6,.10)
S(flt(nz(.09),1800,7000)*np.exp(-T(.09)*35)*1.2,t(100)-.7,.45);S(spark(),t(100)-.03,.3);S(brassup(60,64,67,72),t(100)-.02,.10);S(whoosh(.5),t(101)+.5,.35);S(sw(300,1100,.6),t(101)+.7,.07);foot(t(102)+.75,t(102)+1.3,.17,.14);gon(t(102)+1.32,.6);S(drip(420),t(103)-.25,.14)
S(whoosh(.4),t(104)-2.0,.3)
for k in range(8):
    f=2900+300*(k%3);x=T(.09);S(np.sin(2*np.pi*(f*x+f*2*x*x))*np.exp(-x*30),t(104)-1.8+k*.62,.03)
for k in range(5): S(sob(760-20*k),t(104)-1.9+k*.4,.06)
foot(t(104)-1.9,t(104)-.6,.32,.10);S(sob(700),e(105)-.2,.05);S(ding(86),t(106)-.05,.16);S(pop(1000),t(107)-.7,.25);S(whoosh(.45,5000),t(107)-.4,.4);S(spark(),t(107)-.02,.3);S(brassup(60,64,67,72),t(107)-.0,.09);S(ding(88),t(108)-.05,.14);S(clap(),t(109)+.95,.2);scrib(t(111)-.95,4,.11);S(ding(84),t(111)-.08,.2);S(whoosh(.2),t(112)-.62,.35);S(sw(300,170,.4),t(112)-.5,.09);S(drip(600),t(113)-.06,.18);S(pop(900),t(113),.3);S(ding(79),t(114)+1.05,.12);S(pop(1000),t(115)+1.65,.12);S(pop(1150),t(115)+1.85,.12);S(spark(),e(115)+.35,.2)
mix('out/mix.wav',L)
