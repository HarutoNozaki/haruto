# python3 clipcheck.py <話> [何コマおき=4] … 全カットのめり込みと、手のふるえをしらべる（4つ同時に計算。4なら全コマ）
import json,subprocess,sys,collections,os,math
ep=sys.argv[1];n=int(sys.argv[2]) if len(sys.argv)>2 else 4;env={**os.environ,'NODE_PATH':subprocess.check_output(['npm','root','-g'],text=True).strip()}
O=[k*n//4 for k in range(4)];ps=[subprocess.Popen(['node','render.mjs',ep,'probe',str(o),str(n)],env=env) for o in O];[p.wait() for p in ps]
D=collections.defaultdict(lambda:[0,0,0]);F={}
for o in O:
    for i,f in enumerate(json.load(open(f'{ep}/out/probe{o}.json'))):
        if not f:continue
        *f,h,sc=f;F[i*n+o]=(h,sc)
        for li,key,d in f:
            q=D[(li,key)];q[1]+=1
            if d>q[0]:q[0]=d;q[2]=round((i*n+o)/30,2)
print('コマ',len(F),'めり込み',len(D),'件')
for (li,key),(d,c,t) in sorted(D.items()):print(li,key,f'{d*100:.1f}cm',f'{c}コマ',f't={t}')
J=[]
for i in sorted(F):
    if i-1 in F and i+1 in F and F[i-1][1]==F[i][1]==F[i+1][1]:
        for w,p in F[i][0].items():
            a,b=F[i-1][0].get(w),F[i+1][0].get(w)
            if a and b:
                for s in(0,3):
                    d1=[p[s+j]-a[s+j] for j in range(3)];d2=[b[s+j]-p[s+j] for j in range(3)];l1,l2=math.hypot(*d1),math.hypot(*d2)
                    if l1>.035 and l2>.035 and sum(x*y for x,y in zip(d1,d2))<-.3*l1*l2:J.append((round(i/30,2),F[i][1],w,'LR'[s//3],round(l1,2),round(l2,2)))
if n==4:J=[j for j in J if max(j[4],j[5])>.09];print('手のふるえ（9cm以上）',len(J),*J,sep='\n')
