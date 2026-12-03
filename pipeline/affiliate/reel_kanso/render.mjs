// アフィリエイト用リール「冬の乾燥がバカらしくなる神アイテム」 縦1080x1920（派手版）。 usage: node render.mjs line 1 2 .. | still t | frames
import fs from 'node:fs';
import { createCanvas, GlobalFonts, W, H, INK, lerp, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.08);
GlobalFonts.registerFromPath(new URL('./fonts/DelaGothicOne-Regular.ttf', import.meta.url).pathname, 'Dela');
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
  ctx.fillStyle = 'rgba(255,255,255,0.13)'; for (let yy = 0; yy < H; yy += 46) for (let xx = (yy / 46) % 2 ? 23 : 0; xx < W; xx += 46) { const r = 4 + 10 * Math.abs(yy - 760) / 1200; ctx.beginPath(); ctx.arc(xx, yy, r, 0, 7); ctx.fill(); }
  for (let i = 0; i < 18; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 6 + i * 1.7); star(rnd(i) * W, 200 + rnd(i + 40) * 1500, 10 + 22 * tw, WHITE, tw); }
}
function star(x, y, r, col, a = 1) { ctx.save(); ctx.globalAlpha = a; poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], col, { stroke: null }); ctx.restore(); }
// 太い見出し（白フチ＋黒フチ＋影）
function big(s, x, y, size, col, { rot = 0, k = 1, alpha = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k);
  ctx.font = `${size}px Dela`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const ol = size * 0.13, d = Math.max(4, Math.round(size * 0.07));
  // 外側の白フチ→黒フチ→立体の厚み
  ctx.lineWidth = ol * 2 + size * 0.12; ctx.strokeStyle = WHITE; for (let i = d; i >= 0; i -= 2) ctx.strokeText(s, i * 0.6, i);
  ctx.lineWidth = ol * 2; ctx.strokeStyle = INK; for (let i = d; i >= 0; i--) ctx.strokeText(s, i * 0.6, i);
  ctx.fillStyle = INK; for (let i = d; i > 0; i--) ctx.fillText(s, i * 0.6, i);
  const G = { [GOLD]: ['#fffbd0', '#ffe03a', '#ff9d00'], [RED]: ['#ff8a8a', '#ff2436', '#b0001a'], [WHITE]: ['#ffffff', '#ffffff', '#d6e4f5'], '#7df9ff': ['#e9ffff', '#7df9ff', '#1fb8ff'] }[col];
  if (G) { const g = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5); g.addColorStop(0, G[0]); g.addColorStop(0.5, G[1]); g.addColorStop(1, G[2]); ctx.fillStyle = g; } else ctx.fillStyle = col;
  ctx.fillText(s, 0, 0);
  // てっぺんのハイライト
  ctx.save(); ctx.beginPath(); ctx.rect(-2000, -size * 0.5, 4000, size * 0.32); ctx.clip(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, 0); ctx.restore();
  ctx.restore();
}
const fit = (s, max, w = 960) => Math.min(max, Math.floor(w / (s.length * 1.12)));
const slam = (u, t0, d = 0.18) => { const k = prog(u, t0, t0 + d); return k <= 0 ? 0 : lerp(2.6, 1, easeOut(k)); };
const pop = (u, t0) => easeBack(prog(u, t0, t0 + 0.22));
// コメント箱（左右からスライドイン）
function box(label, rows, y, col, u, t0, fromLeft) {
  const k = easeOut(prog(u, t0, t0 + 0.2)); if (k <= 0) return;
  const h = 70 + rows.length * 96, dx = (1 - k) * (fromLeft ? -1100 : 1100);
  ctx.save(); ctx.translate(dx, 0); ctx.rotate(fromLeft ? -0.02 : 0.02);
  rrect(ctx, 52, y + 12, 976, h, 18, INK, { stroke: null });
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#fff3b0'); rrect(ctx, 44, y, 976, h, 18, g, { stroke: INK, w: 12 });
  rrect(ctx, 30, y - 50, 330, 84, 42, col, { stroke: INK, w: 10 }); ctx.font = '46px Dela'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = WHITE; ctx.fillText(label, 195, y - 8);
  rows.forEach((r, i) => { ctx.font = `${fit(r, 76, 900)}px Dela`; ctx.fillStyle = INK; ctx.fillText(r, W / 2, y + 86 + i * 96); });
  ctx.restore();
}
// ── 商品イラスト（オリジナル・ブランドなし）──
function burst(x, y, r, t, c1, c2) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6);
  for (const [rr, c, w] of [[r, INK, 0], [r - 14, c1, 0], [r * 0.78, c2, 0]]) { ctx.beginPath(); for (let i = 0; i < 32; i++) { const a = i / 32 * 6.2832, q = i % 2 ? rr * 0.78 : rr * (1 + 0.05 * Math.sin(t * 8 + i)); ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = c; ctx.fill(); }
  ctx.restore();
}
function badge(s1, s2, x, y, k, t, col) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.25 + Math.sin(t * 5) * 0.06); ctx.scale(k, k);
  ctx.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * 6.2832, q = i % 2 ? 118 : 140; ctx.lineTo(Math.cos(a) * q, Math.sin(a) * q); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = WHITE; ctx.setLineDash([12, 9]); ctx.stroke(); ctx.setLineDash([]);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = WHITE; ctx.font = `${fit(s1, 56, 170)}px Dela`; ctx.fillText(s1, 0, -28); ctx.font = `${fit(s2, 56, 170)}px Dela`; ctx.fillText(s2, 0, 34);
  ctx.restore();
}
function halo(x, y, r, t) { for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.25; circ(ctx, x, y, r + 18 * i + 8 * Math.sin(t * 5 + i), WHITE, { stroke: null }); } ctx.globalAlpha = 1; }
import * as ART from './art.mjs';
const humidifier = (x, y, k, u) => ART.humidifier(ctx, x, y, k, u);
const jar = (x, y, k, u) => ART.jar(ctx, x, y, k, u);
const mask = (x, y, k, u) => ART.mask(ctx, x, y, k, u);
function crown(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-120, 60], [-140, -60], [-60, 0], [0, -90], [60, 0], [140, -60], [120, 60]], GOLD, { w: 10 }); for (const cx of [-140, 0, 140]) circ(ctx, cx, cx === 0 ? -100 : -70, 18, RED, { w: 6 }); ctx.restore(); }
function confetti(u) { for (let i = 0; i < 60; i++) { const x = rnd(i) * W + Math.sin(u * 3 + i) * 40, y = ((rnd(i + 9) * H + u * (500 + rnd(i + 3) * 400)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5 + i); ctx.fillStyle = ['#ffd400', '#ff2436', '#2fa0ff', '#ffffff', '#3ddc84'][i % 5]; ctx.fillRect(-12, -6, 24, 12); ctx.restore(); } }

const RANK = [
  { n: 3, th: 3, brand: 'Troston', name: '卓上加湿器', art: (u) => humidifier(0, 0, 1.0, u), badge: ['デスク', 'にも◎'], good: ['USBで動いて', '枕元に置ける'], bad: ['水の入れかえは', 'こまめにね'] },
  { n: 2, th: 2, brand: '大洋製薬', name: '白色ワセリン', art: (u) => jar(0, 0, 0.95, u), badge: ['1個で', '全身'], good: ['大容量で唇も手も', 'かかともこれ一つ'], bad: ['べたつくから', 'ほんの少しでOK'] },
  { n: 1, th: 1, brand: 'のどぬーる', name: 'ぬれマスク', art: (u) => mask(0, 0, 0.95, u), badge: ['寝ながら', 'ケア'], good: ['寝てる間に', 'のどをしっとり'] },
];
const PLAN = ['hook', [0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], 'end'];
let SHAKE = 0;
const S = PLAN.map((p, i) => (u, t) => {
  if (p === 'hook') {
    bg(t, 'hook');
    big('冬の乾燥が', W / 2, 380, 130, WHITE, { rot: -0.05, k: slam(u, 0) });
    big('バカらしくなる', W / 2, 560, 122, GOLD, { rot: -0.05, k: slam(u, 0.35) });
    const g = 1 + 0.06 * Math.sin(u * 14); big('神アイテム', W / 2, 790, 180 * g, RED, { rot: -0.05, k: slam(u, 0.7, 0.2) });
    big('挙げてくw', W / 2 + 150, 990, 100, WHITE, { rot: -0.08, k: pop(u, 1.1) });
    if (u >= 0.7 && u < 1.0) SHAKE = 22 * (1 - (u - 0.7) / 0.3);
    [[210, 1300, (uu) => humidifier(0, 0, 0.62, uu)], [560, 1400, (uu) => jar(0, 0, 0.56, uu)], [860, 1280, (uu) => mask(0, 0, 0.5, uu)]].forEach(([x, y, f], j) => { const k = pop(u, 1.3 + j * 0.12); if (k > 0) { burst(x, y, 190 * k, t + j, WHITE, '#fff7d6'); ctx.save(); ctx.translate(x, y + Math.sin(u * 6 + j) * 10); ctx.scale(k, k); f(u); ctx.restore(); } });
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
  const ka = pop(U, 0.3), y = 860 + Math.sin(t * 4) * 12;
  if (ka > 0) { burst(W / 2, y, 330 * ka, t, R.n === 1 ? GOLD : WHITE, R.n === 1 ? '#fff3a0' : '#fff7d6'); ctx.save(); ctx.translate(W / 2, y); ctx.scale(ka, ka); ctx.rotate(Math.sin(t * 3) * 0.05); ctx.scale(1.0, 1.0); R.art(t); ctx.restore(); }
  badge(R.badge[0], R.badge[1], 870, 1000, pop(U, 0.5), t, R.n === 1 ? RED : BLUE);
  big(`第${R.n}位`, W / 2, 230, 170, R.n === 1 ? GOLD : WHITE, { rot: -0.04, k: slam(U, 0) });
  big(R.brand, W / 2, 385, 78, '#7df9ff', { rot: -0.04, k: slam(U, 0.12) });
  big(R.name, W / 2, 520, fit(R.name, 150), R.n === 1 ? GOLD : RED, { rot: -0.04, k: slam(U, 0.2) });
  if (R.n === 1) crown(W / 2 + 330, 150, 0.6 * pop(U, 0.3));
  if (nb >= 1) box('いいところ', R.good, 1190, RED, u, nb === 1 ? 0.05 : -1, true);
  if (nb >= 2 && R.bad) box('注意点', R.bad, 1490, BLUE, u, 0.05, false);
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
