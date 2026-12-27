# 声＋効果音＋BGM → out/mix.wav（全部プログラムで作った音）
import json,os,sys,numpy as np
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H);sys.path.insert(0,'../../hatsumei');import synth;from synth import *
M=json.load(open('out/meta.json'));TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:t(i)+L[i]['d'];END=e(17)+1.6;synth.setup(END);bgm=synth.bgm
voices(L,gain={1:1.05,16:1.0})
S=lambda x,s,g=1.:put(synth.sfx,x,s,g)
def toy(at,k,s):    # とぼけた、はねる曲
    b=[48,48,53,55,48,45,50,43][(k//8)%8]
    if k%4==0: put(bgm,piz(b,.35),at,.5)
    if k%4==2: put(bgm,piz(b+7,.3),at,.38);put(bgm,flt(nz(.04),4000)*np.exp(-T(.04)*90),at,.18)
    m=[72,None,76,79,None,76,74,None,77,None,74,72,None,None,71,None,76,None,72,69,None,72,74,None,71,74,79,None,77,None,None,None][k%32]
    if m: put(bgm,mar(m,.5),at,.30)
def tense(at,k,s):
    if k%2==0: put(bgm,piz([45,45,46,45,48,45,46,44][(k//2)%8],.25),at,.5)
    if k%4==1: put(bgm,flt(nz(.03),5000)*np.exp(-T(.03)*90),at,.2)
WT,S0,h0=M['WT'],M['S0'],M['h0']
seq(0,t(1)-.1,112,toy);seq(t(2)+.05,WT-.05,122,toy);seq(WT,t(8)-.05,150,tense);seq(t(9),t(11)-.05,96,tense);seq(S0,t(15)-.05,168,tense)
def block(n,g=.5): return n
def kon(i,base=60): return mar([0,2,4,5,7,9,11,12,14,16,17,19,21,23][i%14]+base,.35)
S(whoosh(.2),t(1)-.18,.4);S(thud(90),t(1)-.02,.45)                                   # 妻の逆襲
S(whoosh(.3),t(2)-.42,.35);S(pop(300),t(2)+.02,.35)
S(thud(110),e(3)+.10,.5);S(mar(79,.9),e(3)+.12,.3);S(mar(84,.9),e(3)+.22,.3)              # 題名
for i in range(4): S(pop(420+60*i),h0+.18+.13*i,.42);S(kon(i,64),h0+.18+.13*i,.18)
S(mar(76,.7),t(5)-.02,.2)
for i in range(12): S(pop(330+38*i),WT+.18+.158*i,.45);S(kon(i,60),WT+.18+.158*i,.22)     # 積み上がる
S(thud(75),t(8)-.10,.32);S(spark(),t(8)+.05,.12)
S(mar(64,.6),t(9)-.05,.2);S(mar(86,.6),t(10)-.05,.2)
S(whoosh(.35),e(11)+.10,.4);S(thud(120),e(11)+.5,.5)
for i in range(13): g=1 if i<8 else .4;S(pop(250+45*i),S0+.17*i+.03,.26*g);S(kon(i,57),S0+.17*i+.03,.15*g)
S(pop(520),t(15)-.03,.25)
for i in range(5): S(sw(260-14*i,200-12*i,.22),t(15)+.45+i*.28,.12)                       # ぐらぐら
S(whoosh(.5),t(17)-.5,.3);S(mar(72,1.2),t(17)-.1,.22);S(mar(79,1.4),e(17)+.12,.3);S(mar(84,1.4),e(17)+.24,.3)
mix('out/mix.wav',L)
