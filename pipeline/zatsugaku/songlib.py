# 雑学ソング用: スタイル（テンポ・リズム・伴奏）を変えて、VOICEVOX の歌で作る。
# usage: python3 songlib.py <dir>  (dir/spec.json を読み、dir/audio/song.wav と score.json を書く)
import json, wave, io, sys, os, urllib.request, urllib.parse, numpy as np
H='http://127.0.0.1:50021'; SR=48000; FPS=24000/256
def post(p,b=None,raw=False):
    r=urllib.request.Request(H+p,data=json.dumps(b).encode() if b is not None else b'',headers={'Content-Type':'application/json'},method='POST'); d=urllib.request.urlopen(r).read(); return d if raw else json.loads(d)
def up(x,sr): return np.interp(np.arange(int(len(x)*SR/sr))*sr/SR,np.arange(len(x)),x)
def rd(b): w=wave.open(io.BytesIO(b)); return up(np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768,w.getframerate())
SING={'ずんだもん':3003,'めたん':3002,'つむぎ':3008,'龍星':3013,'じい':3042,'はう':3010,'虎太郎':3012,'ひまり':3014}
TALK={'ずんだもん':3,'めたん':2,'つむぎ':8,'龍星':13,'じい':42,'はう':10,'虎太郎':12,'ひまり':14}
STYLES={
 # bpm, swing(0-0.3), drum kit, chord loop per bar, scale (midi), key shift
 'pop4':   {'bpm':168,'swing':0.0,'kit':'four','chords':['C','G','Am','F'],'scale':[60,62,64,67,69,72,74,76,79],'key':2},
 'ondo':   {'bpm':118,'swing':0.22,'kit':'ondo','chords':['C','C','F','C','Am','G','C','C'],'scale':[57,60,62,64,67,69,72,74,76],'key':0},
 'march':  {'bpm':132,'swing':0.0,'kit':'march','chords':['C','F','G','C'],'scale':[60,62,64,65,67,69,71,72,74],'key':-1},
 'shuffle':{'bpm':104,'swing':0.3,'kit':'shuffle','chords':['C','Am','Dm','G'],'scale':[60,62,64,67,69,72,74,76,79],'key':1},
 'rap':    {'bpm':92,'swing':0.12,'kit':'boom','chords':['Am','Am','F','G'],'scale':[57,60,62,64,67,69,72,74,76],'key':0},
}
CH={'C':[48,60,64,67],'G':[43,59,62,67],'Am':[45,60,64,69],'F':[41,60,65,69],'Dm':[50,62,65,69],'Em':[52,59,64,67]}
CONTOUR={'q':[4,4,5,4,3,3,4,5,6,5,4,3,2,3,4,4],'a':[6,6,5,6,7,6,5,4,4,3,2,3,2,1,0,0],'hi':[6,6,7,6,8,7,6,5,6,6,5,4,5,6,7,7],'lo':[2,2,3,2,1,1,2,3,4,3,2,1,0,1,2,2],'ondo':[4,5,4,3,2,3,4,4,5,6,5,4,3,2,1,0]}
SMALL=set('ャュョァィゥェォ')
def parse(k):
    out=[]
    for ch in k:
        if ch=='ー' and out: out[-1][1]+=1
        elif ch in SMALL and out: out[-1][0]+=ch
        elif ch=='ッ': out.append(['',1])
        elif ch in ' 、': continue
        else: out.append([ch,1])
    return out
def main(d):
    sp=json.load(open(f'{d}/spec.json')); st=STYLES[sp['style']]; bpm=sp.get('bpm',st['bpm']); E=60/bpm/2; sw=st['swing']
    key=st['key']; SC=[m+key for m in st['scale']]
    tt=lambda s: (s//2)*2*E+((s%2)*E*(1+sw))  # swung eighth position (s=eighth index)
    ev={'title':sp['title'],'hook':sp['hook'],'lines':[],'cards':[],'calls':[],'style':sp['style'],'bpm':bpm}
    notes={}; k=0; talks=[]
    for ln in sp['lines']:
        if ln.get('talk'):
            # music keeps going; talk over 2 bars
            talks.append((tt(k),ln['who'],ln['talk'])); ev['lines'].append({'who':ln['who'],'disp':ln['disp'],'t':tt(k),'mt':[],'talk':True,'bars':ln.get('bars',2)}); k+=8*ln.get('bars',2); continue
        mm=parse(ln['kana']); con=CONTOUR[ln.get('mel','q')]; s0=k+ln.get('pickup',0); pos=s0; mt=[]
        for i,(ly,n) in enumerate(mm):
            deg=con[i%len(con)] if i<len(mm)-1 else ln.get('end',con[-1]); m=SC[min(len(SC)-1,deg)]
            if ly=='': pos+=n; continue
            for who in ln['who'].split('+'): notes.setdefault(who,[]).append((pos,n,ly,m))
            mt.append(tt(pos)); pos+=n
        ev['lines'].append({'who':ln['who'],'disp':ln['disp'],'t':tt(s0),'mt':mt,'end':tt(pos)})
        if ln.get('call'): ev['calls'].append({'t':tt(k+8*ln.get('bars',2)-2),'text':ln['call']})
        if ln.get('card'): ev['cards'].append({'t':tt(pos-1),'top':ln['card'][0],'big':ln['card'][1],'until':None})
        k+=8*ln.get('bars',2)
    END=k+4; D=tt(END)+1.0; ev['duration']=D
    for i,c in enumerate(ev['cards']): c['until']=ev['cards'][i+1]['t'] if i+1<len(ev['cards']) else D
    def sing_phrase(ns,spk):
        s0=ns[0][0]; L=4; base=tt(s0-L) if s0>=L else -L*E
        T=lambda s: tt(s) if s>=0 else s*E
        fr=lambda a,b: round((T(b)-base)*FPS)-round((T(a)-base)*FPS)
        nl=[{'key':None,'frame_length':fr(s0-L,s0),'lyric':''}]; p=s0
        for (s,n,ly,m) in ns:
            if s>p: nl.append({'key':None,'frame_length':fr(p,s),'lyric':''})
            nl.append({'key':m,'frame_length':max(2,fr(s,s+n)),'lyric':ly}); p=s+n
        nl.append({'key':None,'frame_length':30,'lyric':''})
        q=post('/sing_frame_audio_query?speaker=6000',{'notes':nl}); q['volumeScale']=1.0
        return rd(post('/frame_synthesis?speaker=%d'%spk,q,raw=True)), base
    N=int(D*SR)+SR; voc=np.zeros(N)
    def put(buf,t,x,g):
        i=int(t*SR)
        if i<0: x=x[-i:]; i=0
        if i>=len(buf): return
        buf[i:i+len(x)]+=g*x[:len(buf)-i]
    for who,ns in notes.items():
        ns=sorted(ns); ph=[[ns[0]]]
        for x in ns[1:]:
            if x[0]-(ph[-1][-1][0]+ph[-1][-1][1])>=2: ph.append([x])
            else: ph[-1].append(x)
        for p in ph: a,t0=sing_phrase(p,SING[who]); put(voc,t0,a,0.9 if '+' in who else 1.0)
    for (t,who,txt) in talks:
        q=post('/audio_query?speaker=%d&text=%s'%(TALK[who],urllib.parse.quote(txt))); q['speedScale']=1.2
        put(voc,t,rd(post('/synthesis?speaker=%d'%TALK[who],q,raw=True)),1.0)
    call=None
    if ev['calls']:
        q=post('/audio_query?speaker=%d&text=%s'%(TALK[sp.get('caller','龍星')],urllib.parse.quote(ev['calls'][0]['text']))); call=rd(post('/synthesis?speaker=%d'%TALK[sp.get('caller','龍星')],q,raw=True))
    # ---- backing ----
    rng=np.random.default_rng(7); bk=np.zeros(N)
    Tm=lambda dd: np.arange(int(dd*SR))/SR; hz=lambda m: 440*2**((m-69)/12)
    def tone(m,dd,kind):
        t=Tm(dd); f=hz(m)
        if kind=='bass': x=np.sign(np.sin(2*np.pi*f*t))*0.4+np.sin(2*np.pi*f*t); e=np.exp(-t/0.2)
        elif kind=='saw': x=sum(np.sin(2*np.pi*f*h*t)/h for h in range(1,7)); e=np.exp(-t/0.09)
        elif kind=='shami': x=sum(np.sin(2*np.pi*f*h*t)*(0.8**h) for h in range(1,9)); e=np.exp(-t/0.12)
        elif kind=='brass': x=sum(np.sin(2*np.pi*f*h*t)/h**0.7 for h in range(1,6)); e=np.minimum(1,t/0.03)*np.exp(-t/0.35)
        else: x=np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*3.01*t); e=np.exp(-t/0.25)
        return x*e*np.minimum(1,t/0.004)
    def kick(dec=0.1,f0=50): t=Tm(0.3); return np.sin(2*np.pi*np.cumsum(f0+120*np.exp(-t/0.03))/SR)*np.exp(-t/dec)
    def snare(): t=Tm(0.18); return (rng.normal(0,1,len(t))*0.6+np.sin(2*np.pi*190*t)*0.5)*np.exp(-t/0.05)
    def clap(): t=Tm(0.2); return rng.normal(0,1,len(t))*(np.exp(-t/0.02)+0.5*np.exp(-np.maximum(0,t-0.012)/0.03))
    def hat(o=False): t=Tm(0.2 if o else 0.05); return np.convolve(rng.normal(0,1,len(t)),[1,-1],'same')*np.exp(-t/(0.06 if o else 0.012))
    def taiko(): t=Tm(0.5); return np.sin(2*np.pi*np.cumsum(90+60*np.exp(-t/0.05))/SR)*np.exp(-t/0.18)+rng.normal(0,1,len(t))*np.exp(-t/0.01)*0.3
    def kane(): t=Tm(0.4); return (np.sin(2*np.pi*1800*t)+0.6*np.sin(2*np.pi*2730*t))*np.exp(-t/0.12)
    def wood(): t=Tm(0.12); return np.sin(2*np.pi*1150*t)*np.exp(-t/0.025)
    kit=st['kit']; chords=st['chords']
    for j in range(END):
        t=tt(j); c=[m+key for m in CH[chords[(j//8)%len(chords)]]]; b=j%8
        if kit=='four':
            if b%2==0: put(bk,t,kick(),0.6)
            if b%2==1: put(bk,t,hat(True),0.06)
            if b in (2,6): put(bk,t,clap(),0.18)
            if b%2==0: put(bk,t,tone(c[0],0.2,'bass'),0.2)
            else: put(bk,t,tone(c[0]+12,0.15,'bass'),0.14)
            if b in (1,3,4,6): 
                for m in c[1:]: put(bk,t,tone(m+12,0.12,'saw'),0.03)
        elif kit=='ondo':
            if b in (0,4): put(bk,t,taiko(),0.5)
            if b in (3,7): put(bk,t,taiko(),0.25)
            if b in (2,6): put(bk,t,kane(),0.08)
            put(bk,t,wood(),0.06 if b%2 else 0.03)
            if b in (0,2,4,6): put(bk,t,tone(c[0],0.3,'bass'),0.15)
            if b%2==1:
                for m in c[1:3]: put(bk,t,tone(m+12,0.18,'shami'),0.05)
        elif kit=='march':
            if b in (0,4): put(bk,t,kick(),0.5)
            if b in (2,6): put(bk,t,snare(),0.25)
            if b%2==1: put(bk,t,snare(),0.08)
            if b in (0,4): put(bk,t,tone(c[0],0.3,'bass'),0.2)
            if b in (2,6):
                for m in c[1:]: put(bk,t,tone(m,0.3,'brass'),0.05)
        elif kit=='shuffle':
            if b in (0,5): put(bk,t,kick(),0.5)
            if b in (2,6): put(bk,t,snare(),0.22)
            put(bk,t,hat(),0.05)
            if b%2==0: put(bk,t,tone(c[(b//2)%3],0.25,'bass'),0.18)
            if b in (3,7):
                for m in c[1:]: put(bk,t,tone(m+12,0.2,'bell'),0.04)
        elif kit=='boom':
            if b in (0,3,5): put(bk,t,kick(0.15,40),0.6)
            if b in (2,6): put(bk,t,snare(),0.3)
            put(bk,t,hat(),0.05)
            if b==0: put(bk,t,tone(c[0],0.6,'bass'),0.2)
            if b==0:
                for m in c[1:]: put(bk,t,tone(m+12,0.9,'bell'),0.04)
    if call is not None:
        for cc in ev['calls']: put(voc,cc['t'],call,0.6); put(bk,cc['t'],wood(),0.2)
    put(bk,tt(END),kick(),0.6); put(bk,tt(END),tone(36+key,1.0,'bass'),0.3)
    mix=bk+voc; mix=mix[:int(D*SR)]; mix/=np.max(np.abs(mix))*1.05
    os.makedirs(f'{d}/audio',exist_ok=True)
    o=wave.open(f'{d}/audio/song.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix*32767).astype(np.int16).tobytes()); o.close()
    json.dump(ev,open(f'{d}/audio/score.json','w'),ensure_ascii=False,indent=1); print('dur',round(D,1))
if __name__=='__main__': main(sys.argv[1])
