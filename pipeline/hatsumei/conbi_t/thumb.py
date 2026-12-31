from PIL import Image,ImageDraw,ImageFont,ImageEnhance
import sys;F=sys.argv[1];O='conbi_t/out/'
im=ImageEnhance.Color(Image.open(O+'s_1.4.jpg').convert('RGB')).enhance(1.22);d=ImageDraw.Draw(im)
def tx(s,x,y,fs,col,st=28,o='#1A0E14'):
    f=ImageFont.truetype(F,fs);d.text((x,y),s,font=f,fill=col,anchor='mm',stroke_width=st,stroke_fill=o)
d.rectangle([0,866,1920,1080],fill='#14101E')
tx('所持金 0円',610,150,210,'#FFE24A')
tx('無人島に、コンビニ',960,972,184,'#FFFFFF',14)
im.save(O+'thumb.jpg',quality=93);im.resize((360,202)).save(O+'thumb_s.jpg')
