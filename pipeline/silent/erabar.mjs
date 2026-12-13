// 時代バー＋「第N話／全M話」（12/13 ユーザー「それでいこ」）。eraBar(c, pos, x, y, w, h) pos=0〜6（0=原始（旧石器〜弥生）の頭, 1=古代の頭…6=現代の終わり。小数で途中）
export const ERAS = [['原始', '#7a6a58'], ['古代', '#a8322c'], ['中世', '#3f7a4a'], ['近世', '#1f3a8a'], ['近代', '#8a4a9a'], ['現代', '#c06a2a']];
export function eraBar(c, pos, x, y, w, h = 56, alpha = 1) {
  const n = ERAS.length, sw = w / n; c.save(); c.globalAlpha = alpha;
  c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(x - 8, y - 8, w + 16, h + 16);
  ERAS.forEach(([s, col], i) => { const on = pos >= i && pos < i + 1; c.fillStyle = col; c.globalAlpha = alpha * (on ? 1 : 0.45); c.fillRect(x + i * sw + 2, y, sw - 4, h);
    c.globalAlpha = alpha; c.font = `${Math.round(h * 0.6)}px Dela`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText(s, x + i * sw + sw / 2, y + h / 2 + 2); });
  const mx = x + Math.min(pos, n - 0.02) * sw; c.globalAlpha = alpha; c.fillStyle = '#ffe14d'; c.strokeStyle = '#111'; c.lineWidth = 4;
  c.beginPath(); c.moveTo(mx, y - 6); c.lineTo(mx - h * 0.45, y - h * 0.75); c.lineTo(mx + h * 0.45, y - h * 0.75); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(mx, y + h + 6); c.lineTo(mx - h * 0.45, y + h + h * 0.75); c.lineTo(mx + h * 0.45, y + h + h * 0.75); c.closePath(); c.fill(); c.stroke();
  c.restore(); }
export function epBadge(c, ep, total, x, y, size = 52, col = '#c2185b') {
  const s = `第${ep}話／全${total}話`; c.save(); c.font = `${size}px Dela`; const w = c.measureText(s).width + 60;
  c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(x - w / 2 + 8, y - size * 0.8 + 10, w, size * 1.6); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6;
  c.fillRect(x - w / 2, y - size * 0.8, w, size * 1.6); c.strokeRect(x - w / 2, y - size * 0.8, w, size * 1.6);
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y + 2); c.restore(); }
