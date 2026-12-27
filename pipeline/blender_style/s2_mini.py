# ②ミニチュアの街: ぼけを強くして、本物の模型を写したように。電車が走る
from common import *
random.seed(11);reset('day',.55,rot=2.2);N=40
grass=mat('#7FB24A',.9,bump=[(30,.6),(120,.5)]);road=mat('#6B6E76',.8,bump=[(80,.2)]);line=mat('#F4F1E6',.7);dirt=mat('#A08663',.95,bump=[(60,.8)]);steel=mat('#B9BDC4',.25,metal=1);wood=mat('#6A4A33',.8)
box(26,26,.4,(0,0,-.2),grass,0);R=5.0;cx,cy=0,3.0
def ring(r0,r1,z,h,m,n=140):
    vs=[];fs=[]
    for i in range(n):
        a=2*PI*i/n
        for r,zz in((r0,z),(r1,z),(r1,z+h),(r0,z+h)): vs.append((cx+r*C(a),cy+r*S(a),zz))
    for i in range(n):
        j=(i+1)%n
        for k in range(4): fs.append((i*4+k,j*4+k,j*4+(k+1)%4,i*4+(k+1)%4))
    me=bpy.data.meshes.new('r');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('r',me);bpy.context.collection.objects.link(o);return add(o,m,sm=False)
ring(R-.42,R+.42,0,.10,dirt)
for r in(R-.2,R+.2): ring(r-.025,r+.025,.14,.06,steel)
for i in range(120): a=2*PI*i/120;box(.62,.10,.06,(cx+R*C(a),cy+R*S(a),.12),wood,.01,(0,0,a))
box(26,1.3,.03,(0,-3.55,.0),road,0);[box(.5,.06,.012,(x,-3.55,.02),line,0) for x in np.arange(-12,12,1.1)]
walls=[mat(c,.7,bump=[(40,.1)]) for c in('#F6E7C8','#F2C9B0','#CFE3EA','#F7F3EA','#E9D3E2','#DCE6C4')];roofs=[mat(c,.55,bump=[(25,.2)]) for c in('#C8503C','#4A6FA5','#8A5A3C','#5E7F5A','#D98A3A')];win=mat('#BFE4F5',.1,coat=1);winl=mat('#FFE3A0',.4,emit=1.2);door=mat('#7A4B2E',.6);tr=[mat(c,.85,bump=[(9,1)]) for c in('#4E8A3A','#6BA544','#8CBF4F','#E08A3C','#D9563A')];trunk=mat('#7B5638',.9)
def roof(w,d,h,p,m,a):
    vs=[(-w/2,-d/2,0),(w/2,-d/2,0),(w/2,d/2,0),(-w/2,d/2,0),(-w/2,0,h),(w/2,0,h)];me=bpy.data.meshes.new('r');me.from_pydata(vs,[],[(0,1,5,4),(2,3,4,5),(0,4,3),(1,2,5),(3,2,1,0)]);o=bpy.data.objects.new('r',me);o.location=p;o.rotation_euler=(0,0,a);bpy.context.collection.objects.link(o);b=o.modifiers.new('b','BEVEL');b.width=.03;b.segments=2;return add(o,m,sm=False)
def house(x,y,a=0,k=1):
    w,d,h=random.uniform(1.1,1.5)*k,random.uniform(1.0,1.3)*k,random.uniform(.8,1.5)*k;m=random.choice(walls);e=empty((x,y,0));e.rotation_euler=(0,0,a);box(w,d,h,(0,0,h/2),m,.02,par=e);q=roof(w+.24,d+.24,.62*k,(0,0,h),random.choice(roofs),0);q.parent=e
    for i in(-1,1):
        for zz in ([.45] if h<1.1*k else [.38,1.02]): box(.26*k,.03,.28*k,(i*w*.27,-d/2-.005,zz*k),random.choice([win,win,winl]),.01,par=e);box(.32*k,.02,.34*k,(i*w*.27,-d/2,zz*k),line,.005,par=e)
    box(.22*k,.03,.46*k,(0,-d/2-.01,.23*k),door,.01,par=e)
def tree(x,y,k=1):
    k*=random.uniform(.8,1.25);cyl(.06*k,.5*k,(x,y,.25*k),trunk,seg=10);m=random.choice(tr[:3]*3+tr[3:])
    for q in range(4): sph(.30*k,(x+random.uniform(-.16,.16)*k,y+random.uniform(-.16,.16)*k,(.6+q*.13)*k),m,seg=16)
occ=[]
def free(x,y,r):
    d=math.hypot(x-cx,y-cy)
    if abs(d-R)<r+.45 or abs(y+3.55)<r+.6 or any(math.hypot(x-a,y-b)<r+c_ for a,b,c_ in occ): return False
    occ.append((x,y,r));return True
for _ in range(900):
    x,y=random.uniform(-10,10),random.uniform(-2.4,11)
    if len([1 for o in occ if o[2]>.7])<34 and free(x,y,.86): house(x,y,random.choice([0,0,.15,-.2]),1)
for _ in range(600):
    x,y=random.uniform(-10,10),random.uniform(-6.5,11)
    if y<-4.3 and abs(x)<6: continue
    if len(occ)<118 and free(x,y,.28): tree(x,y)
cars=[]
wt=mat('#F7F7F2',.2,coat=1);gr=mat('#3FA66A',.25,coat=1);dk=mat('#26313C',.15,coat=1)
for i in range(4):
    e=empty();box(.52,1.5,.62,(0,0,.56),wt,.10,par=e);box(.535,1.51,.13,(0,0,.44),gr,.03,par=e);box(.54,1.2,.20,(0,0,.70),dk,.02,par=e);box(.40,1.3,.10,(0,0,.24),dk,.02,par=e)
    if i==0: box(.40,.05,.24,(0,.74,.70),dk,.02,par=e);[sph(.045,(s*.17,.76,.44),mat('#FFF3C0',.3,emit=9),seg=12) .__setattr__('parent',e) for s in(1,-1)]
    cars.append(e)
c1=empty();cr=mat('#E8483F',.2,coat=1);box(.9,.44,.2,(0,0,.22),cr,.07,par=c1);box(.48,.40,.18,(-.04,0,.40),dk,.07,par=c1);[cyl(.095,.08,(a,b,.10),dk,(PI/2,0,0),seg=20,bev=.01,par=c1) for a in(-.28,.28) for b in(-.2,.2)]
light('SUN',(6,-5,8),(0,0,0),4.2,.02,'#FFE2B8')
camera([(0,(-1.6,-14.0,8.2)),(N,(1.0,-13.2,7.2))],[(0,(-.2,-1.0,.4)),(N,(.3,-.8,.4))],58,.12)
def fn(f,t):
    for i,e in enumerate(cars): a=-PI/2-.42+t*.42-i*.325;e.location=(cx+R*C(a),cy+R*S(a),.05);e.rotation_euler=(0,0,a)
    c1.location=(3.6-t*2.0,-3.25,0)
go('s2',N,fn,12,look='AgX - Medium High Contrast')
