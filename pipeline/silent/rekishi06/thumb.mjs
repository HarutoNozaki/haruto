// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { iceLand, naumann } from '../rekishi01/art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
iceLand(1, { snow: false }); naumann(1450, 1060, 1.5, 1); naumann(1880, 1080, 1.2, 2, 1, '#6a4a2e');
const spear = (h) => { const [x, y] = h.front; c.lineWidth = 7; c.strokeStyle = '#6b4424'; c.beginPath(); c.moveTo(x - 20, y + 60); c.lineTo(x + 20, y - 220); c.stroke(); };
[['shinjin', 300], ['shinjin2', 620], ['shinjin', 940]].forEach(([sp, x], i) => person(x, 1090, sp, { s: 1.6, f: 1, seed: i, pose: POSE.walk(i * 1.3, 0.6), face: { eyes: i === 2 ? 'wide' : 'normal', mouth: i === 2 ? 'o' : 'smile', brows: 'determined' }, propFront: spear }));
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.6)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, '日本列島に', 620, 300, 200, FX.WHITE, { rot: -0.03, font: 'Dela' });
FX.big(c, '人はいつ来た？', 1000, 500, FX.fit(c, '人はいつ来た？', 230, 1700, 'Dela'), '#ffe14d', { rot: -0.03, font: 'Dela' });
let BX = 40; const band = (s, _x, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
band('高校教科書版！', 0, 110, '#1f3a8a', 74); band('第1話', 0, 110, '#c2185b', 74); band('旧石器時代 Part1', 0, 110, '#a8322c', 74);
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
