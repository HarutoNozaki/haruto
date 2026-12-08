// 本編サムネ 1280x720: node thumb_main.mjs <dir>
import fs from 'node:fs';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
const F = new URL('../fonts/', import.meta.url).pathname; GlobalFonts.registerFromPath(F + 'DelaGothicOne-Regular.ttf', 'Dela');
const DIR = process.argv[2], cfg = JSON.parse(fs.readFileSync(`${DIR}/config.json`)).thumb;
const W = 1280, H = 720, cv = createCanvas(W, H), c = cv.getContext('2d');
c.save(); c.translate(W * 0.68, H * 0.55); for (let i = 0; i < 32; i++) { c.fillStyle = i % 2 ? '#ff4b4b' : '#c8102e'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1500, i / 32 * Math.PI * 2, (i + 1) / 32 * Math.PI * 2); c.fill(); } c.restore();
const img = async n => loadImage(new URL(`img/${n}.png`, import.meta.url).pathname);
const fit = (im, cx, cy, mw, mh) => { const k = Math.min(mw / im.width, mh / im.height); c.drawImage(im, cx - im.width * k / 2, cy - im.height * k / 2, im.width * k, im.height * k); };
fit(await img(cfg.right), 990, 470, 620, 640); fit(await img(cfg.left), 300, 520, 520, 560);
const T = (s, x, y, sz, f, st = '#111', a = 'left') => { c.font = `${sz}px Dela`; c.textAlign = a; c.textBaseline = 'top'; c.lineJoin = 'round'; c.lineWidth = sz * 0.28; c.strokeStyle = st; c.strokeText(s, x, y); c.fillStyle = f; c.fillText(s, x, y); };
cfg.lines.forEach(([s, sz, col], i) => T(s, 30, 24 + cfg.lines.slice(0, i).reduce((a, l) => a + l[1] * 1.12, 0), sz, col));
c.fillStyle = '#ffe14d'; c.fillRect(0, H - 92, W, 92); T(cfg.foot, W / 2, H - 82, 66, '#e8183a', '#fff', 'center');
fs.writeFileSync(`${DIR}/out/thumb.png`, cv.toBuffer('image/png'));
