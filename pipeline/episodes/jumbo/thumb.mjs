import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, poly, line, circ, rrect, text, guy, dotsBg, ell } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
dotsBg(ctx, '#ff9fbb', '#ffb8cc', 0);
ctx.save(); const g = ctx.createRadialGradient(1450, 520, 50, 1450, 520, 700); g.addColorStop(0, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(900, 0, 1020, H); ctx.restore();
// ticket with 時効 stamp
ctx.save(); ctx.translate(1480, 190); ctx.rotate(0.06); ctx.scale(1.3, 1.3); rrect(ctx, -200, -100, 400, 200, 12, '#fff3f6', { w: 6 }); rrect(ctx, -200, -100, 400, 56, [12, 12, 0, 0], '#e0493b', { w: 6 }); text(ctx, '年末ジャンボ', 0, -72, { size: 34, color: '#fff', outline: null });
text(ctx, '1等 7億円', 30, 30, { size: 52, color: INK, outline: null }); ctx.restore();
ctx.save(); ctx.translate(1720, 330); ctx.rotate(-0.2); rrect(ctx, -170, -75, 340, 150, 14, 'rgba(255,255,255,0.9)', { stroke: '#d81e3a', w: 10 }); text(ctx, '時効!?', 0, 4, { size: 100, color: '#d81e3a', outline: null }); ctx.restore();
guy(ctx, 'misaki', 1380, 860, 1.1, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.9, sweat: true } }, 0);
ctx.save(); ctx.translate(90, 80); ctx.rotate(-0.04); rrect(ctx, 0, 0, 300, 110, 20, '#e0493b', { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#ffffff', outline: null }); ctx.restore();
const big = (s, x, y, size, col, rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); if (col !== '#ffffff') { ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#ffffff'; ctx.strokeText(s, 0, 0); } ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
big('年末ジャンボ', 90, 300, 130, '#ffffff');
big('7億円', 90, 500, 220, '#ffd23f');
big('当たったら', 90, 710, 150, '#ffffff');
big('やる事5つ', 90, 910, 160, '#e0493b');
fs.writeFileSync('out/thumb-1920.png', canvas.toBuffer('image/png'));
