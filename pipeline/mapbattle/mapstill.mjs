import fs from 'fs'; import {createCanvas} from '@napi-rs/canvas';
const G=JSON.parse(fs.readFileSync('data/japan.geojson')); const W=1080,H=1920; const c=createCanvas(W,H),g=c.getContext('2d');
g.fillStyle='#0f1b33'; g.fillRect(0,0,W,H);
// 沖縄は左上に移す
const P=(lon,lat,id)=>{ if(id==47){lon+=5.5;lat+=5.5;} const x=(lon-128.6)/(146.2-128.6)*1000+40, y=(46.0-lat)/(46.0-30.8)*1300+420; return [x,y]; };
for(const f of G.features){ const id=f.properties.id; g.fillStyle=`hsl(${id*7%360},55%,55%)`; g.strokeStyle='#0f1b33'; g.lineWidth=1.5;
  const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;
  for(const poly of polys){ g.beginPath(); for(const ring of poly){ ring.forEach(([lo,la],i)=>{const[x,y]=P(lo,la,id); i?g.lineTo(x,y):g.moveTo(x,y);}); g.closePath(); } g.fill('evenodd'); g.stroke(); } }
fs.writeFileSync('/tmp/claude-0/-home-user-haruto/96b3bc3f-f4bd-5b72-b262-47b57c5dc902/scratchpad/map.png',c.toBuffer('image/png')); console.log(G.features.length, Object.keys(G.features[0].properties));
