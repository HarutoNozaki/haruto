# ⑤アニメ調（2色のかげ＋黒い線）
from mame import *
reset('#BFE6FF',.0,bg='#6CC6F7');N=40
def toon(a,b,th=.42):
    m=bpy.data.materials.new('t');m.use_nodes=True;nt=m.node_tree;n=nt.nodes;l=nt.links;n.clear();o=n.new('ShaderNodeOutputMaterial');g=n.new('ShaderNodeNewGeometry');d=n.new('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';d.inputs[1].default_value=V((-.50,-.62,.62)).normalized();l.new(g.outputs['Normal'],d.inputs[0]);r=n.new('ShaderNodeValToRGB');r.color_ramp.interpolation='CONSTANT';e=r.color_ramp.elements;e[0].color=(*rgb(b),1);e[1].position=th;e[1].color=(*rgb(a),1);mr=n.new('ShaderNodeMapRange');mr.inputs[1].default_value=-1;l.new(d.outputs['Value'],mr.inputs[0]);l.new(mr.outputs[0],r.inputs[0]);em=n.new('ShaderNodeEmission');l.new(r.outputs[0],em.inputs[0]);l.new(em.outputs[0],o.inputs[0]);return m
def flat(c_): return toon(c_,c_)
ink=bpy.data.materials.new('ink');ink.use_nodes=True;nt=ink.node_tree;n=nt.nodes;n.clear();o_=n.new('ShaderNodeOutputMaterial');mx=n.new('ShaderNodeMixShader');gg=n.new('ShaderNodeNewGeometry');em=n.new('ShaderNodeEmission');em.inputs[0].default_value=(*rgb('#2A1C24'),1);tp=n.new('ShaderNodeBsdfTransparent');nt.links.new(gg.outputs['Backfacing'],mx.inputs[0]);nt.links.new(tp.outputs[0],mx.inputs[2]);nt.links.new(em.outputs[0],mx.inputs[1]);nt.links.new(mx.outputs[0],o_.inputs[0])
def line(o,w=.028):
    o.data.materials.append(ink);m=o.modifiers.new('s','SOLIDIFY');s=sum(o.scale)/3;m.thickness=w/s;m.offset=1;m.use_flip_normals=True;m.material_offset=1;m.use_rim=False
r,P,a1,a2=mame(toon('#A6DF5A','#6FBB3E',.40),toon('#7CC544','#4E9A34',.45),flat('#FF9FA6'),flat('#2A1C24'),flat('#FFFFFF'),flat('#C23B4A'))
for o in P:
    c_=o.data.materials[0]
    if o in P[:3]+[a1,a2] or o.scale[2]<.63 and o.location[2]<-.9 or o.location[2]>1: line(o)
gd=sph(20,(0,3,-21.1),toon('#8FD65C','#5DB24B',.5),seg=128);line(gd,.05)
cw=toon('#FFFFFF','#CFEAFB',.47);cs=[]
for x,y,z,k in((-6.5,12,4.6,1.4),(4.8,13,5.4,1.7),(0,15,3.4,1.2)):
    e=empty((x,y,z));[line(sph(k*q,(dx*k,dy,dz*k),cw,seg=32,par=e),.05) for dx,dy,dz,q in((0,0,0,1),(1.05,.3,-.2,.75),(-1.1,.3,-.25,.7),(.5,-.2,.35,.7))];cs.append(e)
tk=toon('#9A6A3E','#73492A');tl=toon('#5DB65A','#358A4B',.45)
for x,y,k in((-3.9,4.2,1.1),(4.3,5.0,1.35),(6.5,8,1.5),(-6.4,8,1.4)):
    line(cyl(.16*k,1.5*k,(x,y,-1.1+.5*k),tk,seg=16),.03);[line(sph(q*k,(x+dx*k,y+dy,-1.1+dz*k),tl,seg=32),.04) for dx,dy,dz,q in((0,0,1.75,.72),(.45,.1,1.4,.5),(-.45,.1,1.4,.52))]
ye=flat('#FFE27A');[(sph(.10,(x,y,-.98),flat('#FFFFFF'),(1.3,1.3,.5),16),sph(.05,(x,y-.05,-.93),ye,seg=12)) for x,y in((-1.9,-1.2),(1.7,-1.5),(2.5,-.2),(-2.7,.2),(-1.2,-2.0))]
camera([(0,(.6,-8.6,.8)),(N,(-.6,-7.9,.7))],[(0,(0,0,.72)),(N,(0,0,.68))],46)
def fn(f,t):
    k=abs(S(t*4.6));q=1+.13*(k-.4);r.location=(0,0,.75*k);r.scale=(1/q**.5,1/q**.5,q);r.rotation_euler=(0,.12*S(t*4.6),.25*S(t*2.3));a1.location=(1.02,-.18,-.12+.40*k);a1.rotation_euler=(0,-.7-1.5*k,0);a2.location=(-1.02,-.18,-.12+.40*k);a2.rotation_euler=(0,.7+1.5*k,0)
    for i,e in enumerate(cs): e.location.x+=0
bpy.context.scene.cycles.transparent_max_bounces=16
go('s5',N,fn,24,view='Standard',step=2)
