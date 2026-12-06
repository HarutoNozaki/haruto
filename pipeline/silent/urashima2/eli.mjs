// 白い丸顔・点の目・細い手足のシンプル図解アニメ風キャラ（オリジナル）
import { G, INK, TAU, lerp, shape, E, L, curve, arc, exclaim, note, sweat, sparkle } from './toon.mjs';
export const SPEC = {
  taro: { r: 64, sh: -190, leg: 72, bw: 50, top: '#3d5f8f', hair: 'taro', arm: 92 },
  kid1: { r: 50, sh: -122, leg: 46, bw: 36, top: '#d9a441', hair: 'bowl', arm: 62 },
  kid2: { r: 49, sh: -118, leg: 44, bw: 35, top: '#6f9a5a', hair: 'spiky', arm: 60 },
  kid3: { r: 48, sh: -114, leg: 42, bw: 34, top: '#d98aa6', hair: 'buns', arm: 58 },
  hime: { r: 60, sh: -182, leg: 70, bw: 46, top: '#f08aa8', hair: 'hime', arm: 86, robe: '#f08aa8', obi: '#f6c945', sash: '#fff1b8' },
  old: { r: 64, sh: -176, leg: 66, bw: 50, top: '#5c6f8f', hair: 'old', arm: 88, beard: true },
  vil1: { r: 58, sh: -176, leg: 68, bw: 48, top: '#8a6f9e', hair: 'bald', arm: 84 },
  vil2: { r: 56, sh: -170, leg: 64, bw: 46, top: '#c46b4f', hair: 'bun', arm: 82, robe: '#c46b4f', obi: '#5a3d26' },
  vil3: { r: 46, sh: -112, leg: 42, bw: 34, top: '#4f9aa0', hair: 'bowl', arm: 58 },
  susa: { r: 64, sh: -194, leg: 74, bw: 52, top: '#b0483a', hair: 'mizura', arm: 94 },
  ashi: { r: 60, sh: -170, leg: 62, bw: 48, top: '#8a7a5a', hair: 'old', arm: 84, beard: true },
  tena: { r: 58, sh: -162, leg: 60, bw: 46, top: '#8a7aa0', hair: 'granny', arm: 80, robe: '#8a7aa0', obi: '#5a3d26' },
  kushi: { r: 58, sh: -176, leg: 68, bw: 44, top: '#f3ead2', hair: 'kushi', arm: 84, robe: '#f3ead2', obi: '#d9443a', sash: '#f08aa8' },
  yamato: { r: 62, sh: -192, leg: 74, bw: 50, top: '#3d6f9f', hair: 'mizura', arm: 92 },
  daida: { r: 64, sh: -194, leg: 74, bw: 54, top: '#8a6f52', hair: 'spiky', arm: 96 },
  jomon: { r: 56, sh: -168, leg: 64, bw: 46, top: '#b08a5a', hair: 'bun', arm: 82 },
  jomon2: { r: 54, sh: -164, leg: 62, bw: 44, top: '#9a7a4a', hair: 'spiky', arm: 80 },
  cyc: { r: 66, sh: -196, leg: 76, bw: 56, top: '#e8dcc0', hair: 'spiky', arm: 98 },
  sci: { r: 58, sh: -176, leg: 68, bw: 48, top: '#eeeeee', hair: 'bald', arm: 84 },
  man: { r: 58, sh: -170, leg: 66, bw: 46, top: '#5a7a9a', hair: 'bowl', arm: 82 },
  suit: { r: 58, sh: -176, leg: 72, bw: 44, top: '#3a3f4a', hair: 'bowl', arm: 86 },
  taro2: { r: 64, sh: -190, leg: 72, bw: 50, top: '#3d5f8f', hair: 'taro', arm: 92 },
  worker: { r: 58, sh: -174, leg: 68, bw: 48, top: '#f1ead8', hair: 'egy', arm: 86 },
  worker2: { r: 56, sh: -170, leg: 66, bw: 46, top: '#e9dcc0', hair: 'egy2', arm: 84 },
  pharaoh: { r: 62, sh: -186, leg: 72, bw: 50, top: '#f4e2a0', hair: 'nemes', arm: 90 },
  ninja: { r: 58, sh: -174, leg: 70, bw: 46, top: '#262a33', hair: 'hood', arm: 86 },
  farmer: { r: 58, sh: -172, leg: 68, bw: 48, top: '#7a8a5a', hair: 'kasa', arm: 84 },
  merchant: { r: 58, sh: -172, leg: 66, bw: 48, top: '#9a6a3a', hair: 'chon', arm: 84, robe: '#9a6a3a', obi: '#3a2a1a' },
  monk: { r: 58, sh: -172, leg: 66, bw: 48, top: '#6b5a7a', hair: 'bald', arm: 84, robe: '#6b5a7a', obi: '#d9a441' },
  lord: { r: 62, sh: -186, leg: 70, bw: 52, top: '#5a4a8a', hair: 'chon', arm: 90, robe: '#5a4a8a', obi: '#f6c945' },
  enjin: { r: 56, sh: -160, leg: 60, bw: 48, top: '#7a5232', hair: 'spiky', arm: 96 },
  kyujin: { r: 58, sh: -170, leg: 64, bw: 52, top: "#8a6040", hair: "spiky", arm: 88 },
  genjin: { r: 58, sh: -172, leg: 68, bw: 48, top: '#9a6a3a', hair: 'spiky', arm: 90 },
  shinjin: { r: 58, sh: -176, leg: 70, bw: 46, top: '#b8895a', hair: 'bun', arm: 86 },
  shinjin2: { r: 58, sh: -178, leg: 72, bw: 48, top: '#a07850', hair: 'bowl', arm: 88 },
  aizawa: { r: 58, sh: -176, leg: 70, bw: 46, top: '#5a6a4a', hair: 'bowl', arm: 86 },
  oni: { r: 62, sh: -190, leg: 74, bw: 56, top: '#f2c230', hair: 'oni', arm: 96, skin: '#e2574a' },
  oniB: { r: 62, sh: -190, leg: 74, bw: 56, top: '#f2c230', hair: 'oni', arm: 96, skin: '#4a8ad0' },
  smith: { r: 58, sh: -174, leg: 68, bw: 48, top: '#e9dcc0', hair: 'egy2', arm: 86, skin: '#f08a6a' },
  hanzo: { r: 60, sh: -182, leg: 70, bw: 50, top: '#3a3f4a', hair: 'chon', arm: 88 },
};
export const POSE = {
  stand: { armF: [0.2, 0.1], armB: [-0.2, -0.1], legF: [0.08, 0.04], legB: [-0.08, -0.04] },
  walk: (p, a = 1) => { const s = Math.sin(p) * a; return { legF: [0.5 * s, 0.4 * s], legB: [-0.5 * s, -0.4 * s], armF: [-0.4 * s, -0.4 * s + 0.2], armB: [0.4 * s, 0.4 * s + 0.2], bob: Math.abs(Math.cos(p)) * 5 * a }; },
  run: (p) => { const s = Math.sin(p); return { legF: [0.9 * s, 0.9 * s - Math.max(0, -s) * 1.0], legB: [-0.9 * s, -0.9 * s - Math.max(0, s) * 1.0], armF: [-0.9 * s, -0.9 * s + 1.2], armB: [0.9 * s, 0.9 * s + 1.2], bob: Math.abs(Math.cos(p)) * 12, lean: 0.2 }; },
  sit: { legF: [1.45, 0.1], legB: [1.35, 0.0], drop: 66 },
  kneel: { legF: [1.1, -1.57], legB: [0.5, -1.57], drop: 46 },
};
const HAIR = {
  egy: (r) => { shape([[-1.02 * r, 0.3 * r], [-1.05 * r, -0.4 * r], [-0.7 * r, -0.95 * r], [0, -1.08 * r], [0.75 * r, -0.9 * r], [1.03 * r, -0.36 * r], [0.6 * r, -0.42 * r], [-0.3 * r, -0.3 * r], [-0.55 * r, 0.3 * r]], '#1f1a1a', { smooth: true, w: 1 }); shape([[-1.0 * r, -0.42 * r], [1.03 * r, -0.4 * r], [1.0 * r, -0.28 * r], [-1.02 * r, -0.3 * r]], '#e9e2cf', { w: 0.7 }); },
  egy2: (r) => { shape([[-1.0 * r, 0.6 * r], [-1.08 * r, -0.4 * r], [-0.7 * r, -0.98 * r], [0, -1.1 * r], [0.75 * r, -0.92 * r], [1.03 * r, -0.3 * r], [0.7 * r, -0.4 * r], [0.2 * r, -0.36 * r], [-0.35 * r, -0.2 * r], [-0.55 * r, 0.6 * r]], '#1f1a1a', { smooth: true, w: 1 }); },
  nemes: (r, t) => { const c = G.ctx; shape([[-1.05 * r, 1.0 * r], [-1.2 * r, -0.3 * r], [-0.8 * r, -1.05 * r], [0.1 * r, -1.15 * r], [0.9 * r, -0.85 * r], [1.08 * r, -0.4 * r], [0.95 * r, -0.36 * r], [0.05 * r, -0.4 * r], [-0.45 * r, -0.1 * r], [-0.6 * r, 1.0 * r]], '#f6c945', { w: 1 });
    c.save(); c.globalAlpha = 0.9; for (let k = 0; k < 5; k++) curve([[-1.1 * r + k * 0.05 * r, -0.2 * r + k * 0.25 * r], [-0.3 * r, -0.9 * r + k * 0.26 * r], [0.8 * r, -0.8 * r + k * 0.1 * r]], { w: 2.2, color: '#2a4fa0' }); c.restore();
    shape([[0.5 * r, -1.02 * r], [0.62 * r, -1.3 * r], [0.74 * r, -1.0 * r]], '#f6c945', { w: 0.8 }); },
  hood: (r) => { const c = G.ctx; c.save(); c.beginPath(); c.arc(0, 0, r * 1.02, 0, TAU); c.clip(); c.beginPath(); c.rect(-1.2 * r, -1.2 * r, 2.4 * r, 2.4 * r); c.moveTo(0.02 * r, -0.24 * r); c.lineTo(0.02 * r, 0.14 * r); c.lineTo(1.2 * r, 0.14 * r); c.lineTo(1.2 * r, -0.24 * r); c.closePath(); c.fillStyle = '#262a33'; c.fill('evenodd'); c.restore();
    c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.lineWidth = 4.6 / (G.sc * G.camz); c.strokeStyle = INK; c.stroke(); c.restore(); shape([[-0.9 * r, -0.7 * r], [-1.5 * r, -0.95 * r], [-1.45 * r, -0.7 * r], [-0.95 * r, -0.55 * r]], '#262a33', { w: 0.8 }); },
  kasa: (r) => { shape([[-1.02 * r, 0.3 * r], [-1.05 * r, -0.4 * r], [-0.7 * r, -0.85 * r], [0.75 * r, -0.85 * r], [1.03 * r, -0.3 * r], [0.95 * r, -0.22 * r], [-0.3 * r, -0.26 * r], [-0.5 * r, 0.3 * r]], '#3a2a1a', { smooth: true, w: 1 });
    shape([[-1.7 * r, -0.45 * r], [0, -1.55 * r], [1.7 * r, -0.45 * r], [1.5 * r, -0.35 * r], [-1.5 * r, -0.35 * r]], '#d9b86a', { w: 1 }); for (let k = -3; k <= 3; k++) L([0, -1.5 * r], [k * 0.45 * r, -0.4 * r], { w: 0.35, color: '#9a7a3a' }); },
  chon: (r) => { shape([[-1.0 * r, 0.3 * r], [-1.05 * r, -0.4 * r], [-0.8 * r, -0.78 * r], [-0.5 * r, -0.62 * r], [-0.55 * r, 0.3 * r]], '#1f1a1a', { smooth: true, w: 1 }); shape([[-0.25 * r, -0.98 * r], [0.45 * r, -1.08 * r], [0.48 * r, -0.96 * r], [-0.2 * r, -0.88 * r]], '#1f1a1a', { w: 0.9 }); },
  mizura: (r, t) => { const c = G.ctx; c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip();
    shape([[-1.1 * r, 0.3 * r], [-1.1 * r, -1.2 * r], [1.1 * r, -1.2 * r], [1.1 * r, -0.45 * r], [0.75 * r, -0.55 * r], [0.35 * r, -0.62 * r], [0.05 * r, -0.66 * r], [-0.3 * r, -0.5 * r], [-0.55 * r, -0.2 * r], [-0.6 * r, 0.3 * r]], '#1f1a1a', { stroke: null }); c.restore();
    arc(0, 0, r, Math.PI * 0.6, Math.PI * 1.92, { w: 1.0 }); L([0.05 * r, -0.98 * r], [0.05 * r, -0.66 * r], { w: 0.5, color: '#555' });
    const lx = -0.78 * r, ly = 0.42 * r; E(lx, ly, 0.2 * r, 0.32 * r, '#1f1a1a', { w: 1 }); E(lx, ly, 0.08 * r, 0.16 * r, '#ffffff', { w: 0.6 }); shape([[lx - 0.2 * r, ly - 0.32 * r], [lx + 0.2 * r, ly - 0.32 * r], [lx + 0.2 * r, ly - 0.24 * r], [lx - 0.2 * r, ly - 0.24 * r]], '#f6c945', { w: 0.6 });
    if (G.hairpin) { const k = G.hairpin; c.save(); c.translate(-0.35 * r, -0.95 * r); c.rotate(-0.4); c.scale(k, k); shape([[-0.3 * r, 0], [0.3 * r, 0], [0.3 * r, -0.16 * r], [-0.3 * r, -0.16 * r]], '#d9443a', { w: 0.8 }); for (let i = -4; i <= 4; i++) L([i * 0.06 * r, 0], [i * 0.06 * r, 0.14 * r], { w: 0.5, color: '#d9443a' }); E(0, -0.08 * r, 0.06 * r, 0.05 * r, '#f6c945', { stroke: null }); c.restore(); } },
  granny: (r) => { E(-0.55 * r, -0.92 * r, 0.3 * r, 0.24 * r, '#e8e8e8', { w: 1 }); shape([[-1.02 * r, 0.25 * r], [-1.05 * r, -0.4 * r], [-0.7 * r, -0.95 * r], [0, -1.06 * r], [0.72 * r, -0.9 * r], [1.03 * r, -0.35 * r], [0.6 * r, -0.45 * r], [0.1 * r, -0.52 * r], [-0.4 * r, -0.25 * r], [-0.55 * r, 0.25 * r]], '#e8e8e8', { smooth: true, w: 1 });
    curve([[0.15 * r, 0.05 * r], [0.25 * r, 0.12 * r]], { w: 0.4 }); curve([[0.7 * r, 0.05 * r], [0.78 * r, 0.12 * r]], { w: 0.4 }); },
  kushi: (r, t) => { const sw = Math.sin(t * 1.5) * 0.04 * r;
    shape([[-0.3 * r, -1.0 * r], [-1.05 * r, -0.55 * r], [-1.12 * r, 0.3 * r], [-1.0 * r + sw, 1.3 * r], [-0.62 * r + sw, 1.35 * r], [-0.62 * r, 0.5 * r], [-0.5 * r, -0.1 * r]], '#1f1a22', { smooth: true, w: 1 });
    shape([[-1.02 * r, 0.2 * r], [-1.05 * r, -0.45 * r], [-0.7 * r, -0.95 * r], [0, -1.08 * r], [0.72 * r, -0.92 * r], [1.03 * r, -0.4 * r], [1.0 * r, 0.3 * r], [0.88 * r, 0.3 * r], [0.82 * r, -0.32 * r], [0.45 * r, -0.44 * r], [0.05 * r, -0.42 * r], [-0.3 * r, -0.22 * r], [-0.45 * r, 0.25 * r]], '#1f1a22', { smooth: true, w: 1 });
    for (let k = 0; k < 5; k++) { const a = k * TAU / 5; E(-0.55 * r + Math.cos(a) * 0.1 * r, -0.78 * r + Math.sin(a) * 0.1 * r, 0.09 * r, 0.09 * r, '#e2483d', { w: 0.5 }); } E(-0.55 * r, -0.78 * r, 0.06 * r, 0.06 * r, '#f6c945', { stroke: null });
    shape([[-0.85 * r, 0.75 * r], [-0.6 * r, 0.75 * r], [-0.6 * r, 0.86 * r], [-0.85 * r, 0.86 * r]], '#d9443a', { w: 0.5 }); },
  hime: (r, t) => { const c = G.ctx; const sw = Math.sin(t * 1.5) * 0.05 * r;
    shape([[-0.2 * r, -1.0 * r], [-1.05 * r, -0.55 * r], [-1.15 * r, 0.4 * r], [-1.1 * r + sw, 1.55 * r], [-0.55 * r + sw, 1.6 * r], [-0.6 * r, 0.6 * r], [-0.5 * r, -0.1 * r]], '#1f1a22', { smooth: true, w: 1 });
    shape([[-1.02 * r, 0.2 * r], [-1.05 * r, -0.45 * r], [-0.7 * r, -0.95 * r], [0, -1.08 * r], [0.72 * r, -0.92 * r], [1.03 * r, -0.4 * r], [1.0 * r, 0.35 * r], [0.88 * r, 0.35 * r], [0.8 * r, -0.3 * r], [0.45 * r, -0.42 * r], [0.05 * r, -0.4 * r], [-0.3 * r, -0.2 * r], [-0.45 * r, 0.25 * r]], '#1f1a22', { smooth: true, w: 1 });
    for (const [a, b] of [[-0.25, -1.12], [0.25, -1.16]]) { L([a * r, b * r + 0.1 * r], [a * r, b * r - 0.25 * r], { w: 0.7, color: '#c99a1e' }); E(a * r, b * r - 0.3 * r, 0.1 * r, 0.1 * r, '#f6c945', { w: 0.7 }); }
    shape([[-0.35 * r, -1.02 * r], [-0.25 * r, -1.3 * r], [-0.1 * r, -1.12 * r], [0, -1.38 * r], [0.1 * r, -1.12 * r], [0.25 * r, -1.3 * r], [0.35 * r, -1.02 * r]], '#f6c945', { w: 0.8 }); E(0, -1.12 * r, 0.05 * r, 0.05 * r, '#e2573f', { w: 0.5 });
    E(-0.95 * r, -0.2 * r, 0.12 * r, 0.12 * r, '#ff8aa0', { w: 0.6 }); },
  old: (r) => { E(-0.15 * r, -1.0 * r, 0.14 * r, 0.1 * r, '#f2f2f2', { w: 0.8 });
    for (const [x, y, rr] of [[-0.85 * r, -0.35 * r, 0.25 * r], [-0.95 * r, 0.05 * r, 0.22 * r], [-0.7 * r, -0.7 * r, 0.2 * r]]) E(x, y, rr, rr * 0.9, '#f2f2f2', { w: 0.8 });
    for (const x of [0.22 * r, 0.6 * r]) E(x, -0.24 * r, 0.11 * r, 0.05 * r, '#f2f2f2', { w: 0.7 });
    curve([[-0.3 * r, -0.62 * r], [-0.1 * r, -0.66 * r], [0.1 * r, -0.62 * r]], { w: 0.5 }); curve([[-0.25 * r, -0.5 * r], [0, -0.54 * r], [0.2 * r, -0.5 * r]], { w: 0.5 });
    shape([[0.02 * r, 0.32 * r], [0.25 * r, 0.5 * r], [0.45 * r, 0.44 * r], [0.68 * r, 0.5 * r], [0.9 * r, 0.3 * r], [0.85 * r, 0.8 * r], [0.6 * r, 1.25 * r], [0.45 * r, 1.55 * r], [0.3 * r, 1.2 * r], [0.05 * r, 0.8 * r]], '#f7f7f7', { smooth: true, w: 1 });
    for (const x of [0.3, 0.45, 0.6]) curve([[x * r, 0.6 * r], [x * r + 0.02 * r, 0.9 * r], [x * r - 0.02 * r, 1.15 * r]], { w: 0.4, color: '#bdbdbd' });
    E(0.45 * r, 0.42 * r, 0.06 * r, 0.03 * r, '#5a2b2b', { w: 0.6 }); },
  bald: (r) => { E(-0.85 * r, -0.1 * r, 0.2 * r, 0.25 * r, '#3a332e', { w: 0.8 }); curve([[0.1 * r, -0.55 * r], [0.3 * r, -0.6 * r]], { w: 0.5 }); },
  bun: (r) => { E(-0.4 * r, -1.0 * r, 0.32 * r, 0.26 * r, '#4a3a30', { w: 1 }); shape([[-1.02 * r, 0.3 * r], [-1.05 * r, -0.4 * r], [-0.7 * r, -0.95 * r], [0, -1.06 * r], [0.72 * r, -0.9 * r], [1.03 * r, -0.35 * r], [0.6 * r, -0.45 * r], [0, -0.5 * r], [-0.4 * r, -0.25 * r], [-0.55 * r, 0.3 * r]], '#4a3a30', { smooth: true, w: 1 }); L([-0.7 * r, -1.1 * r], [-0.1 * r, -0.92 * r], { w: 0.7, color: '#c99a1e' }); },
  taro: (r, t) => { const c = G.ctx; E(-0.15 * r, -1.02 * r, 0.2 * r, 0.15 * r, '#2b2b2b');
    c.save(); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.clip(); shape([[-1.1 * r, 0.25 * r], [-1.1 * r, -1.2 * r], [1.1 * r, -1.2 * r], [1.1 * r, -0.42 * r], [0.7 * r, -0.5 * r], [0.45 * r, -0.36 * r], [0.15 * r, -0.5 * r], [-0.2 * r, -0.38 * r], [-0.5 * r, -0.2 * r], [-0.62 * r, 0.25 * r]], '#2b2b2b', { stroke: null }); c.restore();
    arc(0, 0, r, Math.PI * 0.62, Math.PI * 1.9, { w: 1.0 }); curve([[-0.98 * r, -0.38 * r], [0, -0.62 * r], [0.95 * r, -0.4 * r]], { w: 4.2, color: INK }); curve([[-0.98 * r, -0.38 * r], [0, -0.62 * r], [0.95 * r, -0.4 * r]], { w: 3.0, color: '#f4f4f4' });
    const sw = Math.sin(t * 7) * 0.1 * r; shape([[-0.98 * r, -0.42 * r], [-1.4 * r, -0.5 * r + sw], [-1.35 * r, -0.28 * r + sw], [-0.98 * r, -0.32 * r]], '#f4f4f4', { w: 0.8 }); },
  oni: (r) => { HAIR.spiky(r); [-1, 1].forEach(k => shape([[k * 0.32 * r, -0.9 * r], [k * 0.5 * r, -1.55 * r], [k * 0.62 * r, -0.82 * r]], '#f3e6c0', { w: 1 })); },
  bowl: (r) => shape([[-1.02 * r, 0.3 * r], [-1.05 * r, -0.4 * r], [-0.7 * r, -0.95 * r], [0, -1.1 * r], [0.75 * r, -0.9 * r], [1.04 * r, -0.3 * r], [0.95 * r, -0.22 * r], [-0.3 * r, -0.26 * r], [-0.5 * r, 0.3 * r]], '#7a4a2a', { smooth: true, w: 1 }),
  spiky: (r) => shape([[-1.0 * r, 0.2 * r], [-1.1 * r, -0.4 * r], [-0.85 * r, -0.95 * r], [-0.45 * r, -1.2 * r], [-0.2 * r, -0.98 * r], [0.15 * r, -1.2 * r], [0.35 * r, -0.95 * r], [0.75 * r, -1.0 * r], [0.8 * r, -0.7 * r], [1.03 * r, -0.45 * r], [0.6 * r, -0.4 * r], [0.2 * r, -0.5 * r], [-0.2 * r, -0.35 * r], [-0.45 * r, 0.0 * r], [-0.6 * r, 0.25 * r]], '#2e2a26', { w: 1 }),
  buns: (r) => { E(-0.55 * r, -0.98 * r, 0.3 * r, 0.27 * r, '#5a3420'); E(0.38 * r, -1.05 * r, 0.3 * r, 0.27 * r, '#5a3420');
    shape([[-1.02 * r, 0.5 * r], [-1.05 * r, -0.4 * r], [-0.7 * r, -0.95 * r], [0, -1.08 * r], [0.72 * r, -0.9 * r], [1.03 * r, -0.35 * r], [0.7 * r, -0.36 * r], [0.35 * r, -0.25 * r], [0.0 * r, -0.42 * r], [-0.35 * r, -0.28 * r], [-0.5 * r, 0.1 * r], [-0.62 * r, 0.5 * r]], '#5a3420', { smooth: true, w: 1 }); },
};
function shadeClip(pathFn, fx, fy, fr) { const c = G.ctx; c.save(); pathFn(); c.clip(); c.beginPath(); c.rect(-2000, -2000, 4000, 4000); c.arc(fx, fy, fr, 0, TAU); c.fillStyle = 'rgba(0,0,0,0.17)'; c.fill('evenodd'); c.restore(); }
function face(r, fc, blink, t) {
  const c = G.ctx, ex = [0.22 * r, 0.6 * r], ey = -0.02 * r, lx = (fc.look?.[0] ?? 0.4) * 0.04 * r, ly = (fc.look?.[1] ?? 0) * 0.04 * r;
  const eyes = blink && !['happy', 'closed', 'squeeze'].includes(fc.eyes) ? 'closed' : (fc.eyes || 'normal');
  if (eyes === 'one') { E(0.42 * r, -0.05 * r, 0.24 * r, 0.22 * r, '#fff', { w: 1 }); E(0.42 * r + lx * 2, -0.05 * r + ly * 2, 0.1 * r, 0.12 * r, INK, { stroke: null }); E(0.45 * r + lx * 2, -0.1 * r + ly * 2, 0.035 * r, 0.035 * r, '#fff', { stroke: null }); L([0.15 * r, -0.32 * r], [0.68 * r, -0.28 * r], { w: 1.4 }); }
  else ex.forEach((x, i) => { const k = i ? 0.9 : 1;
    if (eyes === 'happy') return arc(x, ey + 0.05 * r, 0.08 * r, 1.1 * Math.PI, 1.9 * Math.PI, { w: 1 });
    if (eyes === 'closed') return L([x - 0.07 * r, ey], [x + 0.07 * r, ey], { w: 1 });
    if (eyes === 'squeeze') { L([x - 0.07 * r, ey - 0.06 * r], [x + 0.05 * r, ey], { w: 1 }); return L([x + 0.05 * r, ey], [x - 0.07 * r, ey + 0.06 * r], { w: 1 }); }
    if (eyes === 'wide' || eyes === 'scared') { E(x, ey, 0.12 * r * k, 0.14 * r * k, '#fff', { w: 0.8 }); return E(x + lx, ey + ly, 0.04 * r, 0.045 * r, INK, { stroke: null }); }
    const big = eyes === 'sparkle' || eyes === 'tearful' ? 1.35 : 1; E(x + lx, ey + ly, 0.055 * r * big * k, 0.085 * r * big * k, INK, { stroke: null });
    if (big > 1) E(x + lx + 0.02 * r, ey + ly - 0.035 * r, 0.022 * r, 0.022 * r, '#fff', { stroke: null });
    if (eyes === 'sparkle') sparkle(x + lx - 0.01 * r, ey + ly + 0.03 * r, 0.03 * r, '#fff');
    if (eyes === 'mean' || eyes === 'tired') { c.fillStyle = '#ffffff'; c.fillRect(x - 0.1 * r, ey - 0.12 * r, 0.2 * r, eyes === 'mean' ? 0.1 * r : 0.11 * r); L([x - 0.08 * r, ey - (eyes === 'mean' ? 0.02 : 0.01) * r], [x + 0.08 * r, ey + (eyes === 'mean' ? 0.02 : -0.01) * r], { w: 1 }); }
  });
  const b = fc.brows; if (b) ex.forEach((x, i) => { const s = i ? 1 : -1; let a = 0; if (b === 'worried') a = s * 0.4; if (b === 'angry') a = -s * 0.45; if (b === 'determined') a = -s * 0.3; const dy = b === 'up' ? -0.06 * r : 0, w = 0.08 * r;
    L([x - w * Math.cos(a), -0.2 * r + dy - w * Math.sin(a)], [x + w * Math.cos(a), -0.2 * r + dy + w * Math.sin(a)], { w: 1 }); });
  const mx = 0.45 * r, my = 0.36 * r, m = fc.mouth || 'flat', op = fc.open ?? 1;
  if (m === 'smile') arc(mx, my - 0.08 * r, 0.1 * r, 0.2 * Math.PI, 0.8 * Math.PI, { w: 1 });
  if (m === 'flat') L([mx - 0.06 * r, my], [mx + 0.06 * r, my], { w: 1 });
  if (m === 'frown') arc(mx, my + 0.08 * r, 0.08 * r, 1.2 * Math.PI, 1.8 * Math.PI, { w: 1 });
  if (m === 'wavy') curve([[mx - 0.1 * r, my], [mx - 0.05 * r, my - 0.03 * r], [mx, my + 0.02 * r], [mx + 0.05 * r, my - 0.03 * r], [mx + 0.1 * r, my + 0.01 * r]], { w: 1 });
  if (m === 'o' || m === 'whistle') E(mx + (m === 'whistle' ? 0.04 * r : 0), my, 0.035 * r, 0.045 * r * op, '#fff', { w: 0.9 });
  if (m === 'open' || m === 'scream') { const ry = (m === 'scream' ? 0.12 : 0.07) * r * op; E(mx, my + ry * 0.3, 0.07 * r, ry, '#5a2b2b', { w: 0.9 }); }
  if (m === 'grin' || m === 'laugh') { const ry = (m === 'laugh' ? 0.13 : 0.08) * r * op; c.beginPath(); c.moveTo(mx - 0.12 * r, my - 0.03 * r); c.lineTo(mx + 0.12 * r, my - 0.05 * r); c.quadraticCurveTo(mx + 0.08 * r, my + ry * 1.5, mx - 0.02 * r, my + ry * 1.2); c.quadraticCurveTo(mx - 0.11 * r, my + ry, mx - 0.12 * r, my - 0.03 * r); c.closePath(); c.fillStyle = '#5a2b2b'; c.fill(); c.lineWidth = 4.6 / (G.sc * G.camz) * Math.pow(G.camz, 0.45); c.strokeStyle = INK; c.stroke(); }
  if (m === 'smirk') curve([[mx - 0.09 * r, my], [mx + 0.02 * r, my + 0.03 * r], [mx + 0.11 * r, my - 0.05 * r]], { w: 1 });
  if (m === 'clench') { E(mx, my, 0.08 * r, 0.035 * r, '#fff', { w: 0.9 }); L([mx - 0.07 * r, my], [mx + 0.07 * r, my], { w: 0.5 }); }
  if (fc.blush) ex.forEach(x => { c.save(); c.globalAlpha = 0.45; E(x, 0.17 * r, 0.07 * r, 0.035 * r, '#ff8aa0', { stroke: null }); c.restore(); });
  if (fc.tears) ex.forEach((x, i) => { c.save(); c.globalAlpha = 0.85; const len = 0.4 * r * fc.tears; c.fillStyle = '#8fd3ff'; c.fillRect(x - 0.025 * r, ey + 0.08 * r, 0.05 * r, len); c.restore(); const ph = (t * 2.2 + i * 0.4) % 1; E(x + (i ? 1 : -1) * 0.15 * r * ph, ey + 0.08 * r + len + ph * 0.2 * r, 0.025 * r, 0.035 * r, '#8fd3ff', { w: 0.4 }); });
  if (fc.sweat) sweat(-0.6 * r, -0.5 * r, r / 80);
  if (fc.glasses) { for (const x of ex) E(x, ey, 0.15 * r, 0.13 * r, null, { w: 0.9 }); L([ex[0] + 0.15 * r, ey], [ex[1] - 0.15 * r, ey], { w: 0.7 }); L([ex[0] - 0.15 * r, ey], [-0.2 * r, ey - 0.05 * r], { w: 0.7 }); }
}
export function person(x, y, sp, o = {}) {
  const c = G.ctx, s = o.s ?? 1, f = o.f ?? 1, p = { ...POSE.stand, ...(o.pose || {}) }, t = G.t, S = SPEC[sp], r = S.r;
  c.save(); c.translate(x, y - (p.bob ?? 0) * s); c.scale(f * s, s * (o.squash ?? 1)); c.rotate(p.lean ?? o.lean ?? 0); const sc0 = G.sc; G.sc = s;
  if (o.shadow !== false) { c.save(); c.globalAlpha = 0.16; E(0, 3, S.bw * 1.3, 8, '#000', { stroke: null }); c.restore(); }
  const drop = p.drop ?? 0, hipY = -S.leg + drop, l = S.leg * 0.52;
  const leg = (a, hx) => { const k = [hx + Math.sin(a[0]) * l, hipY + Math.cos(a[0]) * l], ft = [k[0] + Math.sin(a[1]) * l, k[1] + Math.cos(a[1]) * l]; curve([[hx, hipY], k, ft], { w: 1 }); E(ft[0] + 5, ft[1], 8, 4, INK, { stroke: null }); };
  const shY = S.sh + drop, a1 = S.arm * 0.52, a2 = S.arm * 0.48;
  const arm = (a, sx) => { const e = [sx + Math.sin(a[0]) * a1, shY + 22 + Math.cos(a[0]) * a1], h = [e[0] + Math.sin(a[1]) * a2, e[1] + Math.cos(a[1]) * a2]; curve([[sx, shY + 22], e, h], { w: 1 }); return h; };
  const hands = {}; hands.back = arm(p.armB, -S.bw * 0.5); if (o.propBack) o.propBack(hands);
  if (!S.robe) { leg(p.legB, -S.bw * 0.3); leg(p.legF, S.bw * 0.25); }
  const top = shY, bot = S.robe ? drop : Math.max(hipY + 6, top + 40), bw = S.bw, bb = S.robe ? bw * 1.35 : bw;
  const body = () => { c.beginPath(); c.moveTo(-bb, bot); c.lineTo(-bw, top + bw * 0.8); c.quadraticCurveTo(-bw, top, 0, top); c.quadraticCurveTo(bw, top, bw, top + bw * 0.8); c.lineTo(bb, bot); c.closePath(); };
  body(); c.fillStyle = S.top; c.fill(); shadeClip(body, bw * 0.35, (top + bot) / 2, bw * 1.15);
  shape([[-bw * 0.28, top + 2], [bw * 0.1, top + (bot - top) * 0.42], [bw * 0.5, top + 4]], '#ffffff', { w: 0.8, close: false }); L([bw * 0.1, top + (bot - top) * 0.42], [bw * 0.35, bot], { w: 0.6 });
  if (S.robe) { c.save(); body(); c.clip(); c.fillStyle = S.obi; c.fillRect(-bb, top + (bot - top) * 0.33, bb * 2, (bot - top) * 0.14); if (S.sash) { c.globalAlpha = 0.5; for (let k = 0; k < 7; k++) E(-bb + k * bb * 0.34, top + (bot - top) * (0.62 + (k % 2) * 0.18), 9, 9, S.sash, { stroke: null }); } c.restore();
    L([bw * 0.1, top + (bot - top) * 0.47], [bb * 0.35, bot], { w: 0.6 }); }
  else { c.fillStyle = '#6b4a2e'; c.fillRect(-bw, top + (bot - top) * 0.62, bw * 2, (bot - top) * 0.1); }
  body(); c.lineWidth = 4.6 / (G.sc * G.camz) * Math.pow(G.camz, 0.45); c.strokeStyle = INK; c.stroke();
  if (o.basket) { const bx = -bw * 0.85, by = top + (bot - top) * 0.7; shape([[bx - 22, by], [bx + 20, by], [bx + 16, by + 38], [bx - 18, by + 38]], '#c9a15b', { w: 0.8 }); if (o.basket > 0) shape([[bx - 3, by], [bx - 12, by - 20], [bx + 5, by - 23], [bx + 3, by]], '#9fb7c9', { w: 0.7 }); }
  c.save(); c.translate(0, top); c.rotate(o.tilt ?? 0); c.translate(4, -r * 0.82);
  const headP = () => { c.beginPath(); c.arc(0, 0, r, 0, TAU); };
  headP(); c.fillStyle = S.skin ?? '#ffffff'; c.fill(); shadeClip(headP, 0.2 * r, -0.05 * r, 0.93 * r); headP(); c.lineWidth = 4.6 / (G.sc * G.camz) * Math.pow(G.camz, 0.45); c.strokeStyle = INK; c.stroke();
  const fc = o.face || {}; face(r, fc, o.blink ?? (((t + (o.seed ?? 0)) % 3.3) < 0.11), t); HAIR[S.hair](r, t);
  if (o.exclaim) { c.save(); c.scale(f, 1); exclaim(0, -1.45 * r, o.exclaim); c.restore(); }
  if (o.notes) { c.save(); c.scale(f, 1); for (let k = 0; k < 3; k++) { const ph = (t * 0.7 + k / 3) % 1; note(f * (0.9 * r + ph * 60), -0.8 * r - ph * 100, ph, Math.sin(t * 3 + k) * 0.3); } c.restore(); }
  if (o.sparkles) for (let k = 0; k < 4; k++) { const a = t * 2 + k * 1.57; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6 + k); sparkle(Math.cos(a) * r * 1.35, Math.sin(a) * r * 1.05 - 0.3 * r, 12 + 5 * Math.sin(t * 5 + k)); c.restore(); }
  c.restore();
  hands.front = arm(p.armF, S.bw * 0.5); if (o.propFront) o.propFront(hands);
  G.sc = sc0; c.restore(); return { hands };
}
export function turtle(x, y, o = {}) {
  const c = G.ctx, s = o.s ?? 1, f = o.f ?? 1, t = G.t, fc = o.face || {};
  c.save(); c.translate(x + (o.shake ? Math.sin(t * 60) * 3 : 0), y); c.scale(f * s, s); const sc0 = G.sc; G.sc = s;
  if (o.shadow !== false) { c.save(); c.globalAlpha = 0.16; E(0, 3, 145, 12, '#000', { stroke: null }); c.restore(); }
  const fl = o.flap ?? 0, GR = '#a9d18e';
  E(-110, -10, 40, 15, GR, { w: 0.9, rot: -0.35 + fl * 0.3 }); E(-58, -5, 30, 14, GR, { w: 0.9 });
  const ext = o.head ?? 1, hx = 120 + 75 * ext, hy = -62 - (o.lift ?? 0) * 40 + (o.bow ?? 0) * 55;
  if (ext > 0.05) { L([95, -45], [hx - 25, hy + 12], { w: 9, color: INK }); L([95, -45], [hx - 25, hy + 12], { w: 7, color: GR }); }
  const shell = () => { c.beginPath(); c.moveTo(-130, -14); c.bezierCurveTo(-126, -165, 126, -165, 130, -14); c.closePath(); };
  shell(); c.fillStyle = '#6f9a5a'; c.fill(); c.save(); shell(); c.clip(); for (const [a, b] of [[-60, -80], [0, -100], [60, -80], [-30, -35], [30, -35]]) E(a, b, 28, 22, null, { w: 0.6, stroke: '#4d7040' }); c.restore();
  shadeClip(shell, 30, -60, 125); shell(); c.lineWidth = 4.6 / (G.sc * G.camz) * Math.pow(G.camz, 0.45); c.strokeStyle = INK; c.stroke();
  shape([[-138, -22], [138, -22], [132, -4], [-132, -4]], '#e9dcb0', { w: 0.9 });
  E(86, -6, 44, 16, GR, { w: 0.9, rot: 0.25 - fl * 0.45 });
  if (ext > 0.05) { c.save(); c.translate(hx, hy); c.rotate(o.headRot ?? 0); const hp = () => { c.beginPath(); c.ellipse(0, 0, 46, 40, 0, 0, TAU); };
    hp(); c.fillStyle = GR; c.fill(); shadeClip(hp, 10, -4, 42); hp(); c.lineWidth = 4.6 / (G.sc * G.camz) * Math.pow(G.camz, 0.45); c.strokeStyle = INK; c.stroke();
    const eyes = fc.eyes || 'normal', bl = ((t + 1.3) % 3.6) < 0.11 && !['happy', 'closed'].includes(eyes);
    for (const ex of [6, 28]) { if (eyes === 'happy') { arc(ex, -4, 7, 1.1 * Math.PI, 1.9 * Math.PI, { w: 1 }); continue; } if (bl || eyes === 'closed') { L([ex - 6, -6], [ex + 6, -6], { w: 1 }); continue; }
      const big = eyes === 'tearful' ? 1.4 : 1; E(ex + (fc.look?.[0] ?? 0) * 3, -6, 4 * big, 6.5 * big, INK, { stroke: null }); if (big > 1) E(ex + 1.5, -9, 1.8, 1.8, '#fff', { stroke: null }); }
    const b = fc.brows; if (b) for (const [ex, sd] of [[6, -1], [28, 1]]) { const a = b === 'worried' ? sd * 0.4 : 0; L([ex - 7 * Math.cos(a), -22 - 7 * Math.sin(a)], [ex + 7 * Math.cos(a), -22 + 7 * Math.sin(a)], { w: 1 }); }
    const m = fc.mouth || 'smile'; if (m === 'smile') arc(20, 8, 9, 0.2 * Math.PI, 0.8 * Math.PI, { w: 1 }); if (m === 'grin') E(20, 12, 9, 7, '#5a2b2b', { w: 0.9, a0: 0, a1: Math.PI }); if (m === 'wavy') curve([[8, 16], [13, 12], [18, 17], [23, 12], [28, 16]], { w: 1 });
    if (fc.blush) { c.save(); c.globalAlpha = 0.45; E(0, 8, 7, 4, '#ff8aa0', { stroke: null }); E(34, 8, 6, 4, '#ff8aa0', { stroke: null }); c.restore(); }
    if (fc.tears) for (const ex of [6, 28]) { c.save(); c.globalAlpha = 0.85; c.fillStyle = '#8fd3ff'; c.fillRect(ex - 2.5, 2, 5, 32 * fc.tears); c.restore(); const ph = (t * 2.5 + ex) % 1; E(ex + (ex > 10 ? 1 : -1) * 15 * ph, 34 * fc.tears + ph * 20, 2.5, 3.5, '#8fd3ff', { w: 0.4 }); }
    if (o.sparkles) for (let k = 0; k < 3; k++) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6 + k); sparkle(-45 + k * 45, -62 - (k % 2) * 18, 11); c.restore(); }
    c.restore(); }
  else for (const ex of [120, 132]) E(ex, -40, 3, 5, INK, { stroke: null });
  if (o.shake) { c.save(); c.globalAlpha = 0.7; for (let k = 0; k < 3; k++) curve([[-150 - k * 12, -120 + k * 30], [-160 - k * 12, -105 + k * 30], [-150 - k * 12, -90 + k * 30]], { w: 0.8 }); c.restore(); }
  G.sc = sc0; c.restore();
}
