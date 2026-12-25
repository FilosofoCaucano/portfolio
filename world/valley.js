// The valley: the first thing you see in the portfolio. Runs live, and also draws its own still image.
import { Kit, C, THREE, rng } from './kit.js';
import { house, church, waxPalm, saman, tree, bush, cane, cloud, truck, chiva, person, rock } from './models.js';

const mix = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
// Value noise with ridges, for the cordillera.
const N = (() => { const r = rng(42), g = Array.from({ length: 4096 }, () => r()); const at = (i, j) => g[((i * 73 + j * 179) % 4096 + 4096) % 4096]; return (x, y) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, h = y - j, u = f * f * (3 - 2 * f), v = h * h * (3 - 2 * h); return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v; }; })();
const ridge = (x, y) => { let s = 0, a = 1, f = 1; for (let i = 0; i < 4; i++) { s += a * (1 - Math.abs(N(x * f + i * 9, y * f) * 2 - 1)); a *= .48; f *= 2.05; } return s / 1.9; };
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const curve = P => new THREE.CatmullRomCurve3(P.map(p => new THREE.Vector3(...p)));
export const ROAD = curve([[46, .12, 13], [30, .12, 9.5], [18, .12, 5], [6, .12, 3.4], [-6, .12, 4.4], [-20, .12, 2], [-36, .12, -3], [-58, .12, -6]]);
const TOWN = curve([[8, .12, 3.4], [11, .12, -4], [15, .12, -12], [17, .12, -22]]);
const RIVER = curve([[-62, .1, 13], [-40, .1, 8.6], [-27, .1, 9.4], [-15, .1, -5], [-20, .1, -14], [-4, .1, -21], [-8, .1, -30], [2, .1, -38]]);
const pts = (c, n) => c.getSpacedPoints(n);
const dist = (list, x, z) => { let m = 1e9; for (const p of list) m = Math.min(m, Math.hypot(p.x - x, p.z - z)); return m; };
function ribbon(k, c, n, w, col, y = 0) { const p = pts(c, n), s = i => { const t = c.getTangentAt(i / n); return [-t.z * w, t.x * w]; }; for (let i = 0; i < n; i++) { const [ax, az] = s(i), [bx, bz] = s(i + 1), a = p[i], b = p[i + 1]; k.quad([a.x + ax, a.y + y, a.z + az], [a.x - ax, a.y + y, a.z - az], [b.x - bx, b.y + y, b.z - bz], [b.x + bx, b.y + y, b.z + bz], col); } }

function land() {
  const k = new Kit(5), r = k.r, road = pts(ROAD, 120), town = pts(TOWN, 40), river = pts(RIVER, 120);
  // Floor of the valley, in plots.
  const plot = (x, z) => { const a = .32, u = x * Math.cos(a) - z * Math.sin(a), v = x * Math.sin(a) + z * Math.cos(a); return [Math.floor(u / 9.5), Math.floor(v / 6.5)]; };
  const tone = [C.near, C.near2, C.cane, C.mid2, C.cane2, C.near, 0xB9A25A, C.mid2];
  const flat = (x, z) => { const d = Math.min(dist(road, x, z), dist(river, x, z), dist(town, x, z)); return (N(x * .12, z * .12) - .5) * 1.1 * smooth(2, 6, d) * smooth(-34, -12, z) + smooth(-24, -40, z) * (1.2 + N(x * .1, z * .1) * 3); };
  k.shake = .045; k.field(-72, 72, 74, -40, 18, 32, flat, (x, y, z) => { const [i, j] = plot(x, z); return z < -33 ? C.mid : tone[((i * 5 + j * 3) % 8 + 8) % 8]; }, .5);
  ribbon(k, RIVER, 70, 1.7, C.water, .12); ribbon(k, RIVER, 70, 2.3, 0xE8D9A8, .06);
  k.shake = .02; ribbon(k, ROAD, 80, 1.35, C.road, .1); ribbon(k, ROAD, 80, 1.75, 0xCBB98C, .05); ribbon(k, TOWN, 30, 1.1, 0xCBB98C, .08);
  for (let i = 0; i < 70; i += 1) { const a = ROAD.getPointAt((i + .2) / 70), b = ROAD.getPointAt((i + .62) / 70); k.bar([a.x, a.y + .13, a.z], [b.x, b.y + .13, b.z], .06, C.gold); }
  // Cordillera in four layers; the far ones fade into the sky.
  const range = (z0, z1, nx, nz, H, f, seed, cols, xh) => { k.shake = .05; k.field(-120, 120, nx, z0, z1, nz, (x, z) => { const t = (z - z0) / (z1 - z0); return -2 + H * xh(x) * Math.pow(Math.sin(Math.PI * Math.min(1, .04 + t * .96) * .5 + (t > .5 ? 0 : 0)), 1) * (1 - smooth(.55, 1, t)) * (.35 + ridge(x * f + seed, z * f)); }, (x, y, z, n) => { const h = y / H; if (cols.snow && y > cols.snow + n.x * 3) return n.x < .1 ? C.snow : C.ice; if (n.y < .58 && cols.bare) return cols.bare; return n.x < 0 ? cols.a : cols.b; }, .7); };
  range(-150, -112, 60, 12, 52, .021, 3.3, { a: 0x4C82DE, b: 0x3A6CCB, snow: 37 }, x => .32 + .95 * Math.exp(-Math.pow((x - 52) / 30, 2)) + .18 * Math.exp(-Math.pow((x + 60) / 40, 2)));
  range(-112, -80, 72, 12, 30, .03, 11, { a: 0x2F74A8, b: 0x265F92 }, x => .45 + .55 * smooth(-30, 60, x) + .25 * smooth(-40, -90, x));
  range(-84, -54, 80, 13, 22, .042, 24, { a: C.far2, b: C.far, bare: 0x2A5F45 }, x => .3 + .8 * smooth(-10, 55, x) + .5 * smooth(-35, -80, x));
  range(-58, -30, 84, 14, 13, .06, 37, { a: C.mid2, b: C.mid, bare: C.far2 }, x => .22 + .85 * smooth(6, 50, x) + .55 * smooth(-28, -75, x));
  k.shake = .035;
  // Town.
  const taken = []; const free = (x, z, d) => { if (dist(road, x, z) < d + 1.5 || dist(river, x, z) < d + 1.9 || dist(town, x, z) < d + .9) return false; for (const t of taken) if (Math.hypot(t[0] - x, t[1] - z) < d + t[2]) return false; taken.push([x, z, d]); return true; };
  taken.push([22.5, -11, 6]); k.at(22.5, 0, -12.5, -.32, 1.35, church); for (let i = 0; i < 4; i++) k.at(19 + i * 2.6, 0, -6.2 + (i % 2) * .5, 0, .8, tree);
  let c = 0; for (let row = 0; row < 7; row++) for (let i = 0; i < 13; i++) { const z = 0 - row * 3.6, x = 4 + i * 3.4 + (row % 2) * 1.5 + (r() - .5) * .8; if (x < 1 + row * .8 && row < 5) continue; if (free(x, z, 1.55)) k.at(x, 0, z, (r() - .5) * .22 - .1, 1.12 + r() * .2, q => house(q, { c: c++, w: 2.1 + r() * .8, floors: r() > .68 ? 2 : 1 })); }
  for (const [x, z, a] of [[-33, -9, .3], [-29, -20, .1], [-47, -14, .4], [-9, -13, -.2]]) { taken.push([x, z, 3]); k.at(x, 0, z, a, 1.25, q => house(q, { c: c++, w: 3 })); k.at(x + 3.4, 0, z + .6, 0, 1.1, tree); }
  for (let i = 0; i < 26; i++) { const x = 2 + r() * 46, z = -27 + r() * 4; if (free(x, z, 1.1)) k.at(x, .4, z, 0, 1.2 + r() * .5, q => tree(q, 1, r() > .5 ? C.leaf : C.leaf2)); }
  // Wax palms framing the right, samans in the plain.
  for (const [x, z, h, s] of [[24.6, 12.6, 10, 1.5], [21.2, 11.4, 9, 1.3], [27.6, 11.2, 9.4, 1.55], [38, 3, 9.6, 1.5], [33.6, .5, 9, 1.35], [44, -3, 9, 1.5], [-31.5, -1, 9, 1.2], [-34.5, -4.5, 9.4, 1.3]]) { taken.push([x, z, 1]); k.at(x, 0, z, x, s, q => waxPalm(q, h)); }
  for (const [x, z, s] of [[-24, -3.4, 1.7], [-38, 2, 1.35], [-12, -26, 1.5], [1.2, 8.4, 1.25], [44, -6, 1.7]]) { taken.push([x, z, 3 * s]); k.at(x, 0, z, x, 1, q => saman(q, s)); }
  // Sugar cane in rows, coffee on the right.
  for (let i = 0; i < 1500; i++) { const u = Math.floor(i / 75), v = i % 75, x = -56 + v * .95 + (u % 2) * .4 + (r() - .5) * .25, z = 14.6 - u * .92; const [a, b] = plot(x, z), t = tone[((a * 5 + b * 3) % 8 + 8) % 8]; if (x > 5 || (t !== C.cane && t !== C.cane2 && z < 9)) continue; if (dist(road, x, z) < 2.3 || dist(river, x, z) < 3 || taken.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2])) continue; k.at(x, flat(x, z) - .05, z, r() * 3, .95 + r() * .5, q => cane(q, 1.55)); }
  for (let i = 0; i < 260; i++) { const x = 12 + (i % 26) * 1.25 + (r() - .5) * .3, z = 15.4 - Math.floor(i / 26) * 1.15; if (dist(road, x, z) < 2.4 || taken.some(q => Math.hypot(q[0] - x, q[1] - z) < q[2])) continue; k.at(x, flat(x, z), z, r() * 3, .85 + r() * .3, q => bush(q, 1, r() > .5 ? C.leaf : C.leaf2, C.red)); }
  k.at(8.6, 0, 7, .2, 1.4, q => person(q, { ruana: C.red })); k.at(-9.5, 0, 7.3, .5, 1.4, q => person(q, { ruana: C.blue, hat: C.gold }));
  return k;
}
const part = (fn, seed = 3) => { const k = new Kit(seed); fn(k); return k.mesh(); };
// Backdrop of big flat facets, by day and by night (with stars).
function sky() { const make = (cols, stars) => part(k => { k.glow(q => { q.field(-190, 190, 13, -40, 330, 12, () => 0, () => cols[Math.floor(k.r() * cols.length)], .7); if (stars) for (let i = 0; i < 330; i++) { const x = (k.r() - .5) * 300, y = 30 + k.r() * 290, s = .18 + k.r() * .34; q.tri([x - s, 1, y], [x + s, 1, y - s * .3], [x, 1, y + s * 1.2], C.bone); } }); }, 9); const up = m => { m.rotation.x = -Math.PI / 2; m.scale.z = 1; m.position.z = -172; m.rotation.x = Math.PI / 2; m.scale.z = -1; return m; }; return { day: up(make([C.sky, C.sky, C.sky2, C.sky3, 0x194BDD])), night: up(make([0x0B1D5C, 0x0B1D5C, 0x0D2166, 0x091952], true)) }; }
const NIGHT = new Map([[C.blue2, C.glow], [C.glass, C.glow], [C.bone, 0xFFF1C4]]);

export class Valley {
  constructor(canvas, { quality = 1 } = {}) { this.scene = new THREE.Scene(); this.camera = new THREE.PerspectiveCamera(33, 16 / 9, 1, 400); this.camera.position.set(0, 12.6, 60); this.look = new THREE.Vector3(0, 16.2, 0);
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: quality > 1, powerPreference: 'low-power' }); this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap; this.r.shadowMap.autoUpdate = false;
    this.scene.add(land().mesh()); this.sky = sky(); this.scene.add(this.sky.day, this.sky.night);
    this.truck = part(k => k.at(0, 0, 0, 0, .95, q => truck(q, { load: 'cane' }))); this.chiva = part(chiva); this.scene.add(this.truck, this.chiva);
    this.clouds = [[19, 25.5, -74, 1.5], [21, 40, -92, 2.2], [66, 30, -86, 2.5], [40, 47, -96, 1.7]].map(([x, y, z, s], i) => { const m = part(k => cloud(k, s), i); m.position.set(x, y, z); m.userData = { x, v: .05 + i * .013, i }; m.traverse(o => { o.castShadow = false; o.receiveShadow = false; }); this.scene.add(m); return m; });
    this.birds = [0, 1, 2, 3, 4].map(i => { const m = part(k => { k.tri([0, 0, .3], [0, 0, -.3], [1.2, .45, -.1], C.ink); k.tri([0, 0, .3], [0, 0, -.3], [-1.2, .45, -.1], C.ink); }); m.userData = { i }; this.scene.add(m); return m; });
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xe3d6b4, 1.65); this.sun = new THREE.DirectionalLight(0xfff8ea, 2.2); this.sun.position.set(-50, 62, 46); this.sun.castShadow = true; Object.assign(this.sun.shadow.camera, { left: -62, right: 62, top: 46, bottom: -40, near: 1, far: 190 }); this.sun.shadow.mapSize.set(2048 * quality, 2048 * quality); this.sun.shadow.bias = -.0008; this.sun.shadow.normalBias = .05; this.scene.add(this.hemi, this.sun);
    this.disc = new THREE.Mesh(new THREE.CircleGeometry(1, 12), new THREE.MeshBasicMaterial({ color: C.gold })); this.scene.add(this.disc);
    this.lit = []; this.scene.traverse(o => { if (o.name === 'lit') { const d = o.geometry.attributes.color, n = d.clone(), t = new THREE.Color(); for (const [a, b] of NIGHT) { const A = new THREE.Color(a), B = new THREE.Color(b); for (let i = 0; i < d.count; i++) { t.fromBufferAttribute(d, i); if (Math.abs(t.r - A.r) + Math.abs(t.g - A.g) + Math.abs(t.b - A.b) < .004) n.setXYZ(i, B.r, B.g, B.b); } } this.lit.push([o.geometry, d, n]); } });
    this.setNight(false); this.pointer = [0, 0]; this.eye = [0, 0]; this.pose(6);
  }
  setNight(n) {
    this.night = n; this.hemi.color.set(n ? 0x7F9BE8 : 0xffffff); this.hemi.groundColor.set(n ? 0x24345F : 0xe3d6b4); this.hemi.intensity = n ? .85 : 1.6; this.sun.color.set(n ? 0x9DB8FF : 0xfff8ea); this.sun.intensity = n ? .75 : 2.2;
    this.disc.material.color.set(n ? C.bone : C.gold); this.disc.scale.setScalar(n ? 3.4 : 5.2); this.disc.position.set(n ? 12 : 8, n ? 62 : 57, -160); this.lit.forEach(([g, d, m]) => g.setAttribute('color', n ? m : d)); this.sky.day.visible = !n; this.sky.night.visible = n; this.clouds.forEach(c => c.visible = !n); this.birds.forEach(c => c.visible = !n); this.r.shadowMap.needsUpdate = true;
  }
  resize(w, h, dpr) { this.r.setPixelRatio(dpr); this.r.setSize(w, h, false); const A = 16 / 9, tall = w / h < 1, F = tall ? Math.min(h * (w > 620 ? .7 : .55), w * 1.3) : h, W = Math.max(w, F * A), H = W / A; this.camera.aspect = A; this.camera.setViewOffset(W, H, (W - w) * (tall ? .84 : .5), H - h, w, h); }
  // Everything that moves depends only on the time, so the still image and the live scene match.
  pose(t) {
    const run = (m, u, back) => { u = ((u % 1) + 1) % 1; const p = ROAD.getPointAt(u), d = ROAD.getTangentAt(u), s = back ? -1 : 1; m.position.set(p.x + d.z * .62 * -s, p.y + .12, p.z - d.x * .62 * -s); m.rotation.y = Math.atan2(-d.z * s, d.x * s); };
    run(this.truck, .36 + t * .006, true); run(this.chiva, .52 - t * .005 + .1, false); if (this.truck) this.truck.position.y = .22;
    this.clouds.forEach(c => { c.position.x = c.userData.x + Math.sin(t * c.userData.v + c.userData.i) * 5; });
    this.birds.forEach(b => { const i = b.userData.i, u = t * .05 + i * .35; b.position.set(-4 + Math.sin(u) * 16 + i * 2.6, 30 + Math.sin(u * 1.7 + i) * 1.8, -30 + Math.cos(u) * 8); b.rotation.y = u + Math.PI / 2; b.scale.set(1, .4 + Math.abs(Math.sin(t * 3 + i)) * 1.4, 1); });
  }
  draw(t, dt = 0) { this.pose(t); for (const i of [0, 1]) this.eye[i] += (this.pointer[i] - this.eye[i]) * Math.min(1, dt * 2.5); this.camera.position.set(this.eye[0] * 2.4, 12.6 - this.eye[1] * .9, 60); this.camera.lookAt(this.look); this.r.shadowMap.needsUpdate = dt === 0 || (this.f = (this.f | 0) + 1) % 6 === 0; this.r.render(this.scene, this.camera); }
}
