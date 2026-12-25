// Low-poly kit: every shape is a list of flat, coloured triangles in one mesh.
import * as THREE from './vendor/three.module.min.js';

export const C = {
  sky: 0x1747D6, sky2: 0x1D50DF, sky3: 0x1442C8,
  far: 0x2F6E43, far2: 0x3B8050, mid: 0x4F9E52, mid2: 0x5DB15C, near: 0x7CC46A, near2: 0x8ED27A,
  leaf: 0x3E8E47, leaf2: 0x2E6E37, cane: 0xA9C94B, cane2: 0x86AE3A,
  bone: 0xF4EFE2, bone2: 0xE2DAC5, bone3: 0xC9BFA6,
  gold: 0xE2B23C, gold2: 0xB5871F, wood: 0x7A5230, wood2: 0x9A6B42, wood3: 0x57381F,
  teja: 0xC9562F, teja2: 0xA9431F, red: 0xD63F2C, red2: 0xA82C1E, pink: 0xE0607E, teal: 0x2FA39A, blue: 0x2A5BD7, blue2: 0x173A96,
  soil: 0x8F5E3C, soil2: 0x714429, soil3: 0x55311D, stone: 0x99A0A3, stone2: 0x737B80, road: 0x4B5159, road2: 0x3B4047,
  water: 0x3C9BE0, water2: 0x2F83C8, snow: 0xFFFFFF, ice: 0xD6E2F7, ice2: 0xB4CBEC, ink: 0x14231C, tyre: 0x22272B, glass: 0x9CC9EE, glow: 0xFFD978,
};

export function rng(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Kit {
  constructor(seed = 7) { this.main = { p: [], c: [] }; this.lit = { p: [], c: [] }; this.ch = this.main; this.m = new THREE.Matrix4(); this.r = rng(seed); this.shake = 0.035; }

  // --- placement ---
  at(x, y, z, ry, s, fn) {
    if (typeof ry === 'function') { fn = ry; ry = 0; s = 1; } else if (typeof s === 'function') { fn = s; s = 1; }
    const sc = Array.isArray(s) ? V(...s) : V(s, s, s);
    return this.tf(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), sc), fn);
  }
  rot(x, y, z, rx, ry, rz, fn) { return this.tf(new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), V(1, 1, 1)), fn); }
  tf(mat, fn) { const old = this.m; this.m = old.clone().multiply(mat); fn(this); this.m = old; return this; }
  glow(fn) { const old = this.ch; this.ch = this.lit; fn(this); this.ch = old; return this; }

  // --- triangles ---
  tri(a, b, c, col) {
    const k = new THREE.Color(col), j = this.ch === this.lit ? 1 : 1 + (this.r() - 0.5) * 2 * this.shake;
    k.multiplyScalar(j);
    for (const v of [a, b, c]) { const w = V(v[0], v[1], v[2]).applyMatrix4(this.m); this.ch.p.push(w.x, w.y, w.z); this.ch.c.push(k.r, k.g, k.b); }
  }
  quad(a, b, c, d, col) { const s = this.shake, r = this.r; if (s > 0) { this.tri(a, b, c, col); this.tri(a, c, d, col); } else { this.tri(a, b, c, col); this.tri(a, c, d, col); } }

  // Box centred on x,z with its base at y. `top` can have another colour.
  box(x, y, z, w, h, d, col, top = col) {
    const s = this.shake, a = x - w / 2, b = x + w / 2, e = z - d / 2, f = z + d / 2, t = y + h;
    this.shake = 0;
    this.quad([a, y, f], [b, y, f], [b, t, f], [a, t, f], col);
    this.quad([b, y, f], [b, y, e], [b, t, e], [b, t, f], col);
    this.quad([b, y, e], [a, y, e], [a, t, e], [b, t, e], col);
    this.quad([a, y, e], [a, y, f], [a, t, f], [a, t, e], col);
    this.quad([a, t, f], [b, t, f], [b, t, e], [a, t, e], top);
    this.quad([a, y, e], [b, y, e], [b, y, f], [a, y, f], col);
    this.shake = s; return this;
  }
  // Gable roof with the ridge along x.
  gable(x, y, z, w, h, d, col, end = col) {
    const a = x - w / 2, b = x + w / 2, e = z - d / 2, f = z + d / 2, t = y + h;
    this.quad([a, y, f], [b, y, f], [b, t, z], [a, t, z], col);
    this.quad([b, y, e], [a, y, e], [a, t, z], [b, t, z], col);
    this.tri([b, y, f], [b, y, e], [b, t, z], end); this.tri([a, y, e], [a, y, f], [a, t, z], end);
    this.quad([a, y, e], [b, y, e], [b, y, f], [a, y, f], end); return this;
  }
  cyl(x, y, z, r1, r2, h, n, col, top = col, turn = 0) {
    const p = (r, i, yy) => { const t = turn + i / n * Math.PI * 2; return [x + Math.sin(t) * r, yy, z + Math.cos(t) * r]; };
    for (let i = 0; i < n; i++) {
      const a = p(r1, i, y), b = p(r1, i + 1, y), c = p(r2, i + 1, y + h), d = p(r2, i, y + h);
      const s = this.shake; const j = 1 + (this.r() - 0.5) * 2 * s; const k = new THREE.Color(col).multiplyScalar(j); this.shake = 0;
      if (r2 > 0) this.quad(a, b, c, d, k); else this.tri(a, b, [x, y + h, z], k);
      if (r2 > 0) this.tri(d, c, [x, y + h, z], top);
      this.tri(b, a, [x, y, z], col); this.shake = s;
    }
    return this;
  }
  // Rounded blob: a faceted ball, optionally flattened and roughened.
  ico(x, y, z, r, col, { d = 0, rough = 0.12, sy = 1 } = {}) {
    const g = new THREE.IcosahedronGeometry(1, d), p = g.attributes.position, seen = new Map(), v = [];
    for (let i = 0; i < p.count; i++) {
      const k = [p.getX(i), p.getY(i), p.getZ(i)].map(n => n.toFixed(3)).join();
      if (!seen.has(k)) { const f = r * (1 + (this.r() - 0.5) * 2 * rough); seen.set(k, [x + p.getX(i) * f, y + p.getY(i) * f * sy, z + p.getZ(i) * f]); }
      v.push(seen.get(k));
    }
    for (let i = 0; i < v.length; i += 3) this.tri(v[i], v[i + 1], v[i + 2], col); return this;
  }
  // Flat outline (x,y pairs) pushed back along z.
  slab(points, z, depth, col, side = col) {
    const pts = points.map(p => new THREE.Vector2(p[0], p[1])); if (THREE.ShapeUtils.area(pts) < 0) pts.reverse();
    const s = this.shake; this.shake = 0; const f = z + depth / 2, e = z - depth / 2;
    for (const [a, b, c] of THREE.ShapeUtils.triangulateShape(pts, [])) {
      this.tri([pts[a].x, pts[a].y, f], [pts[b].x, pts[b].y, f], [pts[c].x, pts[c].y, f], col);
      this.tri([pts[c].x, pts[c].y, e], [pts[b].x, pts[b].y, e], [pts[a].x, pts[a].y, e], side);
    }
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; this.quad([p.x, p.y, e], [q.x, q.y, e], [q.x, q.y, f], [p.x, p.y, f], side); });
    this.shake = s; return this;
  }
  // Bar between two points.
  bar(a, b, t, col, n = 4) {
    const A = V(...a), D = V(...b).sub(A), L = D.length(), q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), D.normalize());
    return this.tf(new THREE.Matrix4().compose(A, q, V(1, 1, 1)), k => k.cyl(0, 0, 0, t, t, L, n, col, col, Math.PI / 4));
  }
  // Height field over a grid. `h(x,z)` gives the height and `col(x,y,z,slope)` the colour of each facet.
  field(x0, x1, nx, z0, z1, nz, h, col, wob = 0.3) {
    const g = []; const dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
    for (let i = 0; i <= nx; i++) { g.push([]); for (let j = 0; j <= nz; j++) { const e = i === 0 || j === 0 || i === nx || j === nz ? 0 : wob; const x = x0 + (i + (this.r() - .5) * e) * dx, z = z0 + (j + (this.r() - .5) * e) * dz; g[i].push([x, h(x, z), z]); } }
    const f = (a, b, c) => { const n = V(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(V(c[0] - a[0], c[1] - a[1], c[2] - a[2])).normalize(); this.tri(a, b, c, col((a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3, n)); };
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const a = g[i][j], b = g[i][j + 1], c = g[i + 1][j + 1], d = g[i + 1][j]; if ((i + j) % 2) { f(a, b, c); f(a, c, d); } else { f(a, b, d); f(b, c, d); } }
    return this;
  }

  // --- to three.js ---
  mesh() {
    const g = new THREE.Group();
    const make = (ch, mat) => { if (!ch.p.length) return null; const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(ch.p, 3)); b.setAttribute('color', new THREE.Float32BufferAttribute(ch.c, 3)); b.computeVertexNormals(); const m = new THREE.Mesh(b, mat); g.add(m); return m; };
    const a = make(this.main, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide, shadowSide: THREE.DoubleSide }));
    if (a) { a.castShadow = a.receiveShadow = true; }
    const l = make(this.lit, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide }));
    if (l) l.name = 'lit';
    return g;
  }
}
export { THREE, V };
