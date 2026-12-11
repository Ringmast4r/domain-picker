// The README's moving picture: the Ringmast4r top hat turns in the middle of a ring of fifteen domain endings, and a lime frame
// steps from one ending to the next, the way the worksheet is worked down. The ending it lands on takes its mark, lime for
// available, red and struck through for taken, and keeps it for a while before it goes back to unchecked. The marks are part of
// the drawing: nothing here was looked up.
//
// The hat is the one from the Ringmast4r profile page (same proportions, measured from the brand photo of the hat). The ring of
// endings is modelled here, in code: twelve endings from the page's registrar list and three internationalised ones from the IANA
// root, each with the line the page shows beside it (its type, or the xn-- form).
//
// Everything repeats after exactly one loop, so the last frame meets the first: the hat turns once and the frame goes once round.
//
// The canvas is TRANSPARENT; render_hero.py adds the ground, the reflection, the glow and the type.
// window.renderFrame(phase, layer): 'solid' = hat and ring; 'mirror' = the same, upside down under the floor; 'fx' = rings on the
// floor and sparks (hidden where something solid is in front of them).
// The endings are set in DM Mono (vendor/fonts); the three in other scripts are drawn with the computer's own fonts.

import * as THREE from 'three';

const q = new URLSearchParams(location.search);
const W = +(q.get('w') || 1200), H = +(q.get('h') || 630);
const TAU = Math.PI * 2, ACCENT = 0xAEEA00;
const FLOOR = -1.22;
const canvas = document.getElementById('hero');
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: false });
renderer.setPixelRatio(1);
renderer.setSize(W, H, false);
renderer.setClearColor(0x000000, 0);
renderer.autoClear = false;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(24, W / H, 0.1, 100);
camera.position.set(0, 2.25, 9.3);
camera.lookAt(0, -0.42, 0);
camera.updateMatrixWorld();
const world = new THREE.Group(); scene.add(world);            // everything solid; mirrored for the reflection

// ---------- light: a dark room, a warm box above, lime strips left and right, a pale light from behind ----------
function stageEnv() {
  const env = new THREE.Scene();
  env.add(new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.013, 0.015, 0.011), side: THREE.BackSide })));
  const card = (w, h, x, y, z, rgb, k) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(...rgb).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  };
  card(7, 7, 0, 11, 1, [1, 0.96, 0.90], 3.4);
  card(9, 2.2, 0, 3.2, 12, [1, 0.94, 0.86], 2.0);
  card(3, 6, -8, 2, 7, [0.97, 1, 0.92], 1.9);
  card(1.4, 12, 9, 1, 2, [0.55, 0.92, 0.05], 3.4);
  card(1.4, 12, -9, 1, -2, [0.48, 0.82, 0.04], 2.8);
  card(4, 8, 3, 3, -10, [0.9, 1, 0.78], 2.0);
  card(20, 6, 0, -9, 0, [0.05, 0.08, 0.012], 1);
  const pm = new THREE.PMREMGenerator(renderer);
  const tex = pm.fromScene(env, 0.02).texture;
  pm.dispose();
  return tex;
}
scene.environment = stageEnv();
const key = new THREE.SpotLight(0xfff1dc, 80, 30, 0.5, 0.6, 1.2); key.position.set(0.5, 9, 3.5); key.target.position.set(0, 0, 0);
const rimB = new THREE.DirectionalLight(0xa6dc1e, 1.5); rimB.position.set(5, 2, -4);
const rimW = new THREE.DirectionalLight(0xf0ffd8, 1.4); rimW.position.set(-4, 4, -5);
scene.add(key, key.target, rimB, rimW);

const M = o => new THREE.MeshPhysicalMaterial(o);
const gold = M({ color: 0xd9a64e, metalness: 1, roughness: 0.28, envMapIntensity: 1.25 });
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// ---------- the hat (from the Ringmast4r profile page; crown base radius 1, brim at y = 0) ----------
const HAT_SCALE = 0.66, HAT_Y = -0.58;
const CH = 1.62, TOP = 1.245, BRIM = 1.5;
const rc = y => 1 + (TOP - 1) * Math.pow(Math.max(0, y) / CH, 1.35);
const spin = new THREE.Group(); world.add(spin);
const hat = new THREE.Group(); hat.scale.setScalar(HAT_SCALE); spin.add(hat);
const feltTop = M({ color: 0x070709, roughness: 0.85, sheen: 0.5, sheenColor: 0x24222a, sheenRoughness: 0.6, envMapIntensity: 0.6, side: THREE.DoubleSide });
const felt = M({ color: 0x0b0b0e, roughness: 0.78, sheen: 1, sheenColor: 0x4a4650, sheenRoughness: 0.45, envMapIntensity: 0.9, side: THREE.DoubleSide });
const satin = M({ color: 0xa00c14, roughness: 0.32, sheen: 0.5, sheenColor: 0xd83a3a, sheenRoughness: 0.35, clearcoat: 0.2, clearcoatRoughness: 0.3,
  anisotropy: 0.75, anisotropyRotation: Math.PI / 2, envMapIntensity: 0.75 });
const goldCord = M({ color: 0xc89a4c, metalness: 0.85, roughness: 0.45, envMapIntensity: 1.1 });
const socket = M({ color: 0x050403, roughness: 0.6 });

function crown() {
  const pts = [];
  for (let i = 0; i <= 60; i++) { const y = -0.02 + (CH - 0.05 + 0.02) * i / 60; pts.push(new THREE.Vector2(rc(y), y)); }
  const f = 0.05, cx = rc(CH) - f, cy = CH - f;
  for (let i = 1; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push(new THREE.Vector2(cx + f * Math.cos(a), cy + f * Math.sin(a))); }
  const lid = [new THREE.Vector2(cx, CH)];
  for (let i = 1; i <= 12; i++) { const r = cx * (1 - i / 12); lid.push(new THREE.Vector2(r, CH + 0.012 * Math.sin(i / 12 * Math.PI / 2))); }
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 192), felt), new THREE.Mesh(new THREE.LatheGeometry(lid, 192), feltTop));
  return g;
}
const brimTop = r => 0.16 * Math.pow((r - 0.96) / (BRIM - 0.96), 2.6);
function brim() {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const r = 0.96 + (BRIM - 0.96) * i / 40; pts.push(new THREE.Vector2(r, brimTop(r))); }
  const lip = 0.024, ly = brimTop(BRIM) - lip;
  for (let i = 1; i < 12; i++) { const a = Math.PI / 2 - i / 12 * Math.PI; pts.push(new THREE.Vector2(BRIM + lip * Math.cos(a), ly + lip * Math.sin(a))); }
  for (let i = 0; i <= 40; i++) { const r = BRIM - (BRIM - 0.96) * i / 40; pts.push(new THREE.Vector2(r, brimTop(r) - 2 * lip)); }
  pts.push(pts[0].clone());
  return new THREE.Mesh(new THREE.LatheGeometry(pts, 192), felt);
}
const PHI = 60 * Math.PI / 180;
function bandShape(y0, y1) {
  const rr = rc((y0 + y1) / 2), Sx = PHI * rr, rcorner = Math.min(0.11, (y1 - y0) / 2);
  const clip = s => {
    const e = Math.abs(s) - (Sx - rcorner);
    if (e <= 0) return [y0, y1];
    const dy = rcorner - Math.sqrt(Math.max(0, rcorner * rcorner - e * e));
    return [y0 + dy, y1 - dy];
  };
  return { rr, Sx, rcorner, clip };
}
function band(y0, y1) {
  const { rr, Sx, clip } = bandShape(y0, y1);
  const NU = 160, NV = 20, P = [], UV = [], I = [];
  for (let i = 0; i <= NU; i++) {
    const s = -Sx + 2 * Sx * i / NU, phi = s / rr;
    const [a, b] = clip(s * 0.999);
    const end = Math.min(1, (Sx - Math.abs(s)) / 0.12);
    for (let j = 0; j <= NV; j++) {
      const v = j / NV, y = a + (b - a) * v;
      const r = rc(y) + 0.008 + 0.022 * Math.sin(Math.PI * v) * Math.sqrt(end);
      P.push(r * Math.sin(phi), y, r * Math.cos(phi)); UV.push(i / NU, v);
    }
  }
  for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + NV + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
  g.setIndex(I); g.computeVertexNormals();
  return new THREE.Mesh(g, satin);
}
function rope(y0, y1) {
  const { rr, Sx, rcorner } = bandShape(y0, y1);
  const pad = 0.02, outline = [];
  const X = Sx + pad, Y0 = y0 - pad, Y1 = y1 + pad, R = rcorner + pad;
  const seg = (ax, ay, bx, by, n) => { for (let i = 0; i < n; i++) outline.push([ax + (bx - ax) * i / n, ay + (by - ay) * i / n]); };
  const arc = (cx, cy, a0, n) => { for (let i = 0; i < n; i++) { const a = a0 + i / n * Math.PI / 2; outline.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); } };
  seg(-X + R, Y0, X - R, Y0, 300); arc(X - R, Y0 + R, -Math.PI / 2, 30);
  seg(X, Y0 + R, X, Y1 - R, 30); arc(X - R, Y1 - R, 0, 30);
  seg(X - R, Y1, -X + R, Y1, 300); arc(-X + R, Y1 - R, Math.PI / 2, 30);
  seg(-X, Y1 - R, -X, Y0 + R, 30); arc(-X + R, Y0 + R, Math.PI, 30);
  const rho = 0.013, lift = 0.02;
  const pos = outline.map(([s, y]) => { const phi = s / rr, r = rc(y) + lift; return V(r * Math.sin(phi), y, r * Math.cos(phi)); });
  const n = pos.length, group = new THREE.Group();
  let len = 0; for (let i = 0; i < n; i++) len += pos[i].distanceTo(pos[(i + 1) % n]);
  const twists = Math.round(len / 0.055);
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const p = pos[i], t = pos[(i + 1) % n].clone().sub(pos[(i - 1 + n) % n]).normalize();
      const out = V(p.x, 0, p.z).normalize();
      const nrm = out.clone().sub(t.clone().multiplyScalar(out.dot(t))).normalize();
      const bin = V().crossVectors(t, nrm);
      const th = i / n * twists * TAU + k * TAU / 3;
      pts.push(p.clone().addScaledVector(nrm, rho * Math.cos(th)).addScaledVector(bin, rho * Math.sin(th)));
    }
    group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), Math.round(n * 1.6), rho * 0.95, 6, true), gold));
  }
  return group;
}
function skull() {
  const g = new THREE.Group();
  const add = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); g.add(m); };
  const ball = new THREE.SphereGeometry(1, 24, 16), box = new THREE.BoxGeometry(1, 1, 1);
  add(ball, gold, 0, 0.012, 0, 0.05, 0.054, 0.028);
  add(ball, gold, -0.024, -0.012, 0.01, 0.02, 0.018, 0.018); add(ball, gold, 0.024, -0.012, 0.01, 0.02, 0.018, 0.018);
  add(box, gold, 0, -0.034, 0.006, 0.034, 0.02, 0.022);
  add(ball, socket, -0.019, 0.002, 0.024, 0.017, 0.019, 0.01); add(ball, socket, 0.019, 0.002, 0.024, 0.017, 0.019, 0.01);
  add(ball, socket, 0, -0.018, 0.026, 0.007, 0.01, 0.006);
  add(box, socket, 0, -0.033, 0.0175, 0.03, 0.0028, 0.002);
  for (let i = -2; i <= 2; i++) add(box, socket, i * 0.0066, -0.033, 0.0175, 0.0016, 0.015, 0.002);
  return g;
}
function fringe() {
  const rng = mulberry32(5), P = [], N = [], I = [];
  for (let k = 0; k < 300; k++) {
    const phi = rng() * TAU, r = 0.99 + rng() * 0.02, L = 0.2 + rng() * 0.34, dphi = (rng() - 0.5) * 0.6, pts = [];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6, rr = r + L * t, ph = phi + dphi * t * t + (rng() - 0.5) * 0.03;
      pts.push(V(rr * Math.sin(ph), brimTop(Math.min(rr, BRIM)) + 0.012 + 0.03 * Math.sin(t * Math.PI) * rng() + (i === 0 ? 0.03 : 0), rr * Math.cos(ph)));
    }
    const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, 0.0055 + rng() * 0.003, 5, false);
    const base = P.length / 3;
    P.push(...geo.attributes.position.array); N.push(...geo.attributes.normal.array);
    for (const x of geo.index.array) I.push(base + x);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setIndex(I);
  return new THREE.Mesh(g, goldCord);
}
function buildHat() {
  hat.add(crown(), brim());
  for (const [y0, y1] of [[1.14, 1.4], [0.7, 0.96], [0.26, 0.52]]) {
    hat.add(band(y0, y1), rope(y0, y1));
    const { rr, Sx } = bandShape(y0, y1), ym = (y0 + y1) / 2;
    for (const side of [-1, 1]) {
      const phi = side * (Sx - 0.15) / rr, r = rc(ym) + 0.055;
      const s = skull(); s.position.set(r * Math.sin(phi), ym, r * Math.cos(phi)); s.rotation.y = phi * 0.35; s.scale.setScalar(2.0);
      hat.add(s);
    }
  }
  hat.add(fringe());
}

// ---------- the ring of endings: gold-framed plates on a leaning ellipse round the hat, and the frame that walks it ----------
// `sub` is the line the page's Type column gives (or, for an internationalised ending, the xn-- form the page shows beside it);
// `ok` is the mark the frame leaves (true = available, false = taken).
const TILES = [
  { t: '.com', sub: 'gTLD', ok: false }, { t: '.io', sub: 'ccTLD', ok: true }, { t: '.dev', sub: 'gTLD', ok: true },
  { t: '.中国', sub: 'xn--fiqs8s', ok: true }, { t: '.co.uk', sub: '2nd-level', ok: false }, { t: '.ai', sub: 'ccTLD', ok: true },
  { t: '.app', sub: 'gTLD', ok: false }, { t: '.xyz', sub: 'gTLD', ok: true }, { t: '.рф', sub: 'xn--p1ai', ok: true },
  { t: '.org', sub: 'gTLD', ok: false }, { t: '.tv', sub: 'ccTLD', ok: true }, { t: '.shop', sub: 'gTLD', ok: true },
  { t: '.한국', sub: 'xn--3e0b707e', ok: false }, { t: '.net', sub: 'gTLD', ok: false }, { t: '.me', sub: 'ccTLD', ok: true },
];
// The ellipse leans away at the top: its far side passes above the hat, its near side hangs in front of it, just over the floor.
const EA = 2.95, EB = 0.80, CY = 0.10, KZ = 1.5, PW = 0.60, PH = 0.45;
const wreath = [], ghosts = [];
let scope = null;

function ellipseAngles(n) {                         // equal arc length between plates, the first at 3 o'clock
  const K = 4000, acc = [0];
  for (let k = 1; k <= K; k++) {
    const t0 = (k - 1) / K * TAU, t1 = k / K * TAU;
    acc.push(acc[k - 1] + Math.hypot(EA * (Math.cos(t1) - Math.cos(t0)), EB * (Math.sin(t1) - Math.sin(t0))));
  }
  const out = [];
  for (let i = 0; i < n; i++) {
    const s = (i / n) * acc[K]; let k = 0;
    while (acc[k + 1] < s) k++;
    out.push((k + (s - acc[k]) / (acc[k + 1] - acc[k])) / K * TAU);
  }
  return out;
}
function roundedShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
const MONO = "'DM Mono', 'Consolas', 'Microsoft YaHei', 'Malgun Gothic', monospace";
// state: '' = unchecked, 'a' = available, 't' = taken (the page's own three row states)
function plateTexture(t, state) {
  const c = document.createElement('canvas'); c.width = 640; c.height = 480;
  const g = c.getContext('2d');
  roundRect(g, 0, 0, 640, 480, 40); g.save(); g.clip();
  const bg = g.createLinearGradient(0, 0, 0, 480);
  if (state === 'a') { bg.addColorStop(0, '#27340a'); bg.addColorStop(1, '#0b0f04'); }
  else if (state === 't') { bg.addColorStop(0, '#2c0d0d'); bg.addColorStop(1, '#0e0505'); }
  else { bg.addColorStop(0, '#1b1d18'); bg.addColorStop(1, '#090a08'); }
  g.fillStyle = bg; g.fillRect(0, 0, 640, 480);
  g.fillStyle = state === 'a' ? '#aeea00' : state === 't' ? '#d21e1e' : '#5c6054'; g.fillRect(0, 0, 640, 14);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  let size = 190; g.font = `500 ${size}px ${MONO}`;
  while (g.measureText(t.t).width > 560 && size > 60) { size -= 4; g.font = `500 ${size}px ${MONO}`; }
  g.fillStyle = state === 'a' ? '#d6ff52' : state === 't' ? '#93938c' : '#f4f5ef';
  g.fillText(t.t, 320, 258);
  if (state === 't') {                                           // taken: struck through, as on the page
    const w = g.measureText(t.t).width;
    g.fillStyle = '#ff5a5a'; g.fillRect(320 - w / 2 - 14, 258 - size * 0.30, w + 28, 12);
  }
  const label = state === 'a' ? 'AVAIL' : state === 't' ? 'TAKEN' : t.sub;
  let s2 = state ? 80 : 60; g.font = `500 ${s2}px ${MONO}`;
  while (g.measureText(label).width > 560 && s2 > 30) { s2 -= 2; g.font = `500 ${s2}px ${MONO}`; }
  g.fillStyle = state === 'a' ? '#aeea00' : state === 't' ? '#ff5a5a' : '#a3a69a';
  g.fillText(label, 320, 404);
  g.restore();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}
function glowTexture(rgb) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, `rgba(${rgb},1)`); r.addColorStop(0.3, `rgba(${rgb},0.45)`); r.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function cornerShape(w, h, len, th) {               // one L-shaped corner of the frame, at the top left
  const s = new THREE.Shape(), x = -w / 2, y = h / 2;
  s.moveTo(x, y); s.lineTo(x + len, y); s.lineTo(x + len, y - th); s.lineTo(x + th, y - th);
  s.lineTo(x + th, y - len); s.lineTo(x, y - len); s.lineTo(x, y);
  return s;
}
async function buildRing() {
  for (const [file, weight] of [['DMMono-Regular.ttf', '400'], ['DMMono-Medium.ttf', '500']]) {
    const font = new FontFace('DM Mono', `url(./vendor/fonts/${file})`, { weight });
    document.fonts.add(await font.load());
  }
  const outer = roundedShape(PW + 0.05, PH + 0.05, 0.06);
  outer.holes.push(roundedShape(PW - 0.004, PH - 0.004, 0.036));
  const frameGeo = new THREE.ExtrudeGeometry(outer, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3, curveSegments: 10 });
  frameGeo.translate(0, 0, -0.011);
  const plateGeo = new THREE.PlaneGeometry(PW, PH);
  const backGeo = new THREE.PlaneGeometry(PW, PH); backGeo.rotateY(Math.PI);
  const back = M({ color: 0x0a0b09, roughness: 0.6 });
  const angles = ellipseAngles(TILES.length);
  for (let i = 0; i < TILES.length; i++) {
    const t = TILES[i];
    const grp = new THREE.Group();
    grp.add(new THREE.Mesh(frameGeo, gold));
    const b = new THREE.Mesh(backGeo, back); b.position.z = -0.004; grp.add(b);
    const mk = (tex, z, extra) => {
      const m = new THREE.Mesh(plateGeo, M({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.62,
        roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.25, envMapIntensity: 0.22, ...extra }));
      m.position.z = z; return m;
    };
    const plate = mk(plateTexture(t, ''), 0.004, { alphaTest: 0.5 });                       // unchecked
    const mark = mk(plateTexture(t, t.ok ? 'a' : 't'), 0.007, { transparent: true });       // its mark, faded in over it
    mark.renderOrder = 1;
    grp.add(plate, mark);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(t.ok ? '174,234,0' : '255,40,40'),
      transparent: true, depthWrite: false, opacity: 0, toneMapped: false }));
    halo.scale.set(PW * 2.3, PH * 2.7, 1); halo.position.z = -0.08; grp.add(halo); ghosts.push(halo);
    world.add(grp);
    wreath.push({ grp, plate, mark, halo, a: angles[i] });
  }
  // The frame that does the picking: four lime corners round the ending being checked. Drawn over everything, like the frame
  // in a viewfinder, so a plate it passes on the way never cuts it.
  scope = new THREE.Group();
  const cMat = new THREE.MeshBasicMaterial({ color: 0xc6ff3a, toneMapped: false, depthTest: false, transparent: true, side: THREE.DoubleSide });
  const cGeo = new THREE.ExtrudeGeometry(cornerShape(PW + 0.2, PH + 0.2, 0.15, 0.026), { depth: 0.012, bevelEnabled: false });
  for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) {
    const m = new THREE.Mesh(cGeo, cMat); m.scale.set(sx, sy, 1); m.renderOrder = 10; scope.add(m);
  }
  world.add(scope);
}

const smooth = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
const MOVE = 0.42;                                  // share of each step the frame spends travelling to the next plate
function ringPose(a, bob) {                         // where a plate (or the frame) sits at ellipse angle a, turned to the camera
  const x = EA * Math.cos(a), z = -KZ * Math.sin(a), y = CY + EB * Math.sin(a) + bob;
  const yaw = 1.2 * Math.atan2(-x, camera.position.z - z);
  const pitch = Math.atan2(y - camera.position.y, camera.position.z - z);
  return { x, y, z, yaw, pitch };
}
function setRing(p) {
  const n = wreath.length, s = p * n, cur = Math.floor(s) % n, f = s - Math.floor(s);
  wreath.forEach((w, i) => {
    const o = ringPose(w.a, 0.02 * Math.sin(p * TAU + i * 0.83));
    w.grp.position.set(o.x, o.y, o.z);
    w.grp.rotation.set(o.pitch, o.yaw + 0.05 * Math.sin(p * TAU + i * 1.7), 0, 'YXZ');
    // steps since the frame landed on this plate (it lands on plate i when s = i - 1 + MOVE), 0..n
    const since = (((s - (i - 1 + MOVE)) % n) + n) % n;
    // in as the frame lands, held while the frame checks the next nine, out again well before it comes back round
    const v = smooth(since / 0.22) * (1 - smooth((since - 9.4) / 0.7));
    // the moment of landing: up quickly as the frame arrives, down slowly once it has landed
    const hit = since < n / 2 ? Math.exp(-((since / 0.6) ** 2)) : Math.exp(-(((n - since) / 0.16) ** 2));
    w.grp.scale.setScalar(1 + 0.09 * hit);
    w.mark.material.opacity = v; w.mark.visible = v > 0.003;
    w.mark.material.emissiveIntensity = 0.62 + 0.7 * hit;
    w.halo.material.opacity = 0.9 * hit + 0.2 * v;
  });
  const a0 = wreath[cur].a, a1 = wreath[(cur + 1) % n].a + (cur === n - 1 ? TAU : 0);
  const o = ringPose(a0 + (a1 - a0) * smooth(f / MOVE), 0);
  scope.position.set(o.x, o.y, o.z + 0.05);
  scope.rotation.set(o.pitch, o.yaw, 0, 'YXZ');
  scope.scale.setScalar(1 + 0.07 * Math.sin(Math.PI * smooth(f / MOVE)));   // opens a little while travelling, closes on the plate
}

// ---------- fx: rings on the floor, sparks rising from it ----------
const fx = new THREE.Group(); scene.add(fx);
const ringMat = (c, o) => { const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false, side: THREE.DoubleSide }); m.toneMapped = false; return m; };
const flat = (r0, r1, mat, y) => { const m = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 200), mat); m.rotation.x = -Math.PI / 2; m.position.y = FLOOR + y; fx.add(m); return m; };
flat(3.30, 3.345, ringMat(ACCENT, 0.80), 0.002); flat(3.46, 3.473, ringMat(0xffffff, 0.20), 0.002);
const rings = [0, 1 / 3, 2 / 3].map(off => ({ m: flat(0.986, 1, ringMat(ACCENT, 0), 0.003), off }));
function sprite() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.30, 'rgba(255,255,255,.85)'); r.addColorStop(0.6, 'rgba(255,255,255,.20)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
const SPARKS = 300, hot = new THREE.Color(0xf6ffe0), mid = new THREE.Color(ACCENT), cold = new THREE.Color(0x2b3d06), tint = new THREE.Color();
const sparkGeo = new THREE.BufferGeometry();
sparkGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3)); sparkGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(SPARKS * 4), 4));
const sparks = new THREE.Points(sparkGeo, new THREE.PointsMaterial({ size: 0.16, map: sprite(), transparent: true, depthWrite: false, toneMapped: false, vertexColors: true }));   // three.js counts point sizes as if the lens were 90 degrees wide
sparks.frustumCulled = false; fx.add(sparks);
const rnd = mulberry32(41), seeds = Array.from({ length: SPARKS }, () => [rnd(), rnd(), rnd(), rnd(), rnd()]);
function setSparks(p) {
  const v = V();
  seeds.forEach((s, i) => {                                      // born and gone within the loop, once or twice
    const t = (p * (1 + Math.floor(s[4] * 2)) + s[0]) % 1, a = s[1] * TAU, r = 1.2 + 2.3 * s[2];
    v.set(Math.sin(a) * r + 0.10 * Math.sin(TAU * (t * 2 + s[0])), FLOOR + t * (0.7 + 1.9 * s[3]), Math.cos(a) * r * 0.8);
    const age = 0.2 + 0.8 * t, alpha = 0.85 * Math.min(1, t * 8) * (1 - t) ** 1.1;
    tint.copy(hot).lerp(mid, Math.min(1, age * 2.2)).lerp(cold, Math.max(0, age * 1.6 - 0.6));
    sparkGeo.attributes.position.setXYZ(i, v.x, v.y, v.z); sparkGeo.attributes.color.setXYZW(i, tint.r, tint.g, tint.b, alpha);
  });
  sparkGeo.attributes.position.needsUpdate = true; sparkGeo.attributes.color.needsUpdate = true;
}

function setPhase(p) {
  spin.position.set(0, HAT_Y + 0.022 * Math.sin(p * TAU * 2), 0);
  spin.rotation.set(0, TAU * p - 0.62 * Math.sin(TAU * p), 0);      // one turn, slow while face-on
  setRing(p);
  for (const r of rings) { const t = (p + r.off) % 1; r.m.scale.setScalar(1.9 + t * 1.6); r.m.material.opacity = Math.pow(1 - t, 1.5) * 0.7 * Math.min(1, t * 8); }
  setSparks(p);
}

const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, side: THREE.DoubleSide });
window.renderFrame = (p, layer = 'solid') => {
  setPhase(p); renderer.clear();
  if (layer === 'fx') {
    for (const g of ghosts) g.visible = false;                   // a glow hides nothing
    scope.visible = false;
    fx.visible = false; world.visible = true; scene.overrideMaterial = depthOnly; renderer.render(scene, camera); scene.overrideMaterial = null;
    fx.visible = true; world.visible = false; renderer.render(scene, camera); world.visible = true;
    for (const g of ghosts) g.visible = true;
    scope.visible = true;
  } else {
    const upside = layer === 'mirror'; fx.visible = false;
    world.scale.y = upside ? -1 : 1; world.position.y = upside ? 2 * FLOOR : 0; world.updateMatrixWorld(true);
    renderer.render(scene, camera);
    world.scale.y = 1; world.position.y = 0; world.updateMatrixWorld(true);
  }
  return canvas.toDataURL('image/png');
};
window.floorY = () => { const v = V(0, FLOOR, 0).project(camera); return (1 - v.y) / 2 * H; };
window.glInfo = () => { const gl = renderer.getContext(), e = gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER); };

(async () => {
  try { buildHat(); await buildRing(); setPhase(0); document.body.dataset.ready = '1'; }
  catch (e) { document.body.dataset.error = String(e && e.stack || e); }
})();
