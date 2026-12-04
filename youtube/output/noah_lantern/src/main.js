// ノアの方舟 — 紙の灯籠 (Paper-cut Lightbox), 15 s test. One continuous shot inside one lit box.
// Back → front: sky (storm indigo / dawn gold) · rainbow · far clouds · far sea · near clouds · lightning · mid sea · ARK · dove · front seas · rain · title strip · the box itself.
import * as THREE from 'three';
import { Pipe } from './post.js';
import { stage, aim } from './stage.js';
import { sheet, skyPanel, text } from './paper.js';
import { mulberry, lerp, clamp, TAU, ss, seg, eio, eo, track, vnoise } from './lib.js';
import { DUR, T } from './story.js';

const Q = new URLSearchParams(location.search), SSAA = +(Q.get('ssaa') || 2);
const PAPER = '#9a9a9a', BASE = new THREE.Color(PAPER).r;
const tint = (m, hex, k = 1) => m.material.color.set(hex).multiplyScalar(k / BASE);
const cut = (x, fn) => { x.save(); x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.strokeStyle = '#000'; fn(); x.restore(); };
const JP = '"Shippori Mincho"', EN = '"Cormorant Garamond"';

function glowDisc(r, col) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.ShaderMaterial({ uniforms: { col: { value: new THREE.Color(col) }, k: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: 'varying vec2 vUv; uniform vec3 col; uniform float k; void main(){ float r = length(vUv - .5) * 2.; gl_FragColor = vec4(col * k * (pow(max(0., 1. - r), 3.) * .9 + pow(max(0., 1. - r * 4.), 2.) * .8), 1.); }' }));
  m.renderOrder = 12; m.userData.set = k => { m.material.uniforms.k.value = k; }; return m;
}

// —— cut-paper drawings ——
const W = .62;   // layer width (the box opening is .5 × .28)
function seaBand(x, base, A, k, ph, seed, foam) {   // sharp crests, round troughs; foam curls cut under the crests
  const f = u => base + A * (1 - Math.pow(Math.abs(Math.sin(u * k + ph)), .6)) + A * .25 * Math.sin(u * k * .37 + seed);
  x.beginPath(); x.moveTo(-W / 2, -.2); for (let u = -W / 2; u <= W / 2 + .001; u += .001) x.lineTo(u, f(u)); x.lineTo(W / 2, -.2); x.closePath(); x.fill();
  if (foam) cut(x, () => { x.lineWidth = .0007; x.lineCap = 'round'; const R = mulberry(seed);
    for (let n = Math.floor(-W / 2 * k / Math.PI) - 1; n * Math.PI / k < W / 2; n++) { const u = (n * Math.PI - ph) / k; if (u < -W / 2 || u > W / 2) continue;
      for (let j = 0; j < 2; j++) { const r = A * (.55 + j * .5); x.beginPath(); x.arc(u + A * .5, f(u) - A * (.55 + j * .55), r, Math.PI * .55, Math.PI * 1.35); x.stroke(); }
      x.beginPath(); x.moveTo(u - A * 1.6 * R(), f(u) - A * 2.6); x.lineTo(u + A * 1.8, f(u) - A * 2.6); x.stroke(); } });
}
function cloudBank(x, bottom, seed, puff) {   // a bank of round puffs hanging from the top; carved swirl slits
  const R = mulberry(seed);
  x.beginPath(); x.roundRect(-W / 2 + .02, bottom + puff, W - .04, .3, .03); x.fill();
  for (let u = -W / 2 + .03; u < W / 2 - .02; u += puff * (.9 + R() * .6)) { const r = puff * (.8 + R() * .9); x.beginPath(); x.arc(u, bottom + r * .9 + R() * .006, r, 0, TAU); x.fill(); }
  cut(x, () => { x.lineWidth = .0008; x.lineCap = 'round'; for (let i = 0; i < 22; i++) { const u = -W / 2 + R() * W, y = bottom + puff * (1.3 + R() * 2.5), r = puff * (.4 + R() * .5);
    x.beginPath(); x.arc(u, y, r, Math.PI * (.1 + R() * .3), Math.PI * (1 + R() * .5)); x.stroke(); } });
}
// the ark, local coordinates: keel at y = −.04 (the anchor), deck −.012, cabin roof up to .034
const WIN = [-.006, -.003, .012, .011];   // the one lit window (x, y, w, h)
function ark(x) {
  x.beginPath(); x.moveTo(-.104, .004); x.quadraticCurveTo(-.09, -.038, -.05, -.04); x.lineTo(.05, -.04); x.quadraticCurveTo(.09, -.038, .104, .004);
  x.lineTo(.088, -.012); x.lineTo(-.088, -.012); x.closePath(); x.fill();
  x.fillRect(-.058, -.013, .116, .03);                                                         // cabin
  x.beginPath(); x.moveTo(-.07, .017); x.lineTo(.07, .017); x.lineTo(.046, .034); x.lineTo(-.046, .034); x.closePath(); x.fill();   // roof
  cut(x, () => {
    x.lineWidth = .0008;
    for (const [y, a] of [[-.019, .082], [-.026, .074], [-.033, .062]]) { x.beginPath(); x.moveTo(-a, y); x.lineTo(a, y); x.stroke(); }   // hull planks
    for (const u of [-.045, -.015, .015, .045]) { x.beginPath(); x.moveTo(u, -.0125); x.lineTo(u + .002, -.039); x.stroke(); }
    x.lineWidth = .0006; for (let y = .021; y < .033; y += .0045) { x.beginPath(); x.moveTo(-.06 + (y - .017) * 1.3, y); x.lineTo(.06 - (y - .017) * 1.3, y); x.stroke(); }   // roof boards
    x.lineWidth = .0007; x.strokeRect(-.045, -.011, .016, .019); x.strokeRect(.03, -.008, .011, .01);   // door outline, a shuttered window
    x.beginPath(); x.moveTo(.0355, -.008); x.lineTo(.0355, .002); x.stroke();
  });
  x.save(); x.fillStyle = '#c8a070'; x.fillRect(WIN[0], WIN[1], WIN[2], WIN[3]); x.restore();   // window pane: pale paper, lit by the glow map
  cut(x, () => { x.lineWidth = .0008; x.beginPath(); x.moveTo(0, WIN[1]); x.lineTo(0, WIN[1] + WIN[3]); x.moveTo(WIN[0], WIN[1] + WIN[3] / 2); x.lineTo(WIN[0] + WIN[2], WIN[1] + WIN[3] / 2); x.stroke(); });
}
function dove(x, up) {   // facing right; body .022 long; wings up or down
  x.beginPath(); x.ellipse(0, 0, .0105, .0042, -.08, 0, TAU); x.fill();
  x.beginPath(); x.arc(.0095, .0028, .0032, 0, TAU); x.fill();                                  // head
  x.beginPath(); x.moveTo(.0122, .0034); x.lineTo(.0152, .0024); x.lineTo(.0122, .0018); x.closePath(); x.fill();   // beak
  x.beginPath(); x.moveTo(-.008, .0006); x.lineTo(-.0165, .0038); x.lineTo(-.0165, -.0032); x.lineTo(-.008, -.0016); x.closePath(); x.fill();   // tail
  x.beginPath();
  if (up) { x.moveTo(-.004, .002); x.quadraticCurveTo(-.006, .012, -.002, .0175); x.quadraticCurveTo(.002, .011, .005, .002); }
  else { x.moveTo(-.004, -.0005); x.quadraticCurveTo(-.004, -.01, .0005, -.0145); x.quadraticCurveTo(.003, -.007, .005, -.0005); }
  x.closePath(); x.fill();
  // the olive sprig in the beak
  x.lineWidth = .0006; x.strokeStyle = x.fillStyle; x.beginPath(); x.moveTo(.0145, .0022); x.lineTo(.019, .0002); x.stroke();
  for (const [a, b] of [[.0165, .0016], [.0182, .0008]]) { x.beginPath(); x.ellipse(a, b - .0012, .0011, .0005, -.6, 0, TAU); x.fill(); }
  cut(x, () => { x.beginPath(); x.arc(.0103, .0034, .0006, 0, TAU); x.fill(); });                // eye
}
function bolt(x, seed) {
  const R = mulberry(seed); let px = 0, py = .14;
  x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = .0022; x.beginPath(); x.moveTo(px, py);
  while (py > -.02) { px += (R() - .5) * .03; py -= .012 + R() * .014; x.lineTo(px, py); } x.stroke();
}

export function build() {
  const S = stage({ light: [-.02, .01, -.135], lightR: .2, lightCol: '#9fb2ec', key: 1, keyCol: '#bcc8ff', amb: .2, ambCol: '#4a5a98', floor: .3,
    keyPos: [-.04, .3, .3], keyTarget: [0, -.03, -.09], keyAngle: .62, bg: '#050307' });
  const { U } = S;
  const skyA = S.add(skyPanel({ w: .64, h: .43, z: -.142, stops: [[0, '#070b24'], [.4, '#16245a'], [.72, '#34478a'], [.88, '#5a6aa8'], [1, '#6a78b0']], gain: 1 }));
  const skyB = S.add(skyPanel({ w: .64, h: .43, z: -.1415, stops: [[0, '#3a3a78'], [.38, '#8a6a96'], [.62, '#e0a070'], [.8, '#f6cf8c'], [1, '#fbe6b4']], gain: 1 }));
  skyB.material.transparent = true; skyB.material.opacity = 0;
  // the rainbow: six bands of coloured tissue, written in from its left end
  const RBX = .05, RBY = -.07, RW = .38;
  const rainbow = S.add(sheet({ U, w: RW, h: .22, ax: -RW / 2, x: RBX, y: RBY + .09, z: -.136, trans: .9, shadow: false, recv: false, ppm: 3200, finish: { rim: .2, under: .1 },
    draw: x => { const cols = ['#c8584e', '#d89052', '#dcc670', '#7ea86c', '#5c84b4', '#7c64a4']; x.lineWidth = .0072;
      cols.forEach((c, i) => { x.strokeStyle = c; x.beginPath(); x.arc(0, -.09, .175 - i * .0072, Math.PI * .02, Math.PI * .98); x.stroke(); }); } }));
  rainbow.material.color.setScalar(.95);
  rainbow.userData.reveal = k => { k = clamp(k, .0001, 1); rainbow.scale.x = k; rainbow.material.map.repeat.x = k; rainbow.visible = k > .002; };
  const cloudFar = S.add(sheet({ U, w: W, h: .34, z: -.128, trans: .7, ppm: 2600, shadow: false, draw: x => { x.fillStyle = PAPER; cloudBank(x, .052, 4, .02); } }));
  const seaFar = S.add(sheet({ U, w: W, h: .34, z: -.118, trans: .6, ppm: 2800, draw: x => { x.fillStyle = PAPER; seaBand(x, -.036, .004, 60, 0, 2, false); } }));
  const cloudNear = S.add(sheet({ U, w: W, h: .34, z: -.104, trans: .45, ppm: 3000, draw: x => { x.fillStyle = PAPER; cloudBank(x, .078, 9, .026); } }));
  const bolts = [[-.13, 3], [.12, 8]].map(([bx, sd]) => S.add(sheet({ U, w: .08, h: .2, x: bx, y: .02, z: -.11, trans: .3, shadow: false, recv: false, ppm: 3000, glow: 0, glowCol: '#e6eeff', glowRes: 1,
    draw: x => { x.strokeStyle = '#d8e0ff'; bolt(x, sd); }, glowDraw: g => { g.fillStyle = '#000'; g.fillRect(-.04, -.1, .08, .2); g.strokeStyle = '#fff'; bolt(g, sd); } })));
  const seaMid = S.add(sheet({ U, w: W, h: .34, z: -.09, trans: .35, ppm: 3600, draw: x => { x.fillStyle = PAPER; seaBand(x, -.062, .011, 34, .6, 5, true); } }));
  const ARK = [-.02, -.07];
  const arkM = S.add(sheet({ U, w: .22, h: .09, ay: -.04, x: ARK[0], y: ARK[1], z: -.075, trans: .1, glow: 2.6, glowCol: '#ffc06a', ppm: 9000, glowRes: 1,
    draw: x => { x.fillStyle = PAPER; ark(x); }, glowDraw: g => { g.fillStyle = '#000'; g.fillRect(-.11, -.045, .22, .09); g.fillStyle = '#fff'; g.fillRect(WIN[0], WIN[1], WIN[2], WIN[3]); } }));
  arkM.position.set(ARK[0], ARK[1], -.075);
  const winGlow = S.add(glowDisc(.03, '#ffc878'));
  const flash = S.add(glowDisc(.09, '#ffd89a'));
  const doves = [true, false].map(up => S.add(sheet({ U, w: .04, h: .04, z: -.071, trans: .55, shadow: true, recv: false, ppm: 16000, finish: { rim: .5, under: .2 }, draw: x => { x.fillStyle = PAPER; dove(x, up); } })));
  const seaFront = S.add(sheet({ U, w: W, h: .34, z: -.06, trans: .15, ppm: 4000, draw: x => { x.fillStyle = PAPER; seaBand(x, -.086, .013, 27, 2.1, 7, true); } }));
  const seaNear = S.add(sheet({ U, w: W, h: .34, z: -.04, trans: .05, ppm: 4000, shadow: false, draw: x => { x.fillStyle = PAPER; seaBand(x, -.118, .014, 21, 4.0, 11, true); } }));
  // rain: two tall sheets of slanted slits; the pattern repeats every .34 m so the fall can wrap
  const rain = [0, 1].map(j => S.add(sheet({ U, w: W, h: .68, z: -.024 + j * .006, trans: .35, shadow: false, recv: false, ppm: 2400, finish: { grain: false, rim: 0, under: 0 },
    draw: x => { x.strokeStyle = PAPER; x.lineWidth = .0006 + j * .0002; x.lineCap = 'round'; const R = mulberry(20 + j);
      for (let i = 0; i < 150; i++) { const u = (R() - .5) * W, y = -R() * .34, l = .012 + R() * .014;
        for (const dy of [0, .34]) { x.beginPath(); x.moveTo(u, y + dy); x.lineTo(u - l * .22, y + dy - l); x.stroke(); } } } })));
  // the title: a cream strip that grows from its left edge
  const TW = .104, TH = .03;
  const title = S.add(sheet({ U, w: TW, h: TH, ax: -TW / 2, x: .02, y: -.112, z: -.032, trans: .4, shadow: false, recv: false, ppm: 14000, finish: { rim: .45, under: .2 },
    draw: c => { c.fillStyle = '#efdcae'; c.beginPath(); c.moveTo(-TW / 2, -TH / 2); c.lineTo(TW / 2 - TH * .22, -TH / 2); c.lineTo(TW / 2, 0); c.lineTo(TW / 2 - TH * .22, TH / 2); c.lineTo(-TW / 2, TH / 2); c.closePath(); c.fill();
      c.fillStyle = '#b3302a'; c.fillRect(-TW / 2 + TH * .2, -TH * .28, TH * .56, TH * .56);
      text(c, '舟', -TW / 2 + TH * .48, -TH * .01, TH * .4, JP, { fill: '#f7e6c8', weight: 800 });
      text(c, 'ノアの方舟', .006, .0035, TH * .44, JP, { fill: '#2a1d14', weight: 800 });
      text(c, "NOAH'S  ARK", .006, -.0085, TH * .22, EN, { fill: '#5a3e2a', weight: 700 }); } }));
  title.material.color.setScalar(1.12);
  title.userData.reveal = k => { k = clamp(k, .0001, 1); title.scale.x = k; title.material.map.repeat.x = k; title.visible = k > .002; };
  // the box: a dark wooden frame around the opening, walls, back, and the table it stands on
  const frame = S.add(sheet({ U, w: .66, h: .44, z: .006, trans: 0, shadow: false, recv: false, ppm: 1600, finish: { rim: .25, under: .3 },
    draw: x => { x.fillStyle = PAPER; x.fillRect(-.33, -.22, .66, .44); cut(x, () => x.fillRect(-.25, -.14, .5, .28));
      x.save(); x.strokeStyle = '#000'; x.globalAlpha = .25; x.lineWidth = .002; x.strokeRect(-.265, -.155, .53, .31); x.restore(); } }));
  tint(frame, '#5a3a24');
  const wood = new THREE.MeshStandardMaterial({ color: '#4a2e1c', roughness: .75 });
  for (const [p, s] of [[[0, .215, -.073], [.66, .01, .158]], [[0, -.215, -.073], [.66, .01, .158]], [[-.325, 0, -.073], [.01, .44, .158]], [[.325, 0, -.073], [.01, .44, .158]], [[0, 0, -.152], [.66, .44, .01]]]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(...s), wood); b.position.set(...p); b.receiveShadow = true; S.add(b);
  }
  const table = new THREE.Mesh(new THREE.PlaneGeometry(4, 3), new THREE.MeshStandardMaterial({ color: '#3a2416', roughness: .6 }));
  table.rotation.x = -Math.PI / 2; table.position.set(0, -.22, .4); table.receiveShadow = true; S.add(table);
  const spill = new THREE.PointLight('#ffc88a', 0, 1.4, 1.2); spill.position.set(0, -.02, .32); S.add(spill);
  const pool = S.add(glowDisc(.3, '#ffb868')); pool.rotation.x = -Math.PI / 2; pool.position.set(0, -.218, .14); pool.scale.set(1.3, .8, 1);

  tint(seaFar, '#3e4c84'); tint(cloudFar, '#2c3562'); tint(cloudNear, '#1a2148'); tint(seaMid, '#1e2a5a'); tint(arkM, '#141a36'); doves.forEach(m => tint(m, '#e6dcc8', .9));
  tint(seaFront, '#0f1636'); tint(seaNear, '#060a20'); rain.forEach((m, j) => tint(m, j ? '#8a9ad0' : '#6070a8')); bolts.forEach(m => tint(m, '#c8d4ff'));

  const cool = new THREE.Color('#9fb2ec'), warm = new THREE.Color('#ffd49a'), keyC = new THREE.Color('#bcc8ff'), keyW = new THREE.Color('#ffe6c4');
  const ambC = new THREE.Color('#4a5a98'), ambW = new THREE.Color('#9a7a78');
  const flashAt = t => { let f = 0; for (const t0 of T.flash) { const d = t - t0; if (d < 0 || d > .6) continue;
    f = Math.max(f, (d < .05 ? 1 : d < .1 ? .25 : d < .18 ? .85 : d < .24 ? .3 : .55) * Math.exp(-d * 6)); } return f; };
  const V = new THREE.Vector3();
  const dovePath = track([[T.doveOut, [0, 0, .35]], [T.doveOut + .5, [.035, .022, .8]], [T.doveOut + 1.4, [.1, .06, 1]], [T.doveOut + 2.3, [.16, .088, 1]], [T.doveOut + 3.2, [.21, .1, 1]]]);
  const rainY = (t, j) => {   // the rain sheet's centre: falls in from above, falls (wrapping), then falls away
    const v = .42 + j * .08, t0 = T.rain[0] + j * .15, P0 = .52;
    const yAt = tt => { const d = v * (tt - t0); const p = P0 - d; return p > .17 ? p : .17 - ((d - (P0 - .17)) % .34); };
    return t < T.rainOff[0] ? yAt(Math.max(t, t0 - 1)) : yAt(T.rainOff[0]) - v * 1.3 * (t - T.rainOff[0]);
  };
  return {
    S,
    update(t) {
      const fl = flashAt(t), hush = 1 - .0 * fl;
      const st = ss(seg(t, 2.6, 3.6)) * (1 - .75 * ss(seg(t, T.calm[0], T.calm[1])));   // storm strength
      const gold = ss(seg(t, T.gold[0], T.gold[1]));
      // lamp on: the sky first, then the paper, then the top light, then the one window
      const sk = ss(seg(t, T.sky[0], T.sky[1])), lit = ss(seg(t, T.lit[0], T.lit[1])), ky = ss(seg(t, T.key[0], T.key[1]));
      skyA.material.color.setScalar((1.25 + 2.2 * fl) * sk * (1 - gold * .3));
      skyB.material.opacity = gold; skyB.material.color.setScalar(sk * (1 + .15 * gold));
      U.uLit.value = lit * (.9 + 1.3 * fl + .25 * gold) * hush;
      U.uLightCol.value.copy(cool).lerp(warm, gold);
      S.key.intensity = ky * (1.0 + 1.6 * fl + .3 * gold); S.key.color.copy(keyC).lerp(keyW, gold);
      S.amb.intensity = ky * (.22 + .2 * gold); S.amb.color.copy(ambC).lerp(ambW, gold);
      bolts.forEach((b, i) => { const on = Math.abs(t - T.flash[i]) < .3 && fl > .2; b.visible = on; b.material.emissiveIntensity = 4 * fl; });
      // sea: each layer sways on its own phase; the ark rocks on its keel
      const sw = (i, a) => lerp(.25, 1, st) * a;
      seaFar.position.x = sw(0, .004) * Math.sin(t * 1.1); seaMid.position.set(sw(1, .012) * Math.sin(t * 1.5 + 1), sw(1, .004) * Math.sin(t * 2.2), -.09);
      seaFront.position.set(sw(2, .016) * Math.sin(t * 1.7 + 2.3), sw(2, .005) * Math.sin(t * 2.5 + 1), -.06);
      seaNear.position.set(sw(3, .02) * Math.sin(t * 1.3 + 4), sw(3, .006) * Math.sin(t * 2.1 + 2), -.04);
      arkM.rotation.z = lerp(.012, .075, st) * Math.sin(t * 1.9 + .4) + .01 * Math.sin(t * .7);
      arkM.position.set(ARK[0] + .004 * Math.sin(t * .5), ARK[1] + lerp(.002, .007, st) * Math.sin(t * 2.3 + 1), -.075);
      const win = ss(seg(t, T.win, T.win + .45)), burst = Math.exp(-Math.max(0, t - T.burst) * 2.2) * ss(seg(t, T.burst - .15, T.burst));
      arkM.material.userData.u.uGlowLit.value = win * (1 + .06 * Math.sin(t * 8.3) * Math.sin(t * 3.7) + 1.6 * burst);
      arkM.updateMatrixWorld(); V.set(WIN[0] + WIN[2] / 2, WIN[1] + WIN[3] / 2 + .04, 0); arkM.localToWorld(V);
      winGlow.position.set(V.x, V.y, -.0745); winGlow.userData.set(.45 * win * (1 + .2 * gold));
      flash.position.set(V.x, V.y, -.0744); flash.userData.set(2.2 * burst);
      // the dove: out of the window in the burst, up and away to the right
      const dk = t >= T.doveOut;
      const [dx, dy, ds] = dovePath(t), flap = Math.floor((t - T.doveOut) * 9) % 2 === 0;
      doves.forEach((m, i) => { m.visible = dk && (i === 0) === flap; m.position.set(V.x + dx, V.y + dy + (i ? -.002 : 0), -.071); m.scale.setScalar(ds); m.rotation.z = .25 * Math.exp(-(t - T.doveOut) * .8); });
      // the clouds part: the far bank slides left, the near bank right
      const cl = eio(seg(t, T.clouds[0], T.clouds[1]));
      cloudFar.visible = cl < .999; cloudNear.visible = eio(seg(t, T.clouds[0] + .3, T.clouds[1] + .3)) < .999;
      cloudFar.position.set(-.7 * cl + .004 * Math.sin(t * .6), .03 * cl, -.128); cloudNear.position.set(.72 * eio(seg(t, T.clouds[0] + .3, T.clouds[1] + .3)) + .005 * Math.sin(t * .8 + 1), .02 * cl, -.104);
      rain.forEach((m, j) => { m.position.set(.006 * Math.sin(t * .9 + j), rainY(t, j), -.024 + j * .006); m.visible = t > T.rain[0] - .2 && m.position.y > -.55; });
      rainbow.userData.reveal(eo(seg(t, T.rainbow[0], T.rainbow[1])));
      title.userData.reveal(eo(seg(t, T.title[0], T.title[1])));
      // camera: slow dolly in → hold through the storm → drift right with the dove → ease back → pull out of the box
      const a = eio(seg(t, 0, 3)), b = eio(seg(t, T.doveOut, 10)), c = eio(seg(t, 10, 13.2)), d = eio(seg(t, T.pull[0], T.pull[1]));
      let p = [-.02, -.028, lerp(.47, .38, a), -.02, -.035, -.08];
      p = p.map((v, i) => v + [.075, .025, 0, .08, .03, 0][i] * b);
      p = p.map((v, i) => lerp(v, [.025, -.005, .48, .025, -.012, -.08][i], c));
      p = p.map((v, i) => lerp(v, [0, .1, 1.12, 0, -.03, -.07][i], d));
      aim(S.cam, p, t, { hand: lerp(.0006, .0012, st) * (1 - d) });
      spill.intensity = 3.2 * d * (.9 + .1 * Math.sin(t * 6)); pool.userData.set(.6 * d);
      this._f = Math.hypot(p[2] + .075, p[1] - p[4]) * (1 - d) + d * (Math.hypot(p[2] - .006, p[1]));
      this._d = d; this._fade = 1 - ss(seg(t, T.fade[0], T.fade[1]));
    },
    post() { return { focus: this._f, aper: lerp(9, 3, this._d), maxCoc: 10, bloom: { strength: .32, radius: .55, threshold: 1.1 } }; },
    grade() { return { expo: 1.0, vig: lerp(.42, .55, this._d), sat: 1.05, contrast: .12, lift: [0, .003, .016], gain: [1.0, 1.0, .98], fade: this._fade }; },
  };
}

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(SSAA); renderer.setSize(1920, 1080, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
const pipe = new Pipe(renderer, 1920, 1080, SSAA);
await Promise.all([document.fonts.load(`800 40px ${JP}`, 'ノアの方舟'), document.fonts.load(`700 40px ${EN}`, 'NOAH')]);
const shot = build();
window.DUR = DUR;
window.render = t => { shot.update(t); pipe.shot(shot.S.scene, shot.S.cam, shot.post(), pipe.rtA); pipe.final({ ...shot.grade(), fade: shot.grade().fade * ss(clamp(t / .3)) }); };
window.READY = true;
