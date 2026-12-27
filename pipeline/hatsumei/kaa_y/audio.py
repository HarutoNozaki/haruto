# 予告の音: 声＋効果音＋BGM → out/mix.wav
import json,os,sys,numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)));sys.path.insert(0,'..');import synth,tunes;from synth import *;from tunes import *
TL=json.load(open('tl.json'));L=TL['lines'];t=lambda i:L[i]['t'];e=lambda i:L[i]['t']+L[i]['d'];END=e(14)+1.1;synth.setup(END);tunes.init()
voices(L,gain={8:.95})
for a,b,bpm,f in [(0,t(2)-.8,126,candB),(t(2)-.7,t(3)-.5,104,sneak),(t(3)-.4,t(5)-.8,112,cand),(t(5)-.7,t(6)-.5,132,march),(t(6)-.4,t(8)-.6,118,candB),(e(9)+.05,t(11)-.7,76,haha),(t(11)-.6,t(12)-.6,84,sneak)]: seq(a,b,bpm,f)
S(whoosh(.2),0,.35);S(spark(),t(0)+.9,.25);S(add(thud(80)),1.02,.7);S(whoosh(.2),t(1)-.15,.35);S(brs(50,.3)+brs(56,.3),t(1)+.0,.10)
S(whoosh(.3),t(2)-.8,.3);[S(np.sin(2*np.pi*2100*T(.11))*np.exp(-T(.11)*8),t(2)-.42+k*.17,.10) for k in range(2)];S(brs(46,.4)+brs(52,.4),t(2)+1.42,.10)
S(whoosh(.25),t(3)-.45,.35);S(ding(86),t(3)-.05,.16);S(sw(500,300,.3),t(4)+.95,.05);rain(t(5)-.8,t(6)-.45,.06);S(boom(.25),t(5)-.75,.35);S(spark(),t(5)-.05,.2);S(brs(46,.4)+brs(52,.4),e(5)+.02,.12)
S(whoosh(.25),t(6)-.45,.35);S(ding(88),t(7)-.02,.16);S(whoosh(.2),t(8)-.55,.45);[S(sob(500-20*k),t(8)-.45+k*.3,.05) for k in range(2)];S(whoosh(.18,4000),t(9)-.15,.5)
S(add(mar(57,1.5),mar(63,1.5)),t(10)-.4,.22);S(whoosh(.35),t(11)-.6,.3);S(flt(nz(.28),900,6000)*np.sin(np.pi*T(.28)/.28)**1.5,e(11)+.05,.34);S(add(mar(48,1.8),mar(54,1.8)),t(12)-.5,.32);S(boom(.2),e(12)+.1,.3)
S(flt(nz(.05),300,1500)*np.exp(-T(.05)*40),t(13)-.5,.35);S(brs(46,.4)+brs(52,.4)+brs(58,.4),e(13)+.10,.16);S(whoosh(.2,4000),e(13)+.05,.45);S(boom(.4),t(14)-.25,.4);S(ding(91),t(14)+.15,.10)
mix('out/mix.wav',L)
