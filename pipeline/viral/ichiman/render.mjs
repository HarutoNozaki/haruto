// バズショート「1万円札の雑学3選」 縦1080x1920。 usage: node render.mjs line 1 2 .. | frames | cues
import fs from 'node:fs';
import { createCanvas, W, H, INK, clamp, lerp, ease, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text, person, hairMessy } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const BG = '#123b2c', BG2 = '#18503b', GOLD = '#ffd23f', RED = '#ff4d4d', MINT = '#4fd1c5';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

function bg(u) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, 820); ctx.rotate(u * 0.15);
  for (let k = 0; k < 16; k++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = k % 2 ? BG2 : BG; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-200, -1500); ctx.lineTo(200, -1500); ctx.fill(); }
  ctx.restore();
}
function bill(x, y, w, { val = '10000', col = '#c9b48a', spin = 1, rot = 0, alpha = 1, clip = 1 } = {}) {
  const h = w * 0.5; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(Math.max(0.06, Math.abs(spin)), 1);
  if (clip < 1) { ctx.beginPath(); ctx.moveTo(-w / 2 - 10, -h / 2 - 10); ctx.lineTo(-w / 2 + w * clip + 30, -h / 2 - 10); ctx.lineTo(-w / 2 + w * clip - 30, h / 2 + 10); ctx.lineTo(-w / 2 - 10, h / 2 + 10); ctx.closePath(); ctx.clip(); }
  rrect(ctx, -w / 2, -h / 2, w, h, w * 0.04, col, { w: 6 }); rrect(ctx, -w / 2 + w * 0.05, -h / 2 + h * 0.1, w * 0.9, h * 0.8, w * 0.03, null, { stroke: 'rgba(0,0,0,0.35)', w: 4 });
  ctx.beginPath(); ctx.arc(w * 0.22, 0, h * 0.28, 0, 7); ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fill();
  text(ctx, val, -w * 0.12, -h * 0.05, { size: h * 0.32, color: '#5b4a2a', outline: null }); text(ctx, '円', -w * 0.12, h * 0.27, { size: h * 0.16, color: '#5b4a2a', outline: null });
  ctx.restore(); }
function title(s, y = 330, size = 92, col = '#fff', a = 1) { text(ctx, s, W / 2, y, { size, color: col, ow: 16, alpha: a }); }
function stamp(s, x, y, u, t0, { size = 210, col = RED, rot = -0.12 } = {}) {
  const k = prog(u, t0, t0 + 0.25); if (k <= 0) return;
  const sc = lerp(2.2, 1, easeOut(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, ow: 22, rot, alpha: k }); ctx.restore();
}
function choice(lbl, val, x, y, u, t0, hi) {
  const k = easeBack(prog(u, t0, t0 + 0.3)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rrect(ctx, -150, -80, 300, 160, 30, hi ? GOLD : '#ffffff', { w: 6 });
  text(ctx, lbl, -100, 0, { size: 50, color: hi ? INK : '#8a8f99', outline: null });
  text(ctx, val, 30, 0, { size: 54, color: INK, outline: null }); ctx.restore();
}
function bar(x, y, label, n, max, col, k) { text(ctx, label, x, y - 20, { size: 54, color: '#fff', ow: 10 }); const h = 520 * (n / max) * k; rrect(ctx, x - 90, y + 560 - h, 180, Math.max(4, h), 20, col, { w: 6 }); }
const S = [
  (u) => { title('1万円札を1枚作るのに', 300, 84); stamp('何円かかる？', W / 2, 430, u, 0.05, { size: 118, col: GOLD, rot: 0 });
    bill(W / 2, 800, 640, { spin: Math.cos(u * 4) });
    choice('A', '約20円', 190, 1150, u, 0.9); choice('B', '約200円', 540, 1150, u, 1.2); choice('C', '約2000円', 890, 1150, u, 1.5); },
  (u) => { title('答えは…', 300, 84); choice('A', '約20円', 190, 1150, 9, 0, true); choice('B', '約200円', 540, 1150, 9, 0); choice('C', '約2000円', 890, 1150, 9, 0);
    bill(270, 720, 360); text(ctx, '→', 505, 720, { size: 120, color: '#fff', ow: 14 });
    stamp('約20円', 780, 720, u, 0.25, { size: 130 });
    stamp('1万円の500分の1！', W / 2, 960, u, 1.9, { size: 84, col: GOLD, rot: 0 }); },
  (u) => { title('お札の寿命', 300, 96, GOLD); const k1 = easeOut(prog(u, 0.3, 1.2)), k2 = easeOut(prog(u, 2.6, 3.4));
    bar(320, 480, '1万円札', 5, 5, MINT, k1); if (k1 > 0.9) text(ctx, '4〜5年', 320, 1110, { size: 70, color: '#fff', ow: 12 });
    bar(760, 480, '千円札', 2, 5, RED, k2); if (k2 > 0.9) { text(ctx, '1〜2年', 760, 1110, { size: 70, color: '#fff', ow: 12 }); stamp('短っ！', 760, 760, u, 3.6, { size: 120, col: GOLD, rot: 0.08 }); } },
  (u) => { title('破れても…', 300, 96); const k = easeOut(prog(u, 0.2, 0.7));
    bill(W / 2 - 40, 720, 700, { clip: 0.68 }); bill(W / 2 + 330 + k * 80, 720 + k * 60, 700, { alpha: 0.25, rot: 0.1 * k, clip: 1 });
    text(ctx, '3分の2', W / 2 - 60, 470, { size: 80, color: GOLD, ow: 14, alpha: k });
    stamp('1万円のまま！', W / 2, 1060, u, 2.2, { size: 110, col: MINT, rot: -0.05 }); },
  (u) => { title('5分の2以上なら', 300, 92); bill(W / 2 + 140, 720, 700, { clip: 0.42 });
    stamp('半分の5000円', W / 2, 1060, u, 1.2, { size: 110, col: GOLD, rot: 0.04 }); },
  (u) => { title('いくつ知ってた？', 300, 96, GOLD);
    const it = ['① 作るのに約20円', '② 1万円札の寿命4〜5年', '③ 3分の2あれば1万円'];
    it.forEach((s, j) => { const k = easeBack(prog(u, 0.15 + j * 0.25, 0.45 + j * 0.25)); if (k <= 0) return; ctx.save(); ctx.translate(W / 2, 560 + j * 190); ctx.scale(k, k); rrect(ctx, -440, -70, 880, 140, 30, '#fff', { w: 6 }); text(ctx, s, 0, 0, { size: 60, color: INK, outline: null }); ctx.restore(); });
    stamp('コメントで教えて！', W / 2, 1200, u, 1.2, { size: 92, col: GOLD, rot: 0 }); },
];
const POP = [];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  let s = c.text, rows = [s];
  if (s.length > 13) { const m = s.length / 2; const cand = [...s].map((ch, k) => '、。？！'.includes(ch) && k > 2 && k < s.length - 2 ? k + 1 : -1).filter(k => k > 0);
    const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); rows = [s.slice(0, k), s.slice(k)]; }
  ctx.font = '700 66px ZenMaru'; const w = Math.min(1040, Math.max(...rows.map(r => ctx.measureText(r).width)) + 70), h = rows.length * 84 + 36, y0 = 1330;
  rrect(ctx, W / 2 - w / 2, y0, w, h, 26, 'rgba(0,0,0,0.75)', { stroke: null });
  rows.forEach((r, k) => text(ctx, r, W / 2, y0 + 60 + k * 84, { size: 66, color: '#fff', outline: null }));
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
