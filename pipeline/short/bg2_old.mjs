// Short background with title kept out of the YouTube Shorts UI (top ~300px, bottom ~620px).
import fs from 'node:fs';
import * as L from '../episodes/kyuryo/lib2.mjs';
import * as FX from './flashy.mjs';
const { createCanvas, INK, rrect, text } = L;
const [out, t1, t2, badge = 'もしも', theme = 'moshimo'] = process.argv.slice(2);
const TH = { moshimo: ['#ffe36b', '#ffd23a', '#e0493b'], nazo: ['#2c2350', '#3a2f66', '#c9392f'] }[theme];
const c = createCanvas(1080, 1920), ctx = c.getContext('2d');
ctx.fillStyle = TH[0]; ctx.fillRect(0, 0, 1080, 1920); ctx.fillStyle = TH[1];
for (let i = 0; i < 28; i += 2) { const a = i / 28 * 6.283, b = (i + 1) / 28 * 6.283; ctx.beginPath(); ctx.moveTo(540, 800); ctx.lineTo(540 + Math.cos(a) * 3000, 800 + Math.sin(a) * 3000); ctx.lineTo(540 + Math.cos(b) * 3000, 800 + Math.sin(b) * 3000); ctx.fill(); }
const fit = (s, max) => Math.min(max, Math.floor(1000 / (s.length * 1.02)));
const big = (s, y, size, col) => { ctx.save(); ctx.translate(540, y); ctx.rotate(-0.02); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.3; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.lineWidth = size * 0.14; ctx.strokeStyle = '#fff'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
ctx.save(); ctx.translate(540, 335); ctx.rotate(-0.04); const bw = 60 + badge.length * 56; rrect(ctx, -bw / 2, -40, bw, 80, 20, TH[2], { w: 7 }); text(ctx, badge, 0, 3, { size: 54, color: '#fff', outline: null }); ctx.restore();
FX.big(ctx, t1, 540, 435, FX.fit(ctx, t1, 104, 1010, 'Mincho'), FX.WHITE, { rot: -0.03 }); FX.big(ctx, t2, 540, 555, FX.fit(ctx, t2, 104, 1010, 'Dela'), FX.GOLD, { rot: -0.03 });
rrect(ctx, 24, 624, 1032, 590, 18, INK, { stroke: null });
fs.writeFileSync(out, c.toBuffer('image/png'));
