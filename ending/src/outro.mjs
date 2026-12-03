// Reusable end card: subscribe + like call-to-action (11.5s, 1920x1080).
import fs from 'node:fs';
import * as L from './lib2.mjs';
const { createCanvas, W, H, INK, poly, line, circ, ell, rrect, text, guy, dotsBg, easeBack, easeOut, prog, lerp } = L;
export const DUR = 11.5, SEG = [[0.4, 2.71], [3.06, 7.95], [8.3, 10.0]];
const CAPS = ['最後まで見てくれて、ありがとう！', 'チャンネル登録と高評価、よろしくお願いします！', 'また次の動画で会いましょう！'];
export const T = { sub: 3.3, like: 4.3, clickSub: 5.4, clickLike: 6.7, bye: 8.3 };
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const scaleIn = (t, t0, x, y, fn) => { const k = easeBack(prog(t, t0, t0 + 0.35)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); fn(); ctx.restore(); };

function cursor(x, y, press) { ctx.save(); ctx.translate(x, y); ctx.scale(1.4 - press * 0.15, 1.4 - press * 0.15);
  poly(ctx, [[0, 0], [0, 62], [15, 48], [27, 74], [38, 69], [26, 44], [46, 44]], '#ffffff', { w: 5 }); ctx.restore(); }
function bell(x, y, s, ring) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(ring * 30) * 0.35 * Math.max(0, 1 - ring));
  ctx.scale(s, s); poly(ctx, [[-34, 26], [-26, -10], [-14, -30], [0, -36], [14, -30], [26, -10], [34, 26]], '#ffd23f', { w: 6 }); circ(ctx, 0, 34, 9, '#ffd23f', { w: 5 }); ctx.restore(); }
function thumb(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -46, -6, 22, 52, 5, col === '#ffffff' ? '#ffffff' : col, { w: 5 });
  poly(ctx, [[-18, -6], [-2, -30], [4, -58], [18, -56], [20, -30], [14, -10], [44, -10], [50, 0], [46, 12], [50, 24], [44, 34], [44, 46], [-18, 46]], col, { w: 5 }); ctx.restore(); }

export function frame(t) {
  dotsBg(ctx, '#ffe36b', '#ffd23a', t);
  // floor
  rrect(ctx, -20, 880, W + 40, 240, 0, '#f6b94a', { stroke: null }); line(ctx, [0, 880], [W, 880], { w: 6 });
  // hosts
  const bob = k => Math.abs(Math.sin(t * 5 + k)) * 14;
  const wave = Math.sin(t * 9);
  const pT = t < T.bye ? (t < T.sub ? 'wave' : 'point') : 'wave';
  const armWave = { armF: [1.9 + 0.3 * wave, 2.5 + 0.35 * wave], armB: [-0.18, -0.1] };
  guy(ctx, 'takeru', 290, 627 - (t > T.bye ? bob(0) : 0), 1.1, { pose: pT === 'wave' ? 'stand' : 'point', limbs: pT === 'wave' ? armWave : undefined, face: { mouth: 'wide' } }, t);
  guy(ctx, 'misaki', 1630, 627 - (t > T.bye ? bob(1.5) : 0), 1.1, { facing: -1, pose: pT === 'wave' ? 'stand' : 'point', limbs: pT === 'wave' ? armWave : undefined, face: { mouth: 'smile' } }, t);
  // title
  if (t < T.sub) scaleIn(t, 0.2, W / 2, 330, () => { text(ctx, 'ご視聴', 0, -70, { size: 150, color: '#e0493b', ow: 18 }); text(ctx, 'ありがとう！', 0, 110, { size: 150, color: '#ffffff', ow: 18 }); });
  // subscribe button
  const subbed = t >= T.clickSub, liked = t >= T.clickLike;
  if (t >= T.sub && t < T.bye) {
    scaleIn(t, T.sub, W / 2 - 60, 330, () => { const p = subbed ? easeBack(prog(t, T.clickSub, T.clickSub + 0.3)) : 0; const s = 1 - 0.08 * Math.max(0, 1 - Math.abs(t - T.clickSub) * 8);
      ctx.scale(s, s); rrect(ctx, -330, -85, 660, 170, 85, subbed ? '#7c7c84' : '#e5322d', { w: 8 });
      text(ctx, subbed ? '登録済み' : 'チャンネル登録', 0, 4, { size: subbed ? 84 : 76, color: '#ffffff', ow: 0, outline: null });
      if (subbed) bell(400, 0, 1.3 * (0.6 + 0.4 * p), t - T.clickSub); });
    scaleIn(t, T.like, W / 2, 610, () => { const s = 1 - 0.08 * Math.max(0, 1 - Math.abs(t - T.clickLike) * 8); ctx.scale(s, s);
      rrect(ctx, -250, -80, 500, 160, 80, liked ? '#1f6fd1' : '#ffffff', { w: 8 });
      thumb(-150, 0, 1.2, liked ? '#ffffff' : '#f0f0f0'); text(ctx, '高評価', 70, 4, { size: 76, color: liked ? '#ffffff' : INK, outline: null });
      if (liked) for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, r = lerp(150, 300, easeOut(prog(t, T.clickLike, T.clickLike + 0.5))), al = 1 - prog(t, T.clickLike + 0.2, T.clickLike + 0.7);
        if (al > 0) { ctx.globalAlpha = al; circ(ctx, Math.cos(a) * r * 1.5, Math.sin(a) * r * 0.8, 16, ['#ff6b6b', '#ffd23f', '#5fb8a6', '#1f6fd1'][i % 4], { w: 3 }); ctx.globalAlpha = 1; } } });
    // cursor path: enter -> subscribe -> like
    if (t > T.sub + 0.6) { const a = [1500, 1000], b = [W / 2 + 40, 360], c = [W / 2 - 20, 630];
      let x, y; if (t < T.clickSub) { const k = easeOut(prog(t, T.sub + 0.6, T.clickSub - 0.15)); x = lerp(a[0], b[0], k); y = lerp(a[1], b[1], k); }
      else { const k = easeOut(prog(t, T.clickSub + 0.4, T.clickLike - 0.15)); x = lerp(b[0], c[0], k); y = lerp(b[1], c[1], k); }
      const pr = Math.max(0, 1 - Math.min(Math.abs(t - T.clickSub), Math.abs(t - T.clickLike)) * 8); cursor(x, y, pr); }
  }
  if (t >= T.bye) scaleIn(t, T.bye, W / 2, 420, () => { ctx.rotate(Math.sin(t * 3) * 0.03); text(ctx, 'またね！', 0, 0, { size: 220, color: '#ffffff', ow: 22 }); text(ctx, 'See you next time!', 0, 190, { size: 60, color: INK, outline: '#ffffff', ow: 10 }); });
  // caption
  const ci = SEG.findIndex(([a, b]) => t >= a - 0.1 && t < b + 0.25); if (ci >= 0) { rrect(ctx, W / 2 - 760, 960, 1520, 100, 22, 'rgba(255,255,255,0.92)', { w: 5 }); text(ctx, CAPS[ci], W / 2, 1012, { size: 56, color: INK, outline: null }); }
}
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(`out/s-${s}.png`, canvas.toBuffer('image/png')); }
else if (a[2] === 'frames') for (let k = 0; k < Math.round(DUR * 30); k++) { frame(k / 30); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } }
