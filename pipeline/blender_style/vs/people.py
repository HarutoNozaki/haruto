# ねんどの人（夫・妻・赤ちゃん）。顔・うで・口が動く
import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from common import *
import bmesh
B=[(3.0,.30),(12,.24)]   # 指でこねたような、でこぼこ
_M={}
def clay(c,rough=.62,**k):
    if c not in _M: _M[c]=mat(c,rough,bump=B,**k)
    return _M[c]
def lathe(prof,m,p=(0,0,0),par=None,s=(1,1,1),seg=40,rot=(0,0,0)):   # (半径,高さ)の列を回した形
    vs=[];fs=[];n=len(prof)
    for r,z in prof:
        for j in range(seg): a=2*PI*j/seg;vs.append((r*C(a),r*S(a),z))
    for i in range(n-1):
        for j in range(seg): k=(j+1)%seg;fs.append((i*seg+j,i*seg+k,(i+1)*seg+k,(i+1)*seg+j))
    fs.append(tuple(range(seg-1,-1,-1)));fs.append(tuple((n-1)*seg+j for j in range(seg)));me=bpy.data.meshes.new('l');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o);o.location=p;o.scale=s;o.rotation_euler=rot;o.parent=par;return add(o,m)
def cap(r1,r2,L,m,p=(0,0,0),par=None,**k):   # 下にのびるカプセル
    P=[(r1*C(a),r1*S(a)) for a in np.linspace(PI/2-.05,0,7)]+[(r2*C(a),-L-r2*S(a)) for a in np.linspace(0,PI/2-.05,7)];return lathe(P,m,p,par,seg=24,**k)
def onhead(R,ax,az,d=0):   # 顔の表面の点（ax=左右の角度, az=上下）
    r=R+d;return (r*S(ax)*C(az),-r*C(ax)*C(az)*.96,r*S(az)*.98)
def arc(R,w,h,m,par,ax=0,az=0,r=.012,n=9):    # 口・まゆの線（顔の表面にそわせる）
    o=tube([onhead(R,ax+w*u,az+h*(1-u*u),.004) for u in np.linspace(-1,1,n)],r,m,res=5);o.parent=par;return o
class Person:
    def __init__(s,skin,hair,x=0,y=0,kind='w'):
        s.root=empty((x,y,0));R=s.R=.46;s.kind=kind;s.x,s.y=x,y;sk=s.sk=clay(skin,.55,sss=.10);hr=clay(hair,.6);bk=mat('#2A1B1E',.12,coat=1);wh=mat('#FFFFFF',.3,emit=.6)
        s.body=empty((0,0,.0));s.body.parent=s.root
        if kind=='w':
            tp=clay('#F2B8A0');ap=clay('#FFF6E4');sk2=clay('#6F8FB8')
            for q in(1,-1): cap(.095,.085,.30,clay('#F6EFE4'),(q*.13,0,.40),s.body);sph(.12,(q*.13,-.05,.075),clay('#E98C7E'),(1,1.45,.65),24,s.body)
            lathe([(.27,.0),(.33,.02),(.33,.08),(.28,.26),(.22,.42),(.24,.52),(.25,.66),(.20,.76),(.08,.82)],tp,(0,0,.33),s.body,(1,.86,1));lathe([(.335,.0),(.355,.03),(.34,.12),(.29,.28),(.235,.40)],sk2,(0,0,.31),s.body,(1,.88,1))
            box(.34,.05,.52,(0,-.275,.60),ap,.03,(-.10,0,0),s.body);box(.13,.04,.12,(0,-.325,.56),clay('#F6C95B'),.02,(-.10,0,0),s.body);sl=tp
        else:
            su=clay('#34507E');sh=clay('#F7F5EE')
            for q in(1,-1): cap(.115,.10,.30,su,(q*.14,0,.42),s.body);sph(.125,(q*.14,-.06,.08),clay('#4A3328'),(1,1.5,.65),24,s.body)
            lathe([(.24,.0),(.29,.04),(.29,.20),(.29,.45),(.28,.60),(.22,.73),(.08,.80)],su,(0,0,.38),s.body,(1,.82,1));box(.17,.06,.30,(0,-.205,.93),sh,.03,(.10,0,0),s.body);tube([(0,-.24,1.06),(0,-.265,.98),(0,-.28,.84),(0,-.275,.74)],.04,clay('#D8453E'),res=6,rad=[.8,.7,1.15,.3]).parent=s.body
            for q in(1,-1): box(.075,.05,.36,(q*.115,-.215,.90),clay('#2B4470'),.02,(.10,0,q*-.02),s.body).rotation_euler[1]=q*-.28
            sl=su
        s.hd=empty((0,0,1.50));s.hd.parent=s.body;cap(.09,.09,.12,sk,(0,0,-.33),s.hd);sph(R,(0,0,0),sk,(1,.96,.98),64,s.hd)
        for q in(1,-1): sph(.085,(q*.445,.02,-.05),sk,(.6,1,1.1),20,s.hd);sph(.10,onhead(R,q*.58,-.22,-.055),clay('#F4958A',.7),(1,.62,.7),20,s.hd,(0,0,q*.55))
        sph(.052,onhead(R,0,-.10,.012),sk,seg=20,par=s.hd)
        s.eyes=[];s.lids=[];s.br=[]
        for q in(1,-1):
            e=empty(onhead(R,q*.36,.06,-.018));e.parent=s.hd;e.rotation_euler=(0,0,q*.36);sph(.068,(0,0,0),bk,(.82,.5,1.2),28,e);sph(.021,(-.02,-.032,.034),wh,(1,.6,1),12,e);s.eyes.append(e)
            c_=arc(R,.12,.05,bk,s.hd,q*.36,.03,.014);s.lids.append(c_)          # つむった目
            b=empty(onhead(R,q*.36,.33,.01));b.parent=s.hd;b.rotation_euler=(-.33,0,q*.36);t=tube([(-.085,0,0),(0,-.004,.012),(.085,0,0)],.021,hr,res=6);t.parent=b;s.br.append((b,q))
        s.mo=empty(onhead(R,0,-.34,-.012));s.mo.parent=s.hd;s.mo.rotation_euler=(.34,0,0);sph(.10,(0,0,0),clay('#7E262C'),(1,.35,1),28,s.mo);sph(.062,(0,-.012,-.045),clay('#E8757A'),(1,.45,.6),20,s.mo)
        s.sm=arc(R,.17,-.09,clay('#8A3A38'),s.hd,0,-.29,.013);s.fr=arc(R,.15,.09,clay('#8A3A38'),s.hd,0,-.40,.013);s.fl=arc(R,.12,.0,clay('#8A3A38'),s.hd,0,-.34,.013)
        s.hair(hr)
        s.arms=[]
        for q in(1,-1):
            sd=empty((q*(.235 if kind=='w' else .275),-.0,1.00));sd.parent=s.body;cap(.082,.074,.24,sl,(0,0,0),sd);el=empty((0,0,-.25));el.parent=sd;cap(.076,.07,.17,sl,(0,0,0),el);sph(.088,(0,0,-.255),sk,(.9,1,1.1),24,el);sph(.036,(-q*.055,-.05,-.23),sk,(1,1,1.4),12,el);s.arms.append((sd,el,q))
    def hair(s,hr):
        R=s.R
        bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=72,v_segments=48,radius=R*1.10);w=s.kind=='w'
        def cut(v):
            x,y,z=v.co/(R*1.10);
            if w: return (y<-.30 and z<.50+.16*abs(x)-.10*C(x*7)) or z<-.55
            return (y<-.18 and z<.52+.10*S(x*9)*(.6)) or (z<-.05 and y<.12) or z<-.42
        bmesh.ops.delete(bm,geom=[v for v in bm.verts if cut(v)],context='VERTS')
        for v in bm.verts: v.co*=1+.035*noise.noise(v.co*7);v.co.z+=.012
        me=bpy.data.meshes.new('h');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('h',me);bpy.context.collection.objects.link(o);o.parent=s.hd;m=o.modifiers.new('s','SOLIDIFY');m.thickness=.055;m.offset=-.6;m2=o.modifiers.new('b','SUBSURF');m2.levels=m2.render_levels=1;add(o,hr)
        if w:
            for q in(1,-1):
                for k in range(4): a=1.05+k*.42;sph(.17,(q*R*1.02*S(a),-R*1.0*C(a)*.9,-.20-.03*(k%2)),hr,(.62,.8,1.45),24,s.hd,(0,0,q*a))
            sph(.21,(0,.12,.56),hr,(1,1,.9),32,s.hd);tube([(.13*C(a),.12+.13*S(a),.445) for a in np.linspace(0,6.28,9)[:-1]],.03,clay('#F6C95B'),True,6).parent=s.hd
            tube([onhead(R*1.10,a,.52+.12*S(a*2.2+.6),.01) for a in np.linspace(-.75,.75,7)],.045,hr,res=6,rad=[.4,1,1.2,1.2,1.1,1,.4]).parent=s.hd
        else:
            for a,z,r_ in((-.5,.50,.12),(-.15,.56,.14),(.22,.56,.13),(.55,.50,.11)): sph(r_,onhead(R*1.05,a,z,0),hr,(1.25,.8,.75),24,s.hd,(0,.3,a))
    def face(s,br=0,by=0,blink=0,mouth=0,lip='flat',look=(0,0)):   # br=まゆの角度(＋で怒り) mouth=口のあき0..1
        for b,q in s.br: b.rotation_euler=(-.33,q*br*-1.0,q*.36);b.location=onhead(s.R,q*.36,.33+by,.01)
        for e,l in zip(s.eyes,s.lids):
            e.scale=(1,1,1) if not blink else (.001,)*3;show(e,not blink);l.hide_render=not blink
        o=mouth>.08;show(s.mo,o);s.mo.scale=(.62+.38*(1-mouth*.4),1,max(.12,mouth)*.92)
        for n_,c in(('smile',s.sm),('frown',s.fr),('flat',s.fl)): c.hide_render=o or lip!=n_
    def arm(s,i,fwd=0,out=.12,bend=.15,tw=0):   # i=0 画面右のうで
        sd,el,q=s.arms[i];sd.rotation_euler=(-fwd,-q*out,0);el.rotation_euler=(-bend,0,-q*tw)
def show(e,v):
    for c in e.children: c.hide_render=not v
class Baby:
    def __init__(s,p):
        s.root=empty(p);y=clay('#FBD66B');sk=clay('#F8CDB2',.55,sss=.1);bk=mat('#2A1B1E',.12,coat=1);sph(.21,(0,.06,.20),y,(1,1.05,1),32,s.root);s.hd=empty((0,-.02,.46));s.hd.parent=s.root;sph(.215,(0,0,0),sk,(1.05,1,.95),40,s.hd);sph(.225,(0,.045,.03),y,(1.05,1,1),40,s.hd);[sph(.07,(q*.15,.04,.20),y,seg=16,par=s.hd) for q in(1,-1)]
        for q in(1,-1): sph(.030,(q*.075,-.195,.0),bk,(.85,.5,1.15),16,s.hd);sph(.04,(q*.125,-.17,-.05),clay('#F4958A',.7),(1,.4,.7),12,s.hd);sph(.075,(q*.20,-.10,.24),y,(1,1.3,.9),16,s.root);sph(.09,(q*.13,-.17,.07),y,(.9,1.5,.8),16,s.root)
        cyl(.045,.02,(0,-.212,-.06),clay('#8FD0E8'),(PI/2,0,0),bev=.006,par=s.hd);sph(.025,(0,-.235,-.06),clay('#FFFFFF'),seg=12,par=s.hd)
