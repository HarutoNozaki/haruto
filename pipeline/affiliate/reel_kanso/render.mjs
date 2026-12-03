// アフィリエイト用リール「冬の乾燥がバカらしくなる神アイテム」 縦1080x1920（派手版）。 usage: node render.mjs line 1 2 .. | still t | frames
import fs from 'node:fs';
import { createCanvas, W, H, INK, lerp, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.08);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const RED = '#ff2436', GOLD = '#ffd400', BLUE = '#1e6fd9', WHITE = '#ffffff';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };
const rnd = (k) => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };

// 背景: 回転する集中線（シーンごとに配色）＋キラキラ
const THEME = { hook: ['#ff2436', '#ff7a00'], 3: ['#0b5cd6', '#2fa0ff'], 2: ['#ff7a00', '#ffb300'], 1: ['#c4001d', '#ffcc00'], end: ['#7a1fd6', '#ff3ea5'] };
function bg(t, th) {
  const [a, b] = THEME[th]; ctx.fillStyle = a; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, 760); ctx.rotate(t * 0.35); ctx.fillStyle = b;
  for (let i = 0; i < 28; i += 2) { const q = i / 28 * 6.2832, r = (i + 1) / 28 * 6.2832; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(q) * 2600, Math.sin(q) * 2600); ctx.lineTo(Math.cos(r) * 2600, Math.sin(r) * 2600); ctx.fill(); }
  ctx.restore();
  const rg = ctx.createRadialGradient(W / 2, 760, 60, W / 2, 760, 700); rg.addColorStop(0, 'rgba(255,255,255,0.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 18; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 6 + i * 1.7); star(rnd(i) * W, 200 + rnd(i + 40) * 1500, 10 + 22 * tw, WHITE, tw); }
}
function star(x, y, r, col, a = 1) { ctx.save(); ctx.globalAlpha = a; poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], col, { stroke: null }); ctx.restore(); }
// 太い見出し（白フチ＋黒フチ＋影）
function big(s, x, y, size, col, { rot = 0, k = 1, alpha = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.fillText(s, size * 0.06, size * 0.08);
  ctx.lineWidth = size * 0.34; ctx.strokeStyle = INK; ctx.strokeText(s, 0, 0);
  if (col !== WHITE) { ctx.lineWidth = size * 0.2; ctx.strokeStyle = WHITE; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore();
}
const fit = (s, max, w = 1000) => Math.min(max, Math.floor(w / (s.length * 1.02)));
const slam = (u, t0, d = 0.18) => { const k = prog(u, t0, t0 + d); return k <= 0 ? 0 : lerp(2.6, 1, easeOut(k)); };
const pop = (u, t0) => easeBack(prog(u, t0, t0 + 0.22));
// コメント箱（左右からスライドイン）
function box(label, rows, y, col, u, t0, fromLeft) {
  const k = easeOut(prog(u, t0, t0 + 0.2)); if (k <= 0) return;
  const h = 60 + rows.length * 86, dx = (1 - k) * (fromLeft ? -1100 : 1100);
  ctx.save(); ctx.translate(dx, 0); ctx.rotate(fromLeft ? -0.015 : 0.015);
  rrect(ctx, 60, y, 960, h, 10, WHITE, { stroke: col, w: 16 });
  rrect(ctx, 60, y - 40, 260, 70, 10, col, { stroke: null }); text(ctx, label, 190, y - 5, { size: 44, color: WHITE, outline: null });
  rows.forEach((r, i) => text(ctx, r, W / 2, y + 74 + i * 86, { size: 74, color: INK, outline: null }));
  ctx.restore();
}
// ── 商品イラスト（オリジナル・ブランドなし）──
function halo(x, y, r, t) { for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.25; circ(ctx, x, y, r + 18 * i + 8 * Math.sin(t * 5 + i), WHITE, { stroke: null }); } ctx.globalAlpha = 1; }
function humidifier(x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 5; i++) { const p = (u * 0.8 + i / 5) % 1; ctx.globalAlpha = (1 - p) * 0.85; circ(ctx, Math.sin(i * 2 + u) * 26, -190 - p * 90, 20 + p * 26, WHITE, { stroke: null }); }
  ctx.globalAlpha = 1; rrect(ctx, -110, -180, 220, 340, 90, '#f4f7fb', { w: 9 }); rrect(ctx, -70, -60, 140, 150, 30, '#9fdcff', { w: 7 });
  circ(ctx, 0, 125, 16, '#38b6ff', { w: 5 }); ell(ctx, 0, -180, 40, 14, '#d0d8e2', 0, { w: 6 }); text(ctx, 'USB', 0, 15, { size: 42, color: '#2a74b0', outline: null }); ctx.restore();
}
function jar(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -60, 340, 210, 40, '#ffffff', { w: 9 }); rrect(ctx, -185, -140, 370, 100, 30, '#2f86ff', { w: 9 });
  rrect(ctx, -120, 0, 240, 100, 16, '#eaf3ff', { w: 5 }); text(ctx, 'ワセリン', 0, 50, { size: 50, color: '#1f5fae', outline: null }); ctx.restore();
}
function mask(x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [a, b] of [[[-230, -40], [-330, -120]], [[-230, 60], [-330, 120]], [[230, -40], [330, -120]], [[230, 60], [330, 120]]]) line(ctx, a, b, { w: 11 });
  rrect(ctx, -240, -120, 480, 250, 70, '#ffffff', { w: 9 }); for (let k = -1; k <= 1; k++) line(ctx, [-200, k * 55], [200, k * 55], { color: '#cfd8e3', w: 6 });
  for (let i = 0; i < 4; i++) { const yy = -60 + ((u * 110 + i * 60) % 200); poly(ctx, [[-150 + i * 100, yy - 30], [-130 + i * 100, yy + 5], [-170 + i * 100, yy + 5]], '#38b6ff', { w: 4 }); circ(ctx, -150 + i * 100, yy + 8, 20, '#38b6ff', { stroke: null }); }
  ctx.restore();
}
function crown(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-120, 60], [-140, -60], [-60, 0], [0, -90], [60, 0], [140, -60], [120, 60]], GOLD, { w: 10 }); for (const cx of [-140, 0, 140]) circ(ctx, cx, cx === 0 ? -100 : -70, 18, RED, { w: 6 }); ctx.restore(); }
function confetti(u) { for (let i = 0; i < 60; i++) { const x = rnd(i) * W + Math.sin(u * 3 + i) * 40, y = ((rnd(i + 9) * H + u * (500 + rnd(i + 3) * 400)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5 + i); ctx.fillStyle = ['#ffd400', '#ff2436', '#2fa0ff', '#ffffff', '#3ddc84'][i % 5]; ctx.fillRect(-12, -6, 24, 12); ctx.restore(); } }

const RANK = [
  { n: 3, th: 3, brand: 'Troston', name: '卓上加湿器', art: (u) => humidifier(0, 0, 1.0, u), good: ['USBで動いて', '枕元に置ける'], bad: ['水の入れかえは', 'こまめにね'] },
  { n: 2, th: 2, brand: '大洋製薬', name: '白色ワセリン', art: () => jar(0, 0, 1.0), good: ['大容量で唇も手も', 'かかともこれ一つ'], bad: ['べたつくから', 'ほんの少しでOK'] },
  { n: 1, th: 1, brand: 'のどぬーる', name: 'ぬれマスク', art: (u) => mask(0, 0, 0.95, u), good: ['寝てる間に', 'のどをしっとり'] },
];
const PLAN = ['hook', [0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], 'end'];
let SHAKE = 0;
const S = PLAN.map((p, i) => (u, t) => {
  if (p === 'hook') {
    bg(t, 'hook');
    big('冬の乾燥が', W / 2, 380, 130, WHITE, { rot: -0.05, k: slam(u, 0) });
    big('バカらしくなる', W / 2, 560, 132, GOLD, { rot: -0.05, k: slam(u, 0.35) });
    const g = 1 + 0.06 * Math.sin(u * 14); big('神アイテム', W / 2, 790, 210 * g, RED, { rot: -0.05, k: slam(u, 0.7, 0.2) });
    big('挙げてくw', W / 2 + 170, 990, 110, WHITE, { rot: -0.08, k: pop(u, 1.1) });
    if (u >= 0.7 && u < 1.0) SHAKE = 22 * (1 - (u - 0.7) / 0.3);
    [[200, 1290, (uu) => humidifier(0, 0, 0.5, uu)], [540, 1330, () => jar(0, 0, 0.5)], [880, 1290, (uu) => mask(0, 0, 0.42, uu)]].forEach(([x, y, f], j) => { const k = pop(u, 1.3 + j * 0.12); if (k > 0) { ctx.save(); ctx.translate(x, y + Math.sin(u * 6 + j) * 10); ctx.scale(k, k); f(u); ctx.restore(); } });
    return;
  }
  if (p === 'end') {
    bg(t, 'end');
    big('保存して', W / 2, 520, 160, WHITE, { rot: -0.05, k: slam(u, 0) });
    big('見返してね！', W / 2, 720, 150, GOLD, { rot: -0.05, k: slam(u, 0.3) });
    const k = pop(u, 1.0), b = 1 + 0.05 * Math.sin(u * 10); if (k > 0) { ctx.save(); ctx.translate(W / 2, 960); ctx.scale(k * b, k * b); rrect(ctx, -400, -80, 800, 160, 80, RED, { w: 10 }); text(ctx, 'リンクはプロフから', 0, 0, { size: 64, color: WHITE, outline: null }); ctx.restore(); }
    text(ctx, '#PR', W / 2, 1120, { size: 42, color: WHITE, outline: null }); return;
  }
  const [r, nb] = p, R = RANK[r], first = PLAN[i - 1][0] !== r, U = first ? u : u + 10;
  bg(t, R.th); if (R.n === 1) confetti(t);
  if (first && u < 0.3) SHAKE = 26 * (1 - u / 0.3);
  big(`第${R.n}位`, W / 2, 270, 160, R.n === 1 ? GOLD : WHITE, { rot: -0.04, k: slam(U, 0) });
  big(R.brand, W / 2, 415, 80, WHITE, { rot: -0.04, k: slam(U, 0.12) });
  big(R.name, W / 2, 545, fit(R.name, 160), RED, { rot: -0.04, k: slam(U, 0.2) });
  const ka = pop(U, 0.3), y = 850 + Math.sin(t * 4) * 12;
  if (ka > 0) { halo(W / 2, y, 200, t); ctx.save(); ctx.translate(W / 2, y); ctx.scale(ka, ka); ctx.rotate(Math.sin(t * 3) * 0.04); ctx.scale(0.85, 0.85); R.art(t); ctx.restore(); if (R.n === 1) crown(W / 2 + 290, 190, 0.55 * ka); }
  if (nb >= 1) box('いいところ', R.good, 1110, RED, u, nb === 1 ? 0.05 : -1, true);
  if (nb >= 2 && R.bad) box('注意点', R.bad, 1385, BLUE, u, 0.05, false);
});
function frame(t) {
  const i = lineAt(t), u = t - LS[i]; SHAKE = 0;
  ctx.save(); ctx.clearRect(0, 0, W, H); S[i](u, t); ctx.restore();
  if (SHAKE > 0) { const img = ctx.getImageData(0, 0, W, H); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.putImageData(img, Math.round((rnd(t * 97) - 0.5) * SHAKE * 2), Math.round((rnd(t * 61) - 0.5) * SHAKE * 2)); }
  const f = Math.max(0, 1 - u / 0.12); if (f > 0 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.7 * f})`; ctx.fillRect(0, 0, W, H); }
}
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
