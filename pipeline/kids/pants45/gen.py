import sys,os,time,json,shutil,glob
R=os.getcwd()   # repo/（ACE-Step。checkpoints をリンク）と out/ がある作業フォルダで実行
sys.path.insert(0,R+'/repo')
os.environ.update(HF_HUB_OFFLINE='1',TRANSFORMERS_OFFLINE='1',TOKENIZERS_PARALLELISM='false')
import torch;torch.set_num_threads(4)
from acestep.handler import AceStepHandler
from acestep.inference import GenerationParams,GenerationConfig,generate_music
jobs=json.load(open(sys.argv[1]));t0=time.time();h=AceStepHandler()
m,ok=h.initialize_service(project_root=R+'/repo',config_path='acestep-v15-turbo',device='cpu',offload_to_cpu=False);print('INIT',ok,m,round(time.time()-t0),flush=True)
if not ok:sys.exit(1)
if os.environ.get('BF16','1')=='1':
    h.dtype=torch.bfloat16;h.model=h.model.to(torch.bfloat16)
    for n in('generate_audio','prepare_condition','tokenize','detokenize'):
        f=getattr(h.model,n,None)
        if f is None:continue
        def g(*a,_f=f,**k):
            t=time.time()
            with torch.autocast('cpu',dtype=torch.bfloat16):o=_f(*a,**k)
            print('   ',_f.__name__,round(time.time()-t,1),'s',flush=True);return o
        setattr(h.model,n,g)
    print('bf16',flush=True)
for j in jobs:
    t0=time.time();name=j.pop('name');d=R+'/out/'+name;os.makedirs(d,exist_ok=True)
    r=generate_music(h,None,GenerationParams(thinking=False,use_cot_metas=False,use_cot_caption=False,use_cot_language=False,**j),GenerationConfig(batch_size=1,use_random_seed=False,seeds=[j.get('seed',1)],audio_format='wav'),save_dir=d)
    f=sorted(glob.glob(d+'/*.wav'),key=os.path.getmtime);print('DONE',name,getattr(r,'success',None),getattr(r,'error',None),f[-1:] ,round(time.time()-t0),'s',flush=True)
    if f:os.replace(f[-1],R+f'/out/{name}.wav')
