// バズ「半額セールあるある」ショートコント 縦1080x1920（キャラはオリジナルのタケル・ミサキ）
import fs from 'node:fs';
import { createCanvas, INK, lerp, easeOut, easeBack, prog, circ, rrect, line, text, poly } from '../../moshimo/flat.mjs';
import { guy } from '../../episodes/shukyu/lib2.mjs';
const W = 1080, H = 1920;
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.1);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const PINK = '#ff6f91', RED = '#e8333b', YEL = '#ffe14d', NAVY = '#2b2d5c';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

function bg(t, dark = 0) {
  ctx.fillStyle = '#ffd6e2'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffc2d4'; for (let y = 0; y < H; y += 60) for (let x = (y / 60 % 2) * 30; x < W; x += 60) { ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); }
  // 店の棚とSALEののぼり
  rrect(ctx, 40, 520, 1000, 26, 8, '#c98b5a', { w: 5 }); rrect(ctx, 40, 700, 1000, 26, 8, '#c98b5a', { w: 5 });
  const cols = ['#7fc8f8', '#ffb347', '#9be37a', '#f7a1c4', '#c3a6ff'];
  for (let i = 0; i < 9; i++) { rrect(ctx, 70 + i * 108, 440, 80, 80, 10, cols[i % 5], { w: 4 }); rrect(ctx, 70 + i * 108, 620, 80, 80, 10, cols[(i + 2) % 5], { w: 4 }); }
  for (const [x, r] of [[150, -0.08], [930, 0.08]]) { ctx.save(); ctx.translate(x, 860 + Math.sin(t * 3 + x) * 6); ctx.rotate(r); rrect(ctx, -90, -60, 180, 120, 14, RED, { w: 6 }); text(ctx, 'SALE', 0, -8, { size: 54, color: YEL, outline: null }); text(ctx, '50%OFF', 0, 38, { size: 32, color: '#fff', outline: null }); ctx.restore(); }
  rrect(ctx, 0, 1280, W, 640, 0, '#f3e2c8', { stroke: null }); line(ctx, [0, 1280], [W, 1280], { w: 6 });
  ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, 150); text(ctx, '半額セールあるある', W / 2, 92, { size: 60, color: YEL, outline: null });
  if (dark > 0) { ctx.fillStyle = `rgba(20,20,50,${dark})`; ctx.fillRect(0, 150, W, H - 150); }
}
function stamp(s, x, y, u, t0, { size = 110, col = RED, rot = -0.05, outline = '#fff' } = {}) {
  const k = prog(u, t0, t0 + 0.22); if (k <= 0) return;
  const sc = lerp(2.0, 1, easeOut(k)); ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, outline, ow: Math.max(12, size * 0.18), rot, alpha: k }); ctx.restore();
}
function bag(x, y, s = 1, n = 3) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < n; i++) { const yy = 120 - i * 62; rrect(ctx, -120, yy - 50, 240, 60, 10, '#ffffff', { w: 5 }); rrect(ctx, -110, yy - 42, 220, 44, 8, ['#f4a259', '#e9c46a', '#e76f51'][i], { w: 3 });
    ctx.beginPath(); ctx.arc(70, yy - 22, 30, 0, 7); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = RED; ctx.stroke(); text(ctx, '半額', 70, yy - 20, { size: 24, color: RED, outline: null }); }
  ctx.restore(); }
function bubble(x, y, w, h, tx, ty, label, size = 56) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, 40, '#ffffff', { w: 6 }); poly(ctx, [[x - 30, y + h / 2 - 4], [tx, ty], [x + 30, y + h / 2 - 4]], '#ffffff', { w: 6 }); ctx.fillStyle = '#fff'; ctx.fillRect(x - 33, y + h / 2 - 14, 66, 14);
  const ls = label.split('\n'); ls.forEach((l, i) => text(ctx, l, x, y + (i - (ls.length - 1) / 2) * size * 1.2, { size, color: INK, outline: null }));
}
const MX = 300, TX = 790, GY = 1040, SC = 1.25;
const S = [
  (u, t) => { bg(t); guy(ctx, 'misaki', MX, GY - Math.abs(Math.sin(u * 8)) * 18, SC, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, t);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'stand' }, t); bag(MX + 40, 1210, 0.9);
    stamp('半額惣菜 3つ買った！', W / 2, 300, u, 0.05, { size: 86, col: PINK }); },
  (u, t) => { bg(t); guy(ctx, 'misaki', MX, GY, SC, { pose: 'cheer', face: { mouth: 'open' } }, t); bag(MX + 40, 1210, 0.9);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'point', face: { eyes: 'sly', mouth: 'flat' } }, t);
    const k = easeBack(prog(u, 0.15, 0.45)); if (k > 0) { ctx.save(); ctx.translate(760, 330); ctx.scale(k, k); bubble(0, 0, 560, 190, 60, 180, '全部\n今日までだよ？', 60); ctx.restore(); } },
  (u, t) => { bg(t); guy(ctx, 'misaki', MX, GY - Math.abs(Math.sin(u * 9)) * 22, SC, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, t); bag(MX + 40, 1210, 0.9);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'stand', face: { eyes: 'sly' } }, t); stamp('おトクじゃん！', 330, 330, u, 0.1, { size: 110, col: PINK, rot: -0.08 }); },
  (u, t) => { bg(t); guy(ctx, 'misaki', MX, GY, SC, { pose: 'stand', face: { mouth: 'o' } }, t); bag(MX + 40, 1210, 0.9);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'think', face: { eyes: 'sly', mouth: 'smirk' } }, t);
    const k = easeBack(prog(u, 0.1, 0.4)); if (k > 0) { ctx.save(); ctx.translate(W / 2, 360); ctx.scale(k, k); rrect(ctx, -470, -160, 940, 320, 30, '#2f5d46', { w: 10 });
      text(ctx, '半額×3個 = 1.5個分', 0, -60, { size: 70, color: '#fff', outline: null }); if (u > 1.6) text(ctx, '食べるのは1個だけ…', 0, 40, { size: 58, color: YEL, outline: null }); if (u > 3.4) text(ctx, '定価より高い！', 0, 115, { size: 58, color: '#ff8fa3', outline: null }); ctx.restore(); } },
  (u, t) => { bg(t, Math.min(0.55, u * 1.5)); const z = 1 + Math.min(1, u * 1.2) * 0.6; ctx.save(); ctx.translate(MX, 760); ctx.scale(z, z); ctx.translate(-MX, -760);
    guy(ctx, 'misaki', MX, GY, SC, { pose: 'shock', face: { eyes: 'shock', mouth: 'o', sweat: true } }, t); ctx.restore();
    text(ctx, '……え。', 760, 420, { size: 140, color: '#fff', outline: NAVY, ow: 18, alpha: prog(u, 0.4, 0.6) }); },
  (u, t) => { bg(t); guy(ctx, 'misaki', MX, GY + 30, SC, { pose: 'slump', face: { eyes: 'closed', mouth: 'o', sweat: true } }, t); bag(MX + 40, 1230, 0.9);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'point', lean: -0.12, face: { mouth: 'wide' } }, t);
    stamp('ムダづかい！', W / 2, 330, u, 0.55, { size: 150, col: RED, rot: -0.06 }); text(ctx, 'あるある？コメントで！', W / 2, 1740, { size: 60, color: NAVY, outline: '#fff', ow: 10, alpha: prog(u, 1.0, 1.2) }); },
];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  const who = [0, 2, 4].includes(i) ? 'ミサキ' : 'タケル', col = who === 'ミサキ' ? '#2a9d8f' : '#e07a2f';
  const wrap = (s) => { if (s.length <= 14) return [s]; const m = Math.ceil(s.length / 2); const cand = [...s].map((ch, k) => '、。？！'.includes(ch) && k >= 3 && k < s.length - 2 ? k + 1 : -1).filter(k => k > 0 && k <= 15 && s.length - k <= 15); const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : m; return [s.slice(0, k), ...wrap(s.slice(k))]; };
  const rows = wrap(c.text); ctx.font = '700 64px ZenMaru';
  const w = Math.min(1040, Math.max(...rows.map(r => ctx.measureText(r).width)) + 80), h = rows.length * 82 + 40, y0 = 1380;
  rrect(ctx, W / 2 - w / 2, y0, w, h, 26, '#ffffff', { w: 7, stroke: col }); rrect(ctx, W / 2 - w / 2 + 20, y0 - 34, 170, 56, 28, col, { stroke: null }); text(ctx, who, W / 2 - w / 2 + 105, y0 - 6, { size: 36, color: '#fff', outline: null });
  rows.forEach((r, k) => text(ctx, r, W / 2, y0 + 62 + k * 82, { size: 64, color: INK, outline: null }));
}
function frame(t) { const i = lineAt(t), u = t - LS[i]; S[i](u, t); caption(t); }
const a = process.argv;
if (a[2] === 'line') for (const s of a.slice(3)) { const i = +s - 1; frame(TL.lines[i].end - 0.05); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'cues') console.log(JSON.stringify(LS));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(TL.duration * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
