# 歌でおぼえる年号ソング: ずんだもん(歌)が語呂、つむぎ(歌)が年号で返す。BGMは合成。audio/song.wav + audio/score.json
import json, wave, io, urllib.request, urllib.parse, numpy as np
H='http://127.0.0.1:50021'; BPM=150; E=60/BPM/2; SR=48000; FPS=24000/256
def post(p,b=None,raw=False):
    r=urllib.request.Request(H+p,data=json.dumps(b).encode() if b is not None else b'',headers={'Content-Type':'application/json'},method='POST'); d=urllib.request.urlopen(r).read(); return d if raw else json.loads(d)
def up(x,sr): return np.interp(np.arange(int(len(x)*SR/sr))*sr/SR,np.arange(len(x)),x)
def rd(b): w=wave.open(io.BytesIO(b)); return up(np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768,w.getframerate())
# (kana morae for singing, display morae, digit map {idx:digit}, event kanji, era, year sung morae, year text, melody)
A=[67,67,64,67,69,69,67,64,62,64,67,67,64,62,60,60]; B=[72,72,69,72,74,72,69,67,69,69,67,64,62,64,67,67]
V=[
 ('ナントオオキナヘイジョウキョウ','なんと おおきな へいじょうきょう',{0:'7',1:'1',2:'0'},'平城京','奈良時代','ナナイチゼロ','710'),
 ('ナクヨウグイスヘイアンキョウ','なくよ うぐいす へいあんきょう',{0:'7',1:'9',2:'4'},'平安京','平安時代','ナナキュウヨン','794'),
 ('イイハコツクロウカマクラバクフ','いいはこ つくろう かまくらばくふ',{0:'1',1:'1',2:'8',3:'5'},'鎌倉幕府','鎌倉時代','イチイチハチゴ','1185'),
 ('ヒトノヨムナシイオウニンノラン','ひとのよ むなしい おうにんのらん',{1:'1',3:'4',4:'6',5:'7'},'応仁の乱','室町時代','イチヨンロクナナ','1467'),
 ('イゴヨクヒロマルキリストキョウ','いごよく ひろまる きりすときょう',{0:'1',1:'5',2:'4',3:'9'},'キリスト教伝来','戦国時代','イチゴヨンキュウ','1549'),
 ('ヒトムレサワグエドバクフ','ひとむれ さわぐ えどばくふ',{1:'1',2:'6',3:'0',4:'3'},'江戸幕府','江戸時代','イチロクゼロサン','1603'),
 ('ヒトツヤロウヤメイジイシン','ひとつ やろうや めいじいしん',{1:'1',3:'8',4:'6',6:'8'},'明治維新','明治時代','イチハチロクハチ','1868'),
]
SMALL=set('ャュョァィゥェォ')
def morae(s):
    out=[]
    for ch in s:
        if ch in SMALL and out: out[-1]+=ch
        else: out.append(ch)
    return out
def dmorae(s):  # display morae keeping spaces as separators
    out=[];sm=set('ゃゅょぁぃぅぇぉ')
    for ch in s:
        if ch==' ': out.append(' ')
        elif ch in sm and out: out[-1]+=ch
        else: out.append(ch)
    return out
zun=[]; tsu=[]  # (slot, n, lyric, midi)
EV={'verses':[],'hoi':[],'talk':[],'E':E}
k=0
INTRO=morae('ゴロデオボエルネンゴウソング')  # 13
IM=[67,67,67,72,72,69,67,69,69,72,72,74,72,72]
EV['intro']={'t':0,'morae':[(i*E) for i in range(len(INTRO))],'text':'ごろで おぼえる ねんごうソング'}
for i,m in enumerate(INTRO): zun.append((k+i,1,m,IM[i]))
EV["hoi"].append((k+15)*E); k+=16
for vi,(kana,disp,dmap,ev,era,ykana,ytext) in enumerate(V):
    mm=morae(kana); mel=A if vi%2==0 else B; s=k
    for i,m in enumerate(mm): zun.append((k+i,1,m,mel[i]))
    if len(mm)<=15: EV['hoi'].append((k+15)*E)
    k+=16; ym=morae(ykana); ys=k
    YM=[72,72,74,74,72,72,69,67] if vi%2==0 else [69,69,72,72,74,74,72,72]
    for i,m in enumerate(ym): tsu.append((k+i,1,m,YM[i]))
    EV['verses'].append({'start':s*E,'mt':[(s+i)*E for i in range(len(mm))],'disp':dmorae(disp),'dmap':dmap,'event':ev,'era':era,'year':ytext,'ys':ys*E,'yt':[(ys+i)*E for i in range(len(ym))],'end':(k+8)*E})
    k+=8
# ending: パパはいいくにかまくらばくふ -> つむぎ イチイチキュウニ？
pm=morae('パパハイイクニカマクラバクフ'); s=k
for i,m in enumerate(pm): zun.append((k+i,1,m,A[i]))
EV['hoi'].append((k+15)*E); k+=16; ys=k; ym=morae('イチイチキュウニ')
for i,m in enumerate(ym): tsu.append((k+i,1,m,[72,72,74,74,72,72,76][i]))
EV['papa']={'start':s*E,'mt':[(s+i)*E for i in range(len(pm))],'disp':dmorae('ぱぱは いいくに かまくらばくふ'),'dmap':{3:'1',4:'1',5:'9',6:'2'},'year':'1192','ys':ys*E,'yt':[(ys+i)*E for i in range(len(ym))]}
k+=8; BREAK_AT=k*E
# talk during break (music stops)
def talk(sp,txt,spd=1.12):
    q=post('/audio_query?speaker=%d&text=%s'%(sp,urllib.parse.quote(txt))); q['speedScale']=spd; q['prePhonemeLength']=0.05; q['postPhonemeLength']=0.1
    return rd(post('/synthesis?speaker=%d'%sp,q,raw=True))
t1=talk(8,'えっ？ いまは、いい箱、1185年だよ？',1.25); t2=talk(3,'そう！ いまは1185年が、主流なのだ！',1.25)
T1=BREAK_AT+0.25; T2=T1+len(t1)/SR+0.15; RES=T2+len(t2)/SR+0.2
EV['talk']=[{'t':T1,'e':T2,'who':'つむぎ','text':'えっ？ いまは「いい箱」1185年だよ？'},{'t':T2,'e':RES,'who':'ずんだもん','text':'そう！ いまは1185年が主流なのだ！'}]
k2=int(np.ceil(RES/E)); k2+= (8-k2%8)%8  # resume on bar line
EV['break']=[BREAK_AT,k2*E]
# final chorus: ゴロモ アップデート ナノダ～ (both)
FIN=[('ゴ',1,67),('ロ',1,67),('モ',1,69),('ア',1,72),('プ',1,72),('デ',2,74),('ト',1,72),('ナ',2,69),('ノ',2,71),('ダ',4,72)]
kk=k2; fm=[]
for ly,n,m in FIN: zun.append((kk,n,ly,m)); tsu.append((kk,n,ly,m-12+12)); fm.append(kk*E); kk+=n
EV['final']={'start':k2*E,'mt':fm,'disp':['ご','ろ','も',' ','あ','っ','ぷ','でー','と',' ','な','の','だ～'],'end':kk*E}
EV['hoi'].append((kk+1)*E); END=kk+4
D=END*E+0.9; EV['duration']=D
def sing_phrase(notes,sp):
    s0=notes[0][0]; LEAD=4  # 4 eighths lead rest
    def fl(a,b): return round(b*E*FPS)-round(a*E*FPS)
    nl=[{'key':None,'frame_length':fl(0,LEAD),'lyric':''}]; pos=s0
    for (s,n,ly,m) in notes:
        if s>pos: nl.append({'key':None,'frame_length':fl(pos-s0+LEAD,s-s0+LEAD),'lyric':''})
        nl.append({'key':m,'frame_length':fl(s-s0+LEAD,s-s0+LEAD+n),'lyric':ly}); pos=s+n
    nl.append({'key':None,'frame_length':30,'lyric':''})
    q=post('/sing_frame_audio_query?speaker=6000',{'notes':nl}); q['volumeScale']=1.0
    return rd(post('/frame_synthesis?speaker=%d'%sp,q,raw=True)), (s0-LEAD)*E
def sing(notes,sp,total):
    notes=sorted(notes); ph=[[notes[0]]]
    for x in notes[1:]:
        if x[0]-(ph[-1][-1][0]+ph[-1][-1][1])>=2: ph.append([x])
        else: ph[-1].append(x)
    out=np.zeros(int((total*E+2)*SR))
    for p in ph:
        try: a,t0=sing_phrase(p,sp)
        except Exception as e: print('FAIL',sp,''.join(x[2] for x in p)); raise
        i=int(t0*SR)
        if i<0: a=a[-i:]; i=0
        out[i:i+len(a)]+=a[:len(out)-i]
    return out
vz=sing(zun,3003,END); vt=sing(tsu,3008,END)
hoi=talk(81,'ほいっ！',1.0)
# ---- backing ----
N=int(D*SR)+SR; bk=np.zeros(N); rng=np.random.default_rng(5)
Tm=lambda d: np.arange(int(d*SR))/SR; hz=lambda m: 440*2**((m-69)/12)
def put(buf,t,x,g):
    i=int(t*SR); 
    if i>=len(buf): return
    buf[i:i+len(x)]+=g*x[:len(buf)-i]
def tone(m,d,kind):
    t=Tm(d); f=hz(m)
    if kind=='bass': x=np.sign(np.sin(2*np.pi*f*t))*0.5+np.sin(2*np.pi*f*t); e=np.exp(-t/0.18)
    elif kind=='stab': x=sum(np.sin(2*np.pi*f*h*t)/h for h in (1,2,3,4)); e=np.exp(-t/0.07)
    else: x=np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*3.01*t); e=np.exp(-t/0.25)
    return x*e*np.minimum(1,t/0.004)
def kick(): t=Tm(0.25); return np.sin(2*np.pi*np.cumsum(50+120*np.exp(-t/0.03))/SR)*np.exp(-t/0.1)
def snare(): t=Tm(0.18); return (rng.normal(0,1,len(t))*0.6+np.sin(2*np.pi*190*t)*0.5)*np.exp(-t/0.05)
def clap(): t=Tm(0.2); return rng.normal(0,1,len(t))*(np.exp(-t/0.02)+0.5*np.exp(-np.maximum(0,t-0.012)/0.03))
def hat(): t=Tm(0.05); return np.convolve(rng.normal(0,1,len(t)),[1,-1],'same')*np.exp(-t/0.012)
def wood(): t=Tm(0.12); return np.sin(2*np.pi*1150*t)*np.exp(-t/0.025)
CH={'C':[48,60,64,67],'G':[43,59,62,67],'Am':[45,60,64,69],'F':[41,60,65,69],'Dm':[50,62,65,69]}
prog=[]
prog+=['C','C','F','G']   # intro (2 bars)
for vi in range(len(V)): prog+=['C','C','Am','Am','F','G'] if vi%2==0 else ['F','F','C','Am','Dm','G']
prog+=['C','C','Am','Am','F','G']  # papa
b0,b1=EV['break']; fk0=int(round(b1/E))
for j in range(END):
    t=j*E
    if b0-1e-6<=t<b1: continue
    if j>=fk0: c=CH[['F','F','G','G','C','C','C','C'][min(7,(j-fk0)//2)]]
    else:
        hb=j//4; c=CH[prog[min(hb,len(prog)-1)]]
    if j%4==0: put(bk,t,kick(),0.55); put(bk,t,tone(c[0],0.35,'bass'),0.22)
    if j%4==2: put(bk,t,tone(c[0]+12 if j%8==2 else c[0]+7,0.3,'bass'),0.18)
    if j%8==4: put(bk,t,snare(),0.22); put(bk,t,clap(),0.12)
    if j%2==1:
        for m in c[1:]: put(bk,t,tone(m,0.15,'stab'),0.05)
    put(bk,t,hat(),0.05 if j%2 else 0.03)
for (s,n,ly,m) in zun+tsu:
    if s*E<b0 or s*E>=b1: pass
for h in EV['hoi']: put(bk,h,wood(),0.3)
# record scratch / stop at break
t=Tm(0.35); put(bk,b0,np.sin(2*np.pi*np.cumsum(700-1500*t)/SR)*np.exp(-t/0.15)*0.5,0.35)
put(bk,END*E,tone(36,1.0,'bass'),0.3); put(bk,END*E,kick(),0.6); put(bk,END*E,snare(),0.3)
mix=bk.copy()
put(mix,0,vz,1.0); put(mix,0,vt,0.95)
for h in EV['hoi']: put(mix,h-0.05,hoi,0.55)
put(mix,T1,t1,1.0); put(mix,T2,t2,1.0)
mix=mix[:int(D*SR)]; mix/=np.max(np.abs(mix))*1.05
o=wave.open('audio/song.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
json.dump(EV,open('audio/score.json','w'),ensure_ascii=False,indent=1)
print('dur',round(D,2),'break',EV['break'])
