import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, poly, line, circ, rrect, text, guy, dotsBg, ell } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
dotsBg(ctx, '#1c2340', '#2c3560', 0);
ctx.save(); const g = ctx.createRadialGradient(1450, 520, 50, 1450, 520, 700); g.addColorStop(0, 'rgba(255,210,63,0.6)'); g.addColorStop(1, 'rgba(255,210,63,0)'); ctx.fillStyle = g; ctx.fillRect(900, 0, 1020, H); ctx.restore();
for (let i = 0; i < 14; i++) { const x = 1000 + (i * 137) % 900, y = 80 + (i * 211) % 900, r = 34; ell(ctx, x, y + 6, r, r * 0.9, '#c99a2e', 0, { stroke: INK }); circ(ctx, x, y, r, '#f3c63f', { w: 5 }); text(ctx, '¥', x, y + 2, { size: 34, color: '#a8761e', outline: null }); }
// passbook
ctx.save(); ctx.translate(1660, 760); ctx.rotate(0.1); rrect(ctx, -230, -150, 460, 300, 14, '#2e8b57', { w: 8 }); rrect(ctx, -206, -126, 412, 252, 6, '#fbfbf3', { w: 4 }); text(ctx, '残高', -120, -40, { size: 44, color: INK, outline: null }); text(ctx, '激減…', 40, 50, { size: 96, color: '#e0493b', outline: null }); ctx.restore();
// down arrow
poly(ctx, [[1700, 120], [1800, 120], [1800, 360], [1870, 360], [1750, 500], [1630, 360], [1700, 360]], '#e0493b', { w: 8 });
guy(ctx, 'takeru', 1300, 620, 1.35, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.9, sweat: true } }, 0);
ctx.save(); ctx.translate(90, 80); ctx.rotate(-0.04); rrect(ctx, 0, 0, 300, 110, 20, '#e0493b', { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#ffffff', outline: null }); ctx.restore();
const big = (s, x, y, size, col, rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); if (col !== '#ffffff') { ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#ffffff'; ctx.strokeText(s, 0, 0); } ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
big('宝くじ', 90, 320, 160, '#ffffff');
big('7億円', 90, 520, 210, '#ffd23f');
big('当たった男の', 90, 730, 130, '#ffffff');
big('1年後…', 90, 920, 190, '#e0493b');
fs.writeFileSync('out/thumb-1920.png', canvas.toBuffer('image/png'));
