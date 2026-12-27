from PIL import Image,ImageDraw,ImageFont,ImageEnhance
import sys;F=sys.argv[1];O='teiden_t/out/'
def crop(f,cx,y0,w):  # 960×1080 の半分に
    im=Image.open(O+f).convert('RGB');h=w*1080/1060;return ImageEnhance.Color(im.crop((int(cx-w/2),int(y0),int(cx+w/2),int(y0+h))).resize((1060,1080),Image.LANCZOS)).enhance(1.25)
A=crop('s_1.4.jpg',935,90,900);B=crop('s_3.4.jpg',735,215,900)
im=Image.new('RGB',(1920,1080));im.paste(A,(-20,0));m=Image.new('L',(1060,1080),0);ImageDraw.Draw(m).polygon([(130,0),(1060,0),(1060,1080),(50,1080)],fill=255);im.paste(B,(860,0),m)
d=ImageDraw.Draw(im);d.line([(990,-10),(910,1090)],fill='#FFFFFF',width=16)
def tx(s,x,y,fs,col,st=26,o='#1A0E14'):
    f=ImageFont.truetype(F,fs);d.text((x,y),s,font=f,fill=col,anchor='mm',stroke_width=st,stroke_fill=o)
d.rectangle([0,858,1920,1080],fill='#14101E')
tx('1万円',300,135,220,'#FFE24A');tx('1億円',1620,135,220,'#FF8FB8')
tx('30日後、電気が消える',960,968,176,'#FFFFFF',14)
im.save(O+'thumb.jpg',quality=93);im.resize((360,202)).resize((1080,606)).save(O+'thumb_s.jpg')
