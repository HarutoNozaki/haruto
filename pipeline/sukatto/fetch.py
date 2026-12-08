# いらすとや検索（Bloggerフィード）→ タイトルと画像URL。python3 fetch.py 語 [N] [dl名]
import sys,re,json,urllib.request,urllib.parse
q=sys.argv[1]; n=int(sys.argv[2]) if len(sys.argv)>2 else 8
G=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=30).read()
d=json.loads(G('https://www.irasutoya.com/feeds/posts/default?alt=json&max-results=%d&q=%s'%(n,urllib.parse.quote(q))))
for i,e in enumerate(d['feed'].get('entry',[])):
  c=e['content']['$t']; imgs=list(dict.fromkeys(re.findall(r'href="(https://[^"]+\.(?:png|jpg))"',c)))
  print(i,e['title']['$t'],'|',' '.join(u.split('/')[-1] for u in imgs[:6]))
  if len(sys.argv)>3 and int(sys.argv[3].split(':')[0])==i:
    k=int(sys.argv[3].split(':')[1]); nm=sys.argv[3].split(':')[2]
    open('img/'+nm+'.png','wb').write(G(imgs[k])); print('  saved',nm,imgs[k].split('/')[-1])
