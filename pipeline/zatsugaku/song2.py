# 音ハメ版 雑学ソング: 16分音符グリッドで作曲 → 伴奏は MIDI(FluidR3_GM) → 歌は VOICEVOX。usage: python3 song2.py z03
import json, wave, io, sys, os, subprocess, urllib.request, urllib.parse, numpy as np, mido
H='http://127.0.0.1:50021'; SR=48000; FPS=24000/256
D=sys.argv[1]; BPM=132; S16=60/BPM/4; BAR=16
def post(p,b=None,raw=False):
    r=urllib.request.Request(H+p,data=json.dumps(b).encode() if b is not None else b'',headers={'Content-Type':'application/json'},method='POST'); d=urllib.request.urlopen(r).read(); return d if raw else json.loads(d)
def up(x,sr): return np.interp(np.arange(int(len(x)*SR/sr))*sr/SR,np.arange(len(x)),x)
def rd(b): w=wave.open(io.BytesIO(b)); return up(np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768,w.getframerate())
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def nn(s): return 12*(int(s[-1])+1)+NN[s[0]]+(1 if '#' in s else 0)
# phrase = list of (lyric or '', step_in_bar, len16, note)
def ph(bar, ly, steps, lens, notes):
    out=[]; 
    for l,s,n,p in zip(ly,steps,lens,notes):
        if l: out.append((bar*BAR+s,n,l,nn(p)))
    return out
VERSES=[ # Q1, Q2, answer(break), tail, card
 dict(q1='タコノシンゾウ',q2='イクツアルデショ',ans=[('ミ',8,3),('',11,1),('ツ',12,4)],tail='チハアオイノ',
      d1='タコの しんぞう',d2='いくつ あるでしょ？',da='みっつ！',dt='血は 青いの〜',card=['タコの心臓','3つ','血は 青い！']),
 dict(q1='キリンノクビノ',q2='ホネハナンボン',ans=[('ナ',8,2),('ナ',10,2),('ホ',12,2),('ン',14,2)],tail='ヒトトオナジ',
      d1='キリンの くびの',d2='ほねは なんぼん？',da='ななほん！',dt='ひとと 同じ〜',card=['キリンの首の骨','7本','人間と同じ！']),
 dict(q1='コアラノユビニ',q2='アルノハナアニ',ans=[('シ',8,2),('モ',10,2),('ン',12,4)],tail='ヒトニソックリ',
      d1='コアラの ゆびに',d2='あるのは なあに？',da='しもん！',dt='ひとに そっくり〜',card=['コアラの指','指紋がある','人間そっくり！']),
 dict(q1='ラッコノワキノ',q2='シタニハナアニ',ans=[('ポ',8,2),('ケ',10,2),('',12,1),('ト',13,3)],tail='オキニイリノイシ',
      d1='ラッコの わきの',d2='したには なあに？',da='ポケット！',dt='お気に入りの 石〜',card=['ラッコのわきの下','ポケット','お気に入りの石を入れる！']),
]
SMALL=set('ャュョァィゥェォ')
def morae(s):
    o=[]
    for ch in s:
        if ch in SMALL and o: o[-1]+=ch
        else: o.append(ch)
    return o
Q1S=[0,2,3,6,8,10,12]; Q1L=[2,1,3,2,2,2,4]; Q1N=['E4','E4','G4','A4','G4','E4','D4']
Q2S=[0,2,4,6,8,10,12,14]; Q2L=[2,2,2,2,2,2,2,2]; Q2N=['C4','D4','E4','G4','A4','G4','E4','D4']
voc={'め':[],'ず':[]}; EV={'bpm':BPM,'s16':S16,'lines':[],'cards':[],'hits':[],'chorus':[],'breaks':[],'drops':[]}
def addline(who,bar,mm,steps,lens,notes,disp,kind='line'):
    mm=[m if m!='ッ' else '' for m in mm]
    for w in who: voc[w]+=ph(bar,mm,steps,lens,notes)
    mt=[(bar*BAR+s)*S16 for m,s in zip(mm,steps) if m]
    EV['lines'].append({'who':'+'.join({'め':'めたん','ず':'ずんだもん'}[w] for w in who),'disp':disp,'t':mt[0],'mt':mt,'end':(bar*BAR+steps[len(mm)-1]+lens[len(mm)-1])*S16,'kind':kind})
def fit(mm,S,L,N):  # trim/extend pattern to mora count
    n=len(mm)
    if n<=len(S): return S[:n],L[:n-1]+[BAR-S[n-1]] if n<len(S) else L,N[:n]
    S2={7:[0,2,4,6,7,8,10],8:[0,2,4,5,6,8,10,12],9:[0,1,2,4,5,6,8,10,12]}[n]; L2=[S2[i+1]-S2[i] for i in range(n-1)]+[16-S2[-1]]
    return S2,L2,(N[:-1]*3)[:n-1]+[N[-1]]
def chorus(bar):
    EV['chorus'].append({'t':bar*BAR*S16,'end':(bar+4)*BAR*S16,'he':[(bar*BAR+s)*S16 for s in (0,4,8)]})
    addline('めず',bar,['ヘ','エ','ヘ','エ','ヘ','エ'],[0,2,4,6,8,11],[2,2,2,2,3,5],['E4','D4','G4','E4','A4','G4'],'へぇ〜 へぇ〜 へぇ〜','chorus')
    addline('めず',bar+1,['シ','ラ','ナ','カ','ッ','タ'],[0,2,4,6,8,9],[2,2,2,2,1,7],['G4','G4','A4','G4','G4','E4'],'しらなかった〜','chorus')
    addline('めず',bar+2,morae('ダレカニイイタク'),[0,2,4,6,8,10,12,14],[2]*8,['C4','C4','D4','E4','G4','E4','D4','C4'],'だれかに 言いたく','chorus')
    addline('めず',bar+3,['ナ','ッ','チャ','ッ','タ'],[0,2,3,5,6],[2,1,2,1,8],['E4','E4','D4','D4','C4'],'なっちゃった〜','chorus')
    EV['hits'].append((bar+3)*BAR*S16+14*S16)
bar=0; plan=[]
for vi,v in enumerate(VERSES):
    q1=morae(v['q1']); s,l,n=fit(q1,Q1S,Q1L,Q1N)
    if v['q1'].startswith('ラッコ'): s,l=[0,2,3,6,8,10,12],[1,1,3,2,2,2,4]
    addline('め',bar,q1,s,l,n,v['d1'])
    q2=morae(v['q2']); s,l,n=fit(q2,Q2S,Q2L,Q2N); addline('め',bar+1,q2,s,l,n,v['d2'])
    # break bar: answer on hits
    am=[a[0] for a in v['ans']]; addline('ず',bar+2,am,[a[1] for a in v['ans']],[a[2] for a in v['ans']],['G4','A4','C5','C5'][:len(am)] if len(am)>3 else ['A4','A4','C5'][:len(am)],v['da'],'answer')
    EV['breaks'].append({'t':(bar+2)*BAR*S16,'end':(bar+3)*BAR*S16})
    for a in v['ans']:
        if a[0]: EV['hits'].append(((bar+2)*BAR+a[1])*S16)
    tm=morae(v['tail']); s,l,n=fit(tm,[0,2,4,6,8,10],[2,2,2,2,2,6],['A4','G4','E4','G4','A4','C5'])
    addline('ず',bar+3,tm,s,l,n,v['dt'])
    EV['drops'].append((bar+3)*BAR*S16)
    EV['cards'].append({'q':bar*BAR*S16,'r':((bar+2)*BAR+v['ans'][0][1])*S16,'top':v['card'][0],'big':v['card'][1],'sub':v['card'][2]})
    plan.append(('verse',bar)); bar+=4
    if vi in (1,3): chorus(bar); plan.append(('chorus',bar)); bar+=4
END=bar; EV['end']=END*BAR*S16; DUR=EV['end']+1.6; EV['duration']=DUR
# ---------------- MIDI backing ----------------
mid=mido.MidiFile(ticks_per_beat=480); TPS=120  # ticks per 16th
tracks={}
def tr(ch,prog):
    t=mido.MidiTrack(); mid.tracks.append(t); 
    if ch!=9: t.append(mido.Message('program_change',channel=ch,program=prog,time=0))
    tracks[ch]=[]; return t
TR={9:tr(9,0),1:tr(1,38),2:tr(2,4),3:tr(3,61),4:tr(4,48),5:tr(5,9)}
def note(ch,step,length,n,vel):
    tracks[ch].append((int(step*TPS),'on',n,vel)); tracks[ch].append((int((step+length)*TPS)-1,'off',n,0))
CH={'F':['F2','A3','C4','F4'],'G':['G2','B3','D4','G4'],'Em':['E2','G3','B3','E4'],'Am':['A2','A3','C4','E4'],'C':['C3','G3','C4','E4']}
VP=['F','G','Em','Am']; CP=['F','G','C','Am']
breaks=set(); 
for kind,b in plan:
    prog=VP if kind=='verse' else CP
    for i in range(4):
        bb=b+i; c=CH[prog[i]]; base=bb*BAR
        isbreak= kind=='verse' and i==2
        if isbreak:
            # 音ハメ: everything stops; hats tick, stabs + kick only on answer syllables
            for s in (0,4): note(9,base+s,1,42,50)
            for s in range(8,16,1):
                pass
            continue
        # drums
        for s in range(16):
            if s in (0,8) or (s==10 and kind=='verse') or (s==14 and i==3): note(9,base+s,1,36,115)
            if s in (4,12): note(9,base+s,1,38,105); note(9,base+s,1,39,60)
            if s%2==0: note(9,base+s,1,42,62 if s%4 else 80)
            elif kind=='chorus': note(9,base+s,1,42,40)
        if i==0 or (kind=='verse' and i==3): note(9,base,4,49,100)  # crash on drop
        # bass groove (syncopated)
        r=nn(c[0]); 
        for s,l,o in ((0,2,0),(3,1,0),(6,2,12),(8,2,0),(11,1,0),(14,2,12)): note(1,base+s,l,r+o,100)
        # EP chords offbeat
        for s in (2,6,10,14): 
            for p in c[1:]: note(2,base+s,1.5,nn(p),62)
        if kind=='chorus':
            for p in c[1:]: note(4,base,16,nn(p)+12,55)
# answer-hit stabs + kicks in breaks, and chorus/answer melody doubled by glockenspiel
for (st,n,ly,m) in sorted(voc['ず']):
    b=st//BAR
    if any(abs(b*BAR*S16-x['t'])<1e-6 for x in EV['breaks']):
        note(9,st,1,36,120); note(9,st,1,49 if n>=3 else 39,90)
        for p in (m-12,m-8,m-5): note(3,st,min(n,2),p,100)
for (st,n,ly,m) in sorted(voc['め']):
    if any(c['t']<=st*S16<c['end'] for c in EV['chorus']): note(5,st,n,m+12,70)
for ch,t in TR.items():
    ev=sorted(tracks[ch],key=lambda e:(e[0],e[1]=='on')); last=0
    for tk,kind,n,vel in ev:
        t.append(mido.Message('note_on' if kind=='on' else 'note_off',channel=ch,note=n,velocity=vel,time=tk-last)); last=tk
mid.tracks.insert(0,mido.MidiTrack([mido.MetaMessage('set_tempo',tempo=mido.bpm2tempo(BPM),time=0)]))
mid.save(f'{D}/audio/back.mid')
subprocess.run(['fluidsynth','-ni','-g','0.8','-r','48000','-F',f'{D}/audio/back.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',f'{D}/audio/back.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
w=wave.open(f'{D}/audio/back.wav'); bk=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).mean(1)/32768
# ---------------- vocals ----------------
def sing_phrase(ns,spk):
    s0=ns[0][0]; L=8; base=(s0-L)*S16
    fr=lambda a,b: round((b*S16-base)*FPS)-round((a*S16-base)*FPS)
    nl=[{'key':None,'frame_length':fr(s0-L,s0),'lyric':''}]; p=s0
    for (s,n,ly,m) in ns:
        if s>p: nl.append({'key':None,'frame_length':fr(p,s),'lyric':''})
        nl.append({'key':m,'frame_length':max(2,fr(s,s+n)),'lyric':ly}); p=s+n
    nl.append({'key':None,'frame_length':30,'lyric':''})
    q=post('/sing_frame_audio_query?speaker=6000',{'notes':nl}); q['volumeScale']=1.0
    return rd(post('/frame_synthesis?speaker=%d'%spk,q,raw=True)),base
N=int(DUR*SR)+SR; vo=np.zeros(N)
def put(buf,t,x,g):
    i=int(t*SR)
    if i<0: x=x[-i:]; i=0
    buf[i:i+len(x)]+=g*x[:len(buf)-i]
for w,spk in (('め',3002),('ず',3003)):
    ns=sorted(voc[w]); grp=[[ns[0]]]
    for x in ns[1:]:
        if x[0]-(grp[-1][-1][0]+grp[-1][-1][1])>=4 or x[0]//BAR!=grp[-1][-1][0]//BAR and x[0]%BAR==0 and x[0]-(grp[-1][-1][0]+grp[-1][-1][1])>=2: grp.append([x])
        else: grp[-1].append(x)
    for g in grp: a,t0=sing_phrase(g,spk); put(vo,t0,a,0.85)
q=post('/audio_query?speaker=12&text='+urllib.parse.quote('ヘイ！')); hey=rd(post('/synthesis?speaker=12',q,raw=True))
for h in EV['hits']:
    if any(c['t']<=h<c['end'] for c in EV['chorus']): put(vo,h,hey,0.6)
q=post('/audio_query?speaker=3&text='+urllib.parse.quote('へぇ〜！')); hee=rd(post('/synthesis?speaker=3',q,raw=True))
put(vo,EV['end']+0.05,hee,1.0)
bkp=np.zeros(N); bkp[:min(N,len(bk))]=bk[:N]
mix=bkp*1.0+vo*1.0; mix=mix[:int(DUR*SR)]; mix/=np.max(np.abs(mix))*1.05
o=wave.open(f'{D}/audio/song.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
EV['title']='どうぶつ へぇ〜ソング'; EV['hook']='タコの心臓って\nいくつか知ってる？'
json.dump(EV,open(f'{D}/audio/score.json','w'),ensure_ascii=False,indent=1); print('dur',round(DUR,1))
