# ③ふわふわの毛
from mame import *
rng=np.random.default_rng(4);reset('studio',.8,bg='#F9C9D4',rot=.6);N=40
g=mat('#8CCB4E',.6);dg=mat('#6FB23A',.6);r,P,a1,a2=mame(g,dg,mat('#FF8F9C',.7),mat('#1C1420',.04,coat=1),mat('#FFFFFF',.2,emit=1),mat('#7A2A34',.4))
def fur(o,n,L,w,cols,clear=()):
    me=o.data;bpy.context.view_layer.update();sc=np.array(o.scale);R=np.array(o.rotation_euler.to_matrix());u=rng.normal(size=(n,3));u/=np.linalg.norm(u,axis=1)[:,None];rad=max(v.co.length for v in me.vertices);p=u*rad*sc;nn=u/sc;nn/=np.linalg.norm(nn,axis=1)[:,None];p=p@R.T+np.array(o.location);nn=nn@R.T
    for c_,d in clear: k=np.linalg.norm(p-np.array(c_),axis=1)>d;p,nn=p[k],nn[k]
    n=len(p);K=6;t=np.linspace(0,1,K)[None,:,None];fc=np.clip((np.linalg.norm((p-np.array([0,-.93,.03]))*[.78,.5,1],axis=1)-.16)/.62,0,1);l=L*rng.uniform(.65,1.15,(n,1,1))*(.20+.80*(fc**1.3 if clear else fc*0+1))[:,None,None];ph=np.array([noise.noise(V(q*2.2)) for q in p]);side=np.cross(nn,[0,0,1.]);side/=np.linalg.norm(side,axis=1)[:,None]+1e-6
    pts=p[:,None]+nn[:,None]*t*l+(side*ph[:,None]*.9+np.array([0,0,-1.])*.55+rng.normal(size=(n,3))*.16)[:,None]*(t**2)*l
    hc=bpy.data.hair_curves.new('h');hc.add_curves([K]*n);hc.attributes['position'].data.foreach_set('vector',pts.reshape(-1,3).astype(np.float32).ravel());ra=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT');ra.data.foreach_set('value',(w*(1-.85*np.tile(np.linspace(0,1,K),n))).astype(np.float32))
    m=bpy.data.materials.new('h');m.use_nodes=True;nt=m.node_tree;pb=nt.nodes['Principled BSDF'];pb.inputs['Roughness'].default_value=.55;pb.inputs['Sheen Weight'].default_value=.4;inf=nt.nodes.new('ShaderNodeHairInfo');rp=nt.nodes.new('ShaderNodeValToRGB');E=rp.color_ramp.elements;E[0].color=(*rgb(cols[0]),1);E[1].color=(*rgb(cols[1]),1);nt.links.new(inf.outputs['Intercept'],rp.inputs[0]);nt.links.new(rp.outputs[0],pb.inputs['Base Color']);hc.materials.append(m)
    h=bpy.data.objects.new('h',hc);bpy.context.collection.objects.link(h);h.parent=o.parent;return h
eyes=[((s*.30,-.9,.14),.185) for s in(1,-1)]+[((0,-.93,-.09),.13)]+[((s*.56,-.755,-.10),.11) for s in(1,-1)]
fur(P[0],52000,.30,.0065,('#5E9E2F','#C9F08A'),eyes)
for o in P[1:]:
    if o.data.materials[0]==dg: fur(o,5200,.17,.006,('#4C8A26','#A9DF66'))
sph(30,(0,0,-31.13),mat('#F6B9C8',.9),seg=128)
light('AREA',(-4,-5,5),(0,0,0),620,3,'#FFF0DC');light('AREA',(4,3,4),(0,0,.4),900,2,'#FFFFFF');light('AREA',(4,-4,1),(0,0,0),120,3,'#FFC8D8')
camera([(0,(1.0,-8.5,1.0)),(N,(-.5,-7.9,.8))],[(0,(0,0,.50)),(N,(0,0,.46))],52,1.8,focus=P[3])
def fn(f,t): k=abs(S(t*5.4));r.location=(0,0,.30*k);q=1+.07*(k-.45);r.scale=(1/q**.5,1/q**.5,q);r.rotation_euler=(0,.10*S(t*5.4),.28*S(t*2.2))
go('s3',N,fn,14,look='AgX - Medium High Contrast')
