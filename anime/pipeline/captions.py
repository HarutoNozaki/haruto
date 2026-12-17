# Vertical (tategaki) monologue captions with per-character fade-in, rendered as RGBA overlay clips.
import numpy as np, subprocess, os
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W,H,FPS=1920,1080,24
font=ImageFont.truetype("font.ttf",58)
PUNCT="、。"
def layer(text,x,y,size=58,step=1.22):
    """Return list of (char_img RGBA full-frame) for each char, vertical layout from (x,y) top."""
    out=[]; cy=y
    for ch in text:
        im=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(im)
        bb=font.getbbox(ch); cw=bb[2]-bb[0]
        if ch in PUNCT:  # vertical punctuation sits top-right of its cell
            # vertical punctuation: ink in the upper-right of its own (shortened) cell
            d.text((x+size*0.62-bb[0], cy+size*0.02-bb[1]), ch, font=font, fill=(255,255,255,255))
            cy+=size*0.8
        else:
            d.text((x+(size-cw)/2-bb[0], cy-bb[1]+(size-(bb[3]-bb[1]))/2), ch, font=font, fill=(255,255,255,255))
            cy+=size*step
        out.append(np.asarray(im,dtype=np.float32)/255.0)
    return out
def glowify(rgba):
    a=Image.fromarray((rgba[...,3]*255).astype(np.uint8))
    g=np.asarray(a.filter(ImageFilter.GaussianBlur(10)),dtype=np.float32)/255.0
    return g
def render(name,cols,dur,per=0.11,fade=0.55,out_fade=0.7):
    chars=[c for (text,x,y) in cols for c in layer(text,x,y)]; n=int(dur*FPS)
    glows=[glowify(c) for c in chars]
    os.makedirs(f"cap/{name}",exist_ok=True)
    for f in range(n):
        t=f/FPS; A=np.zeros((H,W),np.float32); G=np.zeros((H,W),np.float32)
        tail=min(1,max(0,(dur-t)/out_fade))
        for i,(c,g) in enumerate(zip(chars,glows)):
            k=min(1,max(0,(t-i*per)/fade)); k=k*k*(3-2*k)*tail
            if k<=0: continue
            A=np.maximum(A,c[...,3]*k); G=np.maximum(G,g*k)
        # compose: cyan-ish glow under white text
        glow_a=np.clip(G*0.85,0,1); col=np.zeros((H,W,4),np.float32)
        a=A+glow_a*(1-A)
        for ch,(tc,gc) in enumerate([(1.0,0.55),(1.0,0.9),(1.0,1.0)]):
            col[...,ch]=np.where(a>0,(tc*A+gc*glow_a*(1-A))/np.maximum(a,1e-6),0)
        col[...,3]=a
        Image.fromarray((col*255).astype(np.uint8),"RGBA").save(f"cap/{name}/{f:04d}.png")
    subprocess.run(["ffmpeg","-y","-loglevel","error","-framerate",str(FPS),"-i",f"cap/{name}/%04d.png","-c:v","png","-pix_fmt","rgba",f"cap/{name}.mov"],check=True)
# shot3: girl is right of center -> text in the left sky; shot5: face fills left -> text in right sky
render("l1",[("この街では、星が降る。",300,190)],3.6)
render("l2",[("あの夜、わたしは、",1790,90),("星をつかまえた。",1695,230)],3.8,per=0.09)
