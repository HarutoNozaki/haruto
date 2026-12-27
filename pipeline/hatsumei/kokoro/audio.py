# python3 audio.py … 声＋効果音＋BGM（全部プログラムで作った音）→ out/mix.wav
import json,os,sys,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth;from synth import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(24)+2.5;synth.setup(END);bgm=synth.bgm
voices(L,gain={24:1.1,15:.95,17:.95})
S=lambda x,s,g=1.:put(synth.sfx,x,s,g)
def add(*x): n=max(map(len,x));return sum(np.pad(a,(0,n-len(a))) for a in x)
def koto(n,d=.7): return add(piz(n,d),.35*piz(n+12,d*.6))
PEN=[74,None,74,77,79,None,82,None,81,79,77,None,74,None,None,None,72,None,74,77,79,None,77,None,74,72,69,None,74,None,None,None]
def shogatsu(at,k,s):   # お正月ふうの、はねる琴
    q=k%8;b=[50,46,48,45][(k//8)%4]
    if q%2==0: put(bgm,piz(b+(0 if q%4==0 else 7),.4),at,.5)
    else: put(bgm,koto(b+12+(3 if b in(50,45) else 4),.3),at,.2)
    if q==4: put(bgm,flt(nz(.05),3500)*np.exp(-T(.05)*80),at,.25)
    if q==0: put(bgm,thud(95),at,.3)
    M=PEN[k%32]
    if M: put(bgm,koto(M,.7),at,.42)
SOFT=[69,None,None,72,74,None,None,None,77,None,76,None,74,None,None,None,72,None,None,69,72,None,None,None,74,None,None,None,None,None,None,None]
def shimi(at,k,s):       # しんみり
    c=[[50,57,62,65],[46,58,62,65],[41,57,60,65],[48,60,64,67]][(k//8)%4]
    if k%8==0: put(bgm,pad(c,s*8),at,1.0)
    put(bgm,mar(c[1+[0,1,2,1][k%4]]+12,.7),at,.16)
    M=SOFT[k%32]
    if M: put(bgm,koto(M+0,1.2),at,.40)
for a,b,bpm,f in[(0,t(5)-.4,128,shogatsu),(t(5)-.3,t(9)-.4,128,shogatsu),(t(9)-.3,t(10)-.65,128,shogatsu),(t(11)-.1,t(12)-.6,120,quirk),(t(12)-.5,t(13)-.2,128,shogatsu),(e(13)+.1,t(14)-1.05,128,shogatsu),(t(14)-.1,t(15)-.3,92,sneak),(e(15)+.3,t(17)-.1,84,shimi),(t(17)+.6,t(19)-.4,84,shimi),(e(19)+.2,t(20)-.4,140,shogatsu),(t(20)-.1,t(22)+.9,112,quirk),(t(24)+.5,END-.2,132,shogatsu)]: seq(a,b,bpm,f)
ding=lambda n=88:add(mar(n,.9),.5*mar(n+7,.9))
ita=lambda f=700:add(pop(f),.6*mar(86,.3))        # 板が出る
def kasha(s,g=.6): S(flt(nz(.05),2500,9000)*np.exp(-T(.05)*70),s,g);S(flt(nz(.09),1500,8000)*np.exp(-T(.09)*45),s+.07,g);S(mar(103,.35),s+.09,.22)
S(ita(),.28,.55);S(whoosh(.2),t(1)-.15,.4);S(sw(500,950,.16),t(1)-.02,.10);S(ita(800),t(2)+.55,.5);S(whoosh(.2),t(3)-.15,.3);S(spark(),t(3)+1.1,.25);S(brs(45,.5)+brs(51,.5),t(4)+.75,.12)
S(whoosh(.25),t(5)-.3,.35);S(ding(90),t(5)-.05,.2);S(ita(560),t(5)+1.0,.55);S(thud(120),t(6)-.72,.4);S(whoosh(.2),t(6)-.1,.35);kasha(t(7)-.45,.45);S(ding(92),t(8)+.3,.2)
S(whoosh(.25),t(9)-.35,.3);S(ding(86),t(9)+.9,.18);S(ita(480),t(10)-.62,.6);S(sw(420,200,.45),t(10)-.5,.09);S(ita(900),t(11)-1.0,.5);S(ita(420),t(11)+.35,.38)
S(whoosh(.3),t(12)-.6,.35);[S(ita(640+90*k),t(12)+.42+.1*k,.4) for k in range(3)];S(spark(),t(13)-.05,.2);S(brs(43,.5)+brs(49,.5),e(13)+.1,.16);S(ita(520),e(13)+.25,.55)
x=T(1.0);S(env(flt(nz(1.0),200,900)*(.5+.5*np.sin(2*np.pi*.9*x)),.3,.4),t(14)-1.0,.12);S(mar(62,.6),t(14)-.9,.2)
for k,o in enumerate((.35,1.35,2.25,3.2)): S(ita(620+70*k),e(15)+o,.65);S(mar(74+[0,3,5,10][k],1.0),e(15)+o,.24)
S(ita(560),t(17)+.62,.55);S(sw(600,360,.25),t(17)+.6,.05);S(ita(900),e(19)+.2,.7);S(brassup:=add(brs(62,.6),brs(65,.6),brs(69,.6)),e(19)+.22,.13)
for k in range(5): S(sw(400,1500,.22),e(19)+.12+k*.32,.05);S(boom(.5),e(19)+.32+k*.32,.35);S(spark(),e(19)+.34+k*.32,.16)
S(whoosh(.25),t(20)-.35,.3);S(ding(86),t(21)-.05,.14);S(brs(44,.6),e(22)+.05,.13);S(thud(60),e(22)+.10,.8);S(whoosh(.35),t(23)-.78,.4);S(ita(700),t(23)-.70,.7);S(brs(50,.35)+brs(56,.35)+brs(62,.35),t(23)-.42,.15)
S(whoosh(.25),t(24)-1.4,.3);S(ding(88),t(24)-1.3,.16);kasha(t(24)-.60,1.0);S(whoosh(.18,4000),t(24)-.12,.5);S(thud(80),t(24)-.10,.55);S(brs(48,.4)+brs(55,.4),t(24)-.08,.09);S(ita(760),e(24)+.26,.6);[S(koto(n,1.4),END-.9+.09*k,.35) for k,n in enumerate((62,69,74,81))]
mix('out/mix.wav',L)
