import json,wave
T=json.load(open('timing.json'));sr=48000;b=bytearray(int((T[-1]['t']+T[-1]['d']+.4)*sr)*2)
for i,x in enumerate(T):
    w=wave.open(f'voice/{i:02d}.wav');d=w.readframes(w.getnframes());s=int(x['t']*sr)*2;d=d[:len(b)-s];b[s:s+len(d)]=d
w=wave.open('narration.wav','wb');w.setparams((1,2,sr,0,'NONE',''));w.writeframes(bytes(b))
