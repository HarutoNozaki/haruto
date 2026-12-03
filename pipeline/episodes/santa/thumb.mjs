import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, rrect, text, guy, flatBg, circ, line, poly } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const RED = '#d63a3a', GOLD = '#ffcf3f', SNOW = '#f4f8ff';
flatBg(ctx, '#0f1a36', '#24386a');
for (let i = 0; i < 80; i++) { const r = Math.sin(i * 127.1) * 43758.5; const f = r - Math.floor(r); const r2 = Math.sin(i * 311.7) * 43758.5; circ(ctx, f * W, (r2 - Math.floor(r2)) * H, 3 + (i % 3), '#fff8d0', { stroke: null }); }
circ(ctx, 1480, 470, 330, '#fff3c4', { stroke: null });
for (let i = 0; i < 14; i++) line(ctx, [960 + i * 30, 200 + i * 52], [1250 + i * 30, 200 + i * 52], { w: 8, color: 'rgba(255,255,255,0.35)' });
// santa (sweating) in front of moon
const R0 = 66;
const santaHair = (c, fr, r) => {
  poly(c, [fr(-R0 * 0.35, R0 * 0.05), fr(R0 * 0.2, R0 * 0.3), fr(R0 * 0.95, R0 * 0.18), fr(R0 * 0.92, R0 * 0.75), fr(R0 * 0.45, R0 * 1.4), fr(-R0 * 0.15, R0 * 0.95)], SNOW);
  poly(c, [fr(-R0 * 1.0, -R0 * 0.35), fr(R0 * 0.95, -R0 * 0.45), fr(R0 * 0.2, -R0 * 1.25), fr(-R0 * 0.75, -R0 * 1.55)], RED);
  poly(c, [fr(-R0 * 1.08, -R0 * 0.18), fr(R0 * 1.02, -R0 * 0.28), fr(R0 * 1.0, -R0 * 0.58), fr(-R0 * 1.06, -R0 * 0.5)], SNOW);
  const p = fr(-R0 * 0.8, -R0 * 1.6); circ(c, p[0], p[1], r * 0.24, SNOW);
};
guy(ctx, { top: RED, bottom: RED, hair: santaHair, collar: SNOW }, 1480, 640, 1.25, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, 0);
ctx.save(); ctx.translate(90, 70); ctx.rotate(-0.04); rrect(ctx, 0, 0, 300, 110, 20, RED, { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#ffffff', outline: null }); ctx.restore();
const big = (s, x, y, size, col, rot = -0.03) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); if (col !== '#ffffff') { ctx.lineWidth = size * 0.16; ctx.strokeStyle = '#ffffff'; ctx.strokeText(s, 0, 0); } ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
big('サンタが', 90, 290, 140, '#ffffff');
big('本当にいたら', 90, 460, 140, '#ffffff');
big('1秒で', 90, 680, 120, GOLD);
big('9000軒!?', 90, 880, 190, RED);
fs.writeFileSync('out/thumb-1920.png', canvas.toBuffer('image/png'));
