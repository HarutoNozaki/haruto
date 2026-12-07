// ショートの背景（12/5 v3）: 上=チャンネル名＋その話のタイトル（3本とも同じ）、中=本編（横を切らない 1020x505, y=VY）、
// 下=このショートのひとこと（sub）＋「毎日10時・16時更新」。Shorts UI（上~250px・下~600px・右のボタン）をよけて大事な文字を置く。
// usage: node bg2.mjs out.png t1 t2 badge theme [sub] [sched] [name]
import fs from 'node:fs';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import * as FX from './flashy.mjs';
GlobalFonts.registerFromPath(new URL('../fonts/ZenMaruGothic-Bold.ttf', import.meta.url).pathname, 'ZenMaru');
const [out, t1, t2, badge = 'なぞ', theme = 'nazo', sub = '', sched = '毎日10時・16時に新作！', name = '伝説・昔話のなぞ', pal = '', tag = '▶ 続きは本編で｜チャンネル登録してね'] = process.argv.slice(2);
export const VY = 640;
const W = 1080, H = 1920, c = createCanvas(W, H), ctx = c.getContext('2d');
const BG = pal ? pal.split(',') : ({ nazo: ['#4a1a78', '#12052e'], moshimo: ['#ff8a1e', '#8a1c00'] }[theme] || ['#4a1a78', '#12052e']);  // 話ごとに色を変える（config の pal）
const g = ctx.createRadialGradient(W / 2, 900, 80, W / 2, 900, 1400); g.addColorStop(0, BG[0]); g.addColorStop(1, BG[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
FX.speedLines(ctx, W / 2, 890, W, H, { n: 100, col: 'rgba(255,255,255,0.13)', r0: 0.45 });
// 上: チャンネル名の帯
ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, 150, W, 92);
ctx.font = '50px ZenMaru'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#ffe680'; ctx.fillText(`― ${name} ―`, W / 2, 198);
// タイトル（その話で統一）
ctx.save(); ctx.translate(140, 300); ctx.rotate(-0.08); ctx.font = '44px Dela'; const bw = ctx.measureText(badge).width + 50; ctx.fillStyle = '#000'; ctx.fillRect(-bw / 2 + 6, -34, bw, 72); ctx.fillStyle = '#e0001b'; ctx.fillRect(-bw / 2, -40, bw, 72); ctx.fillStyle = '#fff'; ctx.fillText(badge, 0, -2); ctx.restore();
FX.big(ctx, t1, W / 2, 375, FX.fit(ctx, t1, 120, 900, 'Mincho'), FX.WHITE, { rot: -0.025 });
FX.big(ctx, t2, W / 2, 530, FX.fit(ctx, t2, 150, 1000, 'Dela'), FX.GOLD, { rot: -0.025 });
// 本編の枠（白フチ）
ctx.fillStyle = '#fff'; ctx.fillRect(0, VY - 12, W, 558); ctx.fillStyle = '#000'; ctx.fillRect(0, VY + 546, W, 10);
ctx.fillStyle = '#111'; ctx.fillRect(0, VY, W, 534);
// 字幕の下地
ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillRect(0, 1196, W, 180);
// 下: このショートのひとこと
if (sub) FX.tag(ctx, sub, W / 2, 1460, FX.fit(ctx, sub, 64, 860, 'Dela'), { rot: -0.03 });
// 毎日更新
ctx.save(); ctx.translate(W / 2, 1600); ctx.rotate(-0.02);
const rw = 900; ctx.fillStyle = '#000'; ctx.fillRect(-rw / 2 + 8, -52, rw, 104); const rg = ctx.createLinearGradient(0, -48, 0, 48); rg.addColorStop(0, '#ffe680'); rg.addColorStop(1, '#ffb300'); ctx.fillStyle = rg; ctx.fillRect(-rw / 2, -60, rw, 104);
ctx.font = `${FX.fit(ctx, sched, 60, 840, 'Dela')}px Dela`; ctx.fillStyle = '#3a1000'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(sched, 0, -6); ctx.restore();
ctx.font = '44px ZenMaru'; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(tag, W / 2, 1720);
fs.writeFileSync(out, c.toBuffer('image/png'));
