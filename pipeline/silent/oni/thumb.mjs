// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { nightTown, shuriken } from './art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
nightTown(1, { castle: [300, 820, 0.8], moon: [420, 330] });
person(560, 1080, 'ninja', { s: 2.6, f: 1, face: { eyes: 'mean', brows: 'determined' }, pose: { armF: [2.5, 0.2], armB: [-1.0, -2.2] } });
for (const [x, y, s] of [[900, 560, 1.4], [1000, 760, 1.0], [180, 620, 1.1]]) shuriken(x, y, s, x);
person(1180, 1080, 'farmer', { s: 1.6, f: -1, face: { eyes: 'wide', mouth: 'o', brows: 'up', sweat: true } });
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.55)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, '忍者の', 1420, 135, 210, FX.WHITE, { rot: -0.03 });
FX.big(c, '本当の姿', 1400, 350, FX.fit(c, '本当の姿', 240, 960, 'Dela'), FX.GOLD, { rot: -0.03 });
FX.tag(c, '黒い服じゃない！？', 1460, 600, 84, { rot: -0.08 });
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
