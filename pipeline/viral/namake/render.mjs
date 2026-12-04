// バズショート「ナマケモノが木から降りる理由」 縦1080x1920（オリジナル描画）
import fs from 'node:fs';
import { createCanvas, W, H, INK, lerp, easeOut, easeBack, prog, circ, rrect, line, poly, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const G1 = '#1f6b46', G2 = '#2e8b57', LEAF = '#5cc46a', FUR = '#a98563', FUR2 = '#7a5c40', MASK = '#efe1c6', GOLD = '#ffd23f', RED = '#ff5a5a', SKY = '#bfe8d0';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };
function bg(t, night = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, night ? '#123a2c' : SKY); g.addColorStop(1, night ? '#0b2219' : '#e8f6ea'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let k = 0; k < 7; k++) { const x = (k * 173 + 60) % W, s = 0.6 + (k % 3) * 0.25; ctx.save(); ctx.translate(x, 160 + (k % 2) * 60); ctx.rotate(Math.sin(t * 0.8 + k) * 0.05);
    for (let j = 0; j < 5; j++) { ctx.save(); ctx.rotate(-1.2 + j * 0.6); ctx.fillStyle = k % 2 ? G2 : LEAF; ctx.beginPath(); ctx.ellipse(0, 90 * s, 34 * s, 100 * s, 0, 0, 7); ctx.fill(); ctx.restore(); } ctx.restore(); }
  ctx.fillStyle = '#6b4a2e'; ctx.fillRect(0, 1880, W, 40);
}
function branch(y) { rrect(ctx, -20, y - 22, W + 40, 44, 22, '#7b5534', { w: 6 }); for (const x of [180, 520, 860]) { ctx.fillStyle = LEAF; ctx.beginPath(); ctx.ellipse(x, y - 34, 40, 18, -0.4, 0, 7); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); } }
// ナマケモノ（オリジナル）。mode: hang=枝にぶら下がり / sit=地面 / swim=泳ぐ / sleep
function sloth(x, y, s, mode, t, { face = 'smile' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const arm = (ax, ay, bx, by) => { ctx.lineCap = 'round'; ctx.strokeStyle = INK; ctx.lineWidth = 50; ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); ctx.strokeStyle = FUR2; ctx.lineWidth = 38; ctx.stroke();
    for (const d of [-10, 0, 10]) line(ctx, [bx + d, by], [bx + d * 1.4, by - 26], { w: 6, color: '#3a2a1c' }); };
  if (mode === 'hang') { arm(-100, -10, -150, -275); arm(100, -10, 150, -275); arm(-90, 130, -60, -275); arm(90, 130, 60, -275); }
  if (mode === 'swim') { const a = Math.sin(t * 5) * 30; arm(-70, 0, -190, 40 + a); arm(70, 0, 190, 40 - a); }
  if (mode === 'sit') { arm(-80, 20, -150, 130); arm(80, 20, 150, 130); }
  ctx.fillStyle = FUR; ctx.strokeStyle = INK; ctx.lineWidth = 7; ctx.beginPath(); ctx.ellipse(0, 40, 130, 150, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(0, -120, 105, 92, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = MASK; ctx.beginPath(); ctx.ellipse(0, -110, 82, 64, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#5a3d27'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 36, -118, 30, 15, d * -0.35, 0, 7); ctx.fill(); }
  if (face === 'sleep' || mode === 'sleep') for (const d of [-1, 1]) line(ctx, [d * 26 - 10, -118], [d * 26 + 10 * d + (d < 0 ? 10 : 0), -114], { w: 5 });
  else for (const d of [-1, 1]) { circ(ctx, d * 36, -118, 9, INK, { stroke: null }); circ(ctx, d * 33, -121, 3, '#fff', { stroke: null }); }
  ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(0, -92, 14, 9, 0, 0, 7); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.beginPath(); if (face === 'shock') ctx.ellipse(0, -66, 12, 14, 0, 0, 7); else ctx.arc(0, -78, 16, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
}
function title(s, y = 330, size = 92, col = '#fff', a = 1) { text(ctx, s, W / 2, y, { size, color: col, ow: 16, alpha: a }); }
function stamp(s, x, y, u, t0, { size = 110, col = RED, rot = -0.06 } = {}) { const k = prog(u, t0, t0 + 0.25); if (k <= 0) return; const sc = lerp(2.2, 1, easeOut(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, ow: 18, rot, alpha: k }); ctx.restore(); }
function choice(lbl, val, y, u, t0, state) { const k = easeBack(prog(u, t0, t0 + 0.3)); if (k <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.scale(k, k);
  rrect(ctx, -380, -70, 760, 140, 34, state === 1 ? GOLD : state === -1 ? '#d9d9d9' : '#fff', { w: 7 }); circ(ctx, -300, 0, 46, state === 1 ? RED : G1, { w: 5 });
  text(ctx, lbl, -300, 2, { size: 56, color: '#fff', outline: null }); text(ctx, val, 40, 2, { size: 70, color: state === -1 ? '#999' : INK, outline: null }); ctx.restore(); }
function poop(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [yy, w] of [[0, 60], [-38, 44], [-70, 26]]) { ctx.fillStyle = '#8a5a2b'; ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, yy, w, 26, 0, 0, 7); ctx.fill(); ctx.stroke(); } ctx.restore(); }
function cal(x, y, u) { rrect(ctx, x - 230, y - 200, 460, 400, 24, '#fff', { w: 7 }); rrect(ctx, x - 230, y - 200, 460, 80, 24, RED, { w: 7 }); text(ctx, '約1か月', x, y - 158, { size: 50, color: '#fff', outline: null });
  const n = Math.min(30, Math.floor(u * 9)); for (let d = 0; d < 30; d++) { const cx = x - 190 + (d % 6) * 76, cy = y - 80 + Math.floor(d / 6) * 56; text(ctx, String(d + 1), cx, cy, { size: 30, color: INK, outline: null }); if (d < n) { ctx.strokeStyle = RED; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx - 18, cy - 18); ctx.lineTo(cx + 18, cy + 14); ctx.stroke(); } } }
const S = [
  (u, t) => { bg(t); branch(330); sloth(W / 2, 600 + Math.sin(t * 1.5) * 8, 1.0, 'hang', t, { face: 'smile' }); title('木から降りる理由は？', 820, 90, GOLD);
    choice('A', '水を飲む', 990, u, 1.0, 0); choice('B', 'トイレ', 1160, u, 1.25, 0); choice('C', 'お昼寝', 1330, u, 1.5, 0); },
  (u, t) => { bg(t); rrect(ctx, W / 2 - 45, 300, 90, 1600, 30, '#7b5534', { w: 6 }); branch(330); const d = Math.min(1, u / 2.5); sloth(W / 2, lerp(600, 1200, easeOut(d)), 0.9, 'hang', t); if (u > 2.6) poop(W / 2 + 260, 1430, 1);
    choice('B', 'トイレ', 820, u, 0.0, 1); stamp('週に1回くらい', W / 2, 330 + 230, u, 1.6, { size: 96, col: GOLD, rot: 0 }); },
  (u, t) => { bg(t, 1); sloth(W / 2, 1180, 0.9, 'sit', t, { face: 'shock' });
    for (const [x, y] of [[180, 820], [900, 760]]) { const b = prog(u, 0.8, 1.2); if (b > 0) { circ(ctx, x, y, 22, GOLD, { w: 5, alpha: b }); circ(ctx, x + 60, y, 22, GOLD, { w: 5 }); circ(ctx, x, y, 8, INK, { stroke: null }); circ(ctx, x + 60, y, 8, INK, { stroke: null }); } }
    title('地面では動きがおそい', 330, 84); stamp('まさに命がけ', W / 2, 520, u, 2.2, { size: 120, col: RED }); },
  (u, t) => { bg(t); sloth(250, 1250, 0.8, 'sit', t); cal(660, 900, u); title('葉っぱがお腹に', 330, 90); stamp('約1か月とどまる！', W / 2, 500, u, 1.8, { size: 96, col: GOLD, rot: 0 }); },
  (u, t) => { bg(t); ctx.fillStyle = '#4aa8d8'; ctx.fillRect(0, 1000, W, 920); for (let k = 0; k < 6; k++) { ctx.strokeStyle = '#bfe6ff'; ctx.lineWidth = 6; ctx.beginPath(); for (let x = 0; x <= W; x += 20) ctx.lineTo(x, 1040 + k * 140 + Math.sin(x / 60 + t * 3 + k) * 10); ctx.stroke(); }
    sloth(W / 2 + Math.sin(t) * 60, 1040, 0.9, 'swim', t); title('実は', 330, 90); stamp('泳ぎが得意！', W / 2, 520, u, 0.9, { size: 130, col: GOLD, rot: 0 }); },
  (u, t) => { bg(t, 1); branch(560); sloth(W / 2, 820, 0.9, 'hang', t, { face: 'sleep' }); text(ctx, 'Zzz', 760, 600 - (t * 20 % 40), { size: 70, color: '#fff', ow: 10 });
    title('ずっと寝てる？', 330, 96); stamp('野生では1日8〜10時間くらい', W / 2, 1150, u, 2.6, { size: 70, col: GOLD, rot: 0 }); text(ctx, 'という研究も', W / 2, 1250, { size: 60, color: '#fff', ow: 10, alpha: prog(u, 3.0, 3.3) }); },
  (u, t) => { bg(t); branch(330); sloth(W / 2, 640, 1.0, 'hang', t); title('どれが一番意外？', 960, 100, GOLD); stamp('コメントで教えて！', W / 2, 1120, u, 0.5, { size: 100, col: RED, rot: 0 }); },
];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  let s = c.text, rows = [s];
  if (s.length > 13) { const m = s.length / 2; const cand = [...s].map((ch, k) => '、。？！'.includes(ch) && k > 2 && k < s.length - 2 ? k + 1 : -1).filter(k => k > 0);
    const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); rows = [s.slice(0, k), s.slice(k)]; }
  ctx.font = '700 64px ZenMaru'; const w = Math.min(1040, Math.max(...rows.map(r => ctx.measureText(r).width)) + 70), h = rows.length * 82 + 36, y0 = 1500;
  rrect(ctx, W / 2 - w / 2, y0, w, h, 26, 'rgba(0,0,0,0.72)', { stroke: null }); rows.forEach((r, k) => text(ctx, r, W / 2, y0 + 58 + k * 82, { size: 64, color: '#fff', outline: null }));
}
function frame(t) { const i = lineAt(t), u = t - LS[i]; S[i](u, t); caption(t); const f = Math.max(0, 1 - u / 0.1); if (f > 0 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.45 * f})`; ctx.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
