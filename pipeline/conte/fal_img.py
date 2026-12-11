# fal で画像生成/編集。python3 fal_img.py gen "<prompt>" out.png | edit in.png "<prompt>" out.png
import sys,json,urllib.request,base64
def call(model,body):
  r=urllib.request.Request('https://fal.run/'+model,data=json.dumps(body).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
  return json.loads(urllib.request.urlopen(r,timeout=300).read())
def save(res,out):
  u=res['images'][0]['url']
  data=base64.b64decode(u.split(',',1)[1]) if u.startswith('data:') else urllib.request.urlopen(u,timeout=120).read()
  open(out,'wb').write(data); print('saved',out)
if sys.argv[1]=='gen':
  save(call('fal-ai/nano-banana',{'prompt':sys.argv[2],'num_images':1,'output_format':'png','aspect_ratio':sys.argv[4] if len(sys.argv)>4 else '1:1'}),sys.argv[3])
else:
  img='data:image/png;base64,'+base64.b64encode(open(sys.argv[2],'rb').read()).decode()
  save(call('fal-ai/nano-banana/edit',{'prompt':sys.argv[3],'image_urls':[img],'num_images':1,'output_format':'png'}),sys.argv[4])
