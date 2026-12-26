# python3 shotsheet.py <話> a b [ずらし] … せりふ a〜b の「言い始め+.5秒（短い文は半分）」の絵を1枚にまとめる
import json,sys,subprocess
ep,a,b=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);L=json.load(open(ep+'/tl.json'))['lines'];f=float(sys.argv[4]) if len(sys.argv)>4 else .55
T=[f"{l['t']+l['d']*f:.2f}" for l in L[a:b+1]];subprocess.run(['./sheet.sh',ep,f's{a}_{b}',*T],check=True)
