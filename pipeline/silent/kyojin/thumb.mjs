// サムネ 1280x720
import fs from 'node:fs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { valley, minka } from '../orochi/art.mjs';
import { ape } from './art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
c.save(); c.translate(960, 600); c.scale(0.9, 0.9); c.translate(-960, -560); valley(1, { tod: 'day' });
person(470, 1020, 'daida', { s: 3.3, f: 1, face: { eyes: 'normal', mouth: 'grin', look: [1, 0.5] } });
ape(1080, 1010, 0.8, {});
person(840, 1040, 'man', { s: 0.85, f: -1, face: { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true }, pose: POSE.run(0.5) }); c.restore();
text(c, '巨人は実在した？', 960, 140, { size: 190, color: '#ffd23f', outline: '#2a1a10', ow: 30 });
c.save(); c.translate(1600, 860); c.rotate(-0.08); c.fillStyle = '#e2483d'; c.fillRect(-270, -85, 540, 170); text(c, '正体は…', 0, 0, { size: 120, color: '#ffffff', ow: 0 }); c.restore();
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
