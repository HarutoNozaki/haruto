// バズ「半額シール待ちあるある」ショートコント 縦1080x1920（キャラはオリジナルのタケル・ミサキ）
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
  for (const [x, r] of [[150, -0.08], [930, 0.08]]) { ctx.save(); ctx.translate(x, 860 + Math.sin(t * 3 + x) * 6); ctx.rotate(r); rrect(ctx, -90, -60, 180, 120, 14, RED, { w: 6 }); text(ctx, '特売', 0, -8, { size: 54, color: YEL, outline: null }); text(ctx, 'お買い得', 0, 38, { size: 32, color: '#fff', outline: null }); ctx.restore(); }
  rrect(ctx, 0, 1280, W, 640, 0, '#f3e2c8', { stroke: null }); line(ctx, [0, 1280], [W, 1280], { w: 6 });
  ctx.fillStyle = NAVY; ctx.fillRect(0, 0, W, 150); text(ctx, 'スーパーあるある', W / 2, 92, { size: 60, color: YEL, outline: null });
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
const MX = 300, TX = 790, GY = 1040, SC = 1.25, PX = 560, PY = 1150;
function pack(x, y, sticker = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -120, -55, 240, 90, 14, '#ffffff', { w: 6 }); rrect(ctx, -105, -42, 210, 64, 10, '#e9a15a', { w: 3 });
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(-70 + i * 46, -12, 20, 0, 7); ctx.fillStyle = '#c96f2c'; ctx.fill(); }
  text(ctx, '唐揚げ 498円', 0, -78, { size: 30, color: INK, outline: '#fff', ow: 6 });
  if (sticker > 0) { const k = easeBack(Math.min(1, sticker)); ctx.save(); ctx.translate(70, -40); ctx.scale(k, k); ctx.rotate(-0.2); ctx.beginPath(); ctx.arc(0, 0, 52, 0, 7); ctx.fillStyle = YEL; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = RED; ctx.stroke(); text(ctx, '半額', 0, 2, { size: 36, color: RED, outline: null }); ctx.restore(); }
  ctx.restore(); }
function counter() { rrect(ctx, 330, 1180, 460, 100, 10, '#cfd8dc', { w: 6 }); text(ctx, 'お惣菜', 560, 1262, { size: 34, color: '#455a64', outline: null }); }
function clock(t, label) { rrect(ctx, 780, 180, 260, 110, 20, '#ffffff', { w: 6 }); text(ctx, label, 910, 240, { size: 60, color: INK, outline: null }); }
const S = [
  (u, t) => { bg(t); counter(); pack(PX, PY, 0, 1.25); clock(t, '19:55');
    guy(ctx, 'misaki', MX - 40, GY + 20, SC, { pose: 'think', face: { eyes: 'sly', mouth: 'smirk' } }, t);
    stamp('半額シール待ち…', W / 2 - 60, 330, u, 0.05, { size: 92, col: PINK }); },
  (u, t) => { bg(t); counter(); pack(PX, PY, 0, 1.25); clock(t, '19:58');
    guy(ctx, 'misaki', MX - 40, GY + 20, SC, { pose: 'think', face: { eyes: 'sly' } }, t);
    guy(ctx, 'takeru', TX + 60, GY, SC, { facing: -1, pose: 'stand', face: { mouth: 'o' } }, t);
    const k = easeBack(prog(u, 0.15, 0.45)); if (k > 0) { ctx.save(); ctx.translate(620, 420); ctx.scale(k, k); bubble(0, 0, 560, 190, 120, 180, 'ずっと\nここで待ってるの？', 58); ctx.restore(); } },
  (u, t) => { bg(t); counter(); const st = prog(u, 0.0, 0.25); pack(PX, PY, st, 1.25); clock(t, '20:00');
    guy(ctx, 'misaki', MX + Math.min(1, u * 2) * 60, GY, SC, { pose: 'point', lean: 0.15, face: { eyes: 'shock', mouth: 'wide' } }, t);
    guy(ctx, 'takeru', TX + 60, GY, SC, { facing: -1, pose: 'stand' }, t);
    stamp('ペタッ', 700, 1000, u, 0.05, { size: 70, col: NAVY, rot: 0.1 }); stamp('今だ！', 330, 360, u, 0.45, { size: 160, col: RED, rot: -0.08 }); },
  (u, t) => { bg(t); counter(); clock(t, '20:00'); const k = easeOut(prog(u, 0.0, 0.3));
    guy(ctx, 'misaki', MX + 60, GY, SC, { pose: 'point', lean: 0.15, face: { eyes: 'shock', mouth: 'o' } }, t);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'hold', face: { eyes: 'closed', mouth: 'smirk' } }, t);
    pack(lerp(PX, TX - 60, k), lerp(PY, 900, k), 1, 0.8); stamp('ラッキー♪', 700, 420, u, 0.6, { size: 110, col: '#e07a2f', rot: 0.06 }); },
  (u, t) => { bg(t, Math.min(0.55, u * 1.5)); const z = 1 + Math.min(1, u * 1.2) * 0.6; ctx.save(); ctx.translate(MX, 760); ctx.scale(z, z); ctx.translate(-MX, -760);
    guy(ctx, 'misaki', MX, GY, SC, { pose: 'shock', face: { eyes: 'shock', mouth: 'o', sweat: true } }, t); ctx.restore();
    text(ctx, '……え。', 760, 420, { size: 140, color: '#fff', outline: NAVY, ow: 18, alpha: prog(u, 0.4, 0.6) }); },
  (u, t) => { bg(t); counter(); clock(t, '20:01');
    guy(ctx, 'misaki', MX, GY - Math.abs(Math.sin(u * 14)) * 14, SC, { pose: 'point', lean: 0.1, face: { eyes: 'shock', mouth: 'wide', sweat: true } }, t);
    guy(ctx, 'takeru', TX, GY, SC, { facing: -1, pose: 'hold', face: { eyes: 'closed', mouth: 'smirk' } }, t); pack(TX - 60, 900, 1, 0.8);
    stamp('30分待ったのに！', W / 2 - 40, 420, u, 0.3, { size: 112, col: RED, rot: -0.06 }); text(ctx, 'あるある？コメントで！', W / 2, 1740, { size: 60, color: NAVY, outline: '#fff', ow: 10, alpha: prog(u, 1.0, 1.2) }); },
];
function caption(t) {
  const i = lineAt(t); const L = TL.lines[i]; const c = L.caps.filter(c => t >= c.s - 0.05).at(-1); if (!c || t > L.end + 0.2) return;
  const who = [0, 2, 4, 5].includes(i) ? 'ミサキ' : 'タケル', col = who === 'ミサキ' ? '#2a9d8f' : '#e07a2f';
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
