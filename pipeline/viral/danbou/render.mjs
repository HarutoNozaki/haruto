// バズショート「暖房代を安くする3つのワザ」 縦1080x1920。 usage: node render.mjs line 1 2 .. | still t.. | frames | cues
import fs from 'node:fs';
import { createCanvas, W, H, INK, lerp, easeOut, easeBack, prog, circ, rrect, line, text } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const BROWN = '#5b2c1d', RED = '#e8432e', GOLD = '#ffcf3a', GREEN = '#1f9d55', BLUE = '#3478d4', CREAM = '#fff6e8';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

// 背景: 夕暮れのオレンジ〜赤＋ゆっくり上る湯気の丸
function bg(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ff9a4d'); g.addColorStop(0.55, '#ffc98a'); g.addColorStop(1, '#fff1dc');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 26; i++) { const x = (i * 211.7) % W, y = H - ((i * 131 + t * (40 + (i % 4) * 18)) % (H + 200)) + 100; ctx.globalAlpha = 0.18; ctx.beginPath(); ctx.arc(x + Math.sin(t + i) * 20, y, 18 + (i % 5) * 8, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  // 上下の帯（「暖房代 節約ワザ」シリーズ感）
  ctx.fillStyle = BROWN; ctx.fillRect(0, 0, W, 150);
  text(ctx, '知らないとソン！暖房ワザ', W / 2, 92, { size: 56, color: GOLD, outline: null });
}
function title(s, y = 300, size = 88, col = '#fff') { text(ctx, s, W / 2, y, { size, color: col, outline: BROWN, ow: 16 }); }
function stamp(s, x, y, u, t0, { size = 110, col = RED, rot = -0.05 } = {}) {
  const k = prog(u, t0, t0 + 0.25); if (k <= 0) return;
  const sc = lerp(2.0, 1, easeOut(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, outline: '#ffffff', ow: Math.max(12, size * 0.18), rot, alpha: k }); ctx.restore();
}
function aircon(x, y, s, u, { wind = true, warm = true } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -330, -110, 660, 220, 40, '#fbfbfb', { w: 8 }); rrect(ctx, -290, 40, 580, 36, 14, '#d9dde2', { w: 5 });
  circ(ctx, 250, -50, 12, GREEN, { stroke: null });
  if (wind) for (let i = 0; i < 4; i++) { const p = (u * 0.9 + i * 0.25) % 1; ctx.globalAlpha = 1 - p; ctx.beginPath(); ctx.moveTo(-220 + i * 140, 110 + p * 260); ctx.quadraticCurveTo(-180 + i * 140, 150 + p * 260, -220 + i * 140, 200 + p * 260); ctx.lineWidth = 12; ctx.strokeStyle = warm ? '#ff6b3d' : BLUE; ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.restore();
}
function remote(x, y, temp, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -150, -260, 300, 520, 60, '#f4f4f4', { w: 8 }); rrect(ctx, -110, -210, 220, 150, 20, '#cfe8d2', { w: 5 });
  text(ctx, `${temp}℃`, 0, -128, { size: 92, color: INK, outline: null });
  circ(ctx, -55, 30, 42, '#ff8f6b', { w: 5 }); text(ctx, '▲', -55, 30, { size: 40, color: '#fff', outline: null });
  circ(ctx, 55, 30, 42, '#7fb4ff', { w: 5 }); text(ctx, '▼', 55, 32, { size: 40, color: '#fff', outline: null });
  for (let i = 0; i < 3; i++) rrect(ctx, -90 + i * 66, 120, 48, 48, 12, '#ddd', { w: 4 });
  ctx.restore();
}
function coins(x, y, n, u, t0) {
  for (let i = 0; i < n; i++) { const k = easeBack(prog(u, t0 + i * 0.08, t0 + i * 0.08 + 0.3)); if (k <= 0) continue; const yy = y - i * 26;
    ctx.save(); ctx.translate(x + (i % 2) * 6, yy); ctx.scale(1, 0.38 * k); circ(ctx, 0, 0, 95, GOLD, { w: 7 }); ctx.restore(); }
}
function filter(x, y, dirt, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -260, -170, 520, 340, 26, '#e7ecf1', { w: 8 });
  ctx.strokeStyle = '#b8c2cc'; ctx.lineWidth = 4; for (let i = -240; i <= 240; i += 30) { ctx.beginPath(); ctx.moveTo(i, -150); ctx.lineTo(i, 150); ctx.stroke(); } for (let j = -150; j <= 150; j += 30) { ctx.beginPath(); ctx.moveTo(-240, j); ctx.lineTo(240, j); ctx.stroke(); }
  if (dirt > 0) { ctx.globalAlpha = dirt; for (let i = 0; i < 40; i++) { ctx.fillStyle = i % 2 ? '#8a7a66' : '#a8977f'; ctx.beginPath(); ctx.arc(((i * 97) % 480) - 240, ((i * 61) % 300) - 150, 18 + (i % 4) * 8, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
  ctx.restore();
}
function brush(x, y, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rrect(ctx, -30, -200, 60, 220, 20, '#4aa3df', { w: 6 }); rrect(ctx, -70, 10, 140, 70, 14, '#ffe08a', { w: 6 }); for (let i = -55; i <= 55; i += 22) line(ctx, [i, 80], [i, 120], { w: 6 }); ctx.restore(); }
function windowScene(x, y, curtain, u) {
  rrect(ctx, x - 300, y - 330, 600, 660, 16, '#bfe1ff', { w: 10 }); line(ctx, [x, y - 330], [x, y + 330], { w: 10 }); line(ctx, [x - 300, y], [x + 300, y], { w: 10 });
  for (let i = 0; i < 10; i++) circ(ctx, x - 250 + (i * 73) % 500, y - 300 + ((i * 89 + u * 60) % 600), 9 + (i % 3) * 4, '#ffffff', { stroke: null });
  const c = curtain; // 0=開 1=閉
  const cw = lerp(70, 310, c);
  for (const side of [-1, 1]) { const cx = side < 0 ? x - 330 : x + 330 - cw;
    rrect(ctx, cx, y - 370, cw, 760 + c * 60, 10, '#c0392b', { w: 7 });
    for (let k = 1; k < 5; k++) line(ctx, [cx + cw * k / 5, y - 360], [cx + cw * k / 5, y + 380 + c * 50], { color: '#962d22', w: 5 }); }
  rrect(ctx, x - 360, y - 400, 720, 36, 14, '#8d6e63', { w: 6 });
  
}
function heatArrows(x, y, u, n = 3) { for (let i = 0; i < n; i++) { const p = (u * 0.7 + i / n) % 1, xx = x + p * 200, yy = y - 160 + i * 160; ctx.globalAlpha = Math.min(1, 1.6 - p * 1.4);
  ctx.beginPath(); ctx.moveTo(xx - 120, yy); ctx.quadraticCurveTo(xx - 60, yy - 40, xx, yy); ctx.lineWidth = 26; ctx.strokeStyle = RED; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(xx + 50, yy); ctx.lineTo(xx - 10, yy - 40); ctx.lineTo(xx - 10, yy + 40); ctx.closePath(); ctx.fillStyle = RED; ctx.fill(); } ctx.globalAlpha = 1; }

function clock(x, y, r, u) { circ(ctx, x, y, r, '#ffffff', { w: 10 }); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; line(ctx, [x + Math.sin(a) * r * 0.82, y - Math.cos(a) * r * 0.82], [x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92], { w: 8 }); }
  const a = -u * 2.2; line(ctx, [x, y], [x + Math.sin(a) * r * 0.7, y - Math.cos(a) * r * 0.7], { w: 14 }); line(ctx, [x, y], [x + Math.sin(a / 12) * r * 0.45, y - Math.cos(a / 12) * r * 0.45], { w: 18 }); circ(ctx, x, y, 16, INK, { stroke: null }); }
const S = [
  (u) => { title('暖房のこれ知らないと', 290, 84); stamp('10年で約4万円ソン！？', W / 2, 440, u, 0.1, { size: 96, col: RED, rot: -0.03 });
    aircon(W / 2, 680, 1.1, u); coins(W / 2, 1220, 10, u, 0.8); },
  (u) => { title('ワザ①', 290, 120, GOLD); stamp('設定温度を1℃下げる', W / 2, 440, u, 0.15, { size: 84, col: BROWN, rot: 0 });
    remote(W / 2, 860, u < 0.9 ? 21 : 20, 1.25); const k = prog(u, 0.8, 1.0); if (k > 0) text(ctx, '−1℃', 840, 650, { size: 110, color: BLUE, outline: '#fff', ow: 14, rot: 0.1, alpha: k }); },
  (u) => { title('21℃ → 20℃で', 290, 96); coins(W / 2, 1000, 8, u, 0.3); stamp('年 約1,650円', W / 2, 640, u, 1.2, { size: 140, col: RED, rot: -0.04 }); },
  (u) => { title('ワザ②', 290, 120, GOLD); stamp('使う時間を1日1時間へらす', W / 2, 440, u, 0.15, { size: 74, col: BROWN, rot: 0 }); clock(W / 2, 860, 280, u); text(ctx, '−1h', 860, 1110, { size: 110, color: BLUE, outline: '#fff', ow: 14, rot: 0.1, alpha: prog(u, 1.0, 1.2) }); },
  (u) => { title('これで', 290, 96); coins(W / 2, 1000, 7, u, 0.2); stamp('年 約1,260円', W / 2, 640, u, 0.6, { size: 140, col: RED, rot: -0.04 }); },
  (u) => { title('ワザ③', 290, 120, GOLD); stamp('フィルターを月1〜2回そうじ', W / 2, 440, u, 0.15, { size: 72, col: BROWN, rot: 0 });
    const d = 1 - prog(u, 0.8, 2.2); filter(W / 2, 840, d, 1.4); brush(lerp(300, 780, (Math.sin(u * 6) + 1) / 2), 770, 0.5); },
  (u) => { title('これだけで', 290, 96); filter(W / 2, 760, 0, 1.0); stamp('年 約990円', W / 2, 1060, u, 0.4, { size: 140, col: RED, rot: -0.04 }); },
  (u) => { title('3つ合わせると', 290, 96); coins(W / 2, 1110, 14, u, 0.1);
    stamp('10年で約3万9千円！', W / 2, 600, u, 0.6, { size: 110, col: RED, rot: -0.04 }); stamp('保存して今夜から！', W / 2, 1210, u, 2.2, { size: 80, col: BROWN, rot: 0 }); },
];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  const wrap = (t) => { if (t.length <= 14) return [t]; const m = t.length / 2; const cand = [...t].map((ch, k) => '、。？！'.includes(ch) && k >= 3 && k < t.length - 2 ? k + 1 : -1).filter(k => k > 0 && k <= 15 && t.length - k <= 15);
    const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); return [t.slice(0, k), ...wrap(t.slice(k))]; };
  const rows = wrap(c.text);
  ctx.font = '700 64px ZenMaru'; const w = Math.min(1040, Math.max(...rows.map(r => ctx.measureText(r).width)) + 70), h = rows.length * 82 + 36, y0 = 1340;
  rrect(ctx, W / 2 - w / 2, y0, w, h, 26, CREAM, { w: 6, stroke: BROWN });
  rows.forEach((r, k) => text(ctx, r, W / 2, y0 + 60 + k * 82, { size: 64, color: BROWN, outline: null }));
}
function frame(t) {
  const i = lineAt(t), u = t - LS[i]; bg(t); S[i](u); caption(t);
  const f = Math.max(0, 1 - u / 0.1); if (f > 0 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.45 * f})`; ctx.fillRect(0, 0, W, H); }
}
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'cues') console.log(JSON.stringify(LS));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
