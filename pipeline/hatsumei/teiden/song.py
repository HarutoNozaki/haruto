# ラジオの歌（VOICEVOX の歌声合成）→ out/song_a.wav（サビの前まで）, out/song_b.wav（サビ）。VOICEVOX 起動中に
import json,urllib.request,os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)));H='http://127.0.0.1:50021'
def post(p,b): return urllib.request.urlopen(urllib.request.Request(H+p,data=json.dumps(b).encode(),headers={'Content-Type':'application/json'},method='POST')).read()
E=60/168/2;F=24000/256
A=[('キ',64,1),('ミ',67,1),('ニ',69,2),('ツ',69,1),('タ',71,1),('エ',72,1),('タ',71,1),('イ',69,2),(None,0,1),('コ',67,1),('ト',69,1),('ガ',71,5)]
B=[('デ',76,2),('ン',74,1),('キ',72,2),(None,0,1),('ツ',72,1),('ケ',74,1),(None,0,1),('パ',76,1),('ナ',74,2),('シ',72,6)]
for n,ns in(('a',A),('b',B)):
    out=[{'key':None,'frame_length':12,'lyric':''}];k=0
    for l,m,d in ns: out.append({'key':m if l else None,'frame_length':round((k+d)*E*F)-round(k*E*F),'lyric':l or ''});k+=d
    out.append({'key':None,'frame_length':20,'lyric':''})
    q=json.loads(post('/sing_frame_audio_query?speaker=6000',{'notes':out}));open(f'out/song_{n}.wav','wb').write(post('/frame_synthesis?speaker=3014',q));print(n,k*E)

# 腕がつかれて、だんだん おそく・低くなるラジオ（song_c）。ラジオらしい、うすい音にする
import wave,numpy as np
def rd(f): w=wave.open(f);return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.,w.getframerate()
def bp(x,sr,a=380,b=4600):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/sr);X*=1/(1+(a/np.maximum(f,1))**4)/(1+(f/b)**6);return np.fft.irfft(X,len(x))
def wr(f,x):
    x=np.interp(np.arange(int(len(x)*48000/sr))*sr/48000,np.arange(len(x)),x);x=np.tanh(2.2*x/np.abs(x).max())*.6;w=wave.open(f,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes((x*32767).astype(np.int16).tobytes());print(f,len(x)/48000)
def trim(x): i=np.where(np.abs(x)>.02)[0];return x[max(0,i[0]-200):i[-1]+600]
for n in'ab':
    x,sr=rd(f'out/song_{n}.wav');x=trim(x)
    if n=='a':
        p=np.cumsum(np.interp(np.arange(int(len(x)*1.5)),[0,len(x)*.45,len(x)*1.1],[1,1,.32]));p=p[p<len(x)-1];c=np.interp(p,np.arange(len(x)),x);c*=np.interp(np.arange(len(c)),[0,len(c)*.7,len(c)],[1,.8,0]);wr('out/song_c.wav',bp(c,sr))
    wr(f'out/song_{n}.wav',bp(x,sr))
# 大ぜいの声
U=lambda v,t,sp,it,pi:(lambda q:urllib.request.urlopen(urllib.request.Request(H+f'/synthesis?speaker={v}',data=json.dumps({**q,'speedScale':sp,'intonationScale':it,'pitchScale':pi,'outputSamplingRate':48000,'outputStereo':False}).encode(),headers={'Content-Type':'application/json'},method='POST')).read())(json.loads(urllib.request.urlopen(urllib.request.Request(H+f'/audio_query?speaker={v}&text='+urllib.parse.quote(t),data=b'',method='POST')).read()))
import io,urllib.parse
def crowd(name,t,sp,seed=1):
    rg=np.random.default_rng(seed);o=np.zeros(48000*4)
    for i,v in enumerate((8,11,27,53,14,2,13,42,52,46,10,20)):
        w=wave.open(io.BytesIO(U(v,t,sp*rg.uniform(.92,1.08),rg.uniform(1.1,1.5),rg.uniform(-.05,.05))));x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;k=int(rg.uniform(0,.16)*48000);x=x/np.sqrt((x**2).mean())*.1*rg.uniform(.6,1);o[k:k+len(x)]+=x[:len(o)-k]
    i=np.where(np.abs(o)>.01)[0];o=o[:i[-1]+800];o=o/np.abs(o).max()*.8;w=wave.open(f'out/cr_{name}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(48000);w.writeframes((o*32767).astype(np.int16).tobytes());print(name,len(o)/48000)
crowd('oo','おおー！',.95);crowd('aa','あーあ',.9,2);crowd('wara','あははははは！',1.1,3);crowd('ojama','おじゃま、してまーす！',1.1,4)
