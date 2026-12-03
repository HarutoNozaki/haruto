import fs from 'node:fs';
import * as L from '../pipeline/episodes/kyuryo/lib2.mjs';
const { createCanvas, INK, rrect, text, circ, poly } = L;
const S = 800, c = createCanvas(S, S), x = c.getContext('2d');
// 背景: 黄色＋放射
x.fillStyle = '#ffcf2e'; x.fillRect(0, 0, S, S);
x.fillStyle = '#ffdf5e';
for (let i = 0; i < 24; i += 2) { const a = i / 24 * 6.283, b = (i + 1) / 24 * 6.283; x.beginPath(); x.moveTo(400, 400); x.lineTo(400 + Math.cos(a) * 900, 400 + Math.sin(a) * 900); x.lineTo(400 + Math.cos(b) * 900, 400 + Math.sin(b) * 900); x.fill(); }
// 紙袋
x.lineWidth = 22; x.strokeStyle = INK; x.beginPath(); x.arc(400, 300, 95, Math.PI, 0); x.stroke();
rrect(x, 190, 290, 420, 380, 40, '#e63b2e', { w: 16 });
// % 値札
text(x, '%', 400, 420, { size: 170, color: '#ffffff', outline: null });
text(x, 'お得', 400, 580, { size: 120, color: '#ffffff', outline: null });
// キラッ
const star = (cx, cy, r, col) => poly(x, [[cx, cy - r], [cx + r * 0.25, cy - r * 0.25], [cx + r, cy], [cx + r * 0.25, cy + r * 0.25], [cx, cy + r], [cx - r * 0.25, cy + r * 0.25], [cx - r, cy], [cx - r * 0.25, cy - r * 0.25]], col, { w: 8 });
star(640, 200, 70, '#ffffff'); star(160, 230, 45, '#ffffff');
fs.writeFileSync(process.argv[2], c.toBuffer('image/png'));
