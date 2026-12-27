# ④ねんど（コマ撮り風。3コマに1回だけ動く）
from mame import *
rng=random.Random(2);reset('studio',.45,rot=2.0);N=40
B=[(3.2,.35),(11,.30),(42,.16)]
r,P,a1,a2=mame(mat('#8CC24A',.62,sss=.12,bump=B),mat('#6DA436',.62,sss=.12,bump=B),mat('#F08A86',.65,sss=.1,bump=B),mat('#2A1D22',.5,bump=B),mat('#FFFDF4',.6),mat('#8E2F33',.6,bump=B))
def lumpy(o,k):
    for v in o.data.vertices: v.co*=1+k*noise.noise(v.co/o.data.vertices[0].co.length*1.9+V((rng.random()*0+id(o)%7,0,0)))
for o in P[:7]: lumpy(o,.05)
box(14,.2,9,(0,4.4,3.0),mat('#F4C95D',.9,bump=[(3,.3),(90,.3)]),.05);box(14,9.6,.3,(0,0,-1.24),mat('#E98B52',.9,bump=[(2.5,.5),(50,.3)]),.05)
hill=[(-3.6,3.4,1.9,'#7DB6A8'),(3.3,3.7,2.3,'#5E9C93'),(.4,4.0,1.5,'#9CCBB6')]
for x,y,k,c_ in hill: lumpy(sph(k,(x,y,-1.2),mat(c_,.7,bump=B),(1,.35,1),48),.05)
cl_=mat('#FFFBEF',.75,bump=B)
for x,z in((-2.7,2.9),(2.4,3.3)): [lumpy(sph(.36*k,(x+dx,4.0,z+dz),cl_,(1,.5,1),24),.08) for dx,dz,k in((0,0,1.2),(.42,-.06,.95),(-.42,-.08,.9))]
st=mat('#5E8F3C',.7,bump=B);fl=[]
for x,y,c_ in((-2.3,.9,'#E8536A'),(2.35,.6,'#FFFBEF'),(1.75,1.9,'#8E6BC8'),(-1.75,2.1,'#F2D14B')):
    e=empty((x,y,-1.1));cyl(.05,.8,(0,0,.4),st,seg=12,par=e);pm=mat(c_,.65,bump=B);[sph(.17,(.2*C(k*1.257),-.02,.85+.2*S(k*1.257)),pm,(1,.45,1),20,par=e) for k in range(5)];sph(.13,(0,-.09,.85),mat('#F6C342',.65,bump=B),(1,.6,1),20,par=e);fl.append(e)
light('AREA',(-4.5,-5,6),(0,0,0),900,1.2,'#FFE6C2');light('AREA',(5,-4,3),(0,0,0),140,3,'#C9DCFF')
camera([(0,(.3,-9.0,1.1)),(N,(.3,-8.4,1.0))],[(0,(0,0,.62)),(N,(0,0,.58))],50,2.8)
def fn(f,t):
    k=max(0,S(t*6.2));q=1+.16*(k-.28);r.location=(0,0,.62*k-.02+(q-1)*.5);r.scale=(1/q**.5,1/q**.5,q);r.rotation_euler=(0,rng.uniform(-.02,.02),.10*S(t*3.1));a1.rotation_euler=(0,-.7-1.5*k,0);a1.location=(1.0,-.18,-.12+.36*k);a2.rotation_euler=(0,.7+1.5*k,0);a2.location=(-1.0,-.18,-.12+.36*k)
    for i,e in enumerate(fl): e.rotation_euler=(0,.12*S(t*5+i)+rng.uniform(-.02,.02),0)
go('s4',N,fn,14,look='AgX - Medium High Contrast',step=3)
