// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { valley, minka } from '../orochi/art.mjs';
import { ape } from './art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
c.save(); c.translate(960, 600); c.scale(0.9, 0.9); c.translate(-960, -560); valley(1, { tod: 'day' });
person(470, 1020, 'daida', { s: 3.3, f: 1, face: { eyes: 'normal', mouth: 'grin', look: [1, 0.5] } });
ape(1080, 1010, 0.8, {});
person(840, 1040, 'man', { s: 0.85, f: -1, face: { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true }, pose: POSE.run(0.5) }); c.restore();
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.5)'); v.addColorStop(0.4, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, '巨人は', 1290, 130, 210, FX.WHITE, { rot: -0.03 });
FX.big(c, '実在した？', 1290, 345, 240, FX.GOLD, { rot: -0.03 });
FX.tag(c, '正体は…', 1600, 860, 120, { rot: -0.08 });
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
