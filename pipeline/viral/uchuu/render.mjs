// バズショート「地球がビー玉なら太陽は？」 縦1080x1920（スケール比較・オリジナル描画）
import fs from 'node:fs';
import { createCanvas, W, H, INK, lerp, easeOut, easeBack, prog, circ, rrect, line, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const GOLD = '#ffd23f', ORA = '#ff9f1c', RED = '#ff5a5a', CYAN = '#7fe3ff';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };
const STARS = Array.from({ length: 140 }, (_, k) => [(k * 397) % W, (k * 911) % H, 1 + (k % 3)]);
function bg(t) { const g = ctx.createRadialGradient(W / 2, 900, 100, W / 2, 900, 1300); g.addColorStop(0, '#2a1b5c'); g.addColorStop(1, '#070616'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const [x, y, r] of STARS) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + x); circ(ctx, x, y, r, '#fff', { stroke: null }); } ctx.globalAlpha = 1; }
function earth(x, y, r) { circ(ctx, x, y, r, '#3d8bfd', { w: Math.max(3, r / 10) }); ctx.fillStyle = '#5cc46a'; ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.2, r * 0.35, r * 0.22, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + r * 0.35, y + r * 0.3, r * 0.28, r * 0.18, -0.3, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(x - r * 0.4, y - r * 0.45, r * 0.22, r * 0.12, -0.6, 0, 7); ctx.fill(); }
function sun(x, y, r, t) { const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 1.4); g.addColorStop(0, 'rgba(255,170,40,0.6)'); g.addColorStop(1, 'rgba(255,120,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.4, 0, 7); ctx.fill();
  circ(ctx, x, y, r, ORA, { w: 8 }); circ(ctx, x - r * 0.15, y - r * 0.15, r * 0.7, '#ffc53d', { stroke: null }); }
function human(x, base, h) { const s = h / 100; ctx.fillStyle = '#f3f3f3'; ctx.strokeStyle = INK; ctx.lineWidth = 5; circ(ctx, x, base - 88 * s, 11 * s, '#f3f3f3', { w: 5 });
  rrect(ctx, x - 13 * s, base - 76 * s, 26 * s, 40 * s, 10 * s, '#f3f3f3', { w: 5 }); line(ctx, [x - 7 * s, base - 38 * s], [x - 8 * s, base], { w: 9 * s, color: '#f3f3f3' }); line(ctx, [x + 7 * s, base - 38 * s], [x + 8 * s, base], { w: 9 * s, color: '#f3f3f3' }); }
function title(s, y = 300, size = 88, col = '#fff') { text(ctx, s, W / 2, y, { size, color: col, ow: 16 }); }
function stamp(s, x, y, u, t0, { size = 110, col = GOLD, rot = 0 } = {}) { const k = prog(u, t0, t0 + 0.25); if (k <= 0) return; const sc = lerp(2.2, 1, easeOut(k)); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, ow: 18, rot, alpha: k }); ctx.restore(); }
function dim(x1, x2, y, label, k) { const xe = lerp(x1, x2, k); line(ctx, [x1, y], [xe, y], { w: 6, color: CYAN }); line(ctx, [x1, y - 20], [x1, y + 20], { w: 6, color: CYAN }); if (k >= 1) line(ctx, [x2, y - 20], [x2, y + 20], { w: 6, color: CYAN }); if (k > 0.5) text(ctx, label, (x1 + x2) / 2, y - 50, { size: 60, color: CYAN, ow: 10 }); }
const S = [
  (u, t) => { earth(W / 2, 900, 70 + Math.sin(t * 3) * 4); text(ctx, 'ビー玉', W / 2, 1020, { size: 56, color: '#fff', ow: 10 }); title('地球をビー玉にしたら', 300, 84); stamp('太陽はどれくらい？', W / 2, 430, u, 0.9, { size: 96 });
    const k = prog(u, 1.6, 2.2); if (k > 0) text(ctx, '？', W / 2 + 280, 820, { size: 260, color: ORA, ow: 16, alpha: k }); },
  (u, t) => { const ex = 280, ey = 900; earth(ex, ey, 70); text(ctx, '1.5cm', ex, ey + 120, { size: 56, color: '#fff', ow: 10 }); const k = prog(u, 1.8, 2.3);
    if (k > 0) { const a = t * 0.8, mx = ex + 520 * k, my = ey; circ(ctx, mx, my, 12, '#d9d9d9', { w: 3 }); text(ctx, '月 4mm', mx, my + 70, { size: 52, color: '#fff', ow: 10 }); dim(ex + 80, mx - 20, ey - 140, '45cm', prog(u, 3.4, 4.2)); }
    title('ビー玉 = 地球', 300, 90, CYAN); },
  (u, t) => { const k = easeOut(prog(u, 0.6, 1.6)); sun(620, 950, lerp(20, 330, k), t); human(200, 1280, 660); earth(200, 1340, 8); text(ctx, '←地球', 290, 1345, { size: 40, color: CYAN, ow: 8 });
    title('太陽は', 260, 90); stamp('直径 約1.6m！', W / 2, 400, u, 1.4, { size: 120 }); },
  (u, t) => { const k = prog(u, 0.5, 2.6); earth(110, 900, 10); sun(W + 700 - k * 250, 900, 700, t); dim(130, lerp(140, 980, k), 1000, '約176m', k);
    title('ビー玉から太陽まで', 300, 84); stamp('約176m はなれてる', W / 2, 440, u, 2.6, { size: 96, col: RED }); },
  (u, t) => { sun(-300, 900, 500, t); earth(980, 900, 30); const k = prog(u, 0.6, 3.2); line(ctx, [200, 900], [lerp(200, 940, k), 900], { w: 14, color: '#fff7b0' });
    const s = Math.min(500, Math.floor(k * 500)); text(ctx, `${Math.floor(s / 60)}分${String(s % 60).padStart(2, '0')}秒`, W / 2, 1150, { size: 120, color: GOLD, ow: 16 });
    title('光の速さでも', 300, 90); stamp('約8分20秒', W / 2, 440, u, 3.3, { size: 110, col: CYAN }); },
  (u, t) => { earth(200, 900, 30); sun(1000, 900, 260, t); title('宇宙', 300, 120, CYAN); stamp('スカスカすぎ！', W / 2, 460, u, 0.4, { size: 130 }); stamp('保存して友だちに見せてね', W / 2, 1250, u, 1.6, { size: 66, col: '#fff' }); },
];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  let s = c.text, rows = [s];
  if (s.length > 13) { const m = s.length / 2; const cand = [...s].map((ch, k) => '、。？！'.includes(ch) && k > 2 && k < s.length - 2 ? k + 1 : -1).filter(k => k > 0);
    const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); rows = [s.slice(0, k), s.slice(k)]; }
  ctx.font = '700 64px ZenMaru'; const w = Math.min(1040, Math.max(...rows.map(r => ctx.measureText(r).width)) + 70), h = rows.length * 82 + 36, y0 = 1480;
  rrect(ctx, W / 2 - w / 2, y0, w, h, 26, 'rgba(0,0,0,0.72)', { stroke: null }); rows.forEach((r, k) => text(ctx, r, W / 2, y0 + 58 + k * 82, { size: 64, color: '#fff', outline: null }));
}
function frame(t) { const i = lineAt(t), u = t - LS[i]; bg(t); S[i](u, t); caption(t); const f = Math.max(0, 1 - u / 0.1); if (f > 0 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.45 * f})`; ctx.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
