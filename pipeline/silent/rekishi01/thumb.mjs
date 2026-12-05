// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { savanna, monkey, handAxe } from './art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
savanna(1, { dusk: true, sun: [1650, 600] });
monkey(170, 1060, 1.3, 1);
[['enjin', 0.28, 520], ['genjin', 0.12, 900], ['shinjin', 0.03, 1290], ['man', 0, 1690]].forEach(([sp, lean, x], i) => person(x, 1080, sp, { s: 1.75, f: 1, seed: i, lean, pose: POSE.walk(i * 1.3, 0.6), face: { eyes: i === 3 ? 'wide' : 'normal', mouth: i === 3 ? 'o' : 'smile', brows: i < 3 ? 'determined' : 'up' } }));
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.6)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, '人類は', 520, 300, 220, FX.WHITE, { rot: -0.03, font: 'Dela' });
FX.big(c, 'どこから来た？', 1060, 500, FX.fit(c, 'どこから来た？', 230, 1700, 'Dela'), '#ffe14d', { rot: -0.03, font: 'Dela' });
let BX = 40; const band = (s, _x, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
band('中学教科書版！', 380, 110, '#2f8a4a', 74); band('第1話', 790, 110, '#c2185b', 74); band('旧石器時代 Part1', 1340, 110, '#1f3a8a', 74);
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
