// Canvasで描くキャラクター素材集（太い黒線・平らな色のアニメ風）
// 使い方: <script src="chars.js"></script> のあと、drawNoah(ctx, {...}) / drawElephant(ctx, {...})
const OL = '#1d1a18';
const LW = 6;
const ease = v => v < 0 ? 0 : v > 1 ? 1 : v * v * (3 - 2 * v);

// 「線を下に太く描いてから塗る」ことで、複数の形がひとつながりの輪郭になる
function silhouette(x, parts, lw = LW) {
  x.save(); x.lineJoin = 'round'; x.lineCap = 'round';
  for (const p of parts) { x.beginPath(); p.path(x); x.lineWidth = lw * 2; x.strokeStyle = OL; x.stroke(); if (p.closed !== false) { x.fillStyle = OL; x.fill(); } }
  for (const p of parts) { x.beginPath(); p.path(x); if (p.fill) { x.fillStyle = p.fill; x.fill(); } if (p.thick) { x.lineWidth = p.thick; x.strokeStyle = p.fill; x.stroke(); } }
  x.restore();
}
function strokePath(x, path, w = LW * 0.7, col = OL) { x.save(); x.beginPath(); path(x); x.lineWidth = w; x.strokeStyle = col; x.lineCap = 'round'; x.lineJoin = 'round'; x.stroke(); x.restore(); }
function fillPath(x, path, col) { x.save(); x.beginPath(); path(x); x.fillStyle = col; x.fill(); x.restore(); }
function shadow(x, cx, cy, rx) { fillPath(x, c => c.ellipse(cx, cy, rx, rx * 0.18, 0, 0, 7), 'rgba(0,0,0,0.15)'); }
function eye(x, cx, cy, s = 1, open = 1) {
  if (open < 0.25) { strokePath(x, c => { c.moveTo(cx - 9 * s, cy); c.quadraticCurveTo(cx, cy + 6 * s, cx + 9 * s, cy); }, 4 * s); return; }
  fillPath(x, c => c.ellipse(cx, cy, 8 * s, 11 * s * open, 0, 0, 7), OL);
  fillPath(x, c => c.ellipse(cx + 2.5 * s, cy - 4 * s * open, 3 * s, 3.5 * s * open, 0, 0, 7), '#fff');
}
function happyEye(x, cx, cy, s = 1) { strokePath(x, c => { c.moveTo(cx - 10 * s, cy + 3 * s); c.quadraticCurveTo(cx, cy - 9 * s, cx + 10 * s, cy + 3 * s); }, 5 * s); }

/* ノア（右向き・横顔）
   opt: {x, y(足元), s(大きさ), expr:'normal'|'surprised'|'happy'|'worried', blink:0-1,
         head: 首の角度(rad), arm: 前の腕の角度(rad), tool:'hammer'|null, bob: 上下 */
function drawNoah(x, o) {
  const s = o.s || 1, expr = o.expr || 'normal';
  x.save(); x.translate(o.x, o.y); x.scale(s, s);
  shadow(x, 0, 0, 80);
  const b = -(o.bob || 0);
  // 奥の腕
  silhouette(x, [{ path: c => { c.moveTo(-20, -175 + b); c.quadraticCurveTo(-55, -130 + b, -40, -95 + b); }, fill: '#7f5330', thick: 26, closed: false }]);
  fillPath(x, c => c.arc(-40, -90 + b, 13, 0, 7), '#f2c9a5'); strokePath(x, c => c.arc(-40, -90 + b, 13, 0, 7), LW * 0.8);
  // 足（サンダル）
  silhouette(x, [
    { path: c => c.ellipse(-22, -6, 26, 11, 0, 0, 7), fill: '#6b4424' },
    { path: c => c.ellipse(30, -6, 28, 11, 0, 0, 7), fill: '#6b4424' }]);
  // 服（ローブ）
  const robe = c => { c.moveTo(-58, -20); c.bezierCurveTo(-70, -90 + b, -55, -190 + b, -10, -205 + b); c.lineTo(18, -205 + b); c.bezierCurveTo(60, -190 + b, 72, -90 + b, 66, -20); c.quadraticCurveTo(4, -2, -58, -20); c.closePath(); };
  silhouette(x, [{ path: robe, fill: '#a8713f' }]);
  x.save(); x.beginPath(); robe(x); x.clip();
  fillPath(x, c => { c.moveTo(-70, 0); c.bezierCurveTo(-60, -100 + b, -40, -170 + b, -20, -210 + b); c.lineTo(-90, -210); c.lineTo(-90, 0); }, '#8a5a30');
  x.restore();
  strokePath(x, c => { c.moveTo(-15, -150 + b); c.quadraticCurveTo(-20, -80 + b, -28, -22); }, 4, '#6e4523');
  strokePath(x, c => { c.moveTo(25, -120 + b); c.quadraticCurveTo(28, -70 + b, 30, -14); }, 4, '#6e4523');
  // 帯
  silhouette(x, [{ path: c => { c.moveTo(-62, -108 + b); c.quadraticCurveTo(4, -96 + b, 70, -108 + b); }, fill: '#e6c477', thick: 12, closed: false }], 4);
  silhouette(x, [{ path: c => { c.moveTo(48, -102 + b); c.quadraticCurveTo(58, -75 + b, 50, -60 + b); }, fill: '#e6c477', thick: 8, closed: false }], 3.5);
  // 頭
  x.save(); x.translate(4, -215 + b); x.rotate(o.head || 0);
  silhouette(x, [
    { path: c => c.arc(0, -62, 64, 0, 7), fill: '#ffe2c6' },
    { path: c => c.arc(60, -58, 13, 0, 7), fill: '#ffe2c6' }]);
  // 後ろ髪とこめかみの毛
  silhouette(x, [{ path: c => { c.moveTo(-58, -40); c.bezierCurveTo(-80, -70, -66, -112, -36, -118); c.quadraticCurveTo(-52, -95, -40, -80); c.quadraticCurveTo(-58, -78, -42, -52); c.quadraticCurveTo(-55, -50, -58, -40); }, fill: '#fbfbf7' }], 4);
  fillPath(x, c => c.arc(-8, -62, 13, 0, 7), '#f2c9a5'); strokePath(x, c => { c.arc(-8, -62, 13, 0.6, 5.7); }, 4);
  // ひげ（もくもく）
  const beard = c => { c.moveTo(6, -40); c.bezierCurveTo(70, -45, 92, -10, 72, 18); c.quadraticCurveTo(80, 40, 55, 55); c.quadraticCurveTo(50, 80, 22, 78); c.quadraticCurveTo(0, 92, -12, 66); c.quadraticCurveTo(-34, 58, -24, 30); c.quadraticCurveTo(-36, 6, -12, -10); c.quadraticCurveTo(-8, -34, 6, -40); };
  silhouette(x, [{ path: beard, fill: '#fbfbf7' }]);
  strokePath(x, c => { c.moveTo(20, 0); c.quadraticCurveTo(26, 24, 18, 46); c.moveTo(44, 4); c.quadraticCurveTo(52, 26, 42, 44); }, 3.5, '#c9c9c2');
  // 鼻・ほっぺ
  silhouette(x, [{ path: c => c.ellipse(66, -48, 13, 11, 0, 0, 7), fill: '#ffd2b0' }], 4.5);
  fillPath(x, c => c.ellipse(36, -32, 13, 8, 0, 0, 7), 'rgba(255,120,120,0.35)');
  // 口ひげ
  silhouette(x, [{ path: c => { c.moveTo(30, -36); c.quadraticCurveTo(60, -44, 82, -30); c.quadraticCurveTo(66, -22, 54, -28); c.quadraticCurveTo(42, -20, 30, -36); }, fill: '#fbfbf7' }], 4);
  // 目・まゆ・口
  const eb = expr === 'surprised' ? -18 : expr === 'worried' ? -6 : 0;
  if (expr === 'happy') happyEye(x, 36, -64, 1.1);
  else eye(x, 36, -66, expr === 'surprised' ? 1.25 : 1.05, o.blink != null ? o.blink : 1);
  silhouette(x, [{ path: c => { if (expr === 'worried') { c.moveTo(20, -86 + eb); c.quadraticCurveTo(36, -96 + eb, 52, -88 + eb + 8); } else { c.moveTo(18, -90 + eb); c.quadraticCurveTo(36, -100 + eb, 54, -92 + eb); } }, fill: '#fbfbf7', thick: 9, closed: false }], 3.5);
  if (expr === 'surprised') silhouette(x, [{ path: c => c.ellipse(58, -14, 8, 11, 0, 0, 7), fill: '#7a3a2a' }], 3.5);
  if (expr === 'happy') strokePath(x, c => { c.moveTo(46, -18); c.quadraticCurveTo(58, -8, 68, -20); }, 4);
  x.restore();
  // 手前の腕（道具）
  x.save(); x.translate(26, -170 + b); x.rotate(o.arm || 0.9);
  silhouette(x, [{ path: c => { c.moveTo(0, 0); c.lineTo(78, 0); }, fill: '#946236', thick: 30, closed: false }]);
  fillPath(x, c => { c.moveTo(60, -16); c.lineTo(94, -19); c.lineTo(94, 19); c.lineTo(60, 16); }, '#7f5330'); strokePath(x, c => { c.moveTo(60, -16); c.lineTo(94, -19); c.moveTo(94, 19); c.lineTo(60, 16); }, LW * 0.8);
  if (o.tool === 'hammer') {
    silhouette(x, [{ path: c => { c.rect(100, -6, 12, -62); }, fill: '#b9844b' }], 4.5);
    silhouette(x, [{ path: c => { c.roundRect(86, -92, 42, 28, 5); }, fill: '#9aa1a8' }], 4.5);
    fillPath(x, c => c.rect(90, -88, 34, 6), 'rgba(255,255,255,0.45)');
  }
  fillPath(x, c => c.arc(104, 0, 15, 0, 7), '#ffe2c6'); strokePath(x, c => c.arc(104, 0, 15, 0, 7), LW * 0.8);
  x.restore();
  x.restore();
}

/* ゾウ（左向き）
   opt: {x, y(足元), s, phase(歩きの周期), walking:bool, trunk:0-1(鼻を上げる), expr:'normal'|'happy', blink} */
function drawElephant(x, o) {
  const s = o.s || 1, ph = o.phase || 0, w = o.walking ? 1 : 0;
  x.save(); x.translate(o.x, o.y); x.scale(s, s);
  shadow(x, 10, 0, 150);
  const bob = w * Math.abs(Math.sin(ph)) * 6;
  const body = '#aebccb', dark = '#94a3b4', inner = '#f6b9c6';
  const leg = (lx, off, col) => { const k = w * Math.sin(ph + off) * 14; return { path: c => c.roundRect(lx + k - 22, -118 - bob, 46, 118 + bob, [10, 10, 14, 14]), fill: col }; };
  // 奥の脚・しっぽ
  silhouette(x, [leg(-60, 1.6, dark), leg(70, 0, dark)]);
  silhouette(x, [{ path: c => { c.moveTo(128, -170 - bob); c.quadraticCurveTo(158, -140 - bob, 150, -112 - bob); }, fill: dark, thick: 8, closed: false }], 4);
  silhouette(x, [{ path: c => c.ellipse(150, -106 - bob, 9, 13, 0.3, 0, 7), fill: '#5d6470' }], 4);
  // 胴体＋頭＋手前の脚（ひとつながりの輪郭）
  const t = ease(o.trunk || 0);
  const trunkPath = c => { c.moveTo(-150, -205 - bob); c.bezierCurveTo(-205 - 20 * t, -190 - 60 * t - bob, -200 - 10 * t, -120 - 150 * t - bob, -180 - 30 * t, -95 - 210 * t - bob); };
  silhouette(x, [
    leg(-35, 4.7, body), leg(95, 3.1, body),
    { path: c => c.ellipse(30, -175 - bob, 135, 90, 0, 0, 7), fill: body },
    { path: c => c.ellipse(-110, -215 - bob, 72, 66, 0, 0, 7), fill: body },
    { path: trunkPath, fill: body, thick: 34, closed: false }]);
  // 鼻のしわ
  for (let i = 1; i <= 4; i++) { const tt = i / 5; const px = (1 - tt) ** 3 * -150 + 3 * (1 - tt) ** 2 * tt * (-205 - 20 * t) + 3 * (1 - tt) * tt ** 2 * (-200 - 10 * t) + tt ** 3 * (-180 - 30 * t); const py = (1 - tt) ** 3 * -205 + 3 * (1 - tt) ** 2 * tt * (-190 - 60 * t) + 3 * (1 - tt) * tt ** 2 * (-120 - 150 * t) + tt ** 3 * (-95 - 210 * t) - bob; strokePath(x, c => { c.moveTo(px - 12, py - 2); c.lineTo(px + 10, py + 2); }, 3.5, '#7f8d9e'); }
  // つめ
  for (const [lx, off] of [[-35, 4.7], [95, 3.1]]) { const k = w * Math.sin(ph + off) * 14; for (const d of [-10, 6]) fillPath(x, c => c.ellipse(lx + k + d, -8, 6, 5, 0, Math.PI, 0), '#fff'); }
  // 耳
  silhouette(x, [{ path: c => { c.moveTo(-80, -262 - bob); c.bezierCurveTo(-20, -290 - bob, 10, -230 - bob, -10, -175 - bob); c.quadraticCurveTo(-40, -140 - bob, -78, -160 - bob); c.quadraticCurveTo(-60, -210 - bob, -80, -262 - bob); }, fill: dark }]);
  fillPath(x, c => { c.moveTo(-70, -245 - bob); c.bezierCurveTo(-30, -262 - bob, -10, -222 - bob, -24, -185 - bob); c.quadraticCurveTo(-45, -165 - bob, -66, -175 - bob); c.quadraticCurveTo(-55, -212 - bob, -70, -245 - bob); }, inner);
  // 顔
  silhouette(x, [{ path: c => { c.moveTo(-150, -178 - bob); c.quadraticCurveTo(-168, -170 - bob, -160, -156 - bob); }, fill: '#fffaf0', thick: 10, closed: false }], 3.5);
  fillPath(x, c => c.ellipse(-118, -190 - bob, 14, 8, 0, 0, 7), 'rgba(255,120,140,0.4)');
  if (o.expr === 'happy') happyEye(x, -128, -228 - bob, 1.1); else eye(x, -128, -230 - bob, 1.05, o.blink != null ? o.blink : 1);
  strokePath(x, c => { c.moveTo(-140, -258 - bob); c.quadraticCurveTo(-126, -266 - bob, -112, -258 - bob); }, 4.5);
  strokePath(x, c => { c.moveTo(-132, -176 - bob); c.quadraticCurveTo(-120, -166 - bob, -106, -174 - bob); }, 4.5);
  x.restore();
}
if (typeof module !== 'undefined') module.exports = { drawNoah, drawElephant };
