// 商品イラスト v2（立体感・ツヤ・影つき）。ロゴなし・オリジナル。
// A方式: Web検索の文字情報（形・色・素材）だけを手がかりに描く。
const INK = '#2b2a29';
function lg(ctx, x0, y0, x1, y1, stops) { const g = ctx.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function rg(ctx, x, y, r0, r1, stops) { const g = ctx.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, c]) => g.addColorStop(o, c)); return g; }
function path(ctx, f, fill, stroke = INK, w = 10) { ctx.beginPath(); f(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = w; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); } }
function shadow(ctx, y, rx) { ctx.save(); ctx.fillStyle = rg(ctx, 0, y, 0, rx, [[0, 'rgba(0,0,0,0.38)'], [1, 'rgba(0,0,0,0)']]); ctx.scale(1, 0.18); ctx.beginPath(); ctx.arc(0, y / 0.18, rx, 0, 7); ctx.fill(); ctx.restore(); }
function gloss(ctx, x, y, w, h, a = 0.75) { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = lg(ctx, x, y, x + w, y, [[0, 'rgba(255,255,255,0)'], [0.5, '#fff'], [1, 'rgba(255,255,255,0)']]); ctx.beginPath(); ctx.roundRect(x, y, w, h, w / 2); ctx.fill(); ctx.restore(); }

// USB卓上加湿器: 白い円柱ボディ＋半透明の青いタンク（水面）＋天面の噴霧口＋光るLEDリング＋USBケーブル
export function humidifier(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadow(ctx, 215, 190);
  // USBケーブル
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(120, 170); ctx.bezierCurveTo(220, 200, 250, 120, 300, 180); ctx.lineWidth = 22; ctx.strokeStyle = INK; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#e9eef4'; ctx.stroke();
  path(ctx, () => ctx.roundRect(282, 168, 56, 34, 6), lg(ctx, 0, 168, 0, 202, [[0, '#d8dde3'], [1, '#9aa3ad']]), INK, 7);
  // ミスト
  for (let i = 0; i < 7; i++) { const p = (u * 0.7 + i / 7) % 1; ctx.globalAlpha = (1 - p) * 0.8; ctx.fillStyle = rg(ctx, 0, 0, 0, 1, [[0, '#fff'], [1, '#fff']]); ctx.beginPath(); ctx.arc(Math.sin(i * 2.3 + u * 2) * (12 + p * 40), -230 - p * 170, 22 + p * 42, 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1;
  // 下ボディ
  path(ctx, () => { ctx.moveTo(-130, 30); ctx.lineTo(-130, 175); ctx.quadraticCurveTo(0, 215, 130, 175); ctx.lineTo(130, 30); ctx.closePath(); }, lg(ctx, -130, 0, 130, 0, [[0, '#cfd6de'], [0.35, '#ffffff'], [0.7, '#f1f4f8'], [1, '#b9c2cc']]));
  // LEDリング
  const glow = 0.6 + 0.4 * Math.sin(u * 4);
  ctx.save(); ctx.shadowColor = '#4fd2ff'; ctx.shadowBlur = 40 * glow; path(ctx, () => { ctx.ellipse(0, 150, 118, 22, 0, 0.15, Math.PI - 0.15); }, null, `rgba(79,210,255,${0.6 + 0.4 * glow})`, 12); ctx.restore();
  // 電源ボタン
  path(ctx, () => ctx.arc(0, 95, 22, 0, 7), rg(ctx, -6, 88, 2, 24, [[0, '#fff'], [1, '#c9d2dc']]), INK, 6);
  path(ctx, () => { ctx.arc(0, 97, 10, -1.1, 4.25); }, null, '#3aa7e8', 5); path(ctx, () => { ctx.moveTo(0, 82); ctx.lineTo(0, 94); }, null, '#3aa7e8', 5);
  // タンク（半透明）
  path(ctx, () => { ctx.moveTo(-120, -170); ctx.lineTo(-130, 30); ctx.lineTo(130, 30); ctx.lineTo(120, -170); ctx.closePath(); }, lg(ctx, -130, 0, 130, 0, [[0, 'rgba(120,190,240,0.85)'], [0.4, 'rgba(200,235,255,0.75)'], [1, 'rgba(90,160,220,0.9)']]));
  // 水
  const wv = Math.sin(u * 3) * 6;
  ctx.save(); ctx.beginPath(); ctx.moveTo(-120, -170); ctx.lineTo(-130, 30); ctx.lineTo(130, 30); ctx.lineTo(120, -170); ctx.closePath(); ctx.clip();
  ctx.fillStyle = lg(ctx, 0, -60, 0, 30, [[0, 'rgba(40,150,230,0.75)'], [1, 'rgba(20,100,200,0.9)']]); ctx.beginPath(); ctx.moveTo(-140, -60 + wv); ctx.quadraticCurveTo(0, -80 - wv, 140, -60 + wv); ctx.lineTo(140, 40); ctx.lineTo(-140, 40); ctx.fill();
  for (let i = 0; i < 6; i++) { const by = 20 - ((u * 60 + i * 17) % 80); ctx.globalAlpha = 0.6; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-80 + i * 32, by, 5 + (i % 3) * 2, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.globalAlpha = 1;
  // 目盛り
  for (let k = 0; k < 4; k++) path(ctx, () => { ctx.moveTo(78, -130 + k * 35); ctx.lineTo(100, -130 + k * 35); }, null, 'rgba(255,255,255,0.9)', 5);
  gloss(ctx, -95, -150, 26, 160);
  // 天面キャップ＋噴霧口
  path(ctx, () => ctx.ellipse(0, -170, 122, 30, 0, 0, 7), lg(ctx, -120, 0, 120, 0, [[0, '#d5dce4'], [0.4, '#ffffff'], [1, '#bcc5cf']]));
  path(ctx, () => ctx.ellipse(0, -182, 46, 14, 0, 0, 7), lg(ctx, 0, -196, 0, -168, [[0, '#9aa6b2'], [1, '#e8edf2']]), INK, 7);
  path(ctx, () => ctx.ellipse(0, -184, 18, 6, 0, 0, 7), '#4a5560', null);
  ctx.restore();
}

// 白色ワセリン（大容量ジャー）: 白いジャー＋ネジ溝のある白フタ、ラベルは無地の帯に「白色ワセリン」。フタの上にツヤのあるワセリン
export function jar(ctx, x, y, s, u = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadow(ctx, 185, 230);
  // 本体
  path(ctx, () => { ctx.moveTo(-190, -40); ctx.lineTo(-190, 150); ctx.quadraticCurveTo(-190, 185, -150, 185); ctx.lineTo(150, 185); ctx.quadraticCurveTo(190, 185, 190, 150); ctx.lineTo(190, -40); ctx.closePath(); }, lg(ctx, -190, 0, 190, 0, [[0, '#d9dde2'], [0.3, '#ffffff'], [0.75, '#f3f5f7'], [1, '#c2c8cf']]));
  // ラベル帯
  path(ctx, () => ctx.roundRect(-190, 10, 380, 130, 0), lg(ctx, 0, 10, 0, 140, [[0, '#2f7fe6'], [1, '#1c5bb8']]), INK, 8);
  path(ctx, () => ctx.roundRect(-150, 30, 300, 90, 14), '#ffffff', null);
  ctx.font = '700 46px ZenMaru'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#1c5bb8'; ctx.fillText('白色ワセリン', 0, 62);
  ctx.font = '700 26px ZenMaru'; ctx.fillStyle = '#5a6c80'; ctx.fillText('大容量', 0, 103);
  gloss(ctx, -165, -30, 22, 200, 0.8);
  // フタ（ネジ溝）
  path(ctx, () => ctx.roundRect(-205, -130, 410, 100, 22), lg(ctx, -205, 0, 205, 0, [[0, '#cfd4da'], [0.3, '#ffffff'], [0.7, '#eef1f4'], [1, '#b4bcc5']]));
  for (let k = -180; k <= 180; k += 24) path(ctx, () => { ctx.moveTo(k, -118); ctx.lineTo(k, -42); }, null, 'rgba(120,130,145,0.35)', 4);
  path(ctx, () => ctx.ellipse(0, -130, 205, 34, 0, Math.PI, 0), lg(ctx, 0, -164, 0, -130, [[0, '#ffffff'], [1, '#e1e6eb']]));
  // ツヤツヤのワセリンひとすくい
  ctx.save(); ctx.translate(40, -168); const b = 1 + 0.03 * Math.sin(u * 5); ctx.scale(b, b);
  path(ctx, () => { ctx.moveTo(-90, 10); ctx.bezierCurveTo(-80, -50, -20, -40, 0, -70); ctx.bezierCurveTo(20, -40, 90, -40, 90, 10); ctx.quadraticCurveTo(0, 30, -90, 10); }, rg(ctx, -20, -30, 5, 110, [[0, '#ffffff'], [0.6, '#fdf8e8'], [1, '#e9e1c6']]), INK, 8);
  ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.95; ctx.beginPath(); ctx.ellipse(-30, -18, 16, 8, -0.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(-2, -52, 6, 0, 7); ctx.fill();
  ctx.restore();
  // キラッ
  const tw = 0.5 + 0.5 * Math.sin(u * 6); ctx.globalAlpha = tw; ctx.fillStyle = '#fff'; ctx.beginPath(); for (const [a, r] of [[0, 34], [0.785, 9], [1.57, 34], [2.36, 9], [3.14, 34], [3.93, 9], [4.71, 34], [5.5, 9]]) ctx.lineTo(150 + Math.cos(a) * r, -230 + Math.sin(a) * r); ctx.fill();
  ctx.restore();
}

// 就寝用ぬれマスク: 白い3段プリーツ不織布マスク＋幅広ソフトゴム＋内側の白いぬれフィルター（透けて見える）＋スチーム
export function mask(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shadow(ctx, 210, 260);
  // 幅広ゴム
  for (const sx of [-1, 1]) {
    ctx.save(); ctx.scale(sx, 1);
    path(ctx, () => { ctx.moveTo(240, -110); ctx.bezierCurveTo(400, -150, 420, 140, 240, 110); }, null, INK, 34);
    path(ctx, () => { ctx.moveTo(240, -110); ctx.bezierCurveTo(400, -150, 420, 140, 240, 110); }, null, '#f2f4f7', 20);
    ctx.restore();
  }
  // 本体
  const body = () => { ctx.moveTo(-250, -120); ctx.quadraticCurveTo(0, -150, 250, -120); ctx.lineTo(250, 120); ctx.quadraticCurveTo(0, 160, -250, 120); ctx.closePath(); };
  path(ctx, body, lg(ctx, -250, 0, 250, 0, [[0, '#d8dee5'], [0.25, '#ffffff'], [0.75, '#f6f8fa'], [1, '#c9d1da']]));
  // 透けるぬれフィルター
  ctx.save(); ctx.globalAlpha = 0.55; path(ctx, () => ctx.roundRect(-140, -60, 280, 130, 40), rg(ctx, 0, 0, 10, 160, [[0, '#cfeeff'], [1, '#9fd6f5']]), null); ctx.restore();
  // プリーツ（影＋ハイライト）
  ctx.save(); ctx.beginPath(); body(); ctx.clip();
  for (const py of [-55, 5, 65]) { ctx.fillStyle = 'rgba(120,135,155,0.28)'; ctx.fillRect(-260, py, 520, 14); ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.fillRect(-260, py - 6, 520, 6); }
  ctx.restore();
  path(ctx, body, null);
  // ノーズワイヤー
  path(ctx, () => { ctx.moveTo(-90, -122); ctx.quadraticCurveTo(0, -140, 90, -122); }, null, '#aab4bf', 8);
  // スチーム（しっとり）
  for (let i = 0; i < 5; i++) { const p = (u * 0.6 + i / 5) % 1; ctx.globalAlpha = (1 - p) * 0.9; path(ctx, () => { const xx = -120 + i * 60; ctx.moveTo(xx, -170 - p * 120); ctx.bezierCurveTo(xx + 25, -200 - p * 120, xx - 25, -230 - p * 120, xx, -260 - p * 120); }, null, '#ffffff', 12); }
  ctx.globalAlpha = 1;
  // 水滴
  for (let i = 0; i < 3; i++) { const dx = [-190, 0, 190][i], dy = 190 + 8 * Math.sin(u * 4 + i); path(ctx, () => { ctx.moveTo(dx, dy - 34); ctx.bezierCurveTo(dx + 26, dy, dx + 20, dy + 22, dx, dy + 22); ctx.bezierCurveTo(dx - 20, dy + 22, dx - 26, dy, dx, dy - 34); }, rg(ctx, dx - 6, dy, 2, 30, [[0, '#bfeaff'], [1, '#1e9be6']]), INK, 6); }
  ctx.restore();
}

// 裏起毛あったかインナー: 長袖シャツ（黒）＋えり・袖口から見える起毛（ベージュのもこもこ）＋湯気
export function inner(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 230, 250);
  const body = () => { ctx.moveTo(-110, -200); ctx.quadraticCurveTo(0, -160, 110, -200); ctx.lineTo(200, -160); ctx.lineTo(320, 120); ctx.lineTo(240, 150); ctx.lineTo(150, -30); ctx.lineTo(150, 210); ctx.lineTo(-150, 210); ctx.lineTo(-150, -30); ctx.lineTo(-240, 150); ctx.lineTo(-320, 120); ctx.lineTo(-200, -160); ctx.closePath(); };
  path(ctx, body, lg(ctx, -320, 0, 320, 0, [[0, '#1a1d24'], [0.35, '#3b4150'], [0.6, '#2a2f3a'], [1, '#12141a']]));
  // 起毛（えり・袖口・すそ）
  const fluff = (cx, cy, rx, ry) => { for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; path(ctx, () => ctx.arc(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, 16, 0, 7), '#f0dcc0', null); } path(ctx, () => ctx.ellipse(cx, cy, rx, ry, 0, 0, 7), '#e8cfae', null); };
  fluff(0, -185, 95, 22); fluff(280, 135, 40, 18); fluff(-280, 135, 40, 18);
  path(ctx, () => { ctx.moveTo(-110, -200); ctx.quadraticCurveTo(0, -150, 110, -200); }, null, INK, 10);
  // ニットのリブ線・ツヤ
  ctx.save(); ctx.beginPath(); body(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,0.07)'; ctx.lineWidth = 6; for (let k = -300; k < 320; k += 22) { ctx.beginPath(); ctx.moveTo(k, -220); ctx.lineTo(k, 220); ctx.stroke(); } ctx.restore();
  gloss(ctx, -110, -120, 26, 280, 0.35);
  // 胸元の「ポカポカ」マーク
  ctx.save(); ctx.translate(0, 40); const p = 1 + 0.08 * Math.sin(u * 6); ctx.scale(p, p);
  path(ctx, () => ctx.arc(0, 0, 70, 0, 7), rg(ctx, 0, 0, 5, 75, [[0, '#ffe680'], [1, '#ff7a00']]), INK, 8);
  for (let i = 0; i < 3; i++) path(ctx, () => { ctx.moveTo(-28 + i * 28, 30); ctx.bezierCurveTo(-48 + i * 28, 5, -8 + i * 28, -10, -28 + i * 28, -35); }, null, '#fff', 9);
  ctx.restore();
  // 湯気
  for (let i = 0; i < 4; i++) { const q = (u * 0.6 + i / 4) % 1; ctx.globalAlpha = (1 - q) * 0.9; path(ctx, () => { const xx = -90 + i * 60; ctx.moveTo(xx, -230 - q * 100); ctx.bezierCurveTo(xx + 22, -255 - q * 100, xx - 22, -280 - q * 100, xx, -305 - q * 100); }, null, '#ffffff', 11); }
  ctx.globalAlpha = 1; ctx.restore();
}

// スマホ対応防寒手袋: 赤いニット手袋（指先に黒い導電パッチ）がスマホを持つ
export function gloves(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 240, 240);
  // スマホ
  ctx.save(); ctx.rotate(-0.12);
  path(ctx, () => ctx.roundRect(-110, -230, 220, 420, 34), lg(ctx, -110, 0, 110, 0, [[0, '#2a2d33'], [1, '#0e0f12']]));
  const sc = lg(ctx, 0, -210, 0, 170, [[0, '#4fc3ff'], [1, '#7b5cff']]); path(ctx, () => ctx.roundRect(-94, -212, 188, 384, 22), sc, null);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) path(ctx, () => ctx.roundRect(-74 + c * 56, -180 + r * 64, 40, 40, 10), ['#ffd400', '#ff4f6d', '#3ddc84', '#ffffff'][(r + c) % 4], null);
  // タップの波紋
  const q = (u * 1.2) % 1; ctx.globalAlpha = 1 - q; path(ctx, () => ctx.arc(-20, -40, 20 + q * 50, 0, 7), null, '#fff', 6); ctx.globalAlpha = 1;
  gloss(ctx, -80, -200, 18, 330, 0.3);
  ctx.restore();
  // 手袋（右手・人差し指でタップ）
  const knit = lg(ctx, 0, -60, 0, 260, [[0, '#ff4a4a'], [1, '#b3121f']]);
  const tap = Math.sin(u * 7.5) * 8;
  path(ctx, () => { ctx.moveTo(60, 260); ctx.lineTo(40, 110); ctx.quadraticCurveTo(-10, 60, -30, -30 + tap); ctx.quadraticCurveTo(-20, -70 + tap, 10, -50 + tap); ctx.quadraticCurveTo(40, 20, 80, 50); ctx.lineTo(120, 20); ctx.quadraticCurveTo(170, 10, 180, 60); ctx.quadraticCurveTo(220, 60, 225, 110); ctx.quadraticCurveTo(255, 120, 250, 170); ctx.quadraticCurveTo(240, 230, 210, 260); ctx.closePath(); }, knit);
  // 導電パッチ
  path(ctx, () => ctx.ellipse(-12, -45 + tap, 24, 18, -0.4, 0, 7), '#2b2a29', null);
  // ニット模様・袖口リブ
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.moveTo(70 + k * 30, 140); ctx.lineTo(80 + k * 30, 250); ctx.stroke(); }
  path(ctx, () => ctx.roundRect(40, 230, 190, 60, 18), lg(ctx, 0, 230, 0, 290, [[0, '#ffffff'], [1, '#e3e3e3']]), INK, 8);
  for (let k = 55; k < 225; k += 16) path(ctx, () => { ctx.moveTo(k, 236); ctx.lineTo(k, 284); }, null, 'rgba(0,0,0,0.15)', 4);
  // 雪
  for (let i = 0; i < 6; i++) { const yy = ((u * 80 + i * 70) % 420) - 260; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-230 + i * 90, yy, 9, 0, 7); ctx.fill(); }
  ctx.restore();
}

// 電気毛布: たたんだチェック柄の毛布＋コントローラー＋ぬくぬく熱波
export function blanket(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 215, 300);
  // 熱のゆらぎ
  for (let i = 0; i < 3; i++) { const q = (u * 0.7 + i / 3) % 1; ctx.globalAlpha = (1 - q) * 0.9; path(ctx, () => { ctx.moveTo(-200, -160 - q * 120); for (let k = -200; k <= 200; k += 50) ctx.quadraticCurveTo(k + 25, -185 - q * 120, k + 50, -160 - q * 120); }, null, '#ffb347', 10); }
  ctx.globalAlpha = 1;
  // 毛布（3段重ね）
  const cols = [['#ff9a6b', '#e2563a'], ['#ffc27a', '#f08a3c'], ['#ff9a6b', '#e2563a']];
  for (let i = 2; i >= 0; i--) {
    const yy = -110 + i * 100;
    path(ctx, () => ctx.roundRect(-290, yy, 580, 110, 50), lg(ctx, 0, yy, 0, yy + 110, [[0, cols[i][0]], [1, cols[i][1]]]));
    ctx.save(); ctx.beginPath(); ctx.roundRect(-290, yy, 580, 110, 50); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.22)'; for (let k = -290; k < 290; k += 70) ctx.fillRect(k, yy, 22, 110); ctx.fillStyle = 'rgba(120,30,0,0.18)'; ctx.fillRect(-290, yy + 45, 580, 18);
    ctx.restore(); path(ctx, () => ctx.roundRect(-290, yy, 580, 110, 50), null);
  }
  gloss(ctx, -240, -100, 200, 24, 0.5);
  // コード＋コントローラー
  path(ctx, () => { ctx.moveTo(270, 120); ctx.bezierCurveTo(360, 160, 330, 230, 250, 240); }, null, INK, 12);
  ctx.save(); ctx.translate(230, 240); ctx.rotate(-0.25);
  path(ctx, () => ctx.roundRect(-55, -40, 110, 80, 18), lg(ctx, 0, -40, 0, 40, [[0, '#ffffff'], [1, '#cfd5dc']]));
  const on = 0.5 + 0.5 * Math.sin(u * 5); ctx.save(); ctx.shadowColor = '#ff3b3b'; ctx.shadowBlur = 25 * on; path(ctx, () => ctx.arc(-25, 0, 11, 0, 7), '#ff3b3b', INK, 4); ctx.restore();
  path(ctx, () => ctx.roundRect(0, -14, 36, 28, 8), '#e6eaef', INK, 4);
  ctx.restore();
  ctx.restore();
}

// ハンドクリームのチューブ（黄色いクリームがにゅっと出る）
export function creamTube(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 230, 260); ctx.rotate(-0.35);
  path(ctx, () => { ctx.moveTo(-110, -230); ctx.lineTo(110, -230); ctx.lineTo(120, -210); ctx.lineTo(80, 150); ctx.lineTo(-80, 150); ctx.lineTo(-120, -210); ctx.closePath(); }, lg(ctx, -120, 0, 120, 0, [[0, '#e6a21a'], [0.35, '#ffd25a'], [0.7, '#ffbf2e'], [1, '#c9840c']]));
  for (let k = -100; k <= 100; k += 20) path(ctx, () => { ctx.moveTo(k, -228); ctx.lineTo(k, -210); }, null, 'rgba(0,0,0,0.25)', 4);
  path(ctx, () => ctx.roundRect(-70, -120, 140, 150, 20), '#fff8e6', INK, 6);
  ctx.font = '700 40px ZenMaru'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#c46a00'; ctx.fillText('HAND', 0, -70); ctx.fillText('CREAM', 0, -22);
  gloss(ctx, -85, -200, 20, 300, 0.6);
  path(ctx, () => ctx.roundRect(-60, 150, 120, 70, 14), lg(ctx, -60, 0, 60, 0, [[0, '#d9d9d9'], [0.4, '#ffffff'], [1, '#b8b8b8']]));
  const q = 0.6 + 0.4 * Math.sin(u * 3);
  path(ctx, () => { ctx.moveTo(-26, 220); ctx.bezierCurveTo(-30, 220 + 70 * q, 40, 230 + 90 * q, 10, 230 + 120 * q); ctx.bezierCurveTo(60, 240 + 80 * q, 30, 220, 26, 220); ctx.closePath(); }, rg(ctx, 0, 260, 5, 90, [[0, '#fff6b0'], [1, '#ffd84a']]), INK, 6);
  ctx.restore();
}
// オールインワンゲルのジャー（透明感のあるゲル＋ピンクのフタ）
export function gelJar(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 200, 240);
  path(ctx, () => { ctx.moveTo(-180, -40); ctx.lineTo(-170, 160); ctx.quadraticCurveTo(0, 210, 170, 160); ctx.lineTo(180, -40); ctx.closePath(); }, lg(ctx, -180, 0, 180, 0, [[0, '#ececf2'], [0.3, '#ffffff'], [1, '#cfd0da']]));
  path(ctx, () => ctx.roundRect(-140, 10, 280, 110, 16), lg(ctx, 0, 10, 0, 120, [[0, '#ffe3ef'], [1, '#ffc1d9']]), INK, 6);
  ctx.font = '700 46px ZenMaru'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#d63d7a'; ctx.fillText('ALL IN ONE', 0, 48); ctx.font = '700 32px ZenMaru'; ctx.fillText('GEL', 0, 92);
  gloss(ctx, -155, -20, 20, 160, 0.7);
  // 開いたフタ＋ぷるぷるゲル
  ctx.save(); ctx.translate(150, -170); ctx.rotate(0.5); path(ctx, () => ctx.roundRect(-120, -40, 240, 70, 20), lg(ctx, 0, -40, 0, 30, [[0, '#ff9cc3'], [1, '#e0518d']])); ctx.restore();
  const w = 1 + 0.05 * Math.sin(u * 8);
  ctx.save(); ctx.translate(-20, -45); ctx.scale(w, 2 - w);
  path(ctx, () => { ctx.ellipse(0, 0, 170, 40, 0, Math.PI, 0); ctx.bezierCurveTo(120, -60, -60, -110, -170, 0); }, rg(ctx, -40, -40, 5, 180, [[0, 'rgba(255,255,255,0.95)'], [1, 'rgba(160,220,255,0.85)']]), INK, 6);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-60, -40, 26, 10, -0.3, 0, 7); ctx.fill();
  ctx.restore();
  ctx.restore();
}
// 青い缶のクリーム（平たい丸缶、ロゴなし）
export function blueTin(ctx, x, y, s, u) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); shadow(ctx, 190, 300);
  // 缶の側面
  path(ctx, () => { ctx.moveTo(-260, 40); ctx.lineTo(-260, 120); ctx.ellipse(0, 120, 260, 70, 0, Math.PI, 0, true); ctx.lineTo(260, 40); ctx.closePath(); }, lg(ctx, -260, 0, 260, 0, [[0, '#0a2a7a'], [0.35, '#2a5fd8'], [0.6, '#1b46b3'], [1, '#071d5c']]));
  // フタ（ちょっと浮いて開く）
  const lift = 40 + 20 * Math.sin(u * 3);
  ctx.save(); ctx.translate(0, -lift);
  path(ctx, () => { ctx.moveTo(-270, -10); ctx.lineTo(-270, 30); ctx.ellipse(0, 30, 270, 72, 0, Math.PI, 0, true); ctx.lineTo(270, -10); ctx.closePath(); }, lg(ctx, -270, 0, 270, 0, [[0, '#0b2f86'], [0.4, '#3a72ef'], [1, '#08236b']]));
  path(ctx, () => ctx.ellipse(0, -10, 270, 72, 0, 0, 7), rg(ctx, -60, -40, 10, 300, [[0, '#4f86ff'], [0.7, '#1d4fc4'], [1, '#0d2f8a']]));
  path(ctx, () => ctx.ellipse(0, -10, 230, 58, 0, 0, 7), null, 'rgba(255,255,255,0.9)', 6);
  ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.ellipse(-110, -35, 70, 14, -0.15, 0, 7); ctx.fill();
  ctx.restore();
  // 中の白いクリーム（すきまから）
  path(ctx, () => ctx.ellipse(0, 40, 250, 64, 0, 0, 7), rg(ctx, -40, 20, 10, 260, [[0, '#ffffff'], [1, '#e8ecf3']]), INK, 6);
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(-60, 28, 40, 10, 0, 0, 7); ctx.fill();
  ctx.restore();
}
