import torch
if not hasattr(torch.jit, "script"): torch.jit.script = lambda f: f
import sys, numpy as np
import soundfile as sf
from style_bert_vits2.nlp import bert_models
from style_bert_vits2.constants import Languages
from style_bert_vits2.tts_model import TTSModel
M="/tmp/claude-0/s/261536721667/scratchpad/sbv2_models"
_bm=bert_models.load_model(Languages.JP, f"{M}/bert"); _bm.float(); bert_models.load_tokenizer(Languages.JP, f"{M}/bert")
voices={"F1":"jvnv-F1-jp/jvnv-F1-jp_e160_s14000.safetensors","F2":"jvnv-F2-jp/jvnv-F2_e166_s20000.safetensors"}
lines={"l1":"この街では、星が降る。","l2":"あの夜、わたしは、星をつかまえた。"}
styles=[("Neutral",1.0),("Sad",2.0),("Happy",1.5)]
for v,p in voices.items():
    d=f"{M}/jvnv/"+p.split("/")[0]
    m=TTSModel(model_path=f"{M}/jvnv/{p}",config_path=f"{d}/config.json",style_vec_path=f"{d}/style_vectors.npy",device="cpu")
    print(v, list(m.style2id.keys()) if hasattr(m,"style2id") else "", flush=True)
    for st,w in styles:
        for k,t in lines.items():
            sr,a=m.infer(text=t,language=Languages.JP,style=st,style_weight=w,sdp_ratio=0.3,noise=0.6,noise_w=0.8,length=1.1)
            sf.write(f"anime/sb/{v}_{st}_{k}.wav",a,sr); print(v,st,k,len(a)/sr,flush=True)
