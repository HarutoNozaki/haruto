# 6つの見本に名札をつけて1本につなぐ（音は自作のやさしいリズム）
import subprocess,os,glob,numpy as np,wave
from PIL import Image,ImageDraw,ImageFont
H=os.path.dirname(os.path.abspath(__file__));F=H+'/../fonts/ZenMaruGothic-Bold.ttf';W,Hh=1280,720
L=[('s1','断面で見せる','体の中・機械の中'),('s2','ミニチュアの街','模型を写したみたいに'),('s3','ふわふわの毛','ぬいぐるみ風キャラ'),('s4','ねんど','コマ撮り風'),('s5','アニメ調','セル画みたいに'),('s6','物理演算','くずれる・ころがる')]
f1,f2=ImageFont.truetype(F,52),ImageFont.truetype(F,28)
p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{Hh}','-r','24','-i','-','-c:v','libx264','-crf','17','-pix_fmt','yuv420p',H+'/out/v.mp4'],stdin=subprocess.PIPE);n=0;cut=[]
for i,(s,a,b) in enumerate(L):
    cut.append(n/24)
    for g in sorted(glob.glob(f'{H}/out/{s}/*.jpg')):
        k=int(g[-7:-4]);I=Image.open(g).convert('RGB').resize((W,Hh),Image.LANCZOS);o=Image.new('RGBA',(W,Hh),(0,0,0,0));d=ImageDraw.Draw(o);e=1-(1-min(1,k/7))**3;x=44-420*(1-e)
        t=f'{i+1}  {a}';w=max(d.textlength(t,font=f1),d.textlength(b,font=f2)+64);d.rounded_rectangle((x,Hh-158,x+w+56,Hh-36),26,fill=(20,22,34,205));d.text((x+28,Hh-150),t,font=f1,fill=(255,255,255,255));d.text((x+90,Hh-86),b,font=f2,fill=(255,220,120,255))
        I.paste(o,(0,0),o);p.stdin.write(I.tobytes());n+=1
p.stdin.close();p.wait()
sr=44100;T=n/24;y=np.zeros(int(sr*(T+.1)));t0=np.arange(int(sr*.5))/sr
def put(t,s):
    a=int(t*sr);s=s[:max(0,len(y)-a)];y[a:a+len(s)]+=s
note=lambda f,d=7:(np.sin(2*np.pi*f*t0)+.35*np.sin(4*np.pi*f*t0)*np.exp(-t0*9))*np.exp(-t0*d)
st=cut[1]/8;ch=[(262,330,392),(220,262,330),(175,220,262),(196,247,294),(262,330,392),(196,262,330)]
for i,c in enumerate(cut):
    for q in range(8): put(c+q*st,.16*note(ch[i][[0,1,2,1,2,1,0,2][q]]*2));
    for q in(0,3,4,6): put(c+q*st,.22*np.sin(2*np.pi*(60*t0-18*np.exp(-t0*30)))*np.exp(-t0*14))
    for q in(2,6): put(c+q*st,.05*np.random.default_rng(q).normal(size=len(t0))*np.exp(-t0*40))
    put(c,.12*note(ch[i][0]/2,3))
y*=np.minimum(1,(T-np.arange(len(y))/sr)/.4).clip(0);y=np.tanh(y*1.3)*.7
w=wave.open(H+'/out/a.wav','w');w.setparams((1,2,sr,0,'NONE',''));w.writeframes((y*32767).astype('<i2').tobytes());w.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',H+'/out/v.mp4','-i',H+'/out/a.wav','-c:v','copy','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',H+'/out/blender_styles.mp4']);print(n,T,cut)
