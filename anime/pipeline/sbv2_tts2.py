import torch
if not hasattr(torch.jit, "script"): torch.jit.script = lambda f: f
import glob, soundfile as sf
from style_bert_vits2.nlp import bert_models
from style_bert_vits2.constants import Languages
from style_bert_vits2.tts_model import TTSModel
M="/tmp/claude-0/s/261536721667/scratchpad/sbv2_models"
_bm=bert_models.load_model(Languages.JP, f"{M}/bert"); _bm.float(); bert_models.load_tokenizer(Languages.JP, f"{M}/bert")
lines={"l1":"この街では、星が降る。","l2":"あの夜、わたしは、星をつかまえた。"}
jobs={"ami":[("Neutral",1.0),("よふかし",1.0),("ノーマル",1.0)],"amitaro":[("Neutral",1.0),("02",1.0)],"rikka":[("Neutral",1.0)],"tsuku":[("Neutral",1.0)]}
for v,styles in jobs.items():
    d=f"{M}/{v}"; w=[p for p in glob.glob(f"{d}/*.safetensors")][0]
    m=TTSModel(model_path=w,config_path=f"{d}/config.json",style_vec_path=f"{d}/style_vectors.npy",device="cpu")
    for st,sw in styles:
        for k,t in lines.items():
            try:
                sr,a=m.infer(text=t,language=Languages.JP,style=st,style_weight=sw,sdp_ratio=0.25,noise=0.6,noise_w=0.8,length=1.05)
                fn=f"anime/sb2/{v}_{st}_{k}.wav"; sf.write(fn,a,sr); print("OK",fn,round(len(a)/sr,2),flush=True)
            except Exception as e: print("ERR",v,st,k,repr(e)[:200],flush=True)
