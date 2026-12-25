# 4体それぞれに dance45/check_motion.py をかける
import json,os,subprocess,sys
P=json.load(open('pants45/out/probe.json'));tl=json.load(open('pants45/tl.json'))
for n in('dozo','hoppo','waddo','ribbo'):
    d='pants45/out/chk_'+n;os.makedirs(d+'/out',exist_ok=True);json.dump([p[n] for p in P],open(d+'/out/probe.json','w'))
    json.dump(dict(tl,words=[w for w in tl['words'] if w['b']<34 or w['b']>=58]),open(d+'/tl.json','w'));r=subprocess.run([sys.executable,'dance45/check_motion.py',d],capture_output=True,text=True);print('==',n,r.stdout,r.stderr[-300:])
