import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, poly, line, circ, rrect, text, guy, dotsBg } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
dotsBg(ctx, '#ffd84a', '#ffc21a', 0);
ctx.save(); ctx.beginPath(); ctx.rect(1040, 0, 880, H); ctx.clip(); const g = ctx.createRadialGradient(1480, 520, 50, 1480, 520, 620); g.addColorStop(0, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(1040, 0, 880, H); ctx.restore();
// burning house behind
ctx.save(); ctx.translate(1720, 820); ctx.scale(0.9, 0.9); rrect(ctx, -170, -230, 340, 230, 4, '#f6e3c4'); poly(ctx, [[-210, -220], [0, -380], [210, -220]], '#8a5a3c');
for (const [dx, h, c] of [[-70, 260, '#e0493b'], [60, 300, '#e0493b'], [0, 360, '#f08a3c'], [-30, 230, '#ffd23f'], [40, 200, '#ffd23f']]) poly(ctx, [[dx - 70, -200], [dx - 60, -200 - h * 0.45], [dx - 20, -200 - h * 0.7], [dx, -200 - h], [dx + 25, -200 - h * 0.65], [dx + 60, -200 - h * 0.4], [dx + 70, -200]], c, { w: 6 });
ctx.restore();
guy(ctx, 'takeru', 1330, 640, 1.35, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.8, sweat: true } }, 0);
for (let i = 0; i < 7; i++) { const a = -2.7 + i * 0.3; line(ctx, [1370 + Math.cos(a) * 250, 270 + Math.sin(a) * 200], [1370 + Math.cos(a) * 310, 270 + Math.sin(a) * 245], { w: 10 }); }
// tax card with X
ctx.save(); ctx.translate(1560, 150); ctx.rotate(0.12); rrect(ctx, -150, -95, 300, 190, 16, '#ffffff', { w: 8 }); rrect(ctx, -150, -95, 300, 56, [16, 16, 0, 0], '#e0493b', { w: 8 }); text(ctx, '税金', 0, 25, { size: 70, color: INK, outline: null });
for (const [a, b] of [[[-130, -80], [130, 80]], [[130, -80], [-130, 80]]]) { line(ctx, a, b, { w: 34 }); line(ctx, a, b, { w: 20, color: '#e0493b' }); } ctx.restore();
ctx.save(); ctx.translate(90, 90); ctx.rotate(-0.04); rrect(ctx, 0, 0, 300, 110, 20, '#e0493b', { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#ffffff', outline: null }); ctx.restore();
const big = (s, x, y, size, col, rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#ffffff'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
big('税金が', 90, 340, 190, INK);
big('ゼロに', 90, 560, 210, '#e0493b');
big('なったら', 90, 770, 170, INK);
big('地獄！？', 90, 960, 160, '#1f6fd1');
fs.writeFileSync('out/thumb-1920.png', canvas.toBuffer('image/png'));
