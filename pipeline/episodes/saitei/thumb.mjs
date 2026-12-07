import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, rrect, text, guy, poly, circ } = L;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
// 背景: 赤→濃い赤の放射線
const bg = ctx.createRadialGradient(560, 560, 50, 560, 560, 1400); bg.addColorStop(0, '#ff5a3a'); bg.addColorStop(1, '#8a0f1a'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
ctx.save(); ctx.translate(1450, 560); ctx.fillStyle = 'rgba(255,220,80,0.22)'; for (let i = 0; i < 24; i++) { ctx.beginPath(); ctx.moveTo(0, 0); const a = i / 24 * Math.PI * 2; ctx.arc(0, 0, 2200, a, a + Math.PI / 24); ctx.closePath(); ctx.fill(); } ctx.restore();
// 右: 黄色のスポット
const sp = ctx.createRadialGradient(1450, 520, 40, 1450, 520, 560); sp.addColorStop(0, 'rgba(255,240,150,0.95)'); sp.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = sp; ctx.fillRect(800, 0, 1120, H);
// お札が飛ぶ
for (const [x, y, i] of [[1060, 420, 0], [1860, 120, 1], [1880, 640, 2], [1080, 760, 3]]) { L.bill(ctx, x, y, (i * 0.7) % 1.2 - 0.6, 1.3); }
guy(ctx, 'takeru', 1500, 1010, 2.4, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.9, sweat: true } }, 0);
// 驚きの線
ctx.save(); ctx.translate(1560, 440); for (let i = 0; i < 14; i++) { const a = -Math.PI * 0.95 + i / 13 * Math.PI * 0.9; L.line(ctx, [Math.cos(a) * 300, Math.sin(a) * 300], [Math.cos(a) * 420, Math.sin(a) * 420], { w: 14 }); } ctx.restore();
// 月給32万円 札束の吹き出し
ctx.save(); ctx.translate(1150, 170); ctx.rotate(-0.06); rrect(ctx, -220, -80, 440, 160, 30, '#ffffff', { w: 10 }); text(ctx, '月給32万円', 0, 4, { size: 76, color: '#e0193a', outline: null }); ctx.restore();
// 周辺を暗く
const vg = ctx.createRadialGradient(W / 2, H / 2, 500, W / 2, H / 2, 1200); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.35)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
// 文字
const big = (s, x, y, size, fill, rot = -0.04, stroke = INK, align = 'left') => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillText(s, 10, 12); ctx.lineWidth = size * 0.3; ctx.strokeStyle = stroke; ctx.strokeText(s, 0, 0); ctx.fillStyle = fill; ctx.fillText(s, 0, 0); ctx.restore(); };
ctx.save(); ctx.translate(80, 50); ctx.rotate(0); rrect(ctx, 0, 0, 300, 110, 20, '#ffffff', { w: 8 }); text(ctx, 'もしも', 150, 56, { size: 76, color: '#e0193a', outline: null }); ctx.restore();
big('最低賃金が', 80, 270, 120, '#ffffff', 0);
// 2000円: 黄色→オレンジのグラデーション、星形の爆発
ctx.save(); ctx.translate(500, 590); const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 300 : 370; pts.push([Math.cos(a) * r * 1.4, Math.sin(a) * r * 0.58]); } poly(ctx, pts, '#ffe14a', { w: 10 }); ctx.restore();
big('時給', 500, 490, 90, '#e0193a', 0, '#ffffff', 'center');
const g = ctx.createLinearGradient(0, 530, 0, 720); g.addColorStop(0, '#ff3b2f'); g.addColorStop(1, '#b0001c');
big('2000円', 500, 640, 200, g, 0, '#ffffff', 'center');
rrect(ctx, 60, 880, 420, 150, 26, '#2eb85c', { w: 10 }); text(ctx, '天国？', 270, 957, { size: 110, color: '#ffffff', outline: INK, ow: 14 });
rrect(ctx, 520, 880, 420, 150, 26, '#1c1c2a', { w: 10 }); text(ctx, '地獄？', 730, 957, { size: 110, color: '#ff4a4a', outline: '#ffffff', ow: 10 });
fs.writeFileSync('out/thumb-1920.png', canvas.toBuffer('image/png'));
