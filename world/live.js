// What the web pages load: the live valley on the home page and a diorama you can turn on each project page.
import { THREE, Kit } from './kit.js';
import { dioramaScene, frame } from './scene.js';
import { Valley } from './valley.js';

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const isNight = () => { const t = document.documentElement.getAttribute('data-theme'); return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
const onTheme = fn => { new MutationObserver(fn).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', fn); };
// Runs only while the canvas is on screen and the tab is visible.
function loop(el, draw) { let on = false, id = 0, last = 0; const step = now => { id = requestAnimationFrame(step); const dt = Math.min(.1, (now - last) / 1000); if (dt < 1 / 62 - .003) return; last = now; draw(dt); }; const set = () => { const want = on && !document.hidden; if (want && !id) { last = performance.now(); id = requestAnimationFrame(step); } if (!want && id) { cancelAnimationFrame(id); id = 0; } }; new IntersectionObserver(e => { on = e[0].isIntersecting; set(); }).observe(el); document.addEventListener('visibilitychange', set); }

export function valley(box) {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); const v = new Valley(canvas); let t = 6;
  const fit = () => { v.resize(box.clientWidth, box.clientHeight, Math.min(devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.25 : 1.75)); v.draw(t); };
  v.setNight(isNight()); fit(); box.append(canvas); requestAnimationFrame(() => canvas.classList.add('on')); new ResizeObserver(fit).observe(box); onTheme(() => { v.setNight(isNight()); v.draw(t); });
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') v.pointer = [e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1]; }, { passive: true });
  loop(box, dt => { t += dt; v.draw(t, dt); });
}
export function turntable(box, slug) {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); const { scene } = dioramaScene(slug), r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }), cam = frame(); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
  const spin = scene.children[0]; let a = 0, v = 0, drag = null, dirty = true;
  const fit = () => { r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(box.clientWidth, box.clientHeight, false); dirty = true; };
  fit(); r.render(scene, cam); box.append(canvas); box.classList.add('live'); requestAnimationFrame(() => canvas.classList.add('on')); new ResizeObserver(fit).observe(box);
  canvas.addEventListener('pointerdown', e => { drag = e.clientX; canvas.setPointerCapture(e.pointerId); }); canvas.addEventListener('pointermove', e => { if (drag === null) return; v = (e.clientX - drag) * .009; a += v; drag = e.clientX; dirty = true; }); for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { drag = null; if (calm.matches) v = 0; });
  box.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { v = Number(b.dataset.turn) * .085; dirty = true; }));
  loop(box, () => { if (drag === null && Math.abs(v) > .0004) { a += v; v *= .93; dirty = true; } if (!dirty) return; dirty = false; spin.rotation.y = a; r.render(scene, cam); });
}
