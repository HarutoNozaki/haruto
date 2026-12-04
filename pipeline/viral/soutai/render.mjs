// バズショート「相対性理論って何？」 縦1080x1920。 usage: node render.mjs line 1 2 .. | frames | cues
import fs from 'node:fs';
import { createCanvas, W, H, INK, clamp, lerp, ease, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text, person, hairMessy } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const BG = '#0d1033', BG2 = '#151a4a', GOLD = '#ffd23f', RED = '#ff4d4d', MINT = '#4fd1c5';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

function bg(u) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, 820); ctx.rotate(u * 0.15);
  for (let k = 0; k < 16; k++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = k % 2 ? BG2 : BG; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-200, -1500); ctx.lineTo(200, -1500); ctx.fill(); }
  ctx.restore();
}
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
function clock(x, y, r, speed, t, { col = '#ffffff', label = '' } = {}) {
  circ(ctx, x, y, r, col, { w: 8 }); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; line(ctx, [x + Math.sin(a) * r * 0.8, y - Math.cos(a) * r * 0.8], [x + Math.sin(a) * r * 0.92, y - Math.cos(a) * r * 0.92], { w: 5 }); }
  const a = t * speed * 2; line(ctx, [x, y], [x + Math.sin(a) * r * 0.75, y - Math.cos(a) * r * 0.75], { w: 9, color: RED }); line(ctx, [x, y], [x + Math.sin(a / 12) * r * 0.5, y - Math.cos(a / 12) * r * 0.5], { w: 11 }); circ(ctx, x, y, 12, INK, { stroke: null });
  if (label) text(ctx, label, x, y + r + 60, { size: 54, color: '#fff', ow: 10 }); }
function rocket(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-120, -50], [80, -50], [150, 0], [80, 50], [-120, 50]], '#e8ecf2', { w: 6 }); circ(ctx, 40, 0, 24, '#7fc8f8', { w: 5 }); poly(ctx, [[-120, -50], [-170, -95], [-90, -50]], RED, { w: 5 }); poly(ctx, [[-120, 50], [-170, 95], [-90, 50]], RED, { w: 5 });
  poly(ctx, [[-125, -30], [-230 - Math.random() * 40, 0], [-125, 30]], GOLD, { w: 4 }); ctx.restore(); }
function earth(x, y, r) { circ(ctx, x, y, r, '#3d8bfd', { w: 6 }); ctx.fillStyle = '#5cc46a'; ctx.beginPath(); ctx.ellipse(x - r * 0.3, y - r * 0.2, r * 0.35, r * 0.22, 0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x + r * 0.35, y + r * 0.3, r * 0.28, r * 0.18, -0.3, 0, 7); ctx.fill(); }
function sat(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -40, -40, 80, 80, 10, '#d8dde3', { w: 5 }); rrect(ctx, -150, -25, 100, 50, 6, '#2f5fb3', { w: 4 }); rrect(ctx, 50, -25, 100, 50, 6, '#2f5fb3', { w: 4 }); ctx.restore(); }
function phone(x, y, s, off, ok) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -200, -360, 400, 720, 50, '#222', { w: 6 }); rrect(ctx, -175, -320, 350, 640, 24, '#e9f1e4', { stroke: null });
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 26; for (const [a, b, c, d] of [[-175, -100, 175, -60], [-60, -320, -20, 320], [-175, 150, 175, 190]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
  rrect(ctx, 40, 0, 110, 90, 10, '#c3d7f0', { w: 3 }); text(ctx, '家', 95, 48, { size: 40, color: INK, outline: null });
  const px = 95 - off * 230, py = 30 - off * 230; ctx.beginPath(); ctx.arc(px, py - 60, 34, Math.PI, 0); ctx.lineTo(px, py); ctx.closePath(); ctx.fillStyle = ok ? '#2bb673' : RED; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); circ(ctx, px, py - 62, 12, '#fff', { stroke: null });
  ctx.restore(); }
function mountain(x, y) { poly(ctx, [[x - 260, y], [x, y - 380], [x + 260, y]], '#6b8f71', { w: 6 }); poly(ctx, [[x - 70, y - 272], [x, y - 380], [x + 70, y - 272], [x + 30, y - 250], [x, y - 270], [x - 30, y - 250]], '#ffffff', { w: 5 }); }
const S = [
  (u, t) => { title('スマホの地図が使えるのは', 290, 76); phone(W / 2, 800, 0.8, 0, true); stamp('相対性理論のおかげ！？', W / 2, 1180, u, 1.6, { size: 88, col: GOLD, rot: 0 }); },
  (u, t) => { title('相対性理論を超かんたんに言うと', 290, 66); clock(300, 760, 170, 4, t); clock(780, 760, 170, 2, t); stamp('場所で時間の進み方がちがう', W / 2, 1100, u, 3.0, { size: 70, col: MINT, rot: 0 }); },
  (u, t) => { title('高い所ほど', 300, 92); line(ctx, [0, 1260], [W, 1260], { w: 6, color: '#9fb3c8' }); mountain(330, 1260); clock(330, 690, 100, 4, t, { label: '山の上' }); clock(820, 1080, 100, 3, t, { label: '地上' });
    stamp('時計が少し速い！', W / 2, 450, u, 1.2, { size: 90, col: GOLD, rot: 0 }); },
  (u, t) => { title('宇宙を飛ぶGPS衛星の時計も', 300, 72); earth(W / 2, 1320, 230); sat(W / 2 + Math.sin(u) * 220, 480, 0.9); clock(250, 700, 110, 5, t, { label: '宇宙' }); clock(830, 700, 110, 3, t, { label: '地上' });
    stamp('速く進む！', W / 2, 960, u, 2.6, { size: 110, col: MINT, rot: -0.04 }); },
  (u, t) => { title('スマホの地図は', 300, 92); phone(W / 2, 760, 0.95, 0, true); stamp('毎日ズレを直してる', W / 2, 1220, u, 0.8, { size: 90, col: MINT, rot: 0 }); },
  (u, t) => { title('もし直さなかったら…', 300, 88); const k = easeOut(prog(u, 0.6, 2.6)); phone(W / 2, 760, 0.95, k, false);
    stamp('1日で10kmズレる！', W / 2, 1220, u, 1.8, { size: 96, col: RED, rot: -0.05 }); },
  (u, t) => { title('知ってた？', 330, 120, GOLD); clock(W / 2, 760, 190, 3, t); stamp('コメントで教えて！', W / 2, 1150, u, 0.3, { size: 96, col: GOLD, rot: 0 }); },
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
  const i = lineAt(t), u = t - LS[i]; bg(t); S[i](u, t); caption(t);
  const f = Math.max(0, 1 - u / 0.1); if (f > 0 && i > 0) { ctx.fillStyle = `rgba(255,255,255,${0.45 * f})`; ctx.fillRect(0, 0, W, H); }
}
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'cues') console.log(JSON.stringify(LS));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
