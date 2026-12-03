import fs from 'node:fs';
import * as L from '../episodes/kyuryo/lib2.mjs';
const { createCanvas, INK, poly, line, circ, ell, rrect, text, guy, dotsBg } = L;
function flask(ctx, x, y, s, liquid = '#5fd3a6') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly(ctx, [[-22, -90], [22, -90], [22, -30], [70, 60], [60, 80], [-60, 80], [-70, 60], [-22, -30]], '#ffffff', { w: 7 });
  poly(ctx, [[-44, 20], [44, 20], [70, 60], [60, 80], [-60, 80], [-70, 60]], liquid, { w: 7 });
  rrect(ctx, -32, -104, 64, 18, 6, '#ffffff', { w: 7 }); circ(ctx, -15, 48, 9, '#ffffff', { w: 0, stroke: null }); circ(ctx, 18, 36, 6, '#ffffff', { stroke: null });
  for (const [bx, by, r] of [[-6, -130, 12], [16, -165, 9], [-10, -195, 7]]) circ(ctx, bx, by, r, '#c8f5e3', { w: 5 }); ctx.restore(); }
function sunburst(ctx, w, h, cx, cy, a, b) { ctx.fillStyle = a; ctx.fillRect(0, 0, w, h); ctx.fillStyle = b; for (let i = 0; i < 24; i += 2) { const t0 = i / 24 * 6.283, t1 = (i + 1) / 24 * 6.283; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(t0) * 4000, cy + Math.sin(t0) * 4000); ctx.lineTo(cx + Math.cos(t1) * 4000, cy + Math.sin(t1) * 4000); ctx.fill(); } }
// icon 800x800
{ const c = createCanvas(800, 800), ctx = c.getContext('2d');
  sunburst(ctx, 800, 800, 400, 400, '#ffe36b', '#ffd23a');
  guy(ctx, 'takeru', 400, 1060, 3.2, { pose: 'cheer', face: { mouth: 'wide' } }, 0.5);
  flask(ctx, 680, 470, 0.9);
  ctx.save(); ctx.translate(400, 690); ctx.rotate(-0.05); rrect(ctx, -230, -70, 460, 140, 30, '#e0493b', { w: 10 }); text(ctx, 'もしも', 0, 6, { size: 112, color: '#ffffff', ow: 0, outline: null }); ctx.restore();
  fs.writeFileSync('brand/icon.png', c.toBuffer('image/png')); }
// banner 2560x1440 (safe area 1546x423 centered)
{ const c = createCanvas(2560, 1440), ctx = c.getContext('2d');
  sunburst(ctx, 2560, 1440, 1280, 720, '#ffe36b', '#ffd23a');
  const g = ctx.createRadialGradient(1280, 720, 50, 1280, 720, 900); g.addColorStop(0, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 2560, 1440);
  guy(ctx, 'takeru', 580, 745, 0.75, { pose: 'wave', face: { mouth: 'wide' } }, 0.3);
  guy(ctx, 'misaki', 1985, 745, 0.75, { facing: -1, pose: 'wave', face: { mouth: 'smile' } }, 0.9);

  const big = (s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.025); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.lineWidth = size * 0.3; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.lineWidth = size * 0.14; ctx.strokeStyle = '#fff'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
  big('もしもアニメ研究所', 1280, 680, 128, '#e0493b');
  text(ctx, '「もしも〇〇だったら？」をアニメでわかりやすく解説！', 1280, 820, { size: 50, color: INK, outline: '#ffffff', ow: 12 });
  fs.writeFileSync('brand/banner.png', c.toBuffer('image/png'));
  // preview: safe area box
  ctx.strokeStyle = 'rgba(0,0,255,0.7)'; ctx.lineWidth = 6; ctx.strokeRect(1280 - 773, 720 - 211, 1546, 423); fs.writeFileSync('brand/banner-check.png', c.toBuffer('image/png')); }
