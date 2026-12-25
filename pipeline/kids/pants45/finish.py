# 歌の仕上げ: python3 finish.py <AIの歌.wav> → song.wav。止まる所（FREEZE）で音をピタッと止める・場所ごとの音量をそろえる・時計のチクタク・ループのつなぎ目
import sys,json,subprocess,tempfile,os,numpy as np,soundfile as sf
from scipy.ndimage import gaussian_filter1d
TMP=os.path.join(tempfile.mkdtemp(),'fin.wav');tl=json.load(open('tl.json'));B=60/tl['bpm'];x,sr=sf.read(sys.argv[1]);N=int(tl['dur']*sr);x=np.pad(x,((0,max(0,N-len(x))),(0,0)))[:N]
t=np.arange(N)/sr;gate=np.ones(N)
for a,z in tl['freeze']:   # 「freeze!」の声は1.7拍だけ残して、すっと消す
    s=(a+1.75)*B;gate*=np.where(t<s,1,np.where(t<z*B-.012,np.exp(-(t-s)/.09)*(t<s+.6),1))
# 場所ごとの音量（2.5秒くらいのゆっくりした変化だけ）をそろえる
H=sr//100;e=((x**2).mean(1)*gate)[:N//H*H].reshape(-1,H).mean(1);ga=gate[:N//H*H].reshape(-1,H).mean(1);p=gaussian_filter1d(e,90,mode='wrap');w=gaussian_filter1d(ga,90,mode='wrap')+1e-3;lv=10*np.log10(p/w+1e-9);tg=np.quantile(lv[ga>.9],.7)
g=np.interp(np.arange(N)/H,np.arange(len(e))+.5,gaussian_filter1d(np.clip((tg-lv)*.75,-4,7),30,mode='wrap'));y=x*(10**(g/20)*gate)[:,None]
f=int(.02*sr);y[:f]*=np.linspace(0,1,f)[:,None]
def tick(f0,l=.09):n=int(l*sr);q=np.arange(n)/sr;return (np.sin(2*np.pi*f0*q)+.4*np.sin(2*np.pi*f0*2.7*q))*np.exp(-q/.014)*np.minimum(q/.001,1)
for a,z in tl['freeze']:
    for b in range(a+2,z):
        k=tick(1500 if b%2 else 1150);i=int(b*B*sr);k=k[:N-i];y[i:i+len(k)]+=(k*.1)[:,None]
sf.write(TMP,y/np.abs(y).max()*.9,sr);m=subprocess.run('ffmpeg -hide_banner -i '+TMP+' -af loudnorm=I=-14:TP=-1.5:LRA=9:print_format=json -f null -',shell=True,capture_output=True,text=True).stderr;j=json.loads(m[m.rindex('{'):])
gain=-14-float(j['input_i']);subprocess.run('ffmpeg -v error -y -i '+TMP+f' -af volume={gain}dB,alimiter=limit=0.84:level=0:attack=3:release=60,aresample=48000 -c:a pcm_s16le song.wav',shell=True,check=True)
r=subprocess.run('ffmpeg -hide_banner -i song.wav -af ebur128=peak=true -f null -',shell=True,capture_output=True,text=True).stderr.split('Summary')[-1];print(' '.join(r.split()))
