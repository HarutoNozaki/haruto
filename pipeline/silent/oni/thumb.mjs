// サムネ 1280x720
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, E } from '../urashima2/toon.mjs';
import { person } from '../urashima2/eli.mjs';
import { nightTown } from '../ninja/art.mjs';
G.clean = true; const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); G.ctx = c; G.t = 1.0;
nightTown(1, { moon: [300, 300] });
person(520, 1120, 'oni', { s: 2.9, f: 1, face: { eyes: 'mean', brows: 'angry', mouth: 'open' }, pose: { armF: [2.5, 0.2], armB: [-1.0, -2.2] } });
person(1560, 1160, 'oniB', { s: 1.5, f: -1, seed: 2, face: { eyes: 'wide', mouth: 'o', brows: 'up' } });
{ const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.55)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
FX.big(c, '鬼の', 1450, 140, 210, FX.WHITE, { rot: -0.03 });
FX.big(c, '正体', 1450, 370, 260, FX.GOLD, { rot: -0.03 });
FX.tag(c, '角と虎のパンツの理由！？', 1380, 590, 72, { rot: -0.08 });
const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png'));
