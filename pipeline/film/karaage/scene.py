# 「最後の1個」サイレント3Dショート（Blender Cycles）。python3 scene.py [still F | render]
import bpy,bmesh,math,sys,os
from mathutils import Vector
D=os.path.dirname(os.path.abspath(__file__)); FPS=24; END=456
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene; sc.render.fps=FPS; sc.frame_start=0; sc.frame_end=END
sc.render.engine='CYCLES'; sc.cycles.device='CPU'; sc.cycles.samples=int(os.environ.get('SPP',20)); sc.cycles.use_denoising=True
sc.cycles.max_bounces=4; sc.cycles.diffuse_bounces=2; sc.cycles.glossy_bounces=2; sc.cycles.transmission_bounces=2; sc.render.use_persistent_data=True
sc.render.resolution_x=int(os.environ.get('RX',576)); sc.render.resolution_y=int(os.environ.get('RY',1024)); sc.view_settings.view_transform='Standard'; sc.view_settings.exposure=-1.1; sc.view_settings.look='None'
def mat(name,col,rough=.5,sss=0,metal=0,emit=None,es=0):
  m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
  b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
  if sss: b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.1,.05,.03)
  if emit: b.inputs['Emission Color'].default_value=(*emit,1); b.inputs['Emission Strength'].default_value=es
  return m
def obj_add(o,m=None,parent=None,smooth=True):
  if m: o.data.materials.append(m)
  if smooth and o.type=='MESH':
    for p in o.data.polygons: p.use_smooth=True
  if parent: o.parent=parent
  return o
def sphere(name,r,loc,scale=(1,1,1),m=None,parent=None,seg=48):
  bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=loc,segments=seg,ring_count=seg//2); o=bpy.context.object; o.name=name; o.scale=scale; return obj_add(o,m,parent)
def empty(name,loc=(0,0,0),parent=None):
  o=bpy.data.objects.new(name,None); sc.collection.objects.link(o); o.location=loc; o.parent=parent; return o
def key(o,f,**kw):
  for k,v in kw.items(): setattr(o,k,v); o.keyframe_insert(data_path=k,frame=f)
# ---------- 部屋 ----------
wood=mat('wood',(.42,.24,.12),.45); m=wood; nt=m.node_tree; n=nt.nodes.new('ShaderNodeTexWave'); n.inputs['Scale'].default_value=3; n.inputs['Distortion'].default_value=6; n.bands_direction='X'
cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(.30,.16,.07,1); cr.color_ramp.elements[1].color=(.55,.33,.17,1)
nt.links.new(n.outputs['Fac'],cr.inputs[0]); nt.links.new(cr.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
bpy.ops.mesh.primitive_cube_add(location=(0,0.1,.72)); t=bpy.context.object; t.scale=(1.0,.55,.03); obj_add(t,wood,smooth=False)
bv=t.modifiers.new('b','BEVEL'); bv.width=.01; bv.segments=3
bpy.ops.mesh.primitive_plane_add(size=30,location=(0,0,0)); obj_add(bpy.context.object,mat('floor',(.35,.25,.18),.6))
bpy.ops.mesh.primitive_plane_add(size=30,location=(0,2.6,0),rotation=(math.pi/2,0,0)); obj_add(bpy.context.object,mat('wall',(.85,.72,.55),.9))
bpy.ops.mesh.primitive_plane_add(size=1,location=(-0.9,2.58,1.7),rotation=(math.pi/2,0,0)); w=bpy.context.object; w.scale=(1.1,1.2,1); obj_add(w,mat('win',(1,1,1),emit=(.75,.88,1),es=6))
for x in(-0.9,):
  for (sx,sz,lx,lz) in[(1.2,.05,x,2.32),(1.2,.05,x,1.08),(.05,1.3,x-.57,1.7),(.05,1.3,x+.57,1.7),(.04,1.3,x,1.7),(1.2,.04,x,1.7)]:
    bpy.ops.mesh.primitive_cube_add(location=(lx,2.55,lz)); f=bpy.context.object; f.scale=(sx/2,.02,sz/2); obj_add(f,mat('frame',(.95,.95,.92),.5),smooth=False)
bpy.ops.mesh.primitive_cylinder_add(radius=.005,depth=1.0,location=(0,.15,2.55)); obj_add(bpy.context.object,mat('cord',(.05,.05,.05)))
bpy.ops.mesh.primitive_cone_add(radius1=.28,radius2=.06,depth=.22,location=(0,.15,2.0)); obj_add(bpy.context.object,mat('shade',(.9,.55,.2),.4))
sphere('bulb',.06,(0,.15,1.92),m=mat('bulb',(1,1,1),emit=(1,.75,.45),es=30))
bpy.ops.object.light_add(type='POINT',location=(0,.15,1.85)); L=bpy.context.object; L.data.energy=120; L.data.color=(1,.8,.55); L.data.shadow_soft_size=.15
bpy.ops.object.light_add(type='AREA',location=(-1.5,-2.2,2.6)); L=bpy.context.object; L.data.energy=260; L.data.size=2.5; L.rotation_euler=(math.radians(55),0,math.radians(-35))
bpy.ops.object.light_add(type='AREA',location=(-0.9,2.3,1.7),rotation=(math.radians(-90),0,0)); L=bpy.context.object; L.data.energy=200; L.data.size=1.2; L.data.color=(.8,.9,1)
wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; wd.node_tree.nodes['Background'].inputs[0].default_value=(.25,.2,.17,1); wd.node_tree.nodes['Background'].inputs[1].default_value=.6
# ---------- 食卓 ----------
white=mat('plate',(.95,.95,.93),.15)
def plate(loc,r=.17):
  bpy.ops.mesh.primitive_cylinder_add(radius=r,depth=.018,location=loc,vertices=64); p=bpy.context.object; obj_add(p,white)
  b=p.modifiers.new('b','BEVEL'); b.width=.006; b.segments=3; return p
plate((0,0,.759))
kara=mat('kara',(.55,.27,.07),.38); nt=kara.node_tree; nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=60; nz.inputs['Detail'].default_value=8
cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.elements[0].color=(.18,.06,.01,1); cr.color_ramp.elements[1].color=(.75,.36,.05,1)
nt.links.new(nz.outputs['Fac'],cr.inputs[0]); nt.links.new(cr.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
bm=nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value=.6; nt.links.new(nz.outputs['Fac'],bm.inputs['Height']); nt.links.new(bm.outputs['Normal'],nt.nodes['Principled BSDF'].inputs['Normal'])
nt.nodes['Principled BSDF'].inputs['Coat Weight'].default_value=.15
def karaage(name,loc,s=1):
  bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5,radius=.05*s,location=loc); k=bpy.context.object; k.name=name; k.scale=(1.15,1,.8)
  tx=bpy.data.textures.new(name+'t','CLOUDS'); tx.noise_scale=.04; d=k.modifiers.new('d','DISPLACE'); d.texture=tx; d.strength=.018*s
  tx2=bpy.data.textures.new(name+'t2','VORONOI'); tx2.noise_scale=.02; d2=k.modifiers.new('d2','DISPLACE'); d2.texture=tx2; d2.strength=.006*s
  return obj_add(k,kara)
K=karaage('karaage',(0,0,.80))
leaf=mat('leaf',(.25,.6,.12),.5,sss=.2)
bpy.ops.mesh.primitive_uv_sphere_add(radius=.07,location=(-.07,.06,.775)); lf=bpy.context.object; lf.scale=(1.3,.9,.12); obj_add(lf,leaf)
bpy.ops.mesh.primitive_cylinder_add(radius=.035,depth=.03,location=(.09,.06,.78),rotation=(0,math.pi/2,0),vertices=32); lm=bpy.context.object
bme=bmesh.new(); bme.from_mesh(lm.data); bmesh.ops.bisect_plane(bme,geom=bme.verts[:]+bme.edges[:]+bme.faces[:],plane_co=(0,0,0),plane_no=(1,0,0),clear_inner=True); bme.to_mesh(lm.data); bme.free()
lm.rotation_euler=(0,math.pi/2,0.5); obj_add(lm,mat('lemon',(1,.85,.1),.35,sss=.3))
def bowl(loc):
  bpy.ops.mesh.primitive_uv_sphere_add(radius=.08,location=(loc[0],loc[1],loc[2]+.07)); b=bpy.context.object
  bme=bmesh.new(); bme.from_mesh(b.data); bmesh.ops.bisect_plane(bme,geom=bme.verts[:]+bme.edges[:]+bme.faces[:],plane_co=(0,0,0),plane_no=(0,0,1),clear_outer=True); bme.to_mesh(b.data); bme.free()
  s=b.modifiers.new('s','SOLIDIFY'); s.thickness=.006; obj_add(b,mat('bowl',(.95,.93,.9),.2))
  sphere('rice',.072,(loc[0],loc[1],loc[2]+.075),(1,1,.45),mat('rice',(.97,.96,.92),.6,sss=.3))
bowl((-.42,.3,.735)); bowl((.42,.3,.735))
for x in(-.42,.42):
  for dx in(-.012,.012):
    bpy.ops.mesh.primitive_cylinder_add(radius=.004,depth=.22,location=(x+.13+dx,.18,.745),rotation=(math.pi/2,0,0.2)); obj_add(bpy.context.object,mat('hashi',(.15,.05,.03),.4))
# ---------- キャラ（オリジナルのおもち型） ----------
dark=mat('dark',(.02,.02,.02),.3); ew=mat('eyew',(.97,.97,.97),.15); hl=mat('hl',(1,1,1),emit=(1,1,1),es=3); pink=mat('pink',(1,.45,.5),.6)
def chara(name,x,rotz,col):
  skin=mat(name+'skin',col,.45,sss=.25)
  P=empty(name+'_pivot',(x,.78,.52)); P.rotation_euler=(0,0,rotz)
  body=sphere(name+'body',.3,(0,0,.38),(1,.9,1.25),skin,P,64)
  eyes=[];lids=[]
  look=empty(name+'_look',(0,0,0),P)
  for ex in(-.1,.1):
    e=sphere(name+'eye',.072,(ex,-.235,.5),(1,.6,1),ew,P)
    pu=sphere(name+'pupil',.042,(ex,-.272,.5),(1,.45,1),dark,look)
    sphere(name+'hl',.012,(ex+.015,-.29,.52),(1,1,1),hl,look)
    lid=sphere(name+'lid',.082,(ex,-.235,.5),(1,.72,1),skin,P)
    bme=bmesh.new(); bme.from_mesh(lid.data); bmesh.ops.bisect_plane(bme,geom=bme.verts[:]+bme.edges[:]+bme.faces[:],plane_co=(0,0,0),plane_no=(0,0,1),clear_inner=True); bme.to_mesh(lid.data); bme.free()
    lids.append(lid)
  brows=[]
  for ex in(-.1,.1):
    bpy.ops.mesh.primitive_cube_add(location=(ex,-.27,.615)); b=bpy.context.object; b.scale=(.045,.01,.011); obj_add(b,dark,P,False); bb=b.modifiers.new('b','BEVEL'); bb.width=.008; bb.segments=3; brows.append(b)
  for ex in(-.17,.17): sphere(name+'cheek',.035,(ex,-.235,.43),(1,.3,.6),pink,P)
  mo=sphere(name+'mouthO',.03,(0,-.265,.40),(1.2,.4,1),dark,P)
  bpy.ops.mesh.primitive_torus_add(major_radius=.032,minor_radius=.007,location=(0,-.268,.415)); sm=bpy.context.object
  bme=bmesh.new(); bme.from_mesh(sm.data); bmesh.ops.bisect_plane(bme,geom=bme.verts[:]+bme.edges[:]+bme.faces[:],plane_co=(0,0,0),plane_no=(0,1,0),clear_outer=True); bme.to_mesh(sm.data); bme.free()
  sm.rotation_euler=(math.pi/2,0,0); obj_add(sm,dark,P)
  arms=[]
  for s in(-1,1):
    a=empty(name+'_arm',(s*.27,-.02,.36),P); sphere(name+'armm',.05,(0,0,-.1),(1,1,2.0),skin,a,32); arms.append(a)
  return dict(P=P,look=look,lids=lids,brows=brows,mo=mo,sm=sm,arms=arms)
A=chara('A',-.46,math.radians(22),(1,.62,.42)); B=chara('B',.46,math.radians(-22),(.55,.85,.7))
# 表情ヘルパ
def lids(c,f,a):
  for l in c['lids']: key(l,f,rotation_euler=(a,0,0))
OPEN,HALF,NARROW,CLOSED=-1.57,0.0,.35,1.5
def look(c,f,x,z): key(c['look'],f,location=(x,-0.0 if True else 0,z))
def mouth(c,f,kind):
  key(c['mo'],f,scale=(1.2,.4,1) if kind=='O' else (.001,.001,.001)); key(c['sm'],f,scale=(1,1,1) if kind=='smile' else (.001,.001,.001))
def brow(c,f,a,dz=0):
  for i,b in enumerate(c['brows']): key(b,f,rotation_euler=(0,(1 if i==0 else -1)*a,0),location=(b.location.x,b.location.y,.615+dz))
def bow(c,f,a): key(c['P'],f,rotation_euler=(a,0,c['P'].rotation_euler.z))
def arm(c,i,f,rx,rz=0): key(c['arms'][i],f,rotation_euler=(rx,0,rz))
for c in(A,B):
  lids(c,0,OPEN); look(c,0,0,0); mouth(c,0,'smile'); brow(c,0,0); bow(c,0,0); arm(c,0,0,0,0); arm(c,1,0,0,0)
def blink(c,f): lids(c,f-1,OPEN); lids(c,f+1,CLOSED); lids(c,f+3,OPEN)
# ---- 演技（24fps） ----
# S2 60-120: プレートを見る→相手を見る
for c,s in((A,1),(B,-1)):
  look(c,70,0,0); look(c,76,.012*s,-.022); look(c,98,.012*s,-.022); look(c,104,.022*s,0); blink(c,86)
  mouth(c,98,'smile'); mouth(c,104,'none')
# S3 120-168: Aが「どうぞ」B「いえいえ」
arm(A,1,122,0,0); arm(A,1,132,-1.2,.5); arm(A,1,158,-1.2,.5); arm(A,1,166,0,0); mouth(A,122,'smile'); mouth(A,132,'smile')
arm(B,0,140,0,0); arm(B,0,148,-1.4,-.2); arm(B,0,150,-1.4,.2); arm(B,0,152,-1.4,-.2); arm(B,0,154,-1.4,.2); arm(B,0,156,-1.4,-.2); arm(B,0,162,0,0)
brow(B,140,0); brow(B,146,-.35,.01)
# S4 168-264: おじぎ合戦（だんだん速く）
seq=[(A,168,18),(B,186,14),(A,200,10),(B,210,8),(A,218,6),(B,224,6)]
for c,f,d in seq: bow(c,f,0); bow(c,f+d//2,.45); bow(c,f+d,0)
f=230
while f<258:
  for c,o in((A,0),(B,2)): bow(c,f+o,0); bow(c,f+o+2,.45); bow(c,f+o+4,0)
  f+=4
for c in(A,B): bow(c,258,0); bow(c,264,.75); lids(c,256,OPEN); lids(c,262,CLOSED); mouth(c,262,'smile')
# S5 264-312: ねこの手がからあげを取る
paw=empty('paw',(1.6,-.02,.80)); 
orange=mat('cat',(.9,.32,.04),.7,sss=.05)
bpy.ops.mesh.primitive_cylinder_add(radius=.04,depth=1.2,location=(.6,0,0),rotation=(0,math.pi/2,0)); arm_o=bpy.context.object; obj_add(arm_o,orange,paw)
sphere('pawball',.055,(0,0,0),(1.1,1,.8),orange,paw)
for (px,py) in[(-.04,0),(-.03,.03),(-.03,-.03)]: sphere('bean',.013,(px,py,-.035),(1,1,.5),pink,paw)
for i in range(4):
  bpy.ops.mesh.primitive_torus_add(major_radius=.042,minor_radius=.006,location=(.12+i*.1,0,0),rotation=(0,math.pi/2,0)); obj_add(bpy.context.object,mat('stripe',(.35,.1,.01),.7),paw)
key(paw,0,location=(1.6,-.02,.80)); key(paw,268,location=(1.6,-.02,.80)); key(paw,276,location=(.06,-.02,.83)); key(paw,282,location=(.04,-.02,.82)); key(paw,294,location=(1.6,-.02,.86))
key(K,0,location=(0,0,.80)); key(K,282,location=(0,0,.80)); key(K,294,location=(1.56,-.02,.86))
# S6 312-396: 顔を上げる→空の皿→ガーン→見つめ合う→カメラ目線
for c,s in((A,1),(B,-1)):
  bow(c,330,.75); bow(c,350,0); lids(c,340,CLOSED); lids(c,346,OPEN); look(c,340,.022*s,0); look(c,348,.012*s,-.025); mouth(c,348,'smile')
  lids(c,352,OPEN); brow(c,352,0); mouth(c,354,'none'); mouth(c,358,'O'); brow(c,358,-.45,.03); key(c['P'],352,scale=(1,1,1)); key(c['P'],356,scale=(1.08,1.08,.9)); key(c['P'],360,scale=(.95,.95,1.1)); key(c['P'],364,scale=(1,1,1))
  look(c,368,.012*s,-.025); look(c,374,.022*s,0); look(c,386,.022*s,0); look(c,392,0,-.005)
  blink(c,380)
for c in(A,B): lids(c,400,OPEN); lids(c,410,NARROW); brow(c,400,-.45,.03); brow(c,410,.3,-.01)
# ---------- カメラ ----------
cam_d=bpy.data.cameras.new('cam'); cam=bpy.data.objects.new('cam',cam_d); sc.collection.objects.link(cam); sc.camera=cam
cam_d.lens=35; cam_d.dof.use_dof=True; cam_d.dof.aperture_fstop=2.2
tgt=empty('tgt'); tc=cam.constraints.new('TRACK_TO'); tc.target=tgt; tc.track_axis='TRACK_NEGATIVE_Z'; tc.up_axis='UP_Y'; cam_d.dof.focus_object=tgt
WIDE=((0,-2.75,1.45),(0,.45,.98)); PLATE=((0,-.62,1.02),(0,0,.80)); 
def shot(f0,f1,c0,c1,fstop=2.2,lens=35):
  for f,c in((f0,c0),(f1,c1)): key(cam,f,location=c[0]); key(tgt,f,location=c[1])
  cam_d.lens=lens; cam_d.keyframe_insert('lens',frame=f0); cam_d.dof.aperture_fstop=fstop; cam_d.dof.keyframe_insert('aperture_fstop',frame=f0)
shot(0,59,((0,-.7,1.04),(0,0,.80)),((0,-.56,.98),(0,0,.80)),1.6)
shot(60,119,((0,-2.3,1.38),(0,.5,1.0)),((0,-2.05,1.34),(0,.5,1.0)),3.5)
shot(120,167,((-.5,-1.7,1.3),(-.1,.5,1.0)),((-.4,-1.6,1.28),(-.05,.5,1.0)),2.8)
shot(168,263,((0,-2.2,1.36),(0,.5,1.0)),((0,-1.8,1.32),(0,.5,1.0)),3.5)
shot(264,311,((0,-.62,1.0),(0,0,.80)),((0,-.62,1.0),(0,0,.80)),2.0)
shot(312,365,((0,-2.4,1.4),(0,.45,.98)),((0,-2.1,1.36),(0,.45,1.0)),3.5)
shot(366,395,((0,-1.6,1.32),(0,.7,1.0)),((0,-1.4,1.3),(0,.7,1.0)),3.2)
shot(396,456,((0,-2.0,1.36),(0,.5,1.0)),((0,-1.9,1.36),(0,.5,1.0)),3.5)
# カットは一瞬で切り替える
CUTS=[60,120,168,264,312,366,396]
def fix_cuts(o):
  ad=o.animation_data
  if not(ad and ad.action): return
  fcs=getattr(ad.action,'fcurves',None)
  if fcs is None:
    fcs=[fc for l in ad.action.layers for s in l.strips for cb in s.channelbags for fc in cb.fcurves]
  for fc in fcs:
    for kp in fc.keyframe_points:
      if int(kp.co.x)+1 in CUTS: kp.interpolation='CONSTANT'
for o in(cam,tgt,cam_d): fix_cuts(o)
mode=sys.argv[1] if len(sys.argv)>1 else 'still'
if mode=='still':
  for f in sys.argv[2].split(','):
    sc.frame_set(int(f)); sc.render.filepath=f'{D}/out/still_{f}.png'; bpy.ops.render.render(write_still=True)
else:
  a,b=int(sys.argv[2]),int(sys.argv[3]); sc.frame_start=a; sc.frame_end=b; sc.render.filepath=f'{D}/out/f_'; sc.render.image_settings.file_format='PNG'
  bpy.ops.render.render(animation=True)
