// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, puff, shape, L, E } from '../urashima2/toon.mjs';
import { person, turtle } from '../urashima2/eli.mjs';
import { beach } from '../urashima2/bg.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
beach(1, { tod: 'dusk' });
person(420, 1120, 'old', { s: 2.4, f: 1, face: { eyes: 'wide', mouth: 'o', brows: 'up', sweat: true } });
c.save(); c.translate(760, 1060); c.scale(1.8, 1.8); shape([[-70, 0], [70, 0], [70, -80], [-70, -80]], '#1a1a1a', { w: 1 }); L([-70, -40], [70, -40], { w: 0.8, color: '#d9443a' }); c.restore();
for (let q = 0; q < 6; q++) puff(760 + Math.sin(q * 2) * 80, 880 - q * 90, 70 + q * 12, 0.85);
turtle(1600, 1060, { s: 1.3, f: -1, face: { eyes: 'happy', mouth: 'smile' } });
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.6)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, '浦島太郎の', 1350, 140, 190, FX.WHITE, { rot: -0.03 });
FX.big(c, '本当の結末', 1300, 370, FX.fit(c, '本当の結末', 230, 1150, 'Dela'), FX.GOLD, { rot: -0.03 });
FX.tag(c, 'おじいさんで終わりじゃない！？', 1300, 600, 64, { rot: -0.08 });
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
