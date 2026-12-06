// ショート最後の「続きは本編で」カード (1080x1920)。重要な文字は y300〜1400 に収める。
// usage: node outro_card.mjs out.png ["続きは本編で！"]
import fs from 'node:fs';
import * as L from '../episodes/kyuryo/lib2.mjs';
const { createCanvas, INK, rrect, text, circ, poly } = L;
const [out, head = '続きは本編で！', badge = 'もしも', name = 'アニメ研究所', sched = '毎日 10時・16時に新作！', p1 = '', p2 = ''] = process.argv.slice(2);
const D = p1 ? 60 : 0;   // p1/p2 = 上に出すチャンネル紹介2行（歴史チャンネル）
const c = createCanvas(1080, 1920), ctx = c.getContext('2d');
ctx.fillStyle = '#1b2a4e'; ctx.fillRect(0, 0, 1080, 1920);
ctx.fillStyle = '#223563';
for (let i = 0; i < 24; i += 2) { const a = i / 24 * 6.283, b = (i + 1) / 24 * 6.283; ctx.beginPath(); ctx.moveTo(540, 800); ctx.lineTo(540 + Math.cos(a) * 3000, 800 + Math.sin(a) * 3000); ctx.lineTo(540 + Math.cos(b) * 3000, 800 + Math.sin(b) * 3000); ctx.fill(); }
const fit = (s, max) => Math.min(max, Math.floor(980 / (s.length * 1.02)));
const big = (s, y, size, col) => { ctx.save(); ctx.translate(540, y); ctx.rotate(-0.02); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.3; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
if (p1) { text(ctx, p1, 540, 330, { size: Math.min(64, Math.floor(960 / p1.length)), color: '#ffffff', ow: 10 }); big(p2, 420, Math.min(92, Math.floor(960 / p2.length)), '#7fe0ff'); }
big(head, 470 + D * 1.5, fit(head, 120), '#ffd23f');
// 下向き矢印（説明欄・コメントへ）
poly(ctx, [[490, 580 + D * 1.5], [590, 580 + D * 1.5], [590, 640 + D], [640, 640 + D], [540, 740 + D], [440, 640 + D], [490, 640 + D]], '#ffffff', { w: 6 });
text(ctx, '説明欄・コメントのリンクから', 540, 810 + D, { size: 52, color: '#ffffff', ow: 10 });
// チャンネル名と更新時間
rrect(ctx, 110, 910 + D, 860, 250, 40, '#ffffff', { w: 8 });
if (badge) { const bw = 60 + badge.length * 50; rrect(ctx, 280 - bw / 2, 940 + D, bw, 76, 20, '#e0493b', { w: 6 }); text(ctx, badge, 280, 980 + D, { size: 50, color: '#fff', outline: null }); }
text(ctx, name, badge ? 640 : 540, 980 + D, { size: Math.min(64, Math.floor((badge ? 560 : 780) / name.length)), color: INK, outline: null });
text(ctx, sched, 540, 1090 + D, { size: 58, color: '#e0493b', outline: null });
// 登録ボタン
rrect(ctx, 220, 1210 + D, 640, 130, 65, '#e0493b', { w: 8 });
text(ctx, 'チャンネル登録', 540, 1277 + D, { size: 64, color: '#ffffff', outline: null });
circ(ctx, 860, 1320 + D, 34, '#ffffff', { w: 5 }); poly(ctx, [[848, 1298 + D], [848, 1342 + D], [880, 1320 + D]], INK, { stroke: null });
fs.writeFileSync(out, c.toBuffer('image/png'));
