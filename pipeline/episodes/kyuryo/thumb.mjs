// YouTube thumbnail (drawn at 1920x1080, saved also as 1280x720 by ffmpeg).
import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, poly, line, circ, ell, rrect, text, guy, envelope, dotsBg } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');

dotsBg(ctx, '#ffd84a', '#ffc21a', 0);
// right side: characters
ctx.save(); ctx.beginPath(); ctx.rect(1040, 0, 880, H); ctx.clip();
const g = ctx.createRadialGradient(1480, 520, 50, 1480, 520, 620); g.addColorStop(0, 'rgba(255,255,255,0.7)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(1040, 0, 880, H);
ctx.restore();
// boss (sad) behind, takeru (shock, happy) front
guy(ctx, 'boss', 1740, 640, 1.1, { facing: -1, pose: 'slump', face: { eyes: 'shock', mouth: 'o', brows: -0.8, sweat: true } }, 0);
guy(ctx, 'takeru', 1290, 640, 1.35, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.8 } }, 0);
for (let i = 0; i < 7; i++) { const a = -2.7 + i * 0.3; line(ctx, [1330 + Math.cos(a) * 250, 270 + Math.sin(a) * 200], [1330 + Math.cos(a) * 310, 270 + Math.sin(a) * 245], { w: 10 }); }
envelope(ctx, 1560, 150, 1.7, '30万円', 0.15);
// tear + down arrow for boss
poly(ctx, [[1780, 120], [1830, 120], [1830, 230], [1870, 230], [1805, 310], [1740, 230], [1780, 230]], '#4f7cc9', { w: 7 });

// left: text block
ctx.save(); ctx.translate(90, 90); ctx.rotate(-0.04); rrect(ctx, 0, 0, 300, 110, 20, '#e0493b', { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#ffffff', outline: null }); ctx.restore();
const big = (s, x, y, size, col, rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#ffffff'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
big('世界中の', 90, 330, 150, INK);
big('給料が', 90, 520, 190, '#e0493b');
big('同じに', 90, 720, 170, INK);
big('なったら！？', 90, 910, 150, '#1f6fd1');
fs.writeFileSync(new URL('./out/thumb-1920.png', import.meta.url), canvas.toBuffer('image/png'));
