// Threads/IG アイコン「ふとんから出たくない人」1080x1080（オリジナル）
import fs from 'node:fs';
import { createCanvas } from '@napi-rs/canvas';
const S = 1080, c = createCanvas(S, S), g = c.getContext('2d'), INK = '#3a2f2a';
const bg = g.createLinearGradient(0, 0, 0, S); bg.addColorStop(0, '#ffe8c7'); bg.addColorStop(1, '#ffc9a8'); g.fillStyle = bg; g.fillRect(0, 0, S, S);
// 窓の朝日
g.fillStyle = 'rgba(255,255,255,0.55)'; g.beginPath(); g.arc(800, 260, 120, 0, 7); g.fill();
// まくら
g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.roundRect(250, 330, 580, 200, 100); g.fill(); g.stroke();
// 頭（丸）
g.fillStyle = '#ffe1c6'; g.beginPath(); g.arc(540, 520, 190, Math.PI, 0); g.lineTo(730, 640); g.lineTo(350, 640); g.closePath(); g.fill(); g.stroke();
// 髪
g.fillStyle = '#5b4636'; g.beginPath(); g.arc(540, 520, 190, Math.PI * 1.02, Math.PI * 1.98); g.quadraticCurveTo(620, 420, 540, 440); g.quadraticCurveTo(470, 420, 352, 470); g.closePath(); g.fill(); g.stroke();
// ねむい目
g.lineCap = 'round'; g.lineWidth = 18; for (const x of [470, 610]) { g.beginPath(); g.arc(x, 560, 34, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke(); }
// ほっぺ
g.fillStyle = 'rgba(255,120,120,0.45)'; for (const x of [420, 660]) { g.beginPath(); g.ellipse(x, 610, 38, 24, 0, 0, 7); g.fill(); }
// ふとん
const f = g.createLinearGradient(0, 600, 0, S); f.addColorStop(0, '#7fb3e8'); f.addColorStop(1, '#5a8fd0'); g.fillStyle = f; g.lineWidth = 16;
g.beginPath(); g.moveTo(120, 640); g.quadraticCurveTo(540, 570, 960, 640); g.lineTo(1000, 1080); g.lineTo(80, 1080); g.closePath(); g.fill(); g.stroke();
g.strokeStyle = 'rgba(255,255,255,0.7)'; g.lineWidth = 10; for (let i = 0; i < 6; i++) { const y = 720 + i * 60; g.beginPath(); g.moveTo(150, y); g.quadraticCurveTo(540, y - 40, 930, y); g.stroke(); }
// ふとんのはし（手でつかむ）
g.fillStyle = '#ffe1c6'; g.strokeStyle = INK; g.lineWidth = 14; for (const x of [430, 650]) { g.beginPath(); g.ellipse(x, 655, 50, 36, 0, 0, 7); g.fill(); g.stroke(); }
// zzz
g.fillStyle = INK; g.font = 'bold 110px sans-serif'; g.fillText('z', 760, 470); g.font = 'bold 80px sans-serif'; g.fillText('z', 850, 390); g.font = 'bold 60px sans-serif'; g.fillText('z', 920, 330);
fs.writeFileSync(new URL('./icon.png', import.meta.url), c.toBuffer('image/png'));
