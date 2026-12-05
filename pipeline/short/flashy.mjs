// 派手な見出し（金グラデ・赤明朝・白＋黒の極太フチ＋立体の厚み）・集中線・爆発。サムネとショートの1秒目に使う。
import { GlobalFonts } from '@napi-rs/canvas';
const F = new URL('../fonts/', import.meta.url).pathname;
GlobalFonts.registerFromPath(F + 'DelaGothicOne-Regular.ttf', 'Dela');
GlobalFonts.registerFromPath(F + 'ZenOldMincho-Black.ttf', 'Mincho');
export const GOLD = 'gold', RED = 'red', WHITE = 'white';
// 文字を幅 w に収めるサイズ
export const fit = (ctx, s, max, w, font = 'Dela') => { ctx.font = `${max}px ${font}`; const m = ctx.measureText(s).width; return Math.min(max, Math.floor(max * w / m)); };
export function big(ctx, s, x, y, size, col, { rot = -0.03, font } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  const f = font || (col === GOLD ? 'Dela' : 'Mincho'); ctx.font = `${size}px ${f}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const d = Math.max(4, Math.round(size * 0.06));
  ctx.strokeStyle = '#000'; ctx.lineWidth = size * (f === 'Dela' ? 0.26 : 0.34); for (let i = d; i >= 0; i -= 2) ctx.strokeText(s, i * 0.4, i);
  if (col !== WHITE) { ctx.strokeStyle = '#fff'; ctx.lineWidth = size * (f === 'Dela' ? 0.1 : 0.16); ctx.strokeText(s, 0, 0); }
  let g = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
  if (col === GOLD) [[0, '#fffbe0'], [0.3, '#ffd700'], [0.5, '#a86b00'], [0.56, '#fff3a0'], [0.8, '#ffc400'], [1, '#7a4a00']].forEach(([o, c]) => g.addColorStop(o, c));
  else if (col === RED) [[0, '#ff5a5a'], [0.45, '#d4001c'], [1, '#4e0008']].forEach(([o, c]) => g.addColorStop(o, c));
  else if (col === WHITE) [[0, '#ffffff'], [0.6, '#ffffff'], [1, '#c9ced6']].forEach(([o, c]) => g.addColorStop(o, c));
  else g = col;
  ctx.fillStyle = g; ctx.fillText(s, 0, 0);
  if (col === GOLD) { ctx.save(); ctx.beginPath(); ctx.rect(-4000, -size * 0.5, 8000, size * 0.22); ctx.clip(); ctx.globalAlpha = 0.55; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, 0); ctx.restore(); }
  ctx.restore();
}
// 集中線
export function speedLines(ctx, cx, cy, W, H, { n = 90, col = 'rgba(255,255,255,0.55)', r0 = 0.35, seed = 1 } = {}) {
  const R = Math.hypot(W, H); ctx.save(); ctx.fillStyle = col;
  for (let i = 0; i < n; i++) { const r = Math.sin((i + seed) * 91.7) * 0.5 + 0.5, a = i / n * 6.2832 + r * 0.05, w = 0.004 + r * 0.012, s = Math.min(W, H) * (r0 + r * 0.25);
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); ctx.lineTo(cx + Math.cos(a - w) * R, cy + Math.sin(a - w) * R); ctx.lineTo(cx + Math.cos(a + w) * R, cy + Math.sin(a + w) * R); ctx.fill(); }
  ctx.restore();
}
// 爆発（ギザギザ）
export function burst(ctx, x, y, r, c1 = '#ffd400', c2 = '#fff3a0', { n = 24, rot = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  for (const [rr, c] of [[r + 16, '#000'], [r, c1], [r * 0.72, c2]]) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * 6.2832, q = i % 2 ? rr * 0.74 : rr; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore();
}
// 斜めの帯ラベル（例「正体は…」）
export function tag(ctx, s, x, y, size, { bg = '#e0001b', rot = -0.08 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Dela`; const w = ctx.measureText(s).width + size * 0.9, h = size * 1.45;
  ctx.fillStyle = '#000'; ctx.fillRect(-w / 2 + 10, -h / 2 + 12, w, h); ctx.fillStyle = bg; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.lineWidth = 8; ctx.strokeStyle = '#fff'; ctx.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, 4); ctx.restore();
}
