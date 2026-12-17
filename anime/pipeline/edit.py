import subprocess
segs=[("s1",0,5.0,"dissolve",0.7),("s2",0,77/24,"dissolve",0.08),("s3",0,101/24,"dissolve",0.6),
      ("s4",0,92/24,"dissolve",0.08),("s5",0,4.0,"dissolve",0.08),("s6",0,75/24,"fadewhite",0.5)]
TITLE=8.0
inp=[];f=[]
for i,(s,st,ln,_,_) in enumerate(segs):
    inp+=["-i",f"seg/{s}.mp4"]
    f.append(f"[{i}:v]settb=1/24,setpts=PTS-STARTPTS[v{i}]")
ti=len(segs)
inp+=["-i","seg/title.mp4"]
f.append(f"[{ti}:v]settb=1/24,setpts=PTS-STARTPTS,fade=t=out:st={TITLE-1.6}:d=1.6[v{ti}]")
prev="v0";t=segs[0][2]
for i in range(1,ti+1):
    tr,d=segs[i-1][3],segs[i-1][4]
    off=t-d; out=f"x{i}"
    f.append(f"[{prev}][v{i}]xfade=transition={tr}:duration={d}:offset={off:.3f}[{out}]")
    t=off+(segs[i][2] if i<ti else TITLE); prev=out
CAP=[("cap/l1.mov",8.0),("cap/l2.mov",15.15)]
f.append(f"[{prev}]null[pre]")
f.append(f"[pre]fade=t=in:st=0:d=1.2,vignette=PI/5,noise=alls=3:allf=t,format=yuv420p[vout]")
total=t
# audio
a0=ti+1
inp+=["-i","aud/music.mp3","-i","aud/wind.mp3","-i","aud/chime.mp3","-i","aud/sparkle.mp3","-i","sb/F1_Sad_l1.wav","-i","sb/F1_Sad_l2.wav"]
m,w,c,sp,v1,v2=range(a0,a0+6)
c0=a0+6
for k,(p,st) in enumerate(CAP): inp+=["-itsoffset",str(st),"-i",p]
f=[x.replace("[pre]fade=t=in","[capd]fade=t=in") for x in f]
ov="pre"
for k,(p,st) in enumerate(CAP):
    f.insert(len(f)-1,f"[{ov}][{c0+k}:v]overlay=eof_action=pass:format=auto[ov{k}]"); ov=f"ov{k}"
f.insert(len(f)-1,f"[{ov}]null[capd]")
def dl(s): ms=int(s*1000); return f"adelay={ms}|{ms}"
f+= [f"[{v1}:a]aformat=channel_layouts=stereo,highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=0.1:ratio=3:attack=5:release=120,volume=1.0,aecho=0.8:0.6:45|90:0.12|0.06,{dl(8.3)}[av1]",
     f"[{v2}:a]aformat=channel_layouts=stereo,highpass=f=90,equalizer=f=3200:t=q:w=1.2:g=2,acompressor=threshold=0.1:ratio=3:attack=5:release=120,volume=1.0,aecho=0.8:0.6:45|90:0.12|0.06,{dl(15.3)}[av2]",
     "[av1][av2]amix=inputs=2:normalize=0,apad=whole_dur=31[vo]","[vo]asplit=2[vo_a][vo_sc]",
     f"[{m}:a]aformat=channel_layouts=stereo,volume=0.85,volume='1-0.5*clip((t-14.9)/0.4\\,0\\,1)*clip((19.6-t)/0.6\\,0\\,1)':eval=frame[mu]",
     "[mu][vo_sc]sidechaincompress=threshold=0.02:ratio=10:attack=30:release=600[mud]",
     f"[{w}:a]aformat=channel_layouts=stereo,volume=0.45,afade=t=in:d=0.8,afade=t=out:st=6.6:d=1.2,{dl(7.4)}[aw]",
     f"[{c}:a]aformat=channel_layouts=stereo,volume=0.55,afade=t=out:st=3.0:d=1,{dl(4.2)}[ac]",
     f"[{sp}:a]aformat=channel_layouts=stereo,volume=0.8,{dl(19.0)}[asp]",
     f"[mud][aw][ac][asp][vo_a]amix=inputs=5:normalize=0:duration=longest,afade=t=out:st={total-1.6:.2f}:d=1.6,alimiter=limit=0.95,atrim=0:{total:.3f}[aout]"]
cmd=["ffmpeg","-y","-loglevel","error"]+inp+["-filter_complex",";".join(f),"-map","[vout]","-map","[aout]",
     "-c:v","libx264","-preset","slow","-crf","20","-pix_fmt","yuv420p","-c:a","aac","-b:a","192k","-movflags","+faststart","-t",f"{total:.3f}","stardust_refrain_opening.mp4"]
print("total",total); subprocess.run(cmd,check=True)
