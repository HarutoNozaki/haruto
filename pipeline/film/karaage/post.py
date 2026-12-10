# 書き出したコマを1080x1920に拡大して字幕を入れ、音と合わせる
import os,subprocess,glob
from PIL import Image,ImageDraw,ImageFont
D=os.path.dirname(os.path.abspath(__file__)); FPS=24
F=ImageFont.truetype(D+'/../../moshimo/fonts/ZenMaruGothic-Bold.ttf',84); FS=ImageFont.truetype(D+'/../../moshimo/fonts/ZenMaruGothic-Bold.ttf',62); FT=ImageFont.truetype(D+'/../../moshimo/fonts/ZenMaruGothic-Bold.ttf',70)
def bubble(d,x,y,txt,font=FS,fill='#fff',fg='#222'):
  w=d.textlength(txt,font=font); h=font.size
  d.rounded_rectangle([x-w/2-34,y-h/2-22,x+w/2+34,y+h/2+22],radius=40,fill=fill,outline='#222',width=6)
  d.text((x,y),txt,font=font,fill=fg,anchor='mm')
def big(d,x,y,txt,font=F,fill='#fff'):
  d.text((x,y),txt,font=font,fill=fill,anchor='mm',stroke_width=12,stroke_fill='#222')
# (開始コマ,終了コマ,関数)
EV=[(0,60,lambda d:big(d,540,1450,'最後の1個…')),
    (128,166,lambda d:bubble(d,330,640,'どうぞ、どうぞ')),
    (144,166,lambda d:bubble(d,760,800,'いえいえ、どうぞ')),
    (168,186,lambda d:bubble(d,300,700,'どうぞ')),(186,200,lambda d:bubble(d,780,700,'いえいえ')),
    (200,210,lambda d:bubble(d,300,700,'どうぞ')),(210,218,lambda d:bubble(d,780,700,'いえいえ')),
    (218,262,lambda d:big(d,540,1450,'どうぞどうぞどうぞ！',FT)),
    (296,312,lambda d:big(d,540,1450,'…')),
    (356,396,lambda d:big(d,540,1450,'！！？',F,'#ffe14a')),
    (404,457,lambda d:(bubble(d,540,1330,'遠慮のかたまり',FT,'#ffe14a'),big(d,540,1470,'あるある？',FT),big(d,540,1600,'最後の1個 取れる派？',FS)))]
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-i','-','-i',D+'/out/mix.wav','-c:v','libx264','-crf','17','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-shortest',D+'/out/raw.mp4'],stdin=subprocess.PIPE)
fr=sorted(glob.glob(D+'/out/f_*.png'))
for i,p in enumerate(fr):
  im=Image.open(p).convert('RGB').resize((1080,1920),Image.LANCZOS); d=ImageDraw.Draw(im)
  d.rounded_rectangle([210,250,870,370],radius=26,fill='#ffffffee'); d.text((540,310),'からあげ 最後の1個',font=FS,fill='#c0392b',anchor='mm')
  for a,b,fn in EV:
    if a<=i<b: fn(d)
  im.save(ff.stdin,'PNG')
ff.stdin.close(); ff.wait(); print('frames',len(fr))
