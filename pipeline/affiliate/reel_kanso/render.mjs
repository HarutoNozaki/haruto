// アフィリエイト用リール「冬の乾燥がバカらしくなる神アイテム」 縦1080x1920。 usage: node render.mjs line 1 2 .. | still t | frames
import fs from 'node:fs';
import { createCanvas, W, H, INK, lerp, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const RED = '#e3262f', GOLD = '#ffd400', BLUE = '#1e6fd9', WHITE = '#ffffff';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

// 背景: ぼかした街の夜景風のドット（オリジナル）
function bg(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a2f5a'); g.addColorStop(1, '#4b2d5e'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const x = (i * 211.7) % W, y = (i * 137.3 + t * (8 + i % 5 * 3)) % H, r = 40 + (i * 37) % 90;
    const cols = ['255,200,80', '255,110,150', '120,200,255', '255,255,255'];
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(${cols[i % 4]},0.35)`); rg.addColorStop(1, `rgba(${cols[i % 4]},0)`);
    ctx.fillStyle = rg; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
}
// 太い見出し（黒フチ＋白フチ）
function big(s, x, y, size, col, { rot = 0, k = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = size * 0.32; ctx.strokeStyle = WHITE; ctx.strokeText(s, 0, 0);
  ctx.lineWidth = size * 0.18; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0);
  ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore();
}
function fit(s, max, w = 980) { return Math.min(max, Math.floor(w / (s.length * 1.02))); }
// 赤 or 青 の枠つきコメント箱
function box(label, rows, y, col, u, t0) {
  const k = easeBack(prog(u, t0, t0 + 0.3)); if (k <= 0) return;
  const h = 70 + rows.length * 80;
  ctx.save(); ctx.translate(W / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-W / 2, -(y + h / 2));
  rrect(ctx, 70, y, 940, h, 8, WHITE, { stroke: col, w: 14 });
  rrect(ctx, 70, y - 34, 230, 60, 8, col, { stroke: null }); text(ctx, label, 185, y - 4, { size: 38, color: WHITE, outline: null });
  rows.forEach((r, i) => text(ctx, r, 110, y + 80 + i * 80, { size: 66, color: INK, outline: null, align: 'left' }));
  ctx.restore();
}
// ── 商品イラスト（オリジナル・ブランドなし）──
function humidifier(x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) { const p = (u * 0.6 + i / 5) % 1; ctx.globalAlpha = (1 - p) * 0.8; circ(ctx, Math.sin(i * 2 + u) * 30, -190 - p * 110, 22 + p * 30, '#e8f6ff', { stroke: null }); }
  ctx.globalAlpha = 1;
  rrect(ctx, -110, -180, 220, 340, 90, '#f4f7fb', { w: 8 }); rrect(ctx, -70, -60, 140, 150, 30, '#bfe6ff', { w: 6 });
  circ(ctx, 0, 125, 16, '#7ad0ff', { w: 5 }); ell(ctx, 0, -180, 40, 14, '#d0d8e2', 0, { w: 6 });
  text(ctx, 'USB', 0, 15, { size: 40, color: '#4a86b8', outline: null }); ctx.restore();
}
function jar(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -60, 340, 210, 40, '#ffffff', { w: 8 }); rrect(ctx, -185, -140, 370, 100, 30, '#3d8de0', { w: 8 });
  rrect(ctx, -120, 0, 240, 100, 16, '#eaf3ff', { w: 5 }); text(ctx, '白色ワセリン', 0, 50, { size: 40, color: '#2b5fa0', outline: null });
  circ(ctx, 120, -200, 46, '#fffbe8', { w: 6 }); text(ctx, '数百円', 120, -200, { size: 26, color: RED, outline: null }); ctx.restore();
}
function mask(x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  line(ctx, [-230, -40], [-330, -120], { w: 10 }); line(ctx, [-230, 60], [-330, 120], { w: 10 }); line(ctx, [230, -40], [330, -120], { w: 10 }); line(ctx, [230, 60], [330, 120], { w: 10 });
  rrect(ctx, -240, -120, 480, 250, 70, '#ffffff', { w: 8 });
  for (let k = -1; k <= 1; k++) line(ctx, [-200, k * 55], [200, k * 55], { color: '#cfd8e3', w: 6 });
  for (let i = 0; i < 4; i++) { const yy = -60 + ((u * 90 + i * 60) % 200); poly(ctx, [[-150 + i * 100, yy - 30], [-130 + i * 100, yy + 5], [-170 + i * 100, yy + 5]], '#7cc8ff', { w: 4 }); circ(ctx, -150 + i * 100, yy + 8, 20, '#7cc8ff', { stroke: null }); }
  text(ctx, 'うるおい', 0, 190, { size: 46, color: '#2b7fd0', outline: WHITE, ow: 10 }); ctx.restore();
}
function rankHead(n, name, u, first) {
  const k = first ? easeOut(prog(u, 0, 0.25)) : 1;
  big(`第${n}位`, W / 2, 330, 150, WHITE, { rot: -0.03, k: first ? lerp(1.6, 1, k) : 1 });
  big(name, W / 2, 500, fit(name, 130), RED, { rot: -0.03, k });
}
const RANK = [
  { n: 3, name: '卓上加湿器', art: (u) => humidifier(W / 2, 800, 0.9, u), good: ['枕元に置くだけ', 'この手軽さが最強'], bad: ['毎日の水の入れかえは', 'ちょっと面倒'] },
  { n: 2, name: '白色ワセリン', art: () => jar(W / 2, 800, 0.95), good: ['唇・手・かかとに', '少しずつで長持ち'], bad: ['べたつくので', 'ほんの少しでOK'] },
  { n: 1, name: 'ぬれマスク', art: (u) => mask(W / 2, 800, 0.95, u), good: ['寝ている間に', 'のどをしっとり'] },
];
// 各行 → [ランキング番号, 表示する箱の数]
const PLAN = [null, [0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], 'end'];
const S = PLAN.map((p, i) => (u) => {
  if (p === null) { // つかみ
    big('冬の乾燥が', W / 2, 420, 120, WHITE, { rot: -0.04, k: easeBack(prog(u, 0, 0.3)) });
    big('バカらしくなる', W / 2, 590, 130, GOLD, { rot: -0.04, k: easeBack(prog(u, 0.25, 0.55)) });
    big('神アイテム', W / 2, 800, 190, RED, { rot: -0.04, k: easeBack(prog(u, 0.5, 0.8)) });
    big('挙げてくw', W / 2 + 160, 990, 100, WHITE, { rot: -0.04, k: easeBack(prog(u, 0.9, 1.2)) });
    humidifier(230, 1230, 0.55, u); jar(560, 1270, 0.55); mask(860, 1240, 0.45, u); return;
  }
  if (p === 'end') {
    big('保存して', W / 2, 520, 140, WHITE, { rot: -0.04, k: easeBack(prog(u, 0, 0.3)) });
    big('買い物のときに', W / 2, 690, 110, GOLD, { rot: -0.04, k: easeBack(prog(u, 0.3, 0.6)) });
    big('見返してね', W / 2, 850, 130, WHITE, { rot: -0.04, k: easeBack(prog(u, 0.6, 0.9)) });
    const k = easeBack(prog(u, 2.0, 2.3)); if (k > 0) { ctx.save(); ctx.translate(W / 2, 1080); ctx.scale(k, k); rrect(ctx, -380, -70, 760, 140, 70, RED, { w: 8 }); text(ctx, 'リンクはプロフィールから', 0, 0, { size: 58, color: WHITE, outline: null }); ctx.restore(); }
    text(ctx, '#PR', W / 2, 1220, { size: 40, color: '#ddd', outline: null }); return;
  }
  const [r, nb] = p, R = RANK[r], prevSame = PLAN[i - 1] && PLAN[i - 1][0] === r;
  rankHead(R.n, R.name, u, !prevSame); R.art(u);
  if (nb >= 1) box("いいところ", R.good, 1030, RED, u, PLAN[i - 1][1] >= 1 ? -1 : 0.15);
  if (nb >= 2 && R.bad) box('注意点', R.bad, 1310, BLUE, u, 0.15);
});
function frame(t) {
  const i = lineAt(t), u = t - LS[i]; bg(t); S[i](u);
  const f = Math.max(0, 1 - u / 0.1); if (f > 0 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.4 * f})`; ctx.fillRect(0, 0, W, H); }
}
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
