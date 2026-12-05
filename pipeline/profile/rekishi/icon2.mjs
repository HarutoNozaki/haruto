// アイコン案2「先生が黒板で歴史を教える」800x800（オリジナル）
import fs from 'node:fs';
import { createCanvas, text, G, shape, E, L, curve } from '../../silent/urashima2/toon.mjs';
import { person } from '../../silent/urashima2/eli.mjs';
G.clean = true; G.t = 1.0;
const S = 800, cv = createCanvas(S, S), c = cv.getContext('2d'); G.ctx = c;
// 教室の壁
let g = c.createLinearGradient(0, 0, 0, S); g.addColorStop(0, '#f6ead2'); g.addColorStop(1, '#ecd9b6'); c.fillStyle = g; c.fillRect(0, 0, S, S);
// 黒板
shape([[70, 120], [730, 120], [730, 520], [70, 520]], '#8a5a32', { w: 1.4 }); g = c.createLinearGradient(0, 140, 0, 500); g.addColorStop(0, '#2f5a46'); g.addColorStop(1, '#234536'); c.fillStyle = g; c.fillRect(90, 140, 620, 360);
c.fillStyle = '#6b4424'; c.fillRect(90, 500, 620, 18); c.fillStyle = '#ffffff'; c.fillRect(560, 492, 40, 9); c.fillStyle = '#f6d24a'; c.fillRect(612, 492, 34, 9);
// 黒板の字（チョーク風）
text(c, '歴史', 400, 230, { size: 120, color: '#ffffff', ow: 0 });
L([280, 380], [680, 380], { w: 2.2, color: 'rgba(255,255,255,0.8)' });
[['縄文', '#8ad06a'], ['平安', '#f08a8a'], ['江戸', '#6ac0d0'], ['明治', '#f0c06a']].forEach(([s, col], i) => { const x = 330 + i * 115; E(x, 380, 12, 12, col, { w: 0.6 }); text(c, s, x, 428, { size: 32, color: '#ffffff', ow: 0 }); });
// 先生（メガネ・指し棒）
person(190, 790, 'suit', { s: 1.4, f: 1, face: { eyes: 'happy', mouth: 'open', glasses: true, look: [1, -0.5] }, pose: { armF: [2.3, 2.6], armB: [-0.2, -0.1] },
  propFront: h => { const [x, y] = h.front; L([x, y], [x + 120, y - 110], { w: 1.4, color: '#5a3a1e' }); E(x + 122, y - 112, 5, 5, '#e2483d', { w: 0.6 }); } });
// 生徒の後ろ姿（ずんだ色の髪ではなくオリジナル）
for (const [x, col] of  [[500, '#4a3a30'], [640, '#2e2a26']]) { shape([[x - 80, 800], [x - 70, 760], [x, 740], [x + 70, 760], [x + 80, 800]], '#3d5f8f', { w: 1 }); E(x, 720, 58, 58, col, { w: 1.2 }); E(x - 60, 722, 10, 16, '#ffffff', { w: 0.8 }); E(x + 60, 722, 10, 16, '#ffffff', { w: 0.8 }); shape([[x - 58, 720], [x - 56, 686], [x - 33, 662], [x, 655], [x + 33, 662], [x + 56, 686], [x + 58, 720], [x + 42, 704], [x - 42, 704]], col, { w: 1, smooth: true }); }
fs.writeFileSync(new URL('./icon2.png', import.meta.url), cv.toBuffer('image/png'));
// 丸く切った確認
const r = createCanvas(S, S), rc = r.getContext('2d'); rc.beginPath(); rc.arc(S / 2, S / 2, S / 2, 0, 7); rc.clip(); rc.drawImage(cv, 0, 0); fs.writeFileSync('/tmp/claude-0/icon2_round.png', r.toBuffer('image/png'));
