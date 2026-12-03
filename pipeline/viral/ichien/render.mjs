// バズショート「1円玉の雑学3選」 縦1080x1920。 usage: node render.mjs line 1 2 .. | frames | cues
import fs from 'node:fs';
import { createCanvas, W, H, INK, clamp, lerp, ease, easeOut, easeBack, prog, circ, ell, rrect, line, poly, text, person, hairMessy } from '../../moshimo/flat.mjs';
const TL = JSON.parse(fs.readFileSync(new URL('./audio/timeline.json', import.meta.url)));
const LS = TL.lines.map((l, i) => i === 0 ? 0 : l.start - 0.12);
const FPS = 30, canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
const BG = '#16213e', BG2 = '#1f2d55', GOLD = '#ffd23f', RED = '#ff4d4d', MINT = '#4fd1c5';
const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

function bg(u) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, 820); ctx.rotate(u * 0.15);
  for (let k = 0; k < 16; k++) { ctx.rotate(Math.PI / 8); ctx.fillStyle = k % 2 ? BG2 : BG; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-200, -1500); ctx.lineTo(200, -1500); ctx.fill(); }
  ctx.restore();
}
function coin(x, y, r, { spin = 1, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(Math.max(0.06, Math.abs(spin)), 1);
  circ(ctx, 0, 0, r, '#d8dde3', { w: 6 }); circ(ctx, 0, 0, r * 0.86, null, { stroke: '#aeb5bd', w: 4 });
  { text(ctx, "1", 0, -r * 0.08, { size: r * 0.95, color: '#9aa3ad', outline: null }); text(ctx, '円', 0, r * 0.55, { size: r * 0.28, color: '#9aa3ad', outline: null }); }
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

const S = [
  // 1 hook: spinning coin + question + choices
  (u) => { title('1円玉を1枚作るのに', 300, 84); stamp('何円かかる？', W / 2, 430, u, 0.05, { size: 118, col: GOLD, rot: 0 });
    coin(W / 2, 800, 210, { spin: Math.cos(u * 5) });
    choice('A', '0.5円', 210, 1150, u, 0.9); choice('B', '1円', 540, 1150, u, 1.2); choice('C', '3円', 870, 1150, u, 1.5); },
  // 2 answer 3円 → 赤字
  (u) => { title('答えは…', 300, 84); choice('A', '0.5円', 210, 1150, 9, 0); choice('B', '1円', 540, 1150, 9, 0); choice('C', '3円', 870, 1150, 9, 0, true);
    coin(330, 690, 170); text(ctx, '→', 560, 690, { size: 120, color: '#fff', ow: 14 });
    stamp('約3円', 790, 690, u, 0.25, { size: 150 });
    stamp('赤字！', W / 2, 950, u, 1.6, { size: 130, col: RED, rot: 0.08 }); },
  // 3 1g on a scale
  (u) => { title('雑学② ちょうど', 300, 84); const k = easeOut(prog(u, 0.1, 0.6));
    scale_(W / 2, 900, k > 0.95 ? '1.00g' : (k * 1).toFixed(2) + 'g'); coin(W / 2, lerp(500, 760, k), 120, { spin: 0.35 + 0.65 * k });
    stamp('1グラム', W / 2, 1160, u, 0.9, { size: 120, col: GOLD, rot: 0 }); },
  // 4 2cm ruler
  (u) => { title('直径は', 300, 84); ruler(140, 900, 800); const cx = 180 + 32 * 0 + 40; const k = easeOut(prog(u, 0.1, 0.5));
    const px = (800 - 80) / 2; const x0 = 180, r = px / 2; coin(lerp(-200, x0 + r, k), 900 - r - 10, r);
    line(ctx, [x0, 480], [x0 + px, 480], { color: GOLD, w: 8 }); line(ctx, [x0, 455], [x0, 505], { color: GOLD, w: 8 }); line(ctx, [x0 + px, 455], [x0 + px, 505], { color: GOLD, w: 8 }); text(ctx, '2cm', x0 + r, 420, { size: 70, color: GOLD, ow: 12, alpha: k });
    stamp('ぴったり！', W / 2, 1160, u, 0.8, { size: 120, col: MINT, rot: -0.05 }); },
  // 5 hero uses coin as ruler/scale
  (u) => { title('はかり・定規の代わりに', 300, 80);
    const P = person(ctx, { x: 330, y: 980, scale: 1.25, ...HERO, armF: [2.2, 2.6], armB: [0.2, 0.1], legF: [0.05, 0], legB: [-0.05, 0], face: { eyes: 'sly', mouth: 'smirk' } });
    coin(P.hands.front[0] + 10, P.hands.front[1] - 70 + Math.sin(u * 4) * 8, 80, { spin: 1 });
    rrect(ctx, 650, 820, 300, 200, 20, '#fff', { w: 5 });
    text(ctx, '1枚=1g', 800, 880, { size: 54, color: INK, outline: null }); text(ctx, '1枚=2cm', 800, 960, { size: 54, color: INK, outline: null });
    stamp('便利！', 800, 1170, u, 0.9, { size: 110, col: GOLD, rot: 0.06 }); },
  // 6 floats on water
  (u) => { title('雑学③ 水にそっと置くと', 300, 80);
    rrect(ctx, 240, 560, 600, 560, 40, 'rgba(160,210,255,0.25)', { w: 7, stroke: '#cfe6ff' });
    ctx.fillStyle = 'rgba(80,160,255,0.55)'; ctx.fillRect(244, 760, 592, 356);
    line(ctx, [244, 760], [836, 760], { color: '#e8f4ff', w: 6 });
    const k = easeOut(prog(u, 0.2, 1.0)); const y = lerp(450, 745, k);
    ctx.save(); ctx.translate(W / 2, y); ctx.scale(1, 0.28); coin(0, 0, 130); ctx.restore();
    if (k > 0.98) for (let j = 1; j <= 3; j++) { const rr = ((u - 1) * 120 + j * 60) % 260; ell(ctx, W / 2, 762, rr + 120, (rr + 120) * 0.18, null, 0, { stroke: `rgba(255,255,255,${1 - rr / 260})`, w: 4 }); }
    stamp('浮かぶ！', W / 2, 1210, u, 1.3, { size: 130, col: MINT, rot: -0.06 }); },
  // 7 recap + comment CTA
  (u) => { title('いくつ知ってた？', 300, 96, GOLD);
    const it = ['① 作るのに約3円', '② ちょうど1g・2cm', '③ 水に浮かぶ'];
    it.forEach((s, j) => { const k = easeBack(prog(u, 0.15 + j * 0.25, 0.45 + j * 0.25)); if (k <= 0) return; ctx.save(); ctx.translate(W / 2, 560 + j * 190); ctx.scale(k, k); rrect(ctx, -400, -70, 800, 140, 30, '#fff', { w: 6 }); text(ctx, s, 0, 0, { size: 66, color: INK, outline: null }); ctx.restore(); });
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
