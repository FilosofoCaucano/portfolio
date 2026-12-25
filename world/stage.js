// Used only by build/draw.py, to draw the still images of the site.
import { Kit, THREE, C } from './kit.js';
import { dioramas } from './dioramas.js';
import { dioramaScene, frame } from './scene.js';
import { bush, house, saman, tree, truck, waxPalm } from './models.js';
import { Valley } from './valley.js';
import { portraitScene } from './portrait.js';

// Draws at twice the size and scales down, for clean edges.
function out(source, w, h, type, quality) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(source, 0, 0, w, h); return c.toDataURL(type, quality); }
const free = r => { r.dispose(); r.forceContextLoss(); };
function snap(scene, cam, w, h) { const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setSize(w * 2, h * 2, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.render(scene, cam); const u = [out(r.domElement, w, h, 'image/webp', .88), out(r.domElement, w / 2, h / 2, 'image/webp', .88)]; free(r); return u; }
// Seen from straight above, for the map of the home page. The front points down.
function above(fn, half, tall = 1) { const k = new Kit(3); fn(k); const s = new THREE.Scene(); s.add(k.mesh(), new THREE.HemisphereLight(0xffffff, 0xd8cdbb, 2)); const d = new THREE.DirectionalLight(0xfff6e6, 1.9); d.position.set(-14, 20, -8); d.castShadow = true; d.shadow.bias = -.003; d.shadow.normalBias = .04; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 60 }); s.add(d); const c = new THREE.OrthographicCamera(-half, half, half * tall, -half * tall, .1, 80); c.position.set(0, 40, 0); c.up.set(0, 0, -1); c.lookAt(0, 0, 0); return [s, c]; }
const tops = { 'truck-top': [k => k.at(0, 0, 0, -Math.PI / 2, 1, q => truck(q, { load: 'coffee', roof: C.red })), 1.5, 2, 130], 'top-palm': [k => waxPalm(k, 5), 2.4, 1, 240], 'top-saman': [k => saman(k, 1), 2.9, 1, 240], 'top-house': [k => { k.box(0, -.1, .3, 5.4, .1, 4.8, C.mid2, C.near); k.box(-.5, 0, 1.9, .8, .03, 1.6, 0xCBB98C); k.at(-.5, 0, -.3, 0, q => house(q, { c: 1, w: 2.8, d: 2.2 })); k.at(1.9, 0, 1.5, 0, q => tree(q, 1)); k.at(1.8, 0, -1, 0, q => bush(q, 1.1, C.leaf, C.red)); k.at(-2.1, 0, 2, 0, q => bush(q, 1.1, C.leaf2, C.red)); }, 2.9, 1, 260] };

window.names = Object.keys(dioramas); window.topNames = Object.keys(tops);
window.model = slug => snap(dioramaScene(slug).scene, frame(), 960, 960);
window.fromAbove = n => { const [fn, half, tall, w] = tops[n]; return snap(...above(fn, half, tall), w, w * tall)[0]; };
window.valley = (w, h, night, type, q) => { const c = document.createElement('canvas'), v = new Valley(c, { quality: 2 }); v.setNight(night); v.resize(w * 2, h * 2, 1); v.draw(6); const u = out(c, w, h, type, q); free(v.r); return u; };
// Wider than the home page: the snow peak and the road both fit in a strip.
window.strip = (w, h, night, zoom) => { const c = document.createElement('canvas'), v = new Valley(c, { quality: 2 }); v.setNight(night); v.resize(w * 2, h * 2, 1); const H = h * 2 * zoom, W = H * 16 / 9; v.camera.setViewOffset(W, H, (W - w * 2) / 2, H - h * 2, w * 2, h * 2); v.draw(6); const u = out(c, w, h, 'image/jpeg', .92); free(v.r); return u; };
// Opaque square, also used as the picture of the GitHub profile.
window.portrait = (s, type, q) => { const { scene, cam } = portraitScene(), r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(s * 2, s * 2, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap; r.render(scene, cam); const u = out(r.domElement, s, s, type, q); free(r); return u; };
window.ready = true;
