# もしもドラマの曲と効果音。使い方: import tunes; from tunes import *; tunes.init()（synth.setup のあと）
import synth,numpy as np; from synth import *
bgm=None
def init():
    global bgm; bgm=synth.bgm
def S(x,s,g=1.): put(synth.sfx,x,s,g)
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
sob=lambda f=520:sw(f,f*.62,.22)*.7
brassup=lambda *n:add(*[brs(q,.5) for q in n])
ding=lambda n=88:add(mar(n,.9),.5*mar(n+7,.9))
clap=lambda:flt(nz(.09),900,6000)*np.exp(-T(.09)*55)
def cheer(d=1.6): x=T(d);return env(flt(nz(d),400,2600)*(.6+.4*np.sin(2*np.pi*7*x+np.cumsum(nz(d))*.002)),.25,.6)
def foot(a,b,st,g): 
    s=a
    while s<b: S(thud(110),s,g);s+=st
def tada(s,g=.13): S(brassup(60,64,67),s,g);S(brassup(65,69,72),s+.16,g);S(spark(),s+.1,.18)

# お母さんのテーマ（やさしいオルゴール＋ひくい和音）。full=1 で弦と低音をたす
HA=[76,None,None,74,72,None,None,None,79,None,None,76,74,None,None,None,77,None,None,76,74,None,72,None,74,None,None,None,67,None,None,None,
    76,None,None,74,72,None,None,None,81,None,None,79,76,None,None,None,77,None,76,None,74,None,71,None,72,None,None,None,None,None,None,None]
HC=[[48,60,64,67],[45,60,64,69],[41,57,60,65],[43,59,62,67],[48,60,64,67],[45,60,64,69],[41,57,60,65],[43,59,62,65]]
def haha(at,k,s,full=0):
    c=HC[(k//8)%8];q=k%8
    if q==0: put(bgm,pad(c,s*8),at,1.0 if not full else 1.25)
    if q in(0,4): put(bgm,piz(c[0]-(12 if full and q==0 else 0),1.1),at,.26 if not full else .42)
    put(bgm,mar(c[1+[0,1,2,1][q%4]]+12,.8),at,.13 if not full else .17)
    M=HA[k%64]
    if M: put(bgm,add(mar(M+12,1.6),.4*mar(M,1.6)),at,.36)
    if M and full: put(bgm,cla(M,s*2.7),at,.20)
hahaF=lambda at,k,s:haha(at,k,s,1)
def scrib(s,n,g=.12): [S(flt(nz(.13),1800,7000)*np.sin(np.pi*T(.13)/.13)**2,s+k*.22,g) for k in range(n)]
def rain(a,b,g=.05): d=b-a;S(env(flt(nz(d),900,7000),.15,.3),a,g)
