// サムネ 1280x720
import fs from 'node:fs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person } from '../urashima2/eli.mjs';
import { valley, orochi } from './art.mjs';
import * as FX from '../../short/flashy.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.3;
c.save(); c.translate(960, 600); c.scale(1.05, 1.05); c.translate(-900, -600); valley(1.3, { tod: 'storm' }); orochi(760, 1000, 0.8, { open: 1, red: true });
person(1560, 1020, 'susa', { s: 1.25, f: -1, face: { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true }, pose: { armF: [2.4, 2.9] } }); c.restore();
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.55)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, 'ヤマタノオロチは', 960, 135, 190, FX.WHITE, { rot: -0.02 });
FX.big(c, '実在した？', 960, 345, 260, FX.GOLD, { rot: -0.02 });
FX.tag(c, '正体は…', 1620, 530, 110, { rot: -0.08 });
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.mkdirSync(new URL('./out/', import.meta.url), { recursive: true }); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
