# ⑥物理演算: 鉄球が、積み木の塔をくずす（計算で動かしている）
from common import *
rng=random.Random(5);reset('studio',.9,bg='#E9E4DC',rot=.9);sc=bpy.context.scene;N=40
box(40,40,.4,(0,0,-.2),mat('#E4DDD2',.35),0);cols=[mat(c,.35,coat=.6,bump=[(5,.05)]) for c in('#E8503F','#F2B134','#3E8FD0','#58B368','#F7F1E3','#8E6BC8')];bl=[]
h=.5
for k in range(9):
    for i in range(3):
        o=box(.62,1.9,h*.97,((i-1)*.64,0,h/2+k*h),rng.choice(cols),.05) if k%2==0 else box(1.9,.62,h*.97,(0,(i-1)*.64,h/2+k*h),rng.choice(cols),.05);bl.append(o)
gl=[sph(.27,(-1.9+.9*i,-1.75-.25*(i%2),.27),mat(c,.02,trans=1,ior=1.5),seg=48) for i,c in enumerate(('#BFE8FF','#FFD0DC','#D8FFD0','#FFF0B0'))]
ball=sph(.72,(0,0,0),mat('#DADDE2',.08,metal=1),seg=64);rope=cyl(.03,1,(0,0,0),mat('#8A8F98',.3,metal=1),seg=12)
bpy.ops.rigidbody.world_add();w=sc.rigidbody_world;w.collection=bpy.data.collections.new('rb');w.substeps_per_frame=20;w.solver_iterations=30;sc.render.fps=24
def rb(o,t,sh,m=1,fr=.6,re=.05,kin=False):
    w.collection.objects.link(o);b=o.rigid_body;b.type=t;b.collision_shape=sh;b.mass=m;b.friction=fr;b.restitution=re;b.kinematic=kin;b.use_margin=True;b.collision_margin=.004
fl=bpy.data.objects['o'];rb(fl,'PASSIVE','BOX',fr=.8)
for o in bl: rb(o,'ACTIVE','BOX',.6)
for o in gl: rb(o,'ACTIVE','SPHERE',.5,.4,.3)
rb(ball,'PASSIVE','SPHERE',20,kin=True)
PV=V((0,0,9.2));LL=6.6
SL=.55   # スロー
for f in range(0,60):
    t=f/24;a=-1.15*C(min(PI*.86,1.9*(.22+t*1.05)));ball.location=PV+V((LL*S(a),0,-LL*C(a)));ball.keyframe_insert('location',frame=f)
sc.gravity=(0,0,-26);w.time_scale=.62;w.point_cache.frame_start=0;w.point_cache.frame_end=60
light('AREA',(-5,-6,8),(0,0,2),850,2.5,'#FFF0DC');light('AREA',(6,-3,4),(0,0,2),300,3,'#CFE2FF')
camera([(0,(-4.6,-9.8,2.3)),(N,(-2.6,-10.2,2.6))],[(0,(-.4,0,2.1)),(N,(.5,0,1.9))],38,2.8,focus=bl[0])
def fn(f,t): p=ball.location;d=PV-p;rope.location=(PV+p)/2;rope.scale=(1,1,d.length);rope.rotation_euler=d.to_track_quat('Z','Y').to_euler()
os.environ['SIM']='1'
go('s6',N,fn,14,look='AgX - Medium High Contrast')
