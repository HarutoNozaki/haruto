# python blender_seq.py scene.glb dir(anim.json) samples w h [最初 最後] … dir/b_0000.png を書く（途中から再開できる）
import bpy,sys,math,time
from mathutils import Vector
import json,os
src,dr,sp,W,H=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),int(sys.argv[5])
bpy.ops.wm.read_factory_settings(use_empty=True); sc=bpy.context.scene
bpy.ops.import_scene.gltf(filepath=src)
import addon_utils; addon_utils.enable('cycles')
sc.render.engine='CYCLES'; cy=sc.cycles; cy.device='CPU'; cy.samples=sp; cy.use_adaptive_sampling=True; cy.adaptive_threshold=.05; cy.use_denoising=True; cy.denoiser='OPENIMAGEDENOISE'; cy.max_bounces=3; cy.diffuse_bounces=2; cy.glossy_bounces=2; cy.transparent_max_bounces=14; cy.caustics_reflective=cy.caustics_refractive=False
lin=lambda h:tuple(((c/255/12.92) if c/255<=.04045 else ((c/255+.055)/1.055)**2.4) for c in bytes.fromhex(h))
def look(m):
    if not m.use_nodes: return
    b=next((n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'),None)
    if not b: return
    n=m.name.split('.')[0]; I=b.inputs
    def s(k,v):
        if k in I: I[k].default_value=v
    s('Metallic',0); s('Roughness',.55)
    h=n[2:8]
    if h in('e8483f','ffd23f','3f8fe8','35b6a6','f5f5f5','fafafa') and not n.endswith('_t'): s('Roughness',.4); s('Coat Weight',.6); s('Coat Roughness',.05)   # 車の塗装
    if h in('35506b','5b7f94'): s('Roughness',.05); s('Specular IOR Level',.9); s('Base Color',(*lin('1c2c3a' if h=='35506b' else '54707f'),1)); s('Coat Weight',1.)     # ガラス
    if h in('d6dae0','dfe4ea'): s('Metallic',1.); s('Roughness',.2)
    if h=='2e3038': s('Roughness',.85)
    if h=='ffd9b8': s('Subsurface Weight',.18); s('Subsurface Radius',(.09,.04,.02)); s('Roughness',.5)
    if h in('ff9a1f','3f9b4a'): s('Roughness',.35)
    if h=='6d7480': # アスファルト
        nt=m.node_tree; nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=60; nz.inputs['Detail'].default_value=8; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.35; tc=nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(tc.outputs['Object'],nz.inputs['Vector']); nt.links.new(nz.outputs['Fac'],bp.inputs['Height']); nt.links.new(bp.outputs['Normal'],I['Normal']); s('Roughness',.9); s('Base Color',(*lin('50555e'),1))
for m in bpy.data.materials: look(m)
for o in list(bpy.data.objects):
    if o.type=='LIGHT': bpy.data.objects.remove(o)
    elif o.type=='MESH':
        for p in o.data.polygons: pass
        if len(o.data.vertices)>40: o.data.shade_smooth() if hasattr(o.data,'shade_smooth') else None
w=bpy.data.worlds.new('W'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=next((n for n in nt.nodes if n.type=='BACKGROUND'),None) or nt.nodes.new('ShaderNodeBackground'); sky=nt.nodes.new('ShaderNodeTexSky')
types=[e.identifier for e in sky.bl_rna.properties['sky_type'].enum_items]; print('sky',types)
sky.sky_type='MULTIPLE_SCATTERING' if 'MULTIPLE_SCATTERING' in types else types[0]
sky.sun_elevation=math.radians(42); sky.sun_rotation=math.radians(140); sky.sun_disc=False
nt.links.new(sky.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=.11
ow=next((n for n in nt.nodes if n.type=='OUTPUT_WORLD'),None) or nt.nodes.new('ShaderNodeOutputWorld'); nt.links.new(bg.outputs[0],ow.inputs[0])
L=bpy.data.lights.new('sun','SUN'); L.energy=4.2; L.angle=math.radians(1.2); L.color=(1,.93,.82); so=bpy.data.objects.new('sun',L); sc.collection.objects.link(so); so.rotation_euler=Vector((-14,17+0,-26)).to_track_quat('-Z','Y').to_euler()
from mathutils import Matrix
C=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1))); CI=C.inverted()
A=json.load(open(dr+'/anim.json')); a0=int(sys.argv[6]) if len(sys.argv)>6 else 0; a1=int(sys.argv[7]) if len(sys.argv)>7 else len(A)
M=lambda e:Matrix([[e[r+4*c] for c in range(4)] for r in range(4)])
cd=bpy.data.cameras.new('c2'); co=bpy.data.objects.new('c2',cd); sc.collection.objects.link(co); sc.camera=co; cd.sensor_fit='VERTICAL'; cd.clip_end=500
ob={o.name:o for o in bpy.data.objects}; miss=[n for n in A[0]['m'] if n not in ob]; print('missing',len(miss),miss[:5])
def tree(o):
    yield o
    for c in o.children: yield from tree(c)
par={n:n.rsplit('_',1)[0] for n in A[0]['m'] if '_' in n}
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1); base=bpy.context.object; base.data.shade_smooth(); dm=bpy.data.materials.new('dust'); dm.use_nodes=True; pb=next(n for n in dm.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); pb.inputs['Base Color'].default_value=(.86,.80,.70,1); pb.inputs['Roughness'].default_value=1; nt=dm.node_tree; lw=nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs['Blend'].default_value=.35; iv=nt.nodes.new('ShaderNodeMapRange'); iv.inputs['From Min'].default_value=0; iv.inputs['From Max'].default_value=.75; iv.inputs['To Min'].default_value=.6; iv.inputs['To Max'].default_value=0; nt.links.new(lw.outputs['Facing'],iv.inputs['Value']); nt.links.new(iv.outputs['Result'],pb.inputs['Alpha']); base.data.materials.append(dm); base.visible_shadow=False; nd=max(len(f['dust']) for f in A); du=[base]
for i in range(nd): q=base.copy(); sc.collection.objects.link(q); du.append(q)
r=sc.render; r.resolution_x,r.resolution_y=W,H; r.resolution_percentage=100; r.image_settings.file_format='PNG'; r.use_persistent_data=True
sc.view_settings.view_transform='Khronos PBR Neutral'; sc.view_settings.exposure=-.15; cy.samples=sp; cy.sample_clamp_indirect=3
hid={}
for i in range(a0,a1):
    out=f'{dr}/b_{i:04d}.png'
    if os.path.exists(out) and os.path.getsize(out)>9999: continue
    f=A[i]; t=time.time()
    for n,e in f['m'].items():
        o=ob.get(n)
        if not o: continue
        o.matrix_local=C@M(e[1:])@CI
        if hid.get(n)!=e[0]:
            hid[n]=e[0]
            for c in tree(o): c.hide_render=not e[0]
    co.matrix_world=C@M(f['cam']); cd.angle=math.radians(f['fov'])
    for k,q in enumerate(du):
        if k<len(f['dust']): x,y,z,s=f['dust'][k]; q.location=(x,-z,y); q.scale=(s,s,s); q.hide_render=False
        else: q.hide_render=True
    r.filepath=out+'.tmp.png'; bpy.ops.render.render(write_still=True); os.replace(out+'.tmp.png',out); print('F',i,round(time.time()-t,1),flush=True)
