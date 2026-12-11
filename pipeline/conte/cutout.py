# 白背景を透過＋同じキャラの差分を基本絵の位置・大きさに合わせる
import glob,os,numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage
def cut(p):
  im=Image.open(p).convert('RGB'); a=np.asarray(im).astype(int)
  white=(a.min(axis=2)>235)
  lab,n=ndimage.label(white); edge=set(np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])))-{0}
  bg=np.isin(lab,list(edge)); bg=ndimage.binary_erosion(~bg,iterations=1); alpha=(bg*255).astype(np.uint8)
  alpha=np.asarray(Image.fromarray(alpha).filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(.8)))
  out=np.dstack([a.astype(np.uint8),alpha]); return Image.fromarray(out,'RGBA')
def bbox(im): return im.getchannel('A').point(lambda v:255 if v>128 else 0).getbbox()
for ch in['shinjin','kacho','senpai']:
  base=cut(f'chara/{ch}_base.png'); base.save(f'cut/{ch}_n_c.png')
  for p in sorted(glob.glob(f'chara/{ch}_*_*.png'),key=lambda x:x.endswith('_o.png')):
    nm=os.path.basename(p)[:-4]; im=cut(p); b=bbox(im)
    if nm.endswith('_c'): im.save(f'cut/{nm}.png'); continue
    ref=Image.open(f'cut/{nm[:-2]}_c.png'); bb=bbox(ref)
    # 高さと下端（足）・中心を基本絵に合わせる
    s=(bb[3]-bb[1])/(b[3]-b[1]); im2=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS); b2=bbox(im2)
    canvas=Image.new('RGBA',base.size,(0,0,0,0)); dx=round((bb[0]+bb[2])/2-(b2[0]+b2[2])/2); dy=bb[3]-b2[3]
    canvas.alpha_composite(im2,(max(0,dx),max(0,dy)) if dx>=0 and dy>=0 else (0,0)) if dx>=0 and dy>=0 else canvas.paste(im2,(dx,dy),im2)
    canvas.save(f'cut/{nm}.png'); print(nm,round(s,3),dx,dy)
