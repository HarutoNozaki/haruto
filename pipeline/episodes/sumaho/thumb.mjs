import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, poly, line, circ, rrect, text, guy, dotsBg } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
dotsBg(ctx, '#3b3460', '#2f2a4a', 0);
ctx.save(); const g = ctx.createRadialGradient(1450, 520, 50, 1450, 520, 700); g.addColorStop(0, 'rgba(255,222,74,0.55)'); g.addColorStop(1, 'rgba(255,222,74,0)'); ctx.fillStyle = g; ctx.fillRect(900, 0, 1020, H); ctx.restore();
// big phone with X
ctx.save(); ctx.translate(1660, 330); ctx.rotate(0.15); rrect(ctx, -130, -240, 260, 480, 36, '#3b3a39', { w: 8 }); rrect(ctx, -104, -200, 208, 380, 16, '#9fd0ef', { stroke: null });
for (const [a, b] of [[[-150, -150], [150, 150]], [[150, -150], [-150, 150]]]) { line(ctx, a, b, { w: 50 }); line(ctx, a, b, { w: 32, color: '#e0493b' }); } ctx.restore();
guy(ctx, 'takeru', 1280, 640, 1.35, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.8, sweat: true } }, 0);
for (let i = 0; i < 7; i++) { const a = -2.7 + i * 0.3; line(ctx, [1320 + Math.cos(a) * 250, 270 + Math.sin(a) * 200], [1320 + Math.cos(a) * 310, 270 + Math.sin(a) * 245], { w: 10, color: '#ffde4a' }); }
ctx.save(); ctx.translate(90, 80); ctx.rotate(-0.04); rrect(ctx, 0, 0, 300, 110, 20, '#e0493b', { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#ffffff', outline: null }); ctx.restore();
const big = (s, x, y, size, col, rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#ffffff'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
big('スマホが', 90, 320, 170, '#ffffff');
big('消えたら', 90, 530, 190, '#ffde4a');
big('ヤバいこと', 90, 740, 150, '#ffffff');
big('ワースト5', 90, 940, 170, '#e0493b');
fs.writeFileSync('out/thumb-1920.png', canvas.toBuffer('image/png'));
