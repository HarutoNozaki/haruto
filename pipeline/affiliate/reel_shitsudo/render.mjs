// アフィリエイト用リール「冬の乾燥がバカらしくなる神アイテム」 縦1080x1920（派手版）。 usage: node render.mjs line 1 2 .. | still t | frames
import fs from 'node:fs';
import { createCanvas, GlobalFonts, W, H, INK, person, hairMessy, lerp, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.08);
GlobalFonts.registerFromPath(new URL('./fonts/DelaGothicOne-Regular.ttf', import.meta.url).pathname, 'Dela');
GlobalFonts.registerFromPath(new URL('./fonts/ZenOldMincho-Black.ttf', import.meta.url).pathname, 'Mincho');
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const RED = '#ff2436', GOLD = '#ffd400', BLUE = '#1e6fd9', WHITE = '#ffffff';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };
const rnd = (k) => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };

// 背景: ぼかした夜の街（1回だけ描いてキャッシュ）＋シーンごとの色味＋ゆっくりズーム
const THEME = { ans: 'rgba(255,140,0,0.22)', hook: 'rgba(0,60,50,0.25)', 3: 'rgba(0,120,160,0.25)', 2: 'rgba(120,40,160,0.25)', 1: 'rgba(200,20,90,0.25)', end: 'rgba(0,40,120,0.3)' };
const CITY = (() => {
  const c = createCanvas(1300, 2200), g = c.getContext('2d');
  const sky = g.createLinearGradient(0, 0, 0, 2200); sky.addColorStop(0, '#0b3b3a'); sky.addColorStop(0.55, '#1f8a7a'); sky.addColorStop(1, '#ffd9b0'); g.fillStyle = sky; g.fillRect(0, 0, 1300, 2200);
  // 窓わくと結露
  g.fillStyle = 'rgba(255,255,255,0.18)'; for (const x of [0, 640]) g.fillRect(x + 20, 120, 620, 1900);
  g.strokeStyle = 'rgba(255,255,255,0.55)'; g.lineWidth = 30; g.strokeRect(20, 120, 1260, 1900); g.beginPath(); g.moveTo(650, 120); g.lineTo(650, 2020); g.stroke();
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${0.15 + rnd(i) * 0.5})`; g.beginPath(); g.arc(rnd(i + 1) * 1300, rnd(i + 2) * 2200, 3 + rnd(i + 3) * 16, 0, 7); g.fill(); }
  g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(650, 2250, 1100, 420, 0, 0, 7); g.fill();
  const out = createCanvas(1300, 2200), o = out.getContext('2d'); o.filter = 'blur(10px)'; o.drawImage(c, 0, 0); return out;
})();
function bg(t, th) {
  const z = 1 + 0.04 * Math.sin(t * 0.25); ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(z, z); ctx.drawImage(CITY, -650 + Math.sin(t * 0.2) * 40, -1100); ctx.restore();
  ctx.fillStyle = THEME[th]; ctx.fillRect(0, 0, W, H);
  const v = ctx.createRadialGradient(W / 2, H / 2, 300, W / 2, H / 2, 1250); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)'); ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 60; i++) { const x = (rnd(i) * W + Math.sin(t + i) * 30) % W, y = (rnd(i + 5) * H + t * (80 + rnd(i + 9) * 120)) % H; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.arc(x, y, 3 + rnd(i + 7) * 7, 0, 7); ctx.fill(); }
  // 漂うボケ光
  for (let i = 0; i < 14; i++) { const x = (rnd(i) * W + t * 20 * (rnd(i + 2) - 0.5)) % W, y = rnd(i + 30) * H, r = 25 + rnd(i + 4) * 45; const gg = ctx.createRadialGradient(x, y, 0, x, y, r); gg.addColorStop(0, 'rgba(255,240,200,0.35)'); gg.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = gg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); }
}
function star(x, y, r, col, a = 1) { ctx.save(); ctx.globalAlpha = a; poly(ctx, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], col, { stroke: null }); ctx.restore(); }
// 太い見出し（白フチ＋黒フチ＋影）
function big(s, x, y, size, col, { rot = 0, k = 1, alpha = 1, sx = 1 } = {}) {
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k * sx, k);
  const gold = col === GOLD; ctx.font = gold ? `${size}px Dela` : `${size}px Mincho`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  const d = Math.max(4, Math.round(size * 0.05));
  // いちばん外の黒（立体の厚み込み）
  ctx.strokeStyle = '#000'; ctx.lineWidth = size * (gold ? 0.26 : 0.36); for (let i = d; i >= 0; i -= 2) ctx.strokeText(s, i * 0.4, i);
  if (!gold && col !== WHITE) { ctx.strokeStyle = WHITE; ctx.lineWidth = size * 0.17; ctx.strokeText(s, 0, 0); }
  let g = ctx.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
  if (gold) [[0, '#fffbe0'], [0.3, '#ffd700'], [0.5, '#a86b00'], [0.56, '#fff3a0'], [0.8, '#ffc400'], [1, '#7a4a00']].forEach(([o, c]) => g.addColorStop(o, c));
  else if (col === RED) [[0, '#ff5a5a'], [0.45, '#d4001c'], [1, '#4e0008']].forEach(([o, c]) => g.addColorStop(o, c));
  else if (col === WHITE) [[0, '#ffffff'], [0.6, '#ffffff'], [1, '#c9ced6']].forEach(([o, c]) => g.addColorStop(o, c));
  else g = col;
  ctx.fillStyle = g; ctx.fillText(s, 0, 0);
  if (gold) { ctx.save(); ctx.beginPath(); ctx.rect(-2000, -size * 0.5, 4000, size * 0.22); ctx.clip(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, 0); ctx.restore(); }
  ctx.restore();
}
const fit = (s, max, w = 960) => Math.min(max, Math.floor(w / (s.length * 1.08)));
const slam = (u, t0, d = 0.18) => { const k = prog(u, t0, t0 + d); return k <= 0 ? 0 : lerp(2.6, 1, easeOut(k)); };
const pop = (u, t0) => easeBack(prog(u, t0, t0 + 0.22));
// コメント箱（左右からスライドイン）
function box(label, rows, y, col, u, t0, fromLeft, shown = rows.length) {
  const k = easeOut(prog(u, t0, t0 + 0.2)); if (k <= 0) return;
  const h = 70 + rows.length * 96, dx = (1 - k) * (fromLeft ? -1100 : 1100);
  ctx.save(); ctx.translate(dx, 0); ctx.rotate(fromLeft ? -0.02 : 0.02);
  rrect(ctx, 52, y + 12, 976, h, 18, INK, { stroke: null });
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#fff3b0'); rrect(ctx, 44, y, 976, h, 18, g, { stroke: INK, w: 12 });
  ctx.font = '46px Dela'; const lw = Math.max(330, ctx.measureText(label).width + 70); rrect(ctx, 30, y - 50, lw, 84, 42, col, { stroke: INK, w: 10 }); ctx.font = '46px Dela'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = WHITE; ctx.fillText(label, 30 + lw / 2, y - 8);
  rows.forEach((r, i) => { if (i >= shown) return; ctx.font = `${fit(r, 76, 900)}px Dela`; ctx.fillStyle = INK; ctx.fillText(r, W / 2, y + 86 + i * 96); });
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
function firework(x, y, r, t, col) {
  const p = (t % 1.4) / 1.4; ctx.save(); ctx.globalAlpha = 1 - p; ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832, r0 = r * p * 0.4, r1 = r * (0.3 + p); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); }
  ctx.restore();
}
function bolt(x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly(ctx, [[0, -60], [30, -60], [12, -10], [40, -10], [-14, 70], [2, 10], [-24, 10]], '#ffe600', { w: 7 }); ctx.restore(); }
const HERO = { top: '#ff8c42', bottom: '#33415c', hair: hairMessy };
function shocked(x, y, s, u) {
  const j = Math.sin(u * 40) * 4; ctx.save();
  person(ctx, { x: x + j, y, scale: s, ...HERO, armF: [2.6, 3.0], armB: [-2.6, -3.0], legF: [0.25, 0], legB: [-0.25, 0], lean: -0.05, face: { eyes: 'shock', mouth: 'wide' } });
  ctx.restore();
  for (let i = 0; i < 4; i++) bolt(x + Math.cos(i * 1.6 + u * 3) * 150 * s, y - 330 * s + Math.sin(i * 1.6 + u * 3) * 90 * s, 0.7 * s, i);
  // 汗
  ctx.fillStyle = '#7fd0ff'; ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.beginPath(); const sx = x + 90 * s, sy = y - 330 * s + (u * 60 % 40); ctx.moveTo(sx, sy - 26); ctx.quadraticCurveTo(sx + 20, sy + 6, sx, sy + 14); ctx.quadraticCurveTo(sx - 20, sy + 6, sx, sy - 26); ctx.fill(); ctx.stroke();
}
function halo(x, y, r, t) { for (let i = 0; i < 3; i++) { ctx.globalAlpha = 0.25; circ(ctx, x, y, r + 18 * i + 8 * Math.sin(t * 5 + i), WHITE, { stroke: null }); } ctx.globalAlpha = 1; }
import * as ART from './art.mjs';
const humidifier = (x, y, k, u) => ART.humidifier(ctx, x, y, k, u);
const jar = (x, y, k, u) => ART.jar(ctx, x, y, k, u);
const mask = (x, y, k, u) => ART.mask(ctx, x, y, k, u);
const inner = (x, y, k, u) => ART.inner(ctx, x, y, k, u);
const gloves = (x, y, k, u) => ART.gloves(ctx, x, y, k, u);
const blanket = (x, y, k, u) => ART.blanket(ctx, x, y, k, u);
const creamTube = (x, y, k, u) => ART.creamTube(ctx, x, y, k, u);
const gelJar = (x, y, k, u) => ART.gelJar(ctx, x, y, k, u);
const blueTin = (x, y, k, u) => ART.blueTin(ctx, x, y, k, u);
function crown(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-120, 60], [-140, -60], [-60, 0], [0, -90], [60, 0], [140, -60], [120, 60]], GOLD, { w: 10 }); for (const cx of [-140, 0, 140]) circ(ctx, cx, cx === 0 ? -100 : -70, 18, RED, { w: 6 }); ctx.restore(); }
function confetti(u) { for (let i = 0; i < 60; i++) { const x = rnd(i) * W + Math.sin(u * 3 + i) * 40, y = ((rnd(i + 9) * H + u * (500 + rnd(i + 3) * 400)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5 + i); ctx.fillStyle = ['#ffd400', '#ff2436', '#2fa0ff', '#ffffff', '#3ddc84'][i % 5]; ctx.fillRect(-12, -6, 24, 12); ctx.restore(); } }

const RANK = [
  { n: 3, th: 3, brand: '寝るときの', name: '濡れマスク', art: (u) => mask(0, 0, 0.9, u), badge: ['朝まで', 'しっとり'], good: ['のどのカラカラ対策', '使い捨てで清潔', '朝までしっとり'], bad: ['においが苦手なら無香料'] },
  { n: 2, th: 2, brand: 'シンプル保湿', name: '白色ワセリン', art: (u) => jar(0, 0, 0.9, u), badge: ['唇にも', '手にも'], good: ['唇にも手にも使える', '少しの量で長持ち', 'シンプルな保湿'], bad: ['塗るのは薄くでOK'] },
  { n: 1, th: 1, brand: 'デスク・枕元に', name: '卓上加湿器', art: (u) => humidifier(0, 0, 0.95, u), badge: ['顔のまわり', 'うるおう'], good: ['顔のまわりがうるおう', 'デスクや枕元に置ける', 'USBタイプもある'] },
];
const PLAN = ['hook', 'ans', [0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], 'end'];
let SHAKE = 0;
const S = PLAN.map((p, i) => (u, t) => {
  if (p === 'hook') {
    bg(t, 'hook');
    big('問題', W / 2, 260, 150, GOLD, { rot: -0.03, k: slam(u, 0) });
    big('冬の部屋', W / 2, 470, 170, WHITE, { rot: -0.03, k: slam(u, 0.25) });
    big('湿度何％で', W / 2, 680, 150, RED, { rot: -0.03, k: slam(u, 0.5) });
    big('乾燥しすぎ？', W / 2, 870, 150, RED, { rot: -0.03, k: slam(u, 0.75) });
    const g = 1 + 0.06 * Math.sin(u * 12); big('？？％', W / 2, 1150, 230 * g, GOLD, { rot: -0.03, k: slam(u, 1.1, 0.2) });
    if (u >= 1.1 && u < 1.4) SHAKE = 22 * (1 - (u - 1.1) / 0.3);
    const ks = pop(u, 1.4); if (ks > 0) { ctx.save(); ctx.translate(0, (1 - ks) * 500); shocked(300, 1880, 1.0, u); ctx.restore(); }
    const kh = pop(u, 1.6); if (kh > 0) { burst(800, 1600, 150 * kh, t, WHITE, '#e0fff8'); ctx.save(); ctx.translate(800, 1600); ctx.scale(0.42 * kh, 0.42 * kh); humidifier(0, 0, 1, t); ctx.restore(); }
    return;
  }
  if (p === 'ans') {
    bg(t, 'ans'); confetti(t);
    big('答えは', W / 2, 330, 150, WHITE, { rot: -0.03, k: slam(u, 0) });
    const g = 1 + 0.05 * Math.sin(u * 12); big('40%', W / 2, 640, 380 * g, GOLD, { rot: -0.03, k: slam(u, 0.25, 0.2) });
    if (u >= 0.25 && u < 0.55) SHAKE = 24 * (1 - (u - 0.25) / 0.3);
    big('を下回ると乾燥', W / 2, 920, 120, RED, { rot: -0.03, k: slam(u, 0.6) });
    box('厚生労働省の建物の基準', ['湿度 40％以上'], 1200, BLUE, u, 1.2, true);
    return;
  }
  if (p === 'end') {
    bg(t, 'end');
    big('あなたの部屋', W / 2, 400, 130, WHITE, { rot: -0.03, k: slam(u, 0) });
    big('いま何％？', W / 2, 640, 190, GOLD, { rot: -0.03, k: slam(u, 0.3, 0.2) });
    big('コメントで教えて', W / 2, 900, 110, RED, { rot: -0.03, k: slam(u, 0.6) });
    const k = pop(u, 1.0), b = 1 + 0.05 * Math.sin(u * 10); if (k > 0) { ctx.save(); ctx.translate(W / 2, 1180); ctx.scale(k * b, k * b); rrect(ctx, -420, -85, 840, 170, 85, RED, { stroke: WHITE, w: 12 }); ctx.font = '70px Dela'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = WHITE; ctx.fillText('リンクはプロフから', 0, 4); ctx.restore(); }
    ctx.font = '44px Dela'; ctx.textAlign = 'center'; ctx.fillStyle = WHITE; ctx.fillText('#PR', W / 2, 1340);
    const ks = pop(u, 0.9); if (ks > 0) { ctx.save(); ctx.translate(0, (1 - ks) * 500); shocked(250, 1880, 0.9, u); ctx.restore(); }
    return;
  }
  const [r, nb] = p, R = RANK[r], first = PLAN[i - 1][0] !== r, U = first ? u : u + 10;
  bg(t, R.th); if (R.n === 1) { confetti(t); firework(160, 900, 200, t, '#ffe600'); firework(920, 760, 200, t + 0.6, '#ff4fd8'); }
  if (first && u < 0.3) SHAKE = 26 * (1 - u / 0.3);
  const ka = pop(U, 0.3), y = 905 + Math.sin(t * 4) * 12;
  if (ka > 0) { burst(W / 2, y, 330 * ka, t, R.n === 1 ? GOLD : WHITE, R.n === 1 ? '#fff3a0' : '#fff7d6'); ctx.save(); ctx.translate(W / 2, y); ctx.scale(ka, ka); ctx.rotate(Math.sin(t * 3) * 0.05); ctx.scale(1.0, 1.0); R.art(t); ctx.restore(); }
  badge(R.badge[0], R.badge[1], 870, 1000, pop(U, 0.5), t, R.n === 1 ? RED : BLUE);
  big(`第${R.n}位`, W / 2, 220, 200, GOLD, { rot: -0.04, k: slam(U, 0) });
  big(R.brand, W / 2, 395, 84, WHITE, { rot: -0.04, k: slam(U, 0.12) });
  big(R.name, W / 2, 545, fit(R.name, 165), RED, { rot: -0.04, k: slam(U, 0.2) });
  if (R.n === 1) crown(W / 2 + 330, 150, 0.6 * pop(U, 0.3));
  const dl = TL.lines[i].end - LS[i], shown = nb === 1 ? Math.min(R.good.length, 1 + Math.floor(Math.max(0, u - 0.05) / (dl / R.good.length))) : R.good.length;
  if (nb >= 1) box('いいところ' + (R.good.length > 2 ? '3つ' : ''), R.good, 1140, RED, u, nb === 1 ? 0.05 : -1, true, shown);
  if (nb >= 2 && R.bad) box('注意点', R.bad, 1590, BLUE, u, 0.05, false);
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
