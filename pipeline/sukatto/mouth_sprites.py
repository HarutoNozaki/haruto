# いらすとやの口を切り出して口パク用の部品にする（img/mouth_open.png=me_gutsの口, img/mouth_close.png=me_smileの口）
from PIL import Image
def cut(src,box,out):
  im=Image.open(f'img/{src}.png').convert('RGBA').crop(box); px=im.load()
  for y in range(im.size[1]):
    for x in range(im.size[0]):
      r,g,b,a=px[x,y]; red=r-g  # 肌は r-g≈50, 口は r-g≈150
      px[x,y]=(r,g,b,int(a*max(0,min(1,(red-80)/50))))
  bb=im.getbbox(); im.crop(bb).save(f'img/{out}.png'); print(out,im.crop(bb).size)
cut('me_guts',(290,320,430,425),'mouth_open')
cut('me_smile',(245,395,330,445),'mouth_close')
