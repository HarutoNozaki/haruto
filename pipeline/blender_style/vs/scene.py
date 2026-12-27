# 専業主婦 vs 会社員の夫（試作の冒頭）。1秒12コマのねんどコマ撮り。 python3 scene.py <k> <n> … k番目/n分割
import json,sys
from sets import *
from mame import mame
from bpy_extras.object_utils import world_to_camera_view as w2c
sc=reset('studio',.62,rot=2.0);L=json.load(open(HERE+'/vs/tl.json'))['lines'];T=lambda i:L[i]['t'];E=lambda i:L[i]['t']+L[i]['d'];END=E(17)+1.6
build()
wf=Person('#F9D3BA','#7A4A30',kind='w');hb=Person('#F3C6A2','#33262A',kind='h');bb=Baby((0,0,0))
zr,ZP,z1,z2=mame(clay('#8CC24A'),clay('#6DA436'),clay('#F08A86'),mat('#2A1D22',.15,coat=1),mat('#FFFFFF',.3,emit=.6),clay('#8E2F33'));zm=ZP[-1];zr.scale=(.30,)*3
st=cyl(.30,.34,(0,0,.17),clay('#E98B52'),bev=.05);st2=cyl(.34,.07,(0,0,.36),clay('#F6C95B'),bev=.03)
hold=empty();hold.parent=hb.arms[1][1]  # かばん
hold.location=(0,0,-.36);box(.44,.13,.30,(0,0,-.16),clay('#8A5A3C'),.04,par=hold);tube([(-.09,0,0),(-.08,0,.08),(.08,0,.08),(.09,0,0)],.018,clay('#5C3A28'),res=5).parent=hold
# 積み木（1個＝1時間）
BH=.235;BW=.66
def tower(x,y,parts,seed):
    r=random.Random(seed);o=[];z=0
    for nm,c,h in parts:
        while h>1e-3:
            k=min(1,h);b=box(BW*r.uniform(.97,1.02),.54,BH*k-.008,(0,0,0),clay(c,.6),min(.05,BH*k*.35));o.append([b,z,k*BH,r.uniform(-.018,.018),r.uniform(-.05,.05),nm]);z+=k*BH;h-=k
    return dict(x=x,y=y,o=o,h=z)
KJ,IK,KM,SG='#F6C340','#F08FA6','#7CC27A','#5B9BE0'
TX=.86;TY=-.70
hT=tower(TX,TY,[('家事',KJ,20/60),('育児',IK,66/60),('買い物・介護',KM,21/60)],1);wT=tower(-TX,TY,[('家事',KJ,3+44/60),('育児',IK,4+56/60),('買い物・介護',KM,44/60)],2);sT=tower(TX,TY,[('仕事',SG,13)],3)
print('夫',round(hT['h']/BH*60),'分 妻',round(wT['h']/BH*60),'分')
light('AREA',(-5,-5.5,6.5),(0,0,.8),620,1.6,'#FFE8C8');light('AREA',(5.5,-4,3.5),(0,0,1),130,3,'#CFE0FF');light('AREA',(0,3.6,5.5),(0,0,1),180,3,'#FFFFFF')
cd=bpy.data.cameras.new('c');cam=bpy.data.objects.new('c',cd);bpy.context.collection.objects.link(cam);sc.camera=cam;cd.dof.use_dof=True;foc=empty();cd.dof.focus_object=foc
ez=lambda u:(lambda u:u*u*(3-2*u))(min(1,max(0,u)))
out=lambda u:1-(1-min(1,max(0,u)))**3
def drop(u):   # 0→1 で落ちてきて、1回だけはねる
    if u<=0: return None
    if u<.55: return 1.5*(1-(u/.55)**2)
    if u<1: k=(u-.55)/.45;return .14*4*k*(1-k)
    return 0
OP=dict(a=1,i=.38,u=.42,e=.62,o=.78,n=.12);OP['']=0
def lip(w,t):
    for l in L:
        if l['who']==w and l['t']<=t<l['t']+l['d']:
            for a,b,v in l['mo']:
                if a<=t-l['t']<b: return OP.get(v,.3)
            return .15
    return 0
blink=lambda t,k:((t+k)%3.1)<.12
SH=[('A',0),('B',T(1)-.06),('C',T(2)-.18),('D',T(4)-.12),('E',T(6)-.06),('F',T(7)-.1),('G',T(9)-.12),('H',T(11)-.1),('I',E(12)+.12),('K',T(17)-.42)]
def shot(t): return [(n,s) for n,s in SH if t>=s-1e-6][-1]
ks=len(sT['o']);S0=E(12)+.30   # 仕事の積み木が下から入る
def sn(t): return min(ks,max(0,(t-S0)/.17))
WT=T(8)-1.62      # 妻の塔: 音に合わせて積む
def tw_put(tw,t,t0,gap,tilt=0,lift=0):
    for i,(b,z,h,dx,rz,nm) in enumerate(tw['o']):
        d=drop((t-t0-i*gap)/.32);v=d is not None;b.hide_render=not v
        if v: a=tilt*(z+lift+h/2);b.location=(tw['x']+dx+S(a)*(z+lift)*1.0,tw['y'],z+h/2+d+lift);b.rotation_euler=(0,a,rz)
def fn(f,t):
    n,s=shot(t);u=t-s;ang=lambda k:S(t*k)
    bb.root.location=(-2.75,-.15,0);bb.root.rotation_euler=(0,.05*ang(4),.35);bb.hd.rotation_euler=(0,.10*ang(3),.2*ang(1.3))
    stage=n not in 'AB'
    # ---- 位置
    if not stage: hp=(-1.18,-.75,0);wp=(-2.45,-.40,0);hr,wr=-.10,.42
    else: hp=(2.0,-.55,0);wp=(-2.0,-.55,0);hr,wr=-.30,.30
    on=t>=E(11)+.10 and stage
    kn=sn(t);lift=0;tilt=0
    if t>=S0:
        i=int(kn);fr=kn-i;lift=(i+out(fr*1.6))*BH if kn<ks else ks*BH
        tilt=.012*S(t*7)*min(1,lift/1.5)
    tb=T(15)+.42
    if t>tb: tilt+=-.05*S((t-tb)*11)*min(1,(t-tb)*2.2)
    if on:
        top=hT['h']+lift;k=ez((t-E(11)-.10)/.42);a=tilt*top;hp=(2.0+(TX-2.0)*k+S(a)*top,-.55+(TY+.55)*k,top*k+.55*4*k*(1-k)*(1 if k<1 else 0));hr=-.30*(1-k)
    hb.root.location=hp;hb.root.rotation_euler=(0,tilt*2.2 if on else 0,hr);wf.root.location=wp;wf.root.rotation_euler=(0,0,wr)
    # ---- 塔
    tw_put(hT,t,E(4)+.02,.13,tilt if on else 0,lift)
    tw_put(wT,t,WT,.158)
    for i,(b,z,h,dx,rz,nm) in enumerate(sT['o']):   # 下から1個ずつ押し上げる
        v=t>=S0 and i<kn;b.hide_render=not v
        if v: zz=lift-(i+1)*BH;a=tilt*max(0,zz);b.location=(TX+dx+S(a)*max(0,zz),TY,max(-.25,zz)+BH/2);b.rotation_euler=(0,a,rz)
    # ---- まめ
    vis=stage;[setattr(o,'hide_render',not vis) for o in ZP+[st,st2]]
    if vis:
        q=drop((t-T(2)+.30)/.5) if n=='C' else 0;q=0 if q is None else q;y=-1.35;lz=lip('z',t);j=.05*abs(S(t*9))*(lz>0)
        sq=1+(.10*S((t-T(2))*16)*math.exp(-(t-T(2))*5) if t>T(2)-.05 and n=='C' else 0);zr.scale=(.30/sq**.5,.30/sq**.5,.30*sq)
        zr.location=(0,y,.40+.29+q*1.3+j);st.location=(0,y,.17);st2.location=(0,y,.36);lk={'D':-.45,'E':-.5,'F':.45,'G':.4,'I':-.25,'H':-.5}.get(n,0);zr.rotation_euler=(-.35 if n=='I' else 0,.05*ang(6)*(lz>0),lk*-1)
        zm.scale=(1.0,.25,.30+.85*lz)
        up=1 if t<E(2)+.1 or n in 'F' and t<T(8)+1 or n=='D' and t>T(5) else 0
        for a_,s_ in((z1,1),(z2,-1)): k=up*(.75+.25*S(t*14));a_.location=(1.0*s_,-.18,-.12+.42*k);a_.rotation_euler=(0,-s_*(.7+1.5*k),0)
    # ---- 表情としぐさ
    lh,lw=lip('h',t),lip('w',t);hb.hd.rotation_euler=(0,0,0);wf.hd.rotation_euler=(0,0,0);hb.body.scale=wf.body.scale=(1,1,1+.008*ang(3))
    hb.body.rotation_euler=wf.body.rotation_euler=(0,0,0);bh,bw=blink(t,1.0),blink(t,2.3)
    H=lambda *a,**k:hb.face(*a,**k);W=lambda *a,**k:wf.face(*a,**k)
    hold.hide_render=stage
    for c in hold.children: c.hide_render=stage
    if n=='A':   # 夫のドヤ顔、うしろの妻がゆっくりこっちを向く
        H(-.12,.035,t<.95 and t>.5,lh,'smile');hb.hd.rotation_euler=(-.10+.05*S(t*7),.10,.12+.06*S(t*5));hb.arm(0,1.9+.10*S(t*10),.35,1.1);hb.arm(1,.05,.12,.15)
        k=ez((t-.35)/.5);W(.45*k,-.02*k,0,0,'frown');wf.hd.rotation_euler=(.06*k,0,-.65*(1-k)+.55*k);[wf.arm(i,.55,.10,1.35,.5) for i in(0,1)]
    elif n=='B':
        k=out(u/.18);W(.62,-.045,0,lw,'frown');wf.root.location=(-2.35,-.75+.0*k,0);wf.root.rotation_euler=(0,0,.30);wf.body.rotation_euler=(.10*k,0,0);wf.hd.rotation_euler=(.04+.07*S(t*13)*(lw>0),.05*S(t*9),.12);[wf.arm(i,.12,.72,1.55,1.25) for i in(0,1)]
        H(-.30,.05,0,0,'frown');hb.root.location=(-1.02,-.35,0);hb.root.rotation_euler=(0,-.10*k,-.55);hb.arm(0,.9,.3,1.6);hb.arm(1,.05,.12,.15)
    elif n in 'CK' and t<T(17)-1:
        H(.35,-.02,bh,0,'frown');W(.40,-.02,bw,0,'frown');k=out((t-T(2)+.05)/.25) if n=='C' else 1;hb.hd.rotation_euler=(0,0,-.30);wf.hd.rotation_euler=(0,0,.30);[p.arm(i,.35,.12,1.75,.9) for p in(hb,wf) for i in(0,1)]
        if t>T(3)+1.3: H(-.25,.05,0,0,'flat');W(-.25,.05,0,0,'flat')
    elif n=='D':
        W(0,.01,bw,0,'flat');wf.hd.rotation_euler=(0,0,.35);[wf.arm(i,.35,.12,1.75,.9) for i in(0,1)]
        if t<T(5): H(-.2,.03,bh,0,'smile');hb.arm(0,.2,.15,.3);hb.arm(1,.2,.15,.3)
        else: H(-.15,.05,0,.0,'smile');[hb.arm(i,.12,.75,1.5,1.25) for i in(0,1)];hb.hd.rotation_euler=(-.10,0,-.15)
    elif n=='E':
        H(-.15,.05,1 if u<.9 else 0,lh,'smile');[hb.arm(i,.12,.75,1.5,1.25) for i in(0,1)];hb.hd.rotation_euler=(-.16,0,-.10+.05*S(t*9));W(.1,0,bw,0,'flat');wf.arm(0);wf.arm(1)
    elif n=='F':
        k=ez((t-WT)/1.5);H(-.35*k,.06*k,0,.55*k,'flat');hb.hd.rotation_euler=(-.32*k,0,-.45);hb.arm(0,.1,.12,.2);hb.arm(1,.1,.12,.2)
        W(-.2,.045,bw,.0,'smile');wf.hd.rotation_euler=(-.30*k,0,.45);[wf.arm(i,.3+.0*k,.12,1.75,.9) for i in(0,1)]
        if t>T(8): W(-.2,.05,1,0,'smile');wf.hd.rotation_euler=(0,0,.05);[wf.arm(i,.12,.72,1.55,1.25) for i in(0,1)]
    elif n=='G':
        H(-.45,.055,0,lh,'frown');hb.hd.rotation_euler=(-.30,.04*S(t*20),-.55);[hb.arm(i,.3,.10,1.2,.3) for i in(0,1)]
        W(-.1,.05,bw or t>T(10)+.3,lw,'smile');wf.hd.rotation_euler=(.05,.08,.10);[wf.arm(i,.12,.72,1.55,1.25) for i in(0,1)]
    elif n=='H':
        H(.35,.0,0,lh,'frown');k=abs(S(t*9));hb.arm(0,1.6+.5*k,.25,.5);hb.arm(1,1.6+.5*(1-k),.25,.5);hb.hd.rotation_euler=(.05,.06*S(t*18),-.05)
        if t>E(11): H(-.2,.05,0,0,'smile');hb.arm(0,2.9,.3,.2);hb.arm(1,2.9,.3,.2)
        W(-.3,.06,bw,0,'flat');wf.hd.rotation_euler=(0,0,.45);wf.arm(0,.1,.12,.2);wf.arm(1,.1,.12,.2)
    elif n=='I' or n=='K':
        H(-.1,.06,1,max(lh,.55),'smile');k=S(t*15);hb.arm(0,2.7,.35+.2*k,.3);hb.arm(1,2.7,.35-.2*k,.3);hb.hd.rotation_euler=(.12,.06*k,0)
        if t>tb: H(-.6,.075,0,max(lh,.9),'frown');hb.arm(0,1.4,1.2+.5*S(t*21),.2);hb.arm(1,1.4,1.2-.5*S(t*21),.2)
        q=ez(lift/1.6);W(-.45,.065,0,max(lw,.35*q),'flat');wf.hd.rotation_euler=(-.55*q,0,.60);[wf.arm(i,.9*q,.14,1.9*q,.3) for i in(0,1)]
        bx=ez((t-T(14))/1.5);bb.root.location=(2.35-.93*bx,-1.05,.03*abs(S(t*13))*(bx<1));bb.root.rotation_euler=(0,.08*S(t*13)*(bx<1),-1.15)
        if t>T(15)+.2: pu=abs(S((t-T(15)-.2)*7));bb.root.location.x=1.42-.05*pu;bb.hd.rotation_euler=(-.35,0,0)
    # ---- カメラ
    def C_(p,a,l,fs=.30): cam.location=p;cam.rotation_euler=(V(a)-V(p)).to_track_quat('-Z','Y').to_euler();cd.lens=l;cd.dof.aperture_fstop=fs;foc.location=a
    if n=='A': k=ez(t/1.2);C_((-1.05-.10*k,-5.0+.35*k,1.62),(-1.62,-.80,1.36),58,.42);foc.location=(-1.18,-1.15,1.5)
    elif n=='B': k=out(u/.35);C_((-1.75,-4.7+.75*k+.12*u,1.30),(-2.02,-.7,1.42),60,.45);foc.location=(-2.35,-1.2,1.5)
    elif n=='C': k=ez(u/3.6);C_((0,-10.2+.7*k,2.15),(0,0,1.12),47,.4)
    elif n=='D': k=ez(u/3);C_((.55+.10*k,-6.6+.4*k,1.55),(1.02,-.5,.95),46,.3)
    elif n=='E': k=out(u/.25);C_((1.75,-4.4+.4*k,1.35),(1.72,-.5,1.32),52,.6)
    elif n=='F': k=ez((t-WT)/1.8);C_((-.55+.35*k,-5.9-1.3*k,1.0+.45*k),(-.95+.55*k,-.6,.75+.55*k),44,.3)
    elif n=='G':
        if t<T(10)-.08: C_((1.05,-4.5,1.45),(1.62,-.5,1.45),58,.6)
        else: C_((-1.35,-4.6,1.42),(-1.72,-.5,1.38),56,.6)
    elif n=='H': k=ez((t-E(11))/.5);C_((1.15-.5*k,-4.9-1.3*k,1.35+.2*k),(1.55-.45*k,-.5,1.30+.05*k),50,.6)
    elif n in 'IK': k=ez((t-S0)/2.6);C_((-.10,-7.2-2.7*k,1.15+.35*k),(.12+.03*k,-.6,1.30+1.38*k),36-3*k,.5)
def meta(f):   # 名札を置く場所
    bpy.context.view_layer.update();r={}
    for nm,tw in(('w',wT),('h',hT)):
        for b,z,h,dx,rz,p in tw['o']:
            if not b.hide_render: c=w2c(sc,cam,V(b.location)+V((0,-.28,0)));r.setdefault(nm+p,[]).append([round(c.x,4),round(1-c.y,4)])
    s=[w2c(sc,cam,V(b.location)+V((0,-.28,0))) for b,*_ in sT['o'] if not b.hide_render]
    if s: r['s']=[[round(c.x,4),round(1-c.y,4)] for c in s]
    return r
if __name__=='__main__':
    if os.environ.get('NOSSS'):
        for m in bpy.data.materials:
            if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m.node_tree.nodes['Principled BSDF'].inputs['Subsurface Weight'].default_value=0
    if os.environ.get('DET'):
        for m in bpy.data.materials:
            for n_ in m.node_tree.nodes:
                if n_.type=='TEX_NOISE': n_.inputs['Detail'].default_value=0
    sc.world.cycles.sampling_method='MANUAL';sc.world.cycles.sample_map_resolution=256
    R=12;N=int(END*R);k,m=[int(x) for x in(sys.argv[1:3] or (0,1))];os.makedirs(HERE+'/vs/out/f',exist_ok=True)
    F=[int(float(x)*R) for x in os.environ['TS'].split(',')] if os.environ.get('TS') else range(N)
    q=float(os.environ.get('Q','1'));rr=sc.render;rr.resolution_x,rr.resolution_y=int(1280*q),int(720*q);c=sc.cycles;c.samples=int(os.environ.get('SPP','12'));c.use_adaptive_sampling=True;c.adaptive_threshold=.08;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.denoising_prefilter='FAST';c.max_bounces=3;c.diffuse_bounces=2;c.glossy_bounces=1;c.transmission_bounces=1;c.caustics_reflective=c.caustics_refractive=False;c.sample_clamp_indirect=3;rr.use_persistent_data=True;rr.image_settings.file_format='JPEG';rr.image_settings.quality=95;sc.view_settings.view_transform='AgX';sc.view_settings.look='AgX - Medium High Contrast'
    if os.environ.get('TH'): rr.threads_mode='FIXED';rr.threads=int(os.environ['TH'])
    if os.environ.get('META'):
        M=[]
        for f in range(N): fn(f,f/R);M.append(meta(f))
        json.dump(dict(R=R,N=N,M=M,sh=SH,S0=S0,WT=WT,h0=E(4)+.02),open(HERE+'/vs/out/meta.json','w'));print('meta',N);sys.exit()
    for j,f in enumerate(F):
        if j%m!=k: continue
        p=HERE+f'/vs/out/f/{f:04d}.jpg' if not os.environ.get('TS') else HERE+f'/vs/out/t{f:04d}.jpg'
        if os.path.exists(p) and not os.environ.get('TS'): continue
        fn(f,f/R);t0=time.time();rr.filepath=p[:-4]+'.tmp.jpg';bpy.ops.render.render(write_still=True);os.replace(p[:-4]+'.tmp.jpg',p);print('sec',f,round(time.time()-t0,1),flush=True)
