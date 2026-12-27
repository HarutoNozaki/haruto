# ①断面解説: 皮膚・脂肪・筋肉を切った見本。神経（黄）を光の信号が走る／動脈（赤）の中を赤血球が流れる
from common import *
random.seed(3);reset('studio',.75,bg='#0E1730',rot=1.2);N=40
skin=mat('#E8AC8A',.42,sss=.25,bump=[(9,.12),(60,.10)]);derm=mat('#E9877E',.45,sss=.3,bump=[(14,.25)]);fat=mat('#F6CC5E',.28,sss=.35,coat=.4);mus=mat('#B5312F',.38,sss=.15,coat=.3,bump=[(30,.25)]);white=mat('#F0DCCB',.5)
W=5.2;D=2.6
def slab(z0,z1,m,amp,seed):    # 上面が少し波うつ板
    bpy.ops.mesh.primitive_grid_add(x_subdivisions=90,y_subdivisions=44,size=1);o=bpy.context.object;me=o.data
    for v in me.vertices: x,y=v.co.x*W,v.co.y*D;v.co=(x,y,z1+amp*noise.noise(V((x*.9+seed,y*.9,0)))) 
    s=o.modifiers.new('s','SOLIDIFY');s.thickness=z1-z0;s.offset=-1;b=o.modifiers.new('b','BEVEL');b.width=.03;b.segments=2;b.limit_method='ANGLE';return add(o,m)
slab(1.18,1.34,skin,.05,0);slab(.86,1.17,derm,.05,0)
# 毛
hr=mat('#3A2418',.4)
for i in range(16):
    x=random.uniform(-2.4,2.4);y=random.uniform(-1.1,1.0);tube([(x,y,1.0),(x+.02,y,1.35),(x+.10,y-.02,1.6),(x+.24,y-.04,1.78)],.011,hr,res=3,rad=[1,1,.8,.2])
slab(-.62,.85,mat('#E9B24A',.5,sss=.2),.04,5)
# 脂肪のつぶ（切り口）
Fx=-D/2
NV=[(-1.35,.12,.33),(.15,-.06,.24),(1.45,.14,.27)]     # 神経・動脈・静脈（x,z,半径）
for r_ in range(9):
    for q in range(32):
        x=-2.5+q*.162+(r_%2)*.08+random.uniform(-.02,.02);z=-.52+r_*.158+random.uniform(-.02,.02)
        if abs(x)>2.52 or z>.80 or any(math.hypot(x-a,z-b)<c_+.10 for a,b,c_ in NV): continue
        sph(.098*random.uniform(.9,1.08),(x,Fx+.0,z),fat,(1,.62,1),20)
fb=mat('#D2504A',.35,coat=.4)
# 筋肉のたば
box(W,D,.95,(0,.02,-1.12),mus,.05)
for i in range(13):
    x=-2.4+i*.4;
    for j in range(2): cyl(.205,.24,(x+(j%2)*.2-.1,Fx-.02,-.86-j*.40),mus,(PI/2,0,0),bev=.07);[cyl(.052,.03,(x+(j%2)*.2-.1+.11*C(k*1.05)*(k>0),Fx-.142,-.86-j*.40+.11*S(k*1.05)*(k>0)),fb,(PI/2,0,0),bev=.012,seg=16) for k in range(7)]
# 神経・血管（手前に飛び出す）
yo=Fx-1.15
nm=mat('#F7E3A0',.3,sss=.3,coat=.5);cyl(.30,1.5,(-1.35,Fx-.30,.12),nm,(PI/2,0,0),bev=.04);cyl(.33,.7,(-1.35,Fx+.05,.12),mat('#FFF3CF',.4,sss=.3),(PI/2,0,0),bev=.03)
fib=[(0,0)]+[(.105*C(k*PI/3),.105*S(k*PI/3)) for k in range(6)]+[(.205*C(k*PI/6+.2),.205*S(k*PI/6+.2)) for k in range(12)]
fm=mat('#FFD257',.25,sss=.2,coat=.5)
for a,b in fib: cyl(.043,2.0,(-1.35+a,Fx-.62,.12+b),fm,(PI/2,0,0),bev=.012,seg=20)
gl=mat('#FFFFFF',.05,trans=1,ior=1.12)
am=mat('#D3262B',.25,sss=.2,coat=.6);av=mat('#4B63C8',.25,sss=.2,coat=.6)
def pipe(x,z,r,m,L):   # 中が空の管
    bpy.ops.mesh.primitive_cylinder_add(vertices=56,radius=r,depth=L,end_fill_type='NOTHING',location=(x,Fx-L/2+.25,z),rotation=(PI/2,0,0));o=bpy.context.object;s=o.modifiers.new('s','SOLIDIFY');s.thickness=.05;s.offset=-1;b=o.modifiers.new('b','BEVEL');b.width=.015;b.segments=2;return add(o,m)
pipe(.15,-.06,.24,am,1.0);pipe(1.45,.14,.27,av,.95)
box(.42,.02,.42,(.15,Fx+.05,-.06),mat('#5E0D12',.6),0);box(.46,.02,.46,(1.45,Fx+.05,.14),mat('#1D2452',.6),0)
def rbc():
    n=28;m=14;vs=[];fs=[]
    for i in range(m+1):
        a=PI*i/m;rr=S(a);h=.5*C(a)*(.36+.9*rr**2-.55*rr**4)
        for j in range(n): t=2*PI*j/n;vs.append((rr*C(t),rr*S(t),h))
    for i in range(m):
        for j in range(n): fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    me=bpy.data.meshes.new('r');me.from_pydata(vs,[],fs);me.polygons.foreach_set('use_smooth',[True]*len(fs));return me
R0=rbc();R0.materials.append(mat('#E0252B',.28,sss=.25,coat=.5));cells=[]
for i in range(44):
    o=bpy.data.objects.new('c',R0);bpy.context.collection.objects.link(o);o.scale=(.082,)*3;cells.append((o,random.random(),random.uniform(0,.115),random.uniform(0,6.28),[random.uniform(0,6) for _ in range(3)],random.uniform(.8,1.2)))
sm=mat('#7DF6FF',.3,emit=14);sg=[sph(.075,(0,0,0),sm,seg=16) for _ in range(9)]
light('AREA',(-3,-5,4),(0,-1,0),420,3,'#FFF1DC');light('AREA',(4,-3,1.5),(0,-1,0),160,2,'#9CC4FF');light('AREA',(0,4,5),(0,0,0),500,3,'#FFD0B0')
camera([(0,(3.3,-7.4,2.9)),(N,(.2,-6.6,1.7))],[(0,(0,-1.0,.05)),(N,(-.45,-1.3,.08))],42,2.8)
def fn(f,t):
    for o,p,r,a,ro,sp in cells:
        k=(p+t*.55*sp)%1;o.location=(.15+r*C(a),Fx+.35-2.3*k,-.06+r*S(a)-(max(0,k-.5)**2)*1.0);o.rotation_euler=[ro[0]+t*2*sp,ro[1]+t,ro[2]];s=.088*min(1,(1-k)*9);o.scale=(s,s,s)
    for i,o in enumerate(sg):
        a,b=fib[[1,4,8,11,15,6,2,13,18][i]];k=(i*.37+t*1.1)%1;o.location=(-1.35+a*1.0,Fx-.1-1.6*k,.12+b*1.0+.045);o.scale=(1,1.9,1)
go('s1',N,fn,12,look='AgX - Medium High Contrast')
