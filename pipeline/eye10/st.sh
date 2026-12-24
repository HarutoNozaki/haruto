# bash st.sh <出力名> "場面 秒,場面 秒,..."  → out/<名>.jpg
cd "$(dirname "$0")"; export NODE_PATH=$(npm root -g)
L=$(python3 -c "
import json,sys
S={s['id']:s for s in json.load(open('tl.json'))['shots']}
print(','.join(str(round(S[p.split()[0]]['t']+float(p.split()[1]),2)) for p in sys.argv[1].split(',')))" "$2")
timeout 100 node render.mjs still $L; cd out; montage $(for t in ${L//,/ }; do echo s_$t.jpg; done) -tile 4x -geometry 640x360+4+4 $1.jpg
