// バズショート「冬にスマホの充電が減る理由」 縦1080x1920。 usage: node render.mjs line 1 2 .. | frames | cues
import fs from 'node:fs';
import { createCanvas, W, H, INK, clamp, lerp, ease, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text, person, hairMessy } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const BG = '#cfeaff', BG2 = '#e6f5ff', GOLD = '#ffd23f', RED = '#ff4d4d', MINT = '#1fa39a', NAVY = '#1d3b6e', ORANGE = '#ff8a3d';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

function bg(u) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9fd3ff'); g.addColorStop(1, '#eef8ff'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff'; for (let i = 0; i < 70; i++) { const x = (i * 157.3 + Math.sin(u + i) * 30) % W, y = ((i * 97 + u * (60 + (i % 5) * 25)) % (H + 40)) - 20; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(x, y, 4 + (i % 4) * 2, 0, 7); ctx.fill(); } ctx.globalAlpha = 1;
}
function coin(x, y, r, { spin = 1, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(Math.max(0.06, Math.abs(spin)), 1);
  circ(ctx, 0, 0, r, '#d8dde3', { w: 6 }); circ(ctx, 0, 0, r * 0.86, null, { stroke: '#aeb5bd', w: 4 });
  { text(ctx, "1", 0, -r * 0.08, { size: r * 0.95, color: '#9aa3ad', outline: null }); text(ctx, '円', 0, r * 0.55, { size: r * 0.28, color: '#9aa3ad', outline: null }); }
  ctx.restore();
}
function title(s, y = 330, size = 92, col = '#fff', a = 1) { text(ctx, s, W / 2, y, { size, color: col, outline: NAVY, ow: 16, alpha: a }); }
function stamp(s, x, y, u, t0, { size = 210, col = RED, rot = -0.12 } = {}) {
  const k = prog(u, t0, t0 + 0.25); if (k <= 0) return;
  const sc = lerp(2.2, 1, easeOut(k));
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, outline: '#ffffff', ow: Math.max(12, size * 0.2), rot, alpha: k }); ctx.restore();
}
function choice(lbl, val, x, y, u, t0, hi) {
  const k = easeBack(prog(u, t0, t0 + 0.3)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rrect(ctx, -140, -80, 280, 160, 30, hi ? GOLD : '#ffffff', { w: 6 });
  text(ctx, lbl, -78, 0, { size: 56, color: hi ? INK : '#8a8f99', outline: null });
  text(ctx, val, 38, 0, { size: 64, color: INK, outline: null }); ctx.restore();
}
function scale_(x, y, reading) {
  rrect(ctx, x - 230, y, 460, 150, 26, '#e9edf2', { w: 6 });
  rrect(ctx, x - 130, y + 40, 260, 80, 12, '#203a2c', { w: 4 });
  text(ctx, reading, x, y + 82, { size: 62, color: '#7dff9a', outline: null });
  rrect(ctx, x - 260, y - 22, 520, 26, 12, '#c3cad3', { w: 5 });
}
function ruler(x, y, wpx) {
  rrect(ctx, x, y, wpx, 120, 10, '#ffe08a', { w: 6 });
  for (let k = 0; k <= 10; k++) { const xx = x + 40 + k * (wpx - 80) / 10; line(ctx, [xx, y], [xx, y + (k % 5 === 0 ? 60 : 36)], { w: 4 }); if (k % 5 === 0) text(ctx, `${k / 5 * 1}`, xx, y + 88, { size: 34, color: INK, outline: null }); }
  text(ctx, 'cm', x + wpx - 50, y + 88, { size: 30, color: INK, outline: null });
}
const HERO = { top: '#ff8c42', bottom: '#33415c', hair: hairMessy };

function phone(x, y, s, pct, { face = null, col = '#2d3748' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -150, -290, 300, 580, 44, col, { w: 8 }); rrect(ctx, -128, -250, 256, 500, 18, '#f7fbff', { w: 4 });
  rrect(ctx, -70, -150, 140, 240, 16, '#ffffff', { w: 7 }); rrect(ctx, -28, -172, 56, 24, 6, INK, { stroke: null });
  const h = 222 * pct / 100, c = pct > 50 ? '#3cc46b' : pct > 20 ? '#f6b93b' : RED;
  rrect(ctx, -60, 80 - h, 120, h, 10, c, { stroke: null });
  text(ctx, `${Math.round(pct)}%`, 0, 170, { size: 62, color: c === RED ? RED : INK, outline: null });
  if (face) { circ(ctx, -26, -60, 9, INK, { stroke: null }); circ(ctx, 26, -60, 9, INK, { stroke: null }); if (face === 'sad') { ctx.beginPath(); ctx.arc(0, -14, 24, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } else { ctx.beginPath(); ctx.arc(0, -36, 24, Math.PI * 0.15, Math.PI * 0.85); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } }
  ctx.restore();
}
function ions(cx, cy, w, h, u, speed, cold) {
  rrect(ctx, cx - w / 2, cy - h / 2, w, h, 30, cold ? '#bfe3ff' : '#fff3d6', { w: 7 });
  rrect(ctx, cx - w / 2 + 24, cy - h / 2 + 24, 60, h - 48, 10, '#9aa5b1', { w: 4 }); rrect(ctx, cx + w / 2 - 84, cy - h / 2 + 24, 60, h - 48, 10, '#c9a227', { w: 4 });
  text(ctx, '−', cx - w / 2 + 54, cy, { size: 60, color: '#fff', outline: INK, ow: 8 }); text(ctx, '+', cx + w / 2 - 54, cy, { size: 60, color: '#fff', outline: INK, ow: 8 });
  for (let i = 0; i < 14; i++) { const span = w - 220, p = ((i * 0.137 + u * speed) % 1); const x = cx - span / 2 + p * span, y = cy - h / 2 + 60 + ((i * 53) % (h - 120)); circ(ctx, x, y, 16, cold ? '#6aa9e8' : ORANGE, { w: 4 }); }
  if (cold) for (let i = 0; i < 6; i++) { const x = cx - w / 2 + 120 + i * (w - 240) / 5; text(ctx, '❄', x, cy - h / 2 - 10, { size: 50, color: '#fff', outline: NAVY, ow: 6 }); }
}
function thermo(x, y, hiLo) {
  rrect(ctx, x - 40, y - 380, 80, 700, 40, '#ffffff', { w: 7 }); circ(ctx, x, y + 360, 80, RED, { w: 7 }); rrect(ctx, x - 18, y - 260, 36, 620, 18, RED, { stroke: null });
  const ty = t => y + 300 - (t + 20) / 70 * 640; // -20..50 C
  ctx.fillStyle = 'rgba(60,196,107,0.35)'; ctx.fillRect(x + 250, ty(35), 220, ty(0) - ty(35));
  for (const t of [-20, -10, 0, 10, 20, 35, 50]) { line(ctx, [x + 40, ty(t)], [x + 70, ty(t)], { w: 5 }); text(ctx, `${t}℃`, x + 150, ty(t), { size: 46, color: (t === 0 || t === 35) ? '#178a47' : INK, outline: null }); }
  text(ctx, 'OK', x + 360, (ty(0) + ty(35)) / 2, { size: 80, color: '#178a47', outline: '#fff', ow: 10 });
}
function kairo(x, y, s, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -110, -150, 220, 300, 24, '#fff4e6', { w: 7 }); text(ctx, 'カイロ', 0, -40, { size: 54, color: ORANGE, outline: null }); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-50 + i * 50, 70); ctx.quadraticCurveTo(-30 + i * 50, 40, -50 + i * 50, 10); ctx.lineWidth = 7; ctx.strokeStyle = RED; ctx.stroke(); } ctx.restore(); }
function bigMark(ok, x, y, u, t0, r = 150) { const k = easeBack(prog(u, t0, t0 + 0.3)); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (ok) circ(ctx, 0, 0, r, null, { stroke: '#e0493b', w: 34 }); else { line(ctx, [-r, -r], [r, r], { color: '#2f6fdb', w: 40 }); line(ctx, [r, -r], [-r, r], { color: '#2f6fdb', w: 40 }); } ctx.restore(); }

const S = [
  (u) => { title('冬、スマホの充電が', 300, 86, '#fff'); stamp('急に減る…', W / 2, 430, u, 0.05, { size: 120, col: RED, rot: 0 });
    phone(W / 2, 860, 1.15, Math.max(9, 80 - u * 35), { face: u > 1.2 ? 'sad' : null }); text(ctx, 'なんで？', 860, 620, { size: 90, color: NAVY, outline: '#fff', ow: 14, rot: 0.12, alpha: prog(u, 1.2, 1.5) }); },
  (u) => { title('答えは…', 300, 86, '#fff'); phone(W / 2, 830, 1.0, 15, { face: 'sad' });
    for (let i = 0; i < 3; i++) { const yy = 600 + i * 110; line(ctx, [300 - (u * 200 + i * 40) % 60, yy], [340, yy], { color: '#fff', w: 8 }); line(ctx, [780, yy], [820 - (u * 200 + i * 40) % 60 + 60, yy], { color: '#fff', w: 8 }); }
    stamp('寒さで一時的に弱ってるだけ', W / 2, 1200, u, 0.6, { size: 70, col: NAVY, rot: -0.03 }); },
  (u) => { title('スマホの電池の中', 300, 86, '#fff'); ions(W / 2, 780, 860, 520, u, 0.55, false); stamp('化学反応で電気を作る', W / 2, 1180, u, 0.5, { size: 74, col: ORANGE, rot: 0 }); },
  (u) => { title('寒いと…', 300, 90, '#fff'); ions(W / 2, 780, 860, 520, u, 0.08, true); stamp('反応がゆっくり→力が出ない', W / 2, 1180, u, 0.6, { size: 66, col: '#2f6fdb', rot: 0 }); },
  (u) => { title('Appleのおすすめは', 280, 80, '#fff'); thermo(330, 760); stamp('0℃〜35℃', 720, 1210, u, 0.8, { size: 110, col: '#178a47', rot: -0.05 }); },
  (u) => { title('正解は', 300, 90, '#fff');
    rrect(ctx, 240, 520, 600, 640, 60, '#5a6f9a', { w: 8 }); rrect(ctx, 300, 640, 480, 460, 40, '#4a5d86', { w: 6 }); line(ctx, [300, 640], [780, 640], { w: 10, color: '#3a4a6e' });
    const k = easeOut(prog(u, 0.2, 0.8)); ctx.save(); ctx.beginPath(); ctx.rect(240, 300, 600, 340); ctx.clip(); phone(W / 2, lerp(380, 700, k), 0.6, 30); ctx.restore();
    const gl = 0.3 + 0.2 * Math.sin(u * 5); ctx.fillStyle = `rgba(255,170,80,${gl * k})`; ctx.beginPath(); ctx.arc(W / 2, 760, 220, 0, 7); ctx.fill();
    stamp('ポケットで温める', W / 2, 1230, u, 0.9, { size: 86, col: '#e0493b', rot: 0 }); bigMark(true, 880, 470, u, 1.0, 90); },
  (u) => { title('でも、これはダメ！', 300, 90, RED); phone(420, 820, 0.9, 30); kairo(700, 840, 1.1, 0.15);
    for (let i = 0; i < 4; i++) text(ctx, '♨', 560 + i * 60, 560 - ((u * 120 + i * 40) % 120), { size: 60, color: RED, outline: null });
    bigMark(false, W / 2, 820, u, 0.4, 260); stamp('熱すぎると電池を傷める', W / 2, 1230, u, 1.2, { size: 72, col: RED, rot: 0 }); },
  (u) => { title('温まれば', 300, 90, '#fff'); phone(W / 2, 800, 1.0, Math.min(72, 15 + u * 40), { face: u > 1.3 ? 'happy' : 'sad' });
    stamp('残量は戻る！', W / 2, 1110, u, 1.3, { size: 100, col: '#178a47', rot: -0.04 }); stamp('保存して友だちに教えて！', W / 2, 1230, u, 2.6, { size: 64, col: NAVY, rot: 0 }); },
];
const POP = [];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  const wrap = (t) => { if (t.length <= 14) return [t]; const m = t.length / 2; const cand = [...t].map((ch, k) => '、。？！'.includes(ch) && k >= 3 && k < t.length - 2 ? k + 1 : -1).filter(k => k > 0 && k <= 15 && t.length - k <= 15);
    const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); return [t.slice(0, k), ...wrap(t.slice(k))]; };
  const rows = wrap(c.text);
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
