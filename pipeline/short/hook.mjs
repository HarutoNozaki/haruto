// ショートの1秒目（表紙）: 集中線＋本編の1コマ＋画面いっぱいの派手な見出し。 usage: node hook.mjs out.png t1 t2 frame.png [theme]
import fs from 'node:fs';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { big, fit, speedLines, burst, GOLD, RED, WHITE } from './flashy.mjs';
const [out, t1, t2, framePath, theme = 'nazo'] = process.argv.slice(2);
const W = 1080, H = 1920, c = createCanvas(W, H), ctx = c.getContext('2d');
const BG = { nazo: ['#3b0a5e', '#0a0220'], moshimo: ['#ff7a00', '#7a1400'], buzz: ['#0050c8', '#001040'] }[theme] || ['#3b0a5e', '#0a0220'];
const g = ctx.createRadialGradient(W / 2, 1000, 50, W / 2, 1000, 1300); g.addColorStop(0, BG[0]); g.addColorStop(1, BG[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
speedLines(ctx, W / 2, 1000, W, H, { n: 110, col: 'rgba(255,255,255,0.28)' });
// 本編の1コマ（白フチ・少し傾け）
if (framePath && fs.existsSync(framePath)) {
  const im = await loadImage(framePath), fw = 1000, fh = Math.round(fw * im.height / im.width);
  ctx.save(); ctx.translate(W / 2, 1130); ctx.rotate(0.03); ctx.fillStyle = '#000'; ctx.fillRect(-fw / 2 - 4, -fh / 2 + 8, fw + 24, fh + 24); ctx.fillStyle = '#fff'; ctx.fillRect(-fw / 2 - 14, -fh / 2 - 14, fw + 28, fh + 28); ctx.drawImage(im, -fw / 2, -fh / 2, fw, fh); ctx.restore();
}
burst(ctx, 900, 1460, 120, '#e0001b', '#ff5a5a', { rot: 0.2 }); big(ctx, '？', 900, 1465, 150, WHITE, { rot: 0.1, font: 'Dela' });
const a = t1.length >= t2.length ? 1 : 0;
big(ctx, t1, W / 2, 420, fit(ctx, t1, 200, 1010, 'Mincho'), WHITE, { rot: -0.04 });
big(ctx, t2, W / 2, 660, fit(ctx, t2, 240, 1030, 'Dela'), GOLD, { rot: -0.04 });
fs.writeFileSync(out, c.toBuffer('image/png'));
