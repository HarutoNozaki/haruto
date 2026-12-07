// もしも本編サムネの共通テンプレ（12/7 サムネルール）。変えるのは theme / num / pair だけ。
// node thumb_tpl.mjs <outDir> "<テーマ>" "<数字>" "<2択左>" "<2択右>"   → outDir/thumb-1920.png, thumb.png
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import * as L from '../episodes/saitei/lib2.mjs';
const { createCanvas, W, H, INK, rrect, text, guy, poly } = L;
const [out, theme, num, pairL = '天国？', pairR = '地獄？'] = process.argv.slice(2);
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
// 背景: 単色の赤＋放射状の集中線（キャラの後ろが中心）
ctx.fillStyle = '#d8232f'; ctx.fillRect(0, 0, W, H);
ctx.save(); ctx.translate(1450, 520); ctx.fillStyle = 'rgba(255,210,60,0.28)'; for (let i = 0; i < 26; i++) { ctx.beginPath(); ctx.moveTo(0, 0); const a = i / 26 * Math.PI * 2; ctx.arc(0, 0, 2400, a, a + Math.PI / 26); ctx.closePath(); ctx.fill(); } ctx.restore();
const sp = ctx.createRadialGradient(1450, 500, 40, 1450, 500, 620); sp.addColorStop(0, 'rgba(255,240,160,0.95)'); sp.addColorStop(1, 'rgba(255,240,160,0)'); ctx.fillStyle = sp; ctx.fillRect(800, 0, 1120, H);
// 右: 主人公を大きく（驚き＋汗＋驚きの線）
ctx.save(); ctx.translate(1520, 450); for (let i = 0; i < 14; i++) { const a = -Math.PI * 0.95 + i / 13 * Math.PI * 0.9; L.line(ctx, [Math.cos(a) * 310, Math.sin(a) * 310], [Math.cos(a) * 440, Math.sin(a) * 440], { w: 16 }); } ctx.restore();
guy(ctx, 'takeru', 1480, 1010, 2.4, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.9, sweat: true } }, 0);
// 左: 文字（太ゴシック＋フチ）
const big = (s, x, y, size, fill, stroke = INK, maxW = 900) => { ctx.save(); ctx.font = `700 ${size}px ZenMaru`; const w = ctx.measureText(s).width; const k = Math.min(1, maxW / w); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.4)'; ctx.fillText(s, 10, 12); ctx.lineWidth = size * 0.3; ctx.strokeStyle = stroke; ctx.strokeText(s, 0, 0); ctx.fillStyle = fill; ctx.fillText(s, 0, 0); ctx.restore(); };
big(theme, 490, 200, 150, '#ffffff');
ctx.save(); ctx.translate(490, 520); const pts = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, r = i % 2 ? 300 : 370; pts.push([Math.cos(a) * r * 1.42, Math.sin(a) * r * 0.72]); } poly(ctx, pts, '#ffe14a', { w: 12 }); ctx.restore();
big(num, 490, 525, 240, '#e0193a', '#ffffff', 800);
// 下: 2択（小さめ）
rrect(ctx, 90, 880, 380, 140, 26, '#2eb85c', { w: 10 }); text(ctx, pairL, 280, 952, { size: 96, color: '#ffffff', outline: INK, ow: 14 });
rrect(ctx, 510, 880, 380, 140, 26, '#1c1c2a', { w: 10 }); text(ctx, pairR, 700, 952, { size: 96, color: '#ffd23f', outline: INK, ow: 12 });
fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(`${out}/thumb-1920.png`, canvas.toBuffer('image/png'));
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', `${out}/thumb-1920.png`, '-vf', 'scale=1280:720', `${out}/thumb.png`]);
