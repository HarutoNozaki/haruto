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
function tower(x, base, top) { const h = base - top; ctx.fillStyle = '#cfd8e3'; ctx.strokeStyle = INK; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(x - 90, base); ctx.lineTo(x - 22, top + 60); ctx.lineTo(x + 22, top + 60); ctx.lineTo(x + 90, base); ctx.closePath(); ctx.fill(); ctx.stroke();
  for (let k = 1; k < 10; k++) { const y = base - h * k / 10, w = lerp(90, 22, k / 10); line(ctx, [x - w, y], [x + w, y], { w: 3, color: '#8a98a8' }); }
  rrect(ctx, x - 70, top + 120, 140, 60, 20, '#e8f1ff', { w: 5 }); line(ctx, [x, top + 60], [x, top - 40], { w: 8 }); line(ctx, [0, base], [W, base], { w: 6, color: '#9fb3c8' }); }
const S = [
  (u, t) => { tower(330, 1250, 380); clock(720, 520, 110, 5, t, { label: '展望台' }); clock(720, 1060, 110, 3, t, { label: '地上' });
    title('スカイツリーの展望台は', 250, 74); stamp('時間が速く進む！？', W / 2, 360, u, 0.4, { size: 92, col: GOLD, rot: 0 }); },
  (u, t) => { title('相対性理論では', 300, 92); earth(W / 2, 820, 220); text(ctx, '重力 強い', W / 2, 1110, { size: 54, color: '#fff', ow: 10 }); text(ctx, '重力 弱い', W / 2, 520, { size: 54, color: '#fff', ow: 10 });
    stamp('弱い所ほど時間が速い', W / 2, 1220, u, 1.6, { size: 84, col: MINT, rot: 0 }); },
  (u, t) => { tower(330, 1250, 380); const k1 = easeBack(prog(u, 1.2, 1.5)), k2 = easeBack(prog(u, 2.6, 2.9));
    if (k1 > 0) { ctx.save(); ctx.translate(720, 1060); ctx.scale(k1, k1); clock(0, 0, 110, 3, t, { label: '地上' }); ctx.restore(); }
    if (k2 > 0) { ctx.save(); ctx.translate(720, 520); ctx.scale(k2, k2); clock(0, 0, 110, 3, t, { label: '展望台' }); ctx.restore(); }
    title('2020年 東大などの実験', 280, 80); },
  (u, t) => { tower(330, 1250, 380); clock(720, 520, 110, 5, t, { label: '展望台' }); clock(720, 1060, 110, 3, t, { label: '地上' });
    title('展望台のほうが', 250, 80); stamp('1日 10億分の4秒 速い！', W / 2, 360, u, 1.6, { size: 80, col: GOLD, rot: 0 }); },
  (u, t) => { title('GPS衛星も同じ', 300, 92); earth(W / 2, 1320, 230); sat(W / 2 + Math.sin(u) * 220, 520, 1.0); clock(250, 760, 100, 5, t, { label: '宇宙' }); clock(830, 760, 100, 3, t, { label: '地上' });
    stamp('1日 約38μ秒 速い', W / 2, 1010, u, 3.4, { size: 90, col: MINT, rot: 0 }); },
  (u, t) => { title('だから衛星の時計は', 300, 88); sat(W / 2, 600, 1.3); clock(W / 2, 860, 110, 1.5, t);
    stamp('打ち上げ前に調整ずみ', W / 2, 1150, u, 2.0, { size: 88, col: GOLD, rot: 0 }); },
  (u, t) => { title('知ってた？', 330, 120, GOLD); tower(330, 1250, 520); clock(720, 820, 140, 3, t); stamp('コメントで教えて！', W / 2, 520, u, 0.3, { size: 92, col: GOLD, rot: 0 }); },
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
