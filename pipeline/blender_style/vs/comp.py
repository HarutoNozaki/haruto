# 絵＋字幕＋数字の札＋音 → out/vs.mp4   python3 comp.py [時刻,時刻…]（指定したら確認用の画像だけ）
import json,os,sys,subprocess,math
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
H=os.path.dirname(os.path.abspath(__file__));os.chdir(H);M=json.load(open('out/meta.json'));L=json.load(open('tl.json'))['lines'];t_=lambda i:L[i]['t'];e_=lambda i:t_(i)+L[i]['d'];W,Hh=1280,720;R=M['R'];N=M['N']
FB=H+'/../../fonts/ZenMaruGothic-Bold.ttf';FD=H+'/../../fonts/DelaGothicOne-Regular.ttf';_f={}
def F(p,s):
    s=max(6,int(s));return _f.setdefault((p,s),ImageFont.truetype(p,s))
COL=dict(h='#8CC8FF',w='#FFA9B8',z='#B5EE6E',b='#FFE07A');out=lambda u:1-(1-min(1,max(0,u)))**3
def pop(u): u=min(1,max(0,u));return 1+(.25*math.sin(u*math.pi)*(1-u)) if u>0 else 0
def text(I,x,y,s,f,sz,fill,ed='#2A1B22',ew=.16,anchor='mm',k=1,rot=0):
    f=F(f,sz*k);w=int(sz*k*ew);b=ImageDraw.Draw(I).textbbox((0,0),s,font=f,stroke_width=w);P=Image.new('RGBA',(b[2]-b[0]+8,b[3]-b[1]+8),(0,0,0,0));ImageDraw.Draw(P).text((4-b[0],4-b[1]),s,font=f,fill=fill,stroke_width=w,stroke_fill=ed)
    if rot: P=P.rotate(rot,expand=True,resample=Image.BICUBIC)
    X=x-P.width/2 if anchor[0]=='m' else x if anchor[0]=='l' else x-P.width;I.alpha_composite(P,(max(0,int(X)),max(0,int(y-P.height/2)))) if X>-P.width and 0<=y<Hh+40 else None
def tag(d,I,x,y,s,c,side,k):   # 塔のよこの名札
    f=F(FB,25);w=d.textlength(s,font=f)+30;x0=x-w-16 if side=='l' else x+16;d.rounded_rectangle((x0,y-20,x0+w,y+20),20,fill=(255,253,246,int(240*k)),outline=c,width=4);d.text((x0+15,y),s,font=f,fill=(50,34,42,int(255*k)),anchor='lm')
def mid(p): return sum(q[0] for q in p)/len(p)*W,sum(q[1] for q in p)/len(p)*Hh
def hm(m): return f'{m//60}時間{m%60:02d}分' if m>=60 else f'{m}分'
def comp(f):
    t=f/R;I=Image.open(f'out/f/{f:04d}.jpg').convert('RGB').resize((W,Hh),Image.LANCZOS);I=ImageEnhance.Contrast(ImageEnhance.Color(I).enhance(1.22)).enhance(1.05).convert('RGBA');d=ImageDraw.Draw(I);m=M['M'][f]
    if t<t_(1)-.06: k=pop((t+.10)/.3);text(I,W/2,630,'家にいるだけで いいよな',FD,88,'#FFE34D',k=k)
    elif t<e_(1)+.1: k=pop((t-t_(1)+.02)/.25);text(I,W/2,630 if t>t_(1)+.62 else 600,'仕事だけしてれば いいよね' if t>t_(1)+.62 else 'はあ！？',FD,82 if t>t_(1)+.62 else 130,'#FF8FA3',k=k,rot=0 if t>t_(1)+.62 else 4)
    T0=e_(3)+.08;T1=t_(4)-.12
    if T0<=t<T1:   # 題名
        u=t-T0;a=out(u/.22);I.alpha_composite(Image.new('RGBA',(W,Hh),(30,18,26,int(120*a))));text(I,W/2-620*(1-a)-250,250,'専業主婦',FD,104,'#FF9DB0');text(I,W/2+620*(1-a)+240,250,'会社員の夫',FD,92,'#7FC0FF')
        if u>.16: text(I,W/2-14,380,'VS',FD,120,'#FFE34D',k=pop((u-.16)/.25),rot=6)
        if u>.40: text(I,W/2,510,'本当に大変なのは、どっち？',FD,58,'#FFFFFF',k=pop((u-.40)/.25))
    if t_(4)-.1<=t:   # 何の数字か
        s='子どもが小さい「夫だけが働く」家の1日（週の平均）';f_=F(FB,22);w=d.textlength(s,font=f_);d.rounded_rectangle((18,16,18+w+32,56),20,fill=(30,20,28,190));d.text((34,36),s,font=f_,fill='white',anchor='lm')
        f_=F(FB,15);s='出典：総務省「令和3年 社会生活基本調査」6歳未満の子がいる世帯';d.text((W-16,Hh-14),s,font=f_,fill=(255,255,255,235),anchor='rm',stroke_width=2,stroke_fill=(40,30,36,220))
    PT=[('家事','#F0B21F',[20,224]),('育児','#E8718C',[66,296]),('買い物・介護','#5CA95A',[21,44])]
    n=[x for x,s in M['sh'] if t>=s-1e-6][-1]
    if n=='D' and t>=t_(5)-.05:
        for i,(p,c,v) in enumerate(PT):
            q=m.get('h'+p);
            if q: x,y=mid(q);tag(d,I,x-62,y+[14,0,-26][i],f'{p} {hm(v[0])}',c,'l',1)
        text(I,470,170,'夫の「家のこと」',FB,40,'#CFE8FF');text(I,470,262,'1時間47分',FD,100,'#FFFFFF',ed='#2F6FB5',k=pop((t-t_(5)+.05)/.3))
    if n=='F' and t>=M['WT']+.2:
        done=t>=t_(8)-.05;
        for i,(p,c,v) in enumerate(PT):
            q=m.get('w'+p)
            if q and (len(q)>1 or i==2): x,y=mid(q);tag(d,I,x+72,y+(-4 if i==2 else 0),p+(f' {hm(v[1])}' if done else ''),c,'r',1)
        if done: text(I,265,644,'妻の「家のこと」',FB,42,'#FFD5DD');text(I,790,636,'9時間24分',FD,112,'#FFFFFF',ed='#D9466A',k=pop((t-t_(8)+.05)/.3))
        else:
            c=sum(1 for p in PT for _ in m.get('w'+p[0],[]));text(I,840,150,f'{min(9,c)}時間…',FD,84,'#FFFFFF',ed='#D9466A')
    if n in 'IK':
        if m.get('s'):
            x,y=mid(m['s']);text(I,x+190,y,'仕事',FD,44,'#BFE0FF');text(I,x+190,y+62,'？時間',FD,64,'#FFFFFF',ed='#2F6FB5')
            d.text((x+190,y+112),'※高さはイメージ',font=F(FB,19),fill='white',anchor='mm',stroke_width=3,stroke_fill=(40,30,36,230))
        q=m.get('w家事')
        if q and t<t_(17)-.3: x,y=mid(q);text(I,x-250 if x>330 else 90,150,'9時間24分',FD,46,'#FFFFFF',ed='#D9466A') if False else None
    if t>=t_(17)-.05:
        a=out((t-t_(17)+.05)/.4);I.alpha_composite(Image.new('RGBA',(W,Hh),(30,18,26,int(110*a))));k=pop((t-t_(17)+.05)/.3);text(I,W/2,230,'本当に大変なのは…',FD,62,'#FFFFFF',k=k)
        if t>=t_(17)+1.45: text(I,W/2,350,'どっち？',FD,140,'#FFE34D',k=pop((t-t_(17)-1.45)/.3),rot=3)
        if t>=e_(17)+.1: text(I,W/2,480,'あなたの家は、どっちが高い？',FB,44,'#FFFFFF',k=pop((t-e_(17)-.1)/.3))
    for i,l in enumerate(L):   # せりふの字幕
        if i in(0,1,5,8) or not(l['t']-.02<=t<(min(l['t']+l['d']+.25,L[i+1]['t']-.02) if i+1<len(L) else 99)) or i==17: continue
        ps=l['text'].split('/');s=l['text'].replace('/','')
        if len(s)>18: j=1 if t>l['t']+l['d']*len(ps[0])/len(s) else 0;s=ps[j] if len(ps)>1 else s
        text(I,W/2,Hh-62,s,FB,50,COL[l['who']],ew=.18)
    return I.convert('RGB')
if __name__=='__main__':
    if len(sys.argv)>1:
        for x in sys.argv[1].split(','): f=min(range(N),key=lambda q:abs(q-float(x)*R)+(0 if os.path.exists(f'out/f/{q:04d}.jpg') else 1e3));comp(f).save(f'out/c{f:04d}.jpg')
        sys.exit()
    p=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{Hh}','-r',str(R),'-i','-','-i','out/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-r','24','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart','out/vs.mp4'],stdin=subprocess.PIPE)
    for f in range(N): p.stdin.write(comp(f).tobytes())
    p.stdin.close();p.wait();print('OK',N/R)
