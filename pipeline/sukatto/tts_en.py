# 英語版のTTS（Kokoro ONNX）。python3 tts_en.py <dir>  ※モデルは KOKORO_DIR（onnx/model_quantized.onnx と voices.npz）
import json,sys,os,subprocess,soundfile as sf
from kokoro_onnx import Kokoro
D=sys.argv[1]; K=os.environ.get('KOKORO_DIR',os.path.expanduser('~/.cache/kokoro'))
k=Kokoro(f'{K}/onnx/model_quantized.onnx',f'{K}/voices.npz'); SP=float(os.environ.get('SPEED','1.12'))
L=[l.rstrip('\n').split('|') for l in open(f'{D}/lines.txt',encoding='utf-8') if l.strip()]
out=[]
for i,(img,v,txt,tel,*fx) in enumerate(L):
  a,sr=k.create(txt,voice=v,speed=SP,lang='en-us'); p=f'{D}/audio/l%02d.wav'%i; sf.write(p,a,sr)
  out.append(dict(img=img,spk=v,text=txt,tel=tel.replace('\\n','\n'),dur=len(a)/sr,fxs=fx[0] if fx else ''))
json.dump(out,open(f'{D}/audio/lines.json','w'),ensure_ascii=False,indent=1)
cf=json.load(open(f'{D}/config.json'))
a,sr=k.create(cf.get('outro_line','Subscribe for a new story every day!'),voice=cf.get('outro_spk','af_heart'),speed=SP,lang='en-us'); sf.write(f'{D}/audio/outro.wav',a,sr)
print(sum(o['dur'] for o in out),'outro',len(a)/sr)
