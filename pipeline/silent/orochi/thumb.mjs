// サムネ 1280x720
import fs from 'node:fs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person } from '../urashima2/eli.mjs';
import { valley, orochi } from './art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.3;
c.save(); c.translate(960, 600); c.scale(1.05, 1.05); c.translate(-900, -600); valley(1.3, { tod: 'storm' }); orochi(760, 1000, 0.8, { open: 1, red: true });
person(1560, 1020, 'susa', { s: 1.25, f: -1, face: { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true }, pose: { armF: [2.4, 2.9] } }); c.restore();
text(c, 'ヤマタノオロチは', 960, 100, { size: 140, color: '#ffffff', outline: '#2a1a10', ow: 26 });
text(c, '実在した？', 960, 250, { size: 170, color: '#ffd23f', outline: '#2a1a10', ow: 30 });
c.save(); c.translate(1560, 400); c.rotate(-0.08); c.fillStyle = '#e2483d'; c.fillRect(-270, -85, 540, 170); text(c, '正体は…', 0, 0, { size: 120, color: '#ffffff', ow: 0 }); c.restore();
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.mkdirSync(new URL('./out/', import.meta.url), { recursive: true }); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
