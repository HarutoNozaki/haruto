// コントアニメ 1920x1080: node render.mjs ep01 [still t,.. | frames]
import fs from 'fs'; import {createCanvas,loadImage,GlobalFonts} from '@napi-rs/canvas';
GlobalFonts.registerFromPath(new URL('../moshimo/fonts/ZenMaruGothic-Bold.ttf',import.meta.url).pathname,'ZM');
const D=process.argv[2], mode=process.argv[3]||'still'; const TL=JSON.parse(fs.readFileSync(D+'/timeline.json'));
const W=1920,H=1080, c=createCanvas(W,H), g=c.getContext('2d');
const img={}; for(const f of fs.readdirSync('cut')) img[f.slice(0,-4)]=await loadImage('cut/'+f);
const bgO=await loadImage('chara/bg_office.png'), bgN=await loadImage('chara/bg_news.png');
const POS={shinjin:{x:420,s:.95},senpai:{x:960,s:.86},kacho:{x:1500,s:.95}};
const NAME={shinjin:['田中','#2f6fd6'],kacho:['課長','#555'],senpai:['先輩','#c0587e'],news:['ニュース','#c0182c']};
const ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
function txt(s,x,y,size,fill,stroke=0,sc='#111',align='center'){g.font=`${size}px ZM`;g.textAlign=align;g.textBaseline='middle';if(stroke){g.lineWidth=stroke;g.strokeStyle=sc;g.lineJoin='round';g.strokeText(s,x,y);}g.fillStyle=fill;g.fillText(s,x,y);}
function wrap(s,max){const out=[];let cur='';for(const ch of s){cur+=ch;if(cur.length>=max&&!'、。！？…」）'.includes(ch)){out.push(cur);cur='';}}if(cur)out.push(cur);return out;}
// 各キャラの「今の表情」
function exprAt(who,idx){for(let i=idx;i>=0;i--){const l=TL.lines[i];if(l.card)break;if(l.who===who&&l.ex)return l.ex;}return who==='kacho'?'n':'n';}
function frame(t){
  let idx=0; TL.lines.forEach((l,i)=>{if(t>=l.s-0.05)idx=i;}); const cur=TL.lines[idx]; const lt=t-cur.s;
  // 場面カード
  if(cur.card&&lt<cur.d){ g.fillStyle='#1d3557'; g.fillRect(0,0,W,H); const k=ease(lt/.3);
    g.save(); g.translate(W/2-(1-k)*600,H/2); txt(cur.card.split('　')[0],0,-60,130,'#fff',14,'#0b1a2e'); txt(cur.card.split('　')[1],0,90,110,'#ffd166',14,'#0b1a2e'); g.restore(); return; }
  if(cur.scene==='news'){ const k=Math.min(1,lt/6); g.drawImage(bgN,-k*60,-k*34,W+k*120,H+k*68);
    g.fillStyle='#c0182c'; g.fillRect(0,760,W,90); txt('速報',140,805,60,'#fff'); g.fillStyle='#fff'; g.fillRect(270,770,W-290,70); txt('巨大隕石、スーツ姿の青年が押し返す',1070,805,52,'#111');
    capt(cur,lt); return; }
  // カメラ
  let zoom=1,cx=W/2,cy=H/2;
  if(cur.who&&POS[cur.who]){ const p=POS[cur.who]; const z=cur.fx==='zoom'?1.9:1.45; const k=ease(lt/.25); zoom=1+(z-1)*k; cx=W/2+(p.x-W/2)*k; cy=H/2+(430-H/2)*k; }
  { const hw=W/(2*zoom),hh=H/(2*zoom); cx=Math.min(W-hw,Math.max(hw,cx)); cy=Math.min(H-hh,Math.max(hh,cy)); }
  g.fillStyle='#000'; g.fillRect(0,0,W,H);
  let sx=0,sy=0; if(cur.fx&&cur.fx.startsWith('shake')&&lt<.6){const a=(cur.fx==='shake2'?26:14)*(1-lt/.6); sx=Math.sin(t*90)*a; sy=Math.cos(t*73)*a;}
  g.save(); g.translate(W/2+sx,H/2+sy); g.scale(zoom,zoom); g.translate(-cx,-cy);
  g.drawImage(bgO,0,0,W,H);
  for(const who of['senpai','shinjin','kacho']){ const p=POS[who]; const ex=exprAt(who,idx); const sp=cur.who===who&&lt>=0&&lt<cur.d&&!cur.inner;
    const e=sp?(cur.env[Math.floor(lt*30)]||0):0; let key=`${who}_${ex}_${e>.3?'o':'c'}`; if(!img[key])key=`${who}_${ex}_c`; if(!img[key])key=`${who}_n_c`;
    const im=img[key]; const h=1000*p.s, w=h*im.width/im.height; const br=1+Math.sin(t*2.2+p.x)*.006; const hop=sp?-Math.abs(Math.sin(t*9))*6*e:0;
    g.save(); g.translate(p.x,1075+hop); g.scale(1,br); g.drawImage(im,-w/2,-h,w,h); g.restore(); }
  g.restore();
  if(cur.fx==='zoom'&&lt<.35){ g.fillStyle=`rgba(255,255,255,${.5*(1-lt/.35)})`; g.fillRect(0,0,W,H); }
  capt(cur,lt);
}
function capt(cur,lt){ if(!cur.text||lt<0||lt>cur.d+.15) return; const [nm,col]=NAME[cur.who];
  const L=wrap(cur.text,22); const y0=H-60-(L.length-1)*72;
  g.fillStyle='rgba(0,0,0,.55)'; g.beginPath(); g.roundRect(160,y0-70-30,W-320,L.length*72+70,22); g.fill();
  g.fillStyle=col; g.beginPath(); g.roundRect(190,y0-118,190,56,14); g.fill(); txt(nm,285,y0-90,36,'#fff');
  L.forEach((l,i)=>txt(l,W/2,y0-5+i*72,58,cur.inner?'#ffd6e7':'#fff',8,'#000')); }
if(mode==='still'){ for(const t of process.argv[4].split(',')){ frame(+t); fs.writeFileSync(`${D}/out/still_${t}.png`,c.toBuffer('image/png')); } }
else { const N=Math.round(TL.T*30); for(let i=0;i<N;i++){ frame(i/30); const d=g.getImageData(0,0,W,H).data; if(!process.stdout.write(Buffer.from(d.buffer)))await new Promise(r=>process.stdout.once('drain',r)); } }
