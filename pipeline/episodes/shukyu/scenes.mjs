// もしも週休4日が当たり前になったら — 対決型（得する人 vs 損する人）, 32 scenes.
import * as L from './lib2.mjs';
const { W, H, INK, poly, line, circ, ell, rrect, text, clamp, lerp, ease, easeOut, easeBack, prog, guy, POSE, walkPose, CAST, sign, pop, bubble, thought, arrow, title,
  coins, bill, flatBg, dotsBg, sky, clouds, cloud, skyline, ground, room, windowPane, flatRect, clock, desk, tree, lampPost, shade } = L;
function beat(o, f) { return o.line.start + f * (o.line.end - o.line.start) - (o.t - o.u); }
const S = [];
const add = (draw, extra = {}) => S.push({ draw: (ctx, u, o) => { o.u = u; o.b = f => beat(o, f); draw(ctx, u, o); }, ...extra });
const RED = '#e0493b', GOLD = '#ffd23f', ORG = '#f08a3c', BLUE = '#3f6fd1', GREEN = '#3fae5a', PINK = '#f06a9a', PURPLE = '#7a5cc7';
const DAYS = ['月', '火', '水', '木', '金', '土', '日'];

// ---------- props ----------
function stamp(ctx, x, y, label, k, col = RED, size = 54, rot = -0.12) { if (k <= 0) return; if (k < 0.35) L.cue('stamp', 0.0001 + (globalThis.__U - k * 0.3)); const s = lerp(1.8, 1, easeOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const w = label.length * size + 40; rrect(ctx, -w / 2, -size * 0.75, w, size * 1.5, 10, 'rgba(255,255,255,0.9)', { stroke: col, w: 7 }); text(ctx, label, 0, 2, { size, color: col, outline: null }); ctx.restore(); }
function confetti(ctx, u, n = 60, seed = 1) { const cols = [RED, GOLD, GREEN, BLUE, '#c58ad6']; for (let i = 0; i < n; i++) { const r = Math.sin(i * 91.7 + seed) * 43758.5; const fx = r - Math.floor(r); const x = (fx * W + Math.sin(u * 2 + i) * 30) % W; const y = ((i * 53 + u * (120 + (i % 5) * 30)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3 + i); ctx.fillStyle = cols[i % 5]; ctx.fillRect(-8, -4, 16, 8); ctx.restore(); } }
function sparkle(ctx, x, y, s = 1, col = GOLD) { poly(ctx, [[x, y - 30 * s], [x + 8 * s, y - 8 * s], [x + 30 * s, y], [x + 8 * s, y + 8 * s], [x, y + 30 * s], [x - 8 * s, y + 8 * s], [x - 30 * s, y], [x - 8 * s, y - 8 * s]], col, { w: 3 }); }
function heart(ctx, x, y, s = 1, col = '#f06a7a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-40, -8, -22, -40, 0, -20); ctx.bezierCurveTo(22, -40, 40, -8, 0, 18); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
// week calendar: 7 day cards, first `work` days are work
function week(ctx, cx, cy, s, u, work = 3, t0 = 0.2) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  rrect(ctx, -700, -230, 1400, 460, 30, '#ffffff', { w: 8 }); rrect(ctx, -700, -230, 1400, 90, [30, 30, 0, 0], PURPLE, { w: 8 }); text(ctx, '今週の予定', 0, -186, { size: 52, color: '#fff', outline: null });
  DAYS.forEach((d, i) => { const x = -600 + i * 200; const off = i >= work; const k = easeBack(prog(u, t0 + i * 0.12, t0 + i * 0.12 + 0.3)); if (k <= 0) return;
    ctx.save(); ctx.translate(x, 40); ctx.scale(k, k); rrect(ctx, -85, -110, 170, 260, 18, off ? '#ffe3e0' : '#eef3fb', { w: 5 });
    text(ctx, d, 0, -60, { size: 64, color: off ? RED : INK, outline: null }); text(ctx, off ? '休み' : '仕事', 0, 60, { size: 50, color: off ? RED : '#5a6478', outline: null });
    if (off) circ(ctx, 0, 60, 62, null, { stroke: RED, w: 6 }); ctx.restore(); });
  ctx.restore();
}
function scoreboard(ctx, a, b, k = 1, hlA = 0, hlB = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(W / 2, 74); ctx.scale(k, k);
  rrect(ctx, -430, -52, 860, 104, 24, '#2b2a3a', { w: 6 });
  rrect(ctx, -420, -42, 330, 84, 18, ORG, { stroke: null }); text(ctx, '得する人', -255, 2, { size: 46, color: '#fff', outline: null });
  rrect(ctx, 90, -42, 330, 84, 18, BLUE, { stroke: null }); text(ctx, '損する人', 255, 2, { size: 46, color: '#fff', outline: null });
  text(ctx, `${a}`, -40, 2, { size: 72 * (1 + hlA * 0.3), color: GOLD, outline: null }); text(ctx, '-', 0, 0, { size: 60, color: '#fff', outline: null }); text(ctx, `${b}`, 40, 2, { size: 72 * (1 + hlB * 0.3), color: GOLD, outline: null });
  ctx.restore();
}
const hl = (u, t0) => Math.max(0, 1 - Math.abs(u - t0 - 0.2) / 0.3);
function teamTag(ctx, x, y, label, col) { rrect(ctx, x - 210, y - 50, 420, 100, 26, col, { w: 6 }); text(ctx, label, x, y + 2, { size: 54, color: '#fff', outline: null }); }
function bed(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -20, 520, 90, 12, '#b88a5a'); rrect(ctx, -250, -70, 500, 60, 20, '#ffffff'); rrect(ctx, -60, -110, 300, 110, 30, '#8fb8e8'); rrect(ctx, -240, -100, 130, 60, 20, '#ffffff'); rrect(ctx, -270, -150, 30, 220, 8, '#9c6a40'); ctx.restore(); }
function zzz(ctx, x, y, u) { for (let i = 0; i < 3; i++) { const k = (u * 0.6 + i / 3) % 1; text(ctx, 'Z', x + k * 80, y - k * 140, { size: 40 + i * 14, color: '#fff', outline: BLUE, ow: 8, alpha: 1 - k }); } }
function mountain(ctx, horizon) { poly(ctx, [[200, horizon], [620, 260], [1040, horizon]], '#7fae7a'); poly(ctx, [[520, 340], [620, 260], [720, 340], [670, 320], [620, 345], [570, 320]], '#ffffff', { w: 3 }); poly(ctx, [[820, horizon], [1300, 220], [1780, horizon]], '#6c9c78'); poly(ctx, [[1190, 320], [1300, 220], [1410, 320], [1350, 300], [1300, 330], [1250, 300]], '#ffffff', { w: 3 }); }
function suitcase(ctx, x, y, s = 1, col = '#e86b5a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -26, -150, 52, 40, 12, null, { w: 8 }); rrect(ctx, -80, -120, 160, 200, 18, col, { w: 6 }); line(ctx, [-40, -110], [-40, 70], { w: 4 }); line(ctx, [40, -110], [40, 70], { w: 4 }); circ(ctx, -50, 90, 12, '#555'); circ(ctx, 50, 90, 12, '#555'); ctx.restore(); }
function ferris(ctx, x, y, r, u) { for (let i = 0; i < 12; i++) { const a = u * 0.3 + i / 12 * Math.PI * 2; line(ctx, [x, y], [x + Math.cos(a) * r, y + Math.sin(a) * r], { w: 4, color: '#8a8f9c' }); } circ(ctx, x, y, r, null, { w: 8, stroke: '#ff7aa8' }); for (let i = 0; i < 12; i++) { const a = u * 0.3 + i / 12 * Math.PI * 2; rrect(ctx, x + Math.cos(a) * r - 22, y + Math.sin(a) * r - 4, 44, 40, 8, [RED, GOLD, BLUE, GREEN][i % 4], { w: 4 }); } poly(ctx, [[x, y], [x - 120, y + r + 120], [x - 90, y + r + 120]], '#8a8f9c'); poly(ctx, [[x, y], [x + 120, y + r + 120], [x + 90, y + r + 120]], '#8a8f9c'); }
function ryokan(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -200, 520, 200, 6, '#f3e6cf'); poly(ctx, [[-310, -200], [0, -330], [310, -200]], '#4a5568'); for (let i = 0; i < 4; i++) rrect(ctx, -220 + i * 120, -160, 80, 70, 4, '#fff7d6', { w: 4 }); rrect(ctx, -50, -80, 100, 80, 4, '#8a5a3c'); rrect(ctx, -120, -260, 240, 54, 8, RED, { w: 4 }); text(ctx, '旅館', 0, -232, { size: 40, color: '#fff', outline: null }); ctx.restore(); }
function shopFront(ctx, x, y, w, label, col) { rrect(ctx, x, y, w, 360, 6, '#fffaf0'); rrect(ctx, x, y, w, 70, 6, col); text(ctx, label, x + w / 2, y + 36, { size: 44, color: '#fff', outline: null }); rrect(ctx, x + 30, y + 110, w - 60, 160, 6, '#bfe0f2', { w: 4 }); flatRect(ctx, x, y + 300, w, 60, '#d8d0c0'); }
function hospital(ctx, x, y) { rrect(ctx, x, y, 460, 440, 6, '#f4fbfb'); rrect(ctx, x + 180, y + 30, 100, 100, 10, '#ffffff'); poly(ctx, [[x + 215, y + 45], [x + 245, y + 45], [x + 245, y + 65], [x + 265, y + 65], [x + 265, y + 95], [x + 245, y + 95], [x + 245, y + 115], [x + 215, y + 115], [x + 215, y + 95], [x + 195, y + 95], [x + 195, y + 65], [x + 215, y + 65]], RED, { stroke: null }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) rrect(ctx, x + 40 + i * 140, y + 160 + j * 110, 100, 80, 4, '#bfe0f2', { w: 3 }); rrect(ctx, x + 180, y + 360, 100, 80, 4, '#9fd0ef'); }
function wallet(ctx, x, y, s = 1, flat = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s * (1 - flat * 0.6)); rrect(ctx, -110, -70, 220, 140, 20, '#8a5a3c', { w: 6 }); rrect(ctx, 20, -30, 90, 60, 14, '#6b4428', { w: 5 }); circ(ctx, 60, 0, 10, GOLD); ctx.restore(); }
function papers(ctx, x, y, n, u) { for (let i = 0; i < n; i++) { const wob = Math.sin(u * 3 + i) * 4; rrect(ctx, x - 90 + wob, y - i * 22, 180, 20, 3, i % 2 ? '#ffffff' : '#f4f1e8', { w: 3 }); } }
function meetingClock(ctx, x, y, r, mins) { circ(ctx, x, y, r, '#ffffff', { w: 8 }); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 14, -Math.PI / 2, -Math.PI / 2 + mins / 60 * Math.PI * 2); ctx.closePath(); ctx.fillStyle = 'rgba(63,174,90,0.45)'; ctx.fill(); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line(ctx, [x + Math.cos(a) * (r - 20), y + Math.sin(a) * (r - 20)], [x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6)], { w: 4 }); } const a = -Math.PI / 2 + mins / 60 * Math.PI * 2; line(ctx, [x, y], [x + Math.cos(a) * (r - 40), y + Math.sin(a) * (r - 40)], { w: 8 }); circ(ctx, x, y, 10, INK); }
function cityHall(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const dx of [-150, 150]) { rrect(ctx, dx - 90, -560, 180, 560, 6, '#c9d3e3'); for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) rrect(ctx, dx - 70 + j * 50, -530 + i * 55, 36, 34, 3, '#8fb8e8', { w: 2 }); } rrect(ctx, -60, -380, 120, 380, 6, '#b8c3d6'); ctx.restore(); }
function office(ctx, u, { dark = false } = {}) { room(ctx, { wall: dark ? '#c9cede' : '#eaf2fb', side: dark ? '#b9bfd0' : '#dce7f4', floor: '#8f9bb3', floorLine: '#6f7b93', picture: null }); windowPane(ctx, 1240, 230, 280, 220, { t: u }); desk(ctx, 420, 600, 420); rrect(ctx, 520, 520, 130, 80, 6, '#3b3a39'); }

// ============ 1-3 open ============
add((ctx, u, o) => { // 1 cold open: 4 red days + cheering crowd
  dotsBg(ctx, '#ffd9e6', '#ffc2d6', u);
  week(ctx, W / 2, 400, 1.0, u, 3, 0.1);
  stamp(ctx, W / 2, 690, '週休4日が当たり前に!?', prog(u, 1.0, 1.4), RED, 64, -0.04);
  [['takeru', 360], ['misaki', 760], ['man', 1160], ['woman', 1560]].forEach(([w, x], i) => guy(ctx, w, x, 880, 0.45, { pose: 'cheer', facing: i % 2 ? -1 : 1, face: { eyes: 'closed', mouth: 'wide' } }, o.t));
  if (u > 1.3) confetti(ctx, u - 1.3, 50, 3);
  pop(ctx, u, o.b(0.05), 1700, 960, c => { rrect(c, -170, -52, 340, 104, 22, RED, { w: 6 }); text(c, 'もしも', 0, 2, { size: 64, color: '#fff', outline: null }); });
});
add((ctx, u, o) => { // 2 work 3 days, rest 4
  dotsBg(ctx, '#efe7ff', '#ddd0fb', u);
  week(ctx, W / 2, 420, 1.05, u, 3, 0.05);
  const k = easeOut(prog(u, o.b(0.15), o.b(0.4)));
  if (k > 0) { ctx.save(); ctx.globalAlpha = k; rrect(ctx, 270, 720, 610, 110, 20, '#5a6478', { w: 6 }); text(ctx, '働くのは3日だけ', 575, 776, { size: 60, color: '#fff', outline: null }); ctx.restore(); }
  pop(ctx, u, o.b(0.6), 1290, 776, c => { rrect(c, -330, -55, 660, 110, 20, RED, { w: 6 }); text(c, '4日ずっと休み！', 0, 2, { size: 60, color: '#fff', outline: null }); });
});
add((ctx, u, o) => { // 3 versus intro
  flatBg(ctx, '#ffe9d6'); poly(ctx, [[W / 2 + 120, 0], [W, 0], [W, H], [W / 2 - 120, H]], '#dde8ff', { stroke: null }); line(ctx, [W / 2 + 120, 0], [W / 2 - 120, H], { w: 10 });
  guy(ctx, 'misaki', 470, 520, 0.9, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t);
  guy(ctx, 'takeru', 1450, 520, 0.9, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'o', sweat: true } }, o.t);
  pop(ctx, u, o.b(0.15), 470, 900, c => teamTag(c, 0, 0, '得する人', ORG));
  pop(ctx, u, o.b(0.35), 1450, 900, c => teamTag(c, 0, 0, '損する人', BLUE));
  pop(ctx, u, o.b(0.6), W / 2, 470, c => { circ(c, 0, 0, 120, GOLD, { w: 8 }); text(c, 'VS', 0, 4, { size: 110, color: RED, outline: INK, ow: 10 }); });
});
// ============ 4-5 numbers ============
add((ctx, u, o) => { // 4 annual holidays 112
  office(ctx, u); guy(ctx, 'misaki', 1500, 560, 0.75, { facing: -1, pose: 'point', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.1), 700, 300, c => { L.calendar(c, 0, 0, '年間休日', 1.2); });
  pop(ctx, u, o.b(0.55), 700, 560, c => { rrect(c, -260, -80, 520, 160, 26, '#ffffff', { w: 7 }); text(c, '平均 約112日', 0, 4, { size: 76, color: RED, outline: null }); });
  pop(ctx, u, o.b(0.6), 700, 700, c => text(c, '厚生労働省 就労条件総合調査（2025年）', 0, 0, { size: 30, color: INK, outline: '#fff', ow: 8 }));
});
add((ctx, u, o) => { // 5 bar comparison
  dotsBg(ctx, '#e6f5ec', '#cdebd8', u);
  title(ctx, '1年の休み', W / 2, 120, { size: 76 });
  const bar = (y, days, col, lbl, t0) => { const k = easeOut(prog(u, t0, t0 + 1.0)); rrect(ctx, 360, y - 50, 1300, 100, 20, '#ffffff', { w: 6 }); rrect(ctx, 366, y - 44, Math.max(1, 1288 * days / 365 * k), 88, 16, col, { stroke: null }); text(ctx, lbl, 200, y, { size: 50, color: INK, outline: '#fff', ow: 8 }); text(ctx, `${Math.round(days * k)}日`, 366 + 1288 * days / 365 * k - 90, y, { size: 54, color: '#fff', outline: INK, ow: 8 }); };
  bar(380, 112, '#8a95a8', 'いま', 0.2); bar(600, 208, RED, '週休4日', o.b(0.15));
  line(ctx, [366 + 644, 300], [366 + 644, 690], { w: 6, color: '#5a6478' }); text(ctx, '半分', 1010, 270, { size: 40, color: '#5a6478', outline: '#fff', ow: 8 });
  pop(ctx, u, o.b(0.65), W / 2, 850, c => { rrect(c, -480, -70, 960, 140, 30, GOLD, { w: 7 }); text(c, '1年の半分以上が休み！', 0, 4, { size: 72, color: INK, outline: null }); });
});
// ============ 6-10 real experiments ============
add((ctx, u, o) => { // 6
  dotsBg(ctx, '#e4f2ff', '#cfe6fb', u);
  guy(ctx, 'takeru', 960, 560, 0.85, { pose: 'think', face: { eyes: 'sly', mouth: 'smirk' } }, o.t);
  pop(ctx, u, o.b(0.2), 960, 160, c => title(c, '実は、もう試した会社がある', 0, 0, { size: 80 }));
  pop(ctx, u, o.b(0.5), 1400, 400, c => { text(c, '？', 0, 0, { size: 160, color: BLUE, outline: INK, ow: 10 }); });
});
add((ctx, u, o) => { // 7 Microsoft Japan 2019
  office(ctx, u); badgeL(ctx, u, '2019年 夏');
  pop(ctx, u, o.b(0.2), 1100, 260, c => { rrect(c, -320, -70, 640, 140, 20, '#ffffff', { w: 6 }); text(c, '日本マイクロソフト', 0, 2, { size: 58, color: INK, outline: null }); });
  week(ctx, 1100, 650, 0.55, u, 4, o.b(0.45));
  guy(ctx, 'man', 290, 600, 0.75, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t);
});
function badgeL(ctx, u, label, col = PURPLE) { const bw = label.length * 48 + 60; pop(ctx, u, 0.05, 40 + bw / 2, 80, c => { rrect(c, -bw / 2, -46, bw, 92, 20, col, { w: 6 }); text(c, label, 0, 2, { size: 48, color: '#fff', outline: null }); }); }
add((ctx, u, o) => { // 8 sales +40%
  dotsBg(ctx, '#fff4d6', '#ffe7a8', u);
  const k = easeOut(prog(u, 0.3, o.b(0.7)));
  rrect(ctx, 520, 820, 880, 10, 4, INK); rrect(ctx, 640, 820 - 300, 220, 300, 10, '#9aa5b8', { w: 6 }); rrect(ctx, 1060, 820 - 300 * (1 + 0.4 * k), 220, 300 * (1 + 0.4 * k), 10, GREEN, { w: 6 });
  text(ctx, '前の年', 750, 880, { size: 46, color: INK, outline: null }); text(ctx, '週休3日の月', 1170, 880, { size: 46, color: INK, outline: null });
  title(ctx, '社員1人あたりの売上', W / 2, 140, { size: 72 });
  pop(ctx, u, o.b(0.7), 1520, 360, c => { stamp(c, 0, 0, '約4割アップ', 1, RED, 60, -0.1); });
  arrow(ctx, [900, 560], [1040, 430 - 60 * k], { color: RED });
});
add((ctx, u, o) => { // 9 paper -60%, power -20%
  dotsBg(ctx, '#eef7e9', '#d9eecf', u);
  const pk = easeOut(prog(u, 0.2, o.b(0.4))), ek = easeOut(prog(u, o.b(0.5), o.b(0.85)));
  papers(ctx, 560, 760, Math.round(lerp(22, 9, pk)), u); text(ctx, '印刷する紙', 560, 860, { size: 52, color: INK, outline: '#fff', ow: 8 });
  pop(ctx, u, o.b(0.35), 560, 220, c => stamp(c, 0, 0, '約6割へった', 1, GREEN, 54, -0.08));
  ctx.save(); ctx.translate(1360, 560); circ(ctx, 0, -60, 130, lerp(1, 0.55, ek) > 0.8 ? '#fff3a8' : '#fff9d8', { w: 7 }); rrect(ctx, -50, 70, 100, 80, 10, '#9aa5b8', { w: 6 }); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; line(ctx, [Math.cos(a) * 160, -60 + Math.sin(a) * 160], [Math.cos(a) * (160 + 50 * (1 - ek * 0.7)), -60 + Math.sin(a) * (160 + 50 * (1 - ek * 0.7))], { w: 8, color: GOLD }); } ctx.restore();
  text(ctx, '電気の使用量', 1360, 860, { size: 52, color: INK, outline: '#fff', ow: 8 });
  pop(ctx, u, o.b(0.8), 1360, 220, c => stamp(c, 0, 0, '約2割へった', 1, GREEN, 54, 0.06));
});
add((ctx, u, o) => { // 10 UK 61 → 56
  sky(ctx, u, '#a9c8e8', '#e6f0fa', 760); clouds(ctx, u, [120, 220, 90]);
  // Big Ben-like generic clock tower
  rrect(ctx, 1540, 200, 140, 560, 4, '#d8c79a'); poly(ctx, [[1520, 200], [1610, 80], [1700, 200]], '#6b7a8c'); circ(ctx, 1610, 300, 50, '#ffffff', { w: 5 }); ground(ctx, 760, '#cfd8c8', '#b5c2ad');
  badgeL(ctx, u, 'イギリス 2022年', BLUE);
  for (let i = 0; i < 61; i++) { const col = i % 10, row = Math.floor(i / 10); const x = 260 + col * 100, y = 300 + row * 90; const k = easeBack(prog(u, 0.2 + i * 0.012, 0.5 + i * 0.012)); if (k <= 0) continue; const keep = i < 56; const on = u > o.b(0.55);
    ctx.save(); ctx.translate(x, y); ctx.scale(k * 0.8, k * 0.8); rrect(ctx, -36, -30, 72, 60, 6, on ? (keep ? GREEN : '#c0c4cc') : '#ffffff', { w: 4 }); poly(ctx, [[-36, -30], [0, -52], [36, -30]], on ? (keep ? '#2e8b47' : '#9aa0aa') : '#e6e6e6', { w: 4 }); ctx.restore(); }
  pop(ctx, u, o.b(0.15), 700, 900, c => { rrect(c, -330, -55, 660, 110, 20, '#ffffff', { w: 6 }); text(c, '61社が週4日勤務を試した', 0, 2, { size: 46, color: INK, outline: null }); });
  pop(ctx, u, o.b(0.65), 1280, 900, c => stamp(c, 0, 0, '56社が続ける！', 1, GREEN, 54, -0.05));
});
// ============ 11-15 winners ============
add((ctx, u, o) => { // 11
  flatBg(ctx, '#ffe9d6', '#ffd2ad'); scoreboard(ctx, 0, 0, easeBack(prog(u, 0.1, 0.5)));
  guy(ctx, 'misaki', 960, 600, 0.85, { pose: 'think', face: { mouth: 'line' } }, o.t);
  pop(ctx, u, o.b(0.3), 960, 230, c => title(c, '得をするのは誰？', 0, 0, { size: 90, color: ORG }));
});
add((ctx, u, o) => { // 12 Misaki weekday trip
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 640); clouds(ctx, u); mountain(ctx, 640); ground(ctx, 640, '#cfe6b5', '#b5d39a');
  scoreboard(ctx, u > o.b(0.8) ? 1 : 0, 0, 1, hl(u, o.b(0.8)));
  guy(ctx, { ...CAST.misaki, top: '#ffffff', bottom: '#5fb8a6' }, 760, 640, 0.8, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' }, propFront: (c, h) => {} }, o.t); suitcase(ctx, 980, 830, 0.9);
  pop(ctx, u, o.b(0.2), 1450, 300, c => sign(c, 0, 0, 380, 100, '平日の観光地', { size: 46, fill: '#ffffff' }));
  pop(ctx, u, o.b(0.55), 1450, 430, c => stamp(c, 0, 0, 'すいてる！', 1, GREEN, 52, 0.05));
});
add((ctx, u, o) => { // 13 parents & kids
  sky(ctx, u, '#9ed8f6', '#effaff', 700); clouds(ctx, u); ground(ctx, 700, '#a6d68c', '#8cc172'); tree(ctx, 260, 712, 1.2); tree(ctx, 1680, 712, 1.1);
  scoreboard(ctx, u > o.b(0.75) ? 2 : 1, 0, 1, hl(u, o.b(0.75)));
  guy(ctx, 'man', 700, 600, 0.8, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t);
  guy(ctx, 'woman', 1240, 600, 0.8, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t);
  guy(ctx, { ...CAST.takeru, top: GOLD, bottom: '#3d5a8a' }, 970, 720, 0.45, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t);
  for (let i = 0; i < 3; i++) heart(ctx, 860 + i * 110, 260 - Math.sin(u * 2 + i) * 20, 0.9);
});
add((ctx, u, o) => { // 14 ryokan & amusement park
  sky(ctx, u, '#ffcf9e', '#fff1dc', 760); ground(ctx, 760, '#e8dcc6', '#d3c3a6');
  scoreboard(ctx, u > o.b(0.8) ? 3 : 2, 0, 1, hl(u, o.b(0.8)));
  ferris(ctx, 1400, 420, 220, u); ryokan(ctx, 520, 760, 1.0);
  for (let i = 0; i < 9; i++) guy(ctx, ['man', 'woman', 'misaki', 'takeru', 'elder'][i % 5], 200 + i * 190, 900, 0.32, { pose: walkPose(u * 6 + i), facing: i % 2 ? -1 : 1, face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.45), 960, 220, c => stamp(c, 0, 0, '毎日 大にぎわい', 1, RED, 56, -0.05));
});
add((ctx, u, o) => { // 15 3 point lead
  flatBg(ctx, '#ffe9d6', '#ffd2ad'); confetti(ctx, u, 40, 7);
  scoreboard(ctx, 3, 0, 1.4 - 0.4 * easeOut(prog(u, 0, 0.6)), hl(u, 0.1));
  guy(ctx, 'misaki', 960, 620, 0.9, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t);
  pop(ctx, u, o.b(0.4), 960, 300, c => title(c, '得する人チーム 3点リード！', 0, 0, { size: 80, color: ORG }));
});
// ============ 16-21 losers ============
add((ctx, u, o) => { // 16
  flatBg(ctx, '#dde8ff', '#c3d4fb'); scoreboard(ctx, 3, 0);
  guy(ctx, 'takeru', 960, 600, 0.85, { pose: 'slump', face: { eyes: 'sly', mouth: 'line', brows: -0.6 } }, o.t);
  pop(ctx, u, o.b(0.3), 960, 230, c => title(c, 'でも、損する人もいる', 0, 0, { size: 86, color: BLUE }));
});
add((ctx, u, o) => { // 17 shop & hospital workers
  sky(ctx, u, '#b9d4ee', '#e9f2fb', 760); ground(ctx, 760, '#dcd6cc', '#c4bcae');
  shopFront(ctx, 180, 400, 520, 'スーパー', GREEN); hospital(ctx, 1260, 320);
  scoreboard(ctx, 3, u > o.b(0.5) ? 1 : 0, 1, 0, hl(u, o.b(0.5)));
  guy(ctx, 'clerk', 440, 640, 0.6, { pose: 'shock', face: { eyes: 'shock', mouth: 'o', sweat: true } }, o.t);
  guy(ctx, 'nurse', 1490, 640, 0.6, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'o', sweat: true } }, o.t);
  pop(ctx, u, o.b(0.6), 960, 220, c => sign(c, 0, 0, 520, 100, '休みの日も営業中', { size: 50, fill: GOLD }));
});
add((ctx, u, o) => { // 18 understaffed, busier
  room(ctx, { wall: '#fffaf0', side: '#f3ecdd', floor: '#d9d2c4', floorLine: '#bdb4a3' }); flatRect(ctx, 0, 720, W, 360, '#e6dfd0'); rrect(ctx, 760, 560, 400, 160, 8, '#b88a5a');
  scoreboard(ctx, 3, 1);
  guy(ctx, 'clerk', 960, 470, 0.6, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t); rrect(ctx, 760, 560, 400, 160, 8, '#b88a5a');
  for (let i = 0; i < 8; i++) guy(ctx, ['man', 'woman', 'elder', 'misaki'][i % 4], 300 + (i % 4) * 140 + (i > 3 ? 900 : 0), 820 + (i % 2) * 40, 0.42, { facing: i > 3 ? -1 : 1, pose: 'point', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.5), 960, 220, c => stamp(c, 0, 0, '人が足りない！', 1, BLUE, 60, -0.06));
});
add((ctx, u, o) => { // 19 hourly part-timer Takeru
  dotsBg(ctx, '#e4ecff', '#cfdaf8', u); scoreboard(ctx, 3, u > o.b(0.8) ? 2 : 1, 1, 0, hl(u, o.b(0.8)));
  guy(ctx, { ...CAST.takeru, top: '#4cae5a', hair: L.CAST.clerk.hair }, 640, 560, 0.85, { pose: 'slump', face: { eyes: 'sly', mouth: 'line', sweat: true } }, o.t);
  const k = easeOut(prog(u, o.b(0.55), o.b(0.9))); wallet(ctx, 1300, 470, 1.4, k);
  pop(ctx, u, o.b(0.2), 1300, 260, c => sign(c, 0, 0, 340, 90, '時給で働く', { size: 46, fill: '#ffffff' }));
  pop(ctx, u, o.b(0.6), 1300, 680, c => stamp(c, 0, 0, '給料ダウン', 1, BLUE, 56, 0.05));
});
add((ctx, u, o) => { // 20 overloaded 3 days
  office(ctx, u, { dark: true }); scoreboard(ctx, 3, u > o.b(0.8) ? 3 : 2, 1, 0, hl(u, o.b(0.8)));
  papers(ctx, 560, 590, Math.min(17, 4 + Math.floor(u * 8)), u); papers(ctx, 760, 590, Math.min(15, 2 + Math.floor(u * 7)), u);
  guy(ctx, 'misaki', 1450, 560, 0.75, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  pop(ctx, u, o.b(0.6), 900, 880, c => stamp(c, 0, 0, '1日の仕事ぎゅうぎゅう', 1, BLUE, 48, -0.04));
});
add((ctx, u, o) => { // 21 3-3 draw
  flatBg(ctx, '#ffe9d6'); poly(ctx, [[W / 2, 0], [W, 0], [W, H], [W / 2, H]], '#dde8ff', { stroke: null });
  scoreboard(ctx, 3, 3, 1.4 - 0.4 * easeOut(prog(u, 0, 0.6)));
  guy(ctx, 'misaki', 600, 600, 0.8, { pose: 'shock', face: { eyes: 'shock', mouth: 'o' } }, o.t); guy(ctx, 'takeru', 1320, 600, 0.8, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'o' } }, o.t);
  pop(ctx, u, o.b(0.45), W / 2, 320, c => { rrect(c, -260, -80, 520, 160, 30, '#ffffff', { w: 8 }); text(c, '引き分け', 0, 4, { size: 96, color: PURPLE, outline: null }); });
});
// ============ 22-26 solution ============
add((ctx, u, o) => { // 22
  dotsBg(ctx, '#eaf7ee', '#d2eedb', u);
  guy(ctx, 'misaki', 760, 600, 0.8, { pose: 'think', face: { mouth: 'line' } }, o.t); guy(ctx, 'takeru', 1160, 600, 0.8, { facing: -1, pose: 'think', face: { mouth: 'line' } }, o.t);
  pop(ctx, u, o.b(0.2), 960, 200, c => title(c, 'みんなが得するには？', 0, 0, { size: 90, color: GREEN }));
});
add((ctx, u, o) => { // 23 cut waste
  dotsBg(ctx, '#fff4d6', '#ffe7a8', u);
  pop(ctx, u, 0.1, 620, 520, c => { rrect(c, -300, -170, 600, 340, 30, '#ffffff', { w: 7 }); text(c, '休みの数', 0, -40, { size: 70, color: '#8a95a8', outline: null }); text(c, '△', 0, 70, { size: 90, color: '#8a95a8', outline: null }); });
  pop(ctx, u, o.b(0.45), 1300, 520, c => { rrect(c, -300, -170, 600, 340, 30, GOLD, { w: 7 }); text(c, 'ムダをへらす', 0, -40, { size: 70, color: INK, outline: null }); circ(c, 0, 70, 50, null, { stroke: RED, w: 14 }); });
  title(ctx, 'ポイントは…', W / 2, 160, { size: 80 });
});
add((ctx, u, o) => { // 24 meeting 30 min
  office(ctx, u); badgeL(ctx, u, 'マイクロソフトの実験');
  meetingClock(ctx, 1280, 420, 190, lerp(60, 30, easeOut(prog(u, 0.4, o.b(0.6)))));
  pop(ctx, u, o.b(0.55), 1280, 720, c => stamp(c, 0, 0, '会議は30分まで', 1, GREEN, 56, -0.05));
  guy(ctx, 'man', 300, 560, 0.75, { pose: 'point', face: { mouth: 'open' } }, o.t);
});
add((ctx, u, o) => { // 25 pay stays
  dotsBg(ctx, '#e6f5ec', '#cdebd8', u);
  L.envelope(ctx, 760, 520, 2.2, '給料'); text(ctx, '=', 960, 520, { size: 120, color: INK, outline: '#fff', ow: 10 }); L.envelope(ctx, 1160, 520, 2.2, '給料');
  text(ctx, '休み 2日', 760, 760, { size: 52, color: INK, outline: '#fff', ow: 8 }); text(ctx, '休み 4日', 1160, 760, { size: 52, color: RED, outline: '#fff', ow: 8 });
  pop(ctx, u, o.b(0.5), 960, 220, c => title(c, '給料がへらない仕組み', 0, 0, { size: 80, color: GREEN }));
});
add((ctx, u, o) => { // 26 shifts, more staff
  sky(ctx, u, '#b9d4ee', '#e9f2fb', 760); ground(ctx, 760, '#dcd6cc', '#c4bcae'); shopFront(ctx, 660, 380, 600, 'スーパー', GREEN);
  const n = 2 + Math.min(4, Math.floor(prog(u, o.b(0.4), o.b(0.9)) * 5));
  for (let i = 0; i < n; i++) guy(ctx, i % 2 ? 'nurse' : 'clerk', 260 + i * 280 + (i >= 2 ? 360 : 0) - (i >= 2 ? 360 : 0), 690, 0.5, { pose: i < 2 ? 'stand' : 'wave', facing: i % 2 ? -1 : 1, face: { eyes: 'closed', mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.2), 960, 180, c => sign(c, 0, 0, 560, 100, '交代で休めるように', { size: 52, fill: GOLD }));
});
// ============ 27-28 Tokyo ============
add((ctx, u, o) => { // 27 Tokyo 2025
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 800); clouds(ctx, u); skyline(ctx, 800, { scale: 0.7, shops: false }); cityHall(ctx, 960, 800, 1.0); ground(ctx, 800, '#e2dccf', '#cbc2b0');
  badgeL(ctx, u, '2025年から', RED);
  pop(ctx, u, o.b(0.15), 1520, 300, c => sign(c, 0, 0, 320, 100, '東京都', { size: 60, fill: '#ffffff' }));
  pop(ctx, u, o.b(0.55), 960, 960 - 60, c => { rrect(c, -460, -60, 920, 120, 24, GOLD, { w: 7 }); text(c, '職員が週休3日を選べる', 0, 4, { size: 62, color: INK, outline: null }); });
});
add((ctx, u, o) => { // 28 dream vs reality
  dotsBg(ctx, '#efe7ff', '#ddd0fb', u);
  thought(ctx, 560, 380, 560, 340, 700, 720, '週休4日\nは まだ夢', 64); guy(ctx, 'misaki', 760, 760, 0.6, { pose: 'think', face: { eyes: 'closed', mouth: 'smirk' } }, o.t);
  pop(ctx, u, o.b(0.4), 1360, 460, c => { rrect(c, -300, -160, 600, 320, 30, '#ffffff', { w: 8 }); text(c, '週休3日', 0, -50, { size: 90, color: RED, outline: null }); text(c, 'は もう現実', 0, 70, { size: 64, color: INK, outline: null }); });
});
// ============ 29-32 viewer ============
add((ctx, u, o) => { // 29
  dotsBg(ctx, '#ffd9e6', '#ffc2d6', u);
  week(ctx, W / 2, 330, 0.8, u, 3, 0.05);
  guy(ctx, 'takeru', 960, 760, 0.55, { pose: 'think', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.4), 960, 620, c => title(c, '4日の休み、何をする？', 0, 0, { size: 80 }));
});
add((ctx, u, o) => { // 30 options
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  const opts = [['旅行', c => suitcase(c, 0, 20, 0.7)], ['趣味', c => { circ(c, 0, 0, 60, GOLD); text(c, '♪', 0, 4, { size: 80, color: INK, outline: null }); }], ['勉強', c => { rrect(c, -60, -70, 120, 140, 10, '#7fa6d8', { w: 6 }); line(c, [0, -70], [0, 70], { w: 5 }); }], ['ひたすら寝る', c => { bed(c, 0, 30, 0.35); zzz(c, 40, -30, u); }]];
  opts.forEach(([l, d], i) => pop(ctx, u, o.b(0.05 + i * 0.22), 330 + i * 420, 500, c => { circ(c, 0, -40, 150, '#ffffff', { w: 7 }); d(c); text(c, l, 0, 180, { size: 54, color: INK, outline: '#fff', ow: 8 }); }));
});
add((ctx, u, o) => { // 31 which team are you
  flatBg(ctx, '#ffe9d6'); poly(ctx, [[W / 2 + 120, 0], [W, 0], [W, H], [W / 2 - 120, H]], '#dde8ff', { stroke: null }); line(ctx, [W / 2 + 120, 0], [W / 2 - 120, H], { w: 10 });
  teamTag(ctx, 470, 500, '得する人', ORG); teamTag(ctx, 1450, 500, '損する人', BLUE);
  pop(ctx, u, o.b(0.3), W / 2, 760, c => { circ(c, 0, 0, 130, GOLD, { w: 8 }); text(c, 'あなたは？', 0, 4, { size: 54, color: INK, outline: null }); });
});
add((ctx, u, o) => { // 32 comment
  dotsBg(ctx, '#e4f2ff', '#cfe6fb', u);
  guy(ctx, 'takeru', 760, 660, 0.75, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t); guy(ctx, 'misaki', 1160, 660, 0.75, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t);
  pop(ctx, u, 0.1, W / 2, 250, c => { rrect(c, -480, -110, 960, 220, 40, '#ffffff', { w: 7 }); text(c, 'コメントで教えてね！', 0, 2, { size: 80, color: INK, outline: null }); });
}, { zoom: false });

export const scenes = S;
