// 都道府県データ地図ショート: node render.mjs p01 [still t1,t2 | frames]  → 生RGBAを標準出力へ
import fs from 'fs'; import {createCanvas,GlobalFonts,Path2D} from '@napi-rs/canvas';
GlobalFonts.registerFromPath(new URL('../moshimo/fonts/ZenMaruGothic-Bold.ttf',import.meta.url).pathname,'ZM');
const D=process.argv[2], mode=process.argv[3]||'still'; const TL=JSON.parse(fs.readFileSync(D+'/timeline.json'));
const G=JSON.parse(fs.readFileSync(new URL('./data/japan.geojson',import.meta.url)));
const W=1080,H=1920,S=.80, OX=110, OY=440;
const P=(lon,lat,id)=>{ if(id==47){lon+=5.5;lat+=5.5;} return [((lon-128.6)/(146.2-128.6)*1000)*S+OX, ((46.0-lat)/(46.0-30.8)*1300)*S+OY]; };
const pref={};
for(const f of G.features){ const id=f.properties.id, n=f.properties.nam_ja; const path=new Path2D(); let best=null,ba=0;
  const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
  for(const poly of polys){ for(const ring of poly){ let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9; ring.forEach(([lo,la],i)=>{const[x,y]=P(lo,la,id); i?path.lineTo(x,y):path.moveTo(x,y); mnx=Math.min(mnx,x);mxx=Math.max(mxx,x);mny=Math.min(mny,y);mxy=Math.max(mxy,y);}); path.closePath();
    const a=(mxx-mnx)*(mxy-mny); if(a>ba){ba=a;best=[(mnx+mxx)/2,(mny+mxy)/2];} } }
  pref[n]={path,c:best}; }
const c=createCanvas(W,H), g=c.getContext('2d');
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3);
const man=p=>Math.round(p/10000)+'万';
function rr(x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r);}
function txt(s,x,y,size,fill,stroke=0,sc='#0b1222',align='center'){g.font=`${size}px ZM`;g.textAlign=align;g.textBaseline='middle'; if(stroke){g.lineWidth=stroke;g.strokeStyle=sc;g.lineJoin='round';g.strokeText(s,x,y);} g.fillStyle=fill;g.fillText(s,x,y);}
function frame(t){
  g.fillStyle='#0f1b33'; g.fillRect(0,0,W,H);
  // 題
  rr(140,235,800,92,24); g.fillStyle='#fff'; g.fill(); txt('人口が少ない県から足していくと',540,282,46,'#1b2340');
  txt('何県で東京23区に追いつく？',540,388,72,'#ffe14a',14);
  // 地図
  const added=TL.items.filter(it=>t>=it.s);
  const done=new Set(added.map(it=>TL.seq[it.i].n));
  for(const [n,p] of Object.entries(pref)){ g.fillStyle=n==='東京都'?'#ff4d5e':done.has(n)?'#3da5ff':'#4a5a7e'; g.fill(p.path,'evenodd'); g.strokeStyle='#0f1b33'; g.lineWidth=1.2; g.stroke(p.path); }
  for(const it of added){ const k=t-it.s; if(k<.45){ const p=pref[TL.seq[it.i].n]; g.fillStyle=`rgba(255,225,74,${1-k/.45})`; g.fill(p.path,'evenodd'); } }
  // 東京ラベル
  const tc=pref['東京都'].c; g.strokeStyle='#ff4d5e'; g.lineWidth=4; g.beginPath(); g.moveTo(tc[0],tc[1]); g.lineTo(tc[0]+90,tc[1]+90); g.stroke();
  rr(tc[0]+40,tc[1]+90,270,100,18); g.fillStyle='#ff4d5e'; g.fill(); txt('東京23区',tc[0]+175,tc[1]+120,36,'#fff'); txt(man(TL.ku)+'人',tc[0]+175,tc[1]+163,40,'#fff');
  // 足した県のラベル（最新3つ）
  added.slice(-3).forEach((it,j,arr)=>{ const k=t-it.s; const p=pref[TL.seq[it.i].n]; const a=j===arr.length-1?1:.55; const sz=j===arr.length-1?(46+16*(1-ease(k/.25))):32;
    g.globalAlpha=a; txt(TL.seq[it.i].n.replace(/[県府都道]$/,'')+' '+man(TL.seq[it.i].p),p.c[0],p.c[1]-30-ease(k/.3)*20,sz,'#fff',9); g.globalAlpha=1; });
  // カウンター（左上の海）
  const n=added.length, acc=n?TL.seq[added[n-1].i].acc:0;
  if(n){ const k=t-added[n-1].s; txt(n+'県目',280,560,120+(1-ease(k/.2))*30,'#3da5ff',16); txt('合計 '+man(acc)+'人',280,670,52,'#fff',10); }
  // バー
  const BW=880,BX=100; txt('東京23区',BX,1505,34,'#ff8a95',0,'#000','left'); rr(BX,1530,BW,40,20); g.fillStyle='#ff4d5e'; g.fill();
  txt('足した県',BX,1600,34,'#8ccfff',0,'#000','left'); rr(BX,1625,BW,40,20); g.fillStyle='#22304e'; g.fill();
  let prevAcc=n>1?TL.seq[added[n-2].i].acc:0, ka=n?ease((t-added[n-1].s)/.35):0, cur=prevAcc+(acc-prevAcc)*ka;
  const bw=Math.min(BW*1.03,BW*cur/TL.ku); if(bw>2){rr(BX,1625,bw,40,20); g.fillStyle=cur>=TL.ku?'#ffe14a':'#3da5ff'; g.fill();}
  g.strokeStyle='#fff'; g.lineWidth=4; g.setLineDash([10,8]); g.beginPath(); g.moveTo(BX+BW,1520); g.lineTo(BX+BW,1675); g.stroke(); g.setLineDash([]);
  // 逆転
  const it13=TL.items[12]; if(t>=it13.s){ const k=t-it13.s; if(k<.25){g.fillStyle=`rgba(255,255,255,${.6*(1-k/.25)})`;g.fillRect(0,0,W,H);}
    g.save(); g.translate(560,1060); g.rotate(-.08); g.scale(1+(1-ease(k/.25))*.8,1+(1-ease(k/.25))*.8); rr(-300,-95,600,190,30); g.fillStyle='#ffe14a'; g.fill(); g.lineWidth=10; g.strokeStyle='#c0182c'; g.stroke(); txt('13県',0,5,150,'#c0182c'); g.restore(); }
  // 字幕
  const cp=TL.caps.find(x=>t>=x.s&&t<x.e); if(cp){ cp.text.split('\n').forEach((l,i,a)=>txt(l,300,850+i*74,58,'#fff',13)); }
  txt('人口：各都道府県の推計人口（'+TL.date+'）　地図：地球地図日本',540,1880,22,'#8090b0');
}
if(mode==='still'){ for(const t of process.argv[4].split(',')){ frame(+t); fs.writeFileSync(`${D}/out/still_${t}.png`,c.toBuffer('image/png')); } }
else { const N=Math.round(TL.T*30); for(let i=0;i<N;i++){ frame(i/30); const d=g.getImageData(0,0,W,H).data; if(!process.stdout.write(Buffer.from(d.buffer)))await new Promise(r=>process.stdout.once('drain',r)); } }
