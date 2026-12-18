import torch
if not hasattr(torch.jit, "script"): torch.jit.script = lambda f: f
import glob, json, soundfile as sf
from style_bert_vits2.nlp import bert_models
from style_bert_vits2.constants import Languages
from style_bert_vits2.tts_model import TTSModel
M="/tmp/claude-0/s/261536721667/scratchpad/sbv2_models"
_bm=bert_models.load_model(Languages.JP, f"{M}/bert"); _bm.float(); bert_models.load_tokenizer(Languages.JP, f"{M}/bert")
# Spoken text carries the pauses; assist text steers the emotion (wistful wonder -> overflowing feeling).
L={"l1":("この街では……星が、降る。","静かな夜に空を見上げると、胸の奥がきゅっとして、なつかしくて、少しだけ泣きたくなる。"),
   "l2":("あの夜……わたしは、星を、つかまえた。","胸がいっぱいで、涙がこぼれそうなくらい、うれしくて、せつなかった。ずっと、忘れない。")}
jobs={"amitaro":[("01",1.0),("02",1.0),("03",1.0),("04",1.0),("Neutral",1.0)],"ami":[("よふかし",1.0),("Neutral",1.0)]}
meta=[]
for v,styles in jobs.items():
    d=f"{M}/{v}"; w=glob.glob(f"{d}/*.safetensors")[0]
    m=TTSModel(model_path=w,config_path=f"{d}/config.json",style_vec_path=f"{d}/style_vectors.npy",device="cpu")
    for st,sw in styles:
        for seed in (1,2,3):
            for k,(t,a) in L.items():
                torch.manual_seed(seed)
                try:
                    sr,au=m.infer(text=t,language=Languages.JP,style=st,style_weight=sw,sdp_ratio=0.5,noise=0.7,noise_w=0.9,length=1.1,
                                  assist_text=a,assist_text_weight=0.7,use_assist_text=True,intonation_scale=1.15,
                                  pitch_scale=(0.95 if v=="ami" else 1.0))
                    fn=f"anime/sb3/{v}_{st}_s{seed}_{k}.wav"; sf.write(fn,au,sr); meta.append(fn)
                except Exception as e: print("ERR",v,st,k,repr(e)[:300],flush=True)
print("generated",len(meta))
