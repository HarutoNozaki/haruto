// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, E } from '../urashima2/toon.mjs';
import { person } from '../urashima2/eli.mjs';
import { desert, pyramid } from './art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
desert(1, { sun: [1750, 120], far: false }); pyramid(560, 1000, 1.9, {});
c.save(); c.translate(560, 1000); c.scale(1.9, 1.9); c.globalAlpha = 0.95; c.shadowColor = '#ffe05a'; c.shadowBlur = 40; c.fillStyle = '#ffe05a'; c.beginPath(); c.moveTo(-60, -260); c.lineTo(40, -330); c.lineTo(80, -310); c.lineTo(-20, -240); c.closePath(); c.fill(); c.lineWidth = 4; c.strokeStyle = '#e2483d'; c.stroke(); c.restore();
FX.burst(c, 470, 330, 70, '#e2483d', '#ff8a6a'); text(c, '?', 470, 330, { size: 110, color: '#ffffff', ow: 8 });
person(1180, 1060, 'worker', { s: 1.5, f: -1, face: { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true }, pose: { armF: [2.6, 3.0], armB: [-2.6, -3.0] } });
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.55)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, 'ピラミッドに', 1390, 135, FX.fit(c, 'ピラミッドに', 190, 960, 'Mincho'), FX.WHITE, { rot: -0.03 });
FX.big(c, 'なぞの空間', 1390, 350, FX.fit(c, 'なぞの空間', 230, 980, 'Dela'), FX.GOLD, { rot: -0.03 });
FX.tag(c, '2017年発見', 1580, 600, 100, { rot: -0.08 });
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
