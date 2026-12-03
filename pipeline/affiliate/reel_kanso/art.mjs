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
