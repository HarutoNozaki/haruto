import bpy,math,random,sys,os,shutil,time
import numpy as np
from mathutils import Vector as V, noise
HERE=os.path.dirname(os.path.abspath(__file__));FPS=24;S=math.sin;C=math.cos;PI=math.pi
def reset(world='studio',strength=1.0,bg=None,rot=0):
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU'
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links;n.clear()
    o=n.new('ShaderNodeOutputWorld');b=n.new('ShaderNodeBackground');b.inputs[1].default_value=strength
    if world in('studio','day'):
        e=n.new('ShaderNodeTexEnvironment');e.image=bpy.data.images.load(f'{HERE}/{world}.hdr');m=n.new('ShaderNodeMapping');m.inputs['Rotation'].default_value[2]=rot;t=n.new('ShaderNodeTexCoord');l.new(t.outputs['Generated'],m.inputs[0]);l.new(m.outputs[0],e.inputs[0]);l.new(e.outputs[0],b.inputs[0])
    else: b.inputs[0].default_value=(*rgb(world),1)
    if bg:   # カメラから見える背景だけ、ただの色
        b2=n.new('ShaderNodeBackground');b2.inputs[0].default_value=(*rgb(bg),1);x=n.new('ShaderNodeMixShader');lp=n.new('ShaderNodeLightPath');l.new(lp.outputs['Is Camera Ray'],x.inputs[0]);l.new(b.outputs[0],x.inputs[1]);l.new(b2.outputs[0],x.inputs[2]);l.new(x.outputs[0],o.inputs[0])
    else: l.new(b.outputs[0],o.inputs[0])
    return sc
def rgb(h):
    h=h.lstrip('#');f=lambda c:c/12.92 if c<=.04045 else((c+.055)/1.055)**2.4
    return tuple(f(int(h[i:i+2],16)/255) for i in(0,2,4))
def mat(col,rough=.5,metal=0,sss=0,trans=0,emit=0,coat=0,ior=1.45,alpha=1,bump=None,sssc=None,sheen=0):
    m=bpy.data.materials.new('m');m.use_nodes=True;p=m.node_tree.nodes['Principled BSDF'];I=p.inputs;I['Base Color'].default_value=(*rgb(col),1);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['IOR'].default_value=ior;I['Alpha'].default_value=alpha
    I['Subsurface Weight'].default_value=sss;I['Subsurface Radius'].default_value=sssc or(.3,.12,.08);I['Subsurface Scale'].default_value=.25;I['Transmission Weight'].default_value=trans;I['Coat Weight'].default_value=coat;I['Sheen Weight'].default_value=sheen
    if emit: I['Emission Color'].default_value=(*rgb(col),1);I['Emission Strength'].default_value=emit
    if bump:
        nt=m.node_tree;prev=None;tc=nt.nodes.new('ShaderNodeTexCoord')
        for sc_,st in bump:
            t=nt.nodes.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=sc_;t.inputs['Detail'].default_value=3;nt.links.new(tc.outputs['Object'],t.inputs['Vector']);b=nt.nodes.new('ShaderNodeBump');b.inputs['Strength'].default_value=st;b.inputs['Distance'].default_value=.05;nt.links.new(t.outputs[0],b.inputs['Height'])
            if prev: nt.links.new(prev.outputs[0],b.inputs['Normal'])
            prev=b
        nt.links.new(prev.outputs[0],I['Normal'])
    return m
def add(o,m=None,sm=True,par=None):
    if m: o.data.materials.clear();o.data.materials.append(m)
    if sm and o.type=='MESH': o.data.polygons.foreach_set('use_smooth',[True]*len(o.data.polygons))
    if par: o.parent=par
    return o
import bmesh
_C={}
def _me(k,f):   # 同じ形は1回だけ作る（bpy.ops は物が増えると遅い）
    if k in _C and _C[k].name in bpy.data.meshes: return _C[k].copy()
    bm=bmesh.new();f(bm);me=bpy.data.meshes.new('m');bm.to_mesh(me);bm.free();_C[k]=me;return me.copy()
def _ob(me,p,rot,par): o=bpy.data.objects.new('o',me);o.location=p;o.rotation_euler=rot;bpy.context.scene.collection.objects.link(o);o.parent=par;return o
def sph(r,p=(0,0,0),m=None,s=(1,1,1),seg=48,par=None,rot=(0,0,0)):
    o=_ob(_me(('s',seg,r),lambda bm:bmesh.ops.create_uvsphere(bm,u_segments=seg,v_segments=seg//2,radius=r)),p,rot,par);o.scale=s;return add(o,m)
def box(sx,sy,sz,p=(0,0,0),m=None,bev=.03,rot=(0,0,0),par=None):
    def f(bm):
        bmesh.ops.create_cube(bm,size=1)
        for v in bm.verts: v.co=(v.co.x*sx,v.co.y*sy,v.co.z*sz)
        if bev: bmesh.ops.bevel(bm,geom=bm.edges[:],offset=min(bev,sx*.45,sy*.45,sz*.45),segments=3,profile=.5,affect='EDGES')
    return add(_ob(_me(('b',sx,sy,sz,bev),f),p,rot,par),m,sm=False)
def cyl(r,h,p=(0,0,0),m=None,rot=(0,0,0),r2=None,seg=48,bev=0,par=None):
    def f(bm):
        bmesh.ops.create_cone(bm,cap_ends=True,segments=seg,radius1=r,radius2=r if r2 is None else r2,depth=h)
        if bev: bmesh.ops.bevel(bm,geom=[e for e in bm.edges if len(e.link_faces)==2 and any(len(q.verts)>4 for q in e.link_faces)],offset=bev,segments=3,profile=.5,affect='EDGES')
    o=add(_ob(_me(('c',r,h,r2,seg,bev),f),p,rot,par),m,sm=False);o.data.polygons.foreach_set('use_smooth',[len(f.vertices)<=4 for f in o.data.polygons]);return o
def tube(pts,r,m=None,cyc=False,res=12,rad=None):
    c=bpy.data.curves.new('c','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=res;c.resolution_u=10;c.use_fill_caps=True;s=c.splines.new('NURBS');s.points.add(len(pts)-1)
    for i,q in enumerate(pts): s.points[i].co=(*q,1);s.points[i].radius=rad[i] if rad else 1
    s.use_endpoint_u=not cyc;s.use_cyclic_u=cyc;s.order_u=4;o=bpy.data.objects.new('t',c);bpy.context.collection.objects.link(o)
    if m:c.materials.append(m)
    return o
def empty(p=(0,0,0)):
    o=bpy.data.objects.new('e',None);o.location=p;bpy.context.collection.objects.link(o);return o
def key(o,attr,fr): # fr=[(コマ,値)…]
    for f,v in fr: setattr(o,attr,v);o.keyframe_insert(attr,frame=f)
def light(kind,p,to,e,size=2,col='#FFFFFF'):
    d=bpy.data.lights.new('l',kind);d.energy=e;d.color=rgb(col)
    if kind=='AREA': d.size=size
    if kind=='SUN': d.angle=size
    o=bpy.data.objects.new('l',d);o.location=p;o.rotation_euler=(V(to)-V(p)).to_track_quat('-Z','Y').to_euler();bpy.context.collection.objects.link(o);return o
def camera(path,look,lens=50,fst=None,focus=None):
    d=bpy.data.cameras.new('c');d.lens=lens;o=bpy.data.objects.new('c',d);bpy.context.collection.objects.link(o);t=empty(look[0][1]);k=o.constraints.new('TRACK_TO');k.target=t;k.track_axis='TRACK_NEGATIVE_Z';k.up_axis='UP_Y';key(o,'location',path);key(t,'location',look);bpy.context.scene.camera=o
    if fst: d.dof.use_dof=True;d.dof.aperture_fstop=fst;d.dof.focus_object=focus or t
    return o
def go(name,n,fn=None,spp=20,view='AgX',look=None,step=1,res=(854,480)):
    sc=bpy.context.scene;r=sc.render;r.resolution_x,r.resolution_y=res;r.fps=FPS;c=sc.cycles;c.samples=spp;c.use_adaptive_sampling=True;c.adaptive_threshold=.09;step=max(step,2);spp=min(spp,10);c.samples=spp;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.max_bounces=4;c.diffuse_bounces=2;c.glossy_bounces=2;c.transmission_bounces=4;c.denoising_prefilter='FAST';c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=4;r.use_persistent_data=True;r.threads_mode='AUTO'
    sc.view_settings.view_transform=view
    if look: sc.view_settings.look=look
    r.image_settings.file_format='JPEG';r.image_settings.quality=94;os.makedirs(f'{HERE}/out/{name}',exist_ok=True);fr=[int(x) for x in os.environ['F'].split(',')] if os.environ.get('F') else range(0,n)
    for f in range(0,max(fr)+1) if os.environ.get('SIM') else fr:
        g=f//step*step
        if os.environ.get('SIM'): sc.frame_set(f)   # 物理は1コマずつ順番に進めないと計算されない
        sc.frame_set(g) if not os.environ.get('SIM') else None
        if fn: fn(g,g/FPS);bpy.context.view_layer.update()
        if f not in fr: continue
        p=f'{HERE}/out/{name}/{f:03d}.jpg'
        if os.path.exists(p) and not os.environ.get('F'): continue
        q0=f'{HERE}/out/{name}/{g:03d}.jpg'
        if g!=f and os.path.exists(q0): shutil.copy(q0,p);continue
        r.filepath=p;t0=time.time();bpy.ops.render.render(write_still=True);print('sec',f,round(time.time()-t0,1),flush=True)
