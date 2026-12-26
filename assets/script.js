/* Day and night, the road that joins the projects, and the live 3D scenes. Everything works without this file. */
(function () {
  var root = document.documentElement, base = document.currentScript.src.replace(/script\.js.*$/, '');
  var calm = matchMedia('(prefers-reduced-motion: reduce)');

  // Day and night. The choice stays in this browser only.
  var button = document.getElementById('theme-toggle');
  function current() { return root.getAttribute('data-theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
  if (button) button.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // The road. It passes under every model and changes side between one stop and the next.
  var route = document.querySelector('.route');
  if (route) {
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'), lines = ['edge', 'tar', 'dash'].map(function (c) { var p = document.createElementNS(NS, 'path'); p.setAttribute('class', c); svg.appendChild(p); return p; });
    svg.setAttribute('class', 'road'); svg.setAttribute('aria-hidden', 'true');
    var truck = document.createElement('div'), pic = new Image(); truck.className = 'truck'; truck.setAttribute('aria-hidden', 'true'); pic.src = base + 'dioramas/truck-top.webp'; pic.alt = ''; truck.append(document.createElement('i'), pic);
    route.prepend(svg, truck);
    var table = [], total = 0, small = false, at = null, busy = false, sides = [];

    var layout = function () {
      var box = route.getBoundingClientRect(), H = route.offsetHeight, W = route.offsetWidth; small = matchMedia('(max-width: 860px)').matches;
      svg.setAttribute('width', W); svg.setAttribute('height', H);
      sides.forEach(function (s) { s.remove(); }); sides = [];
      var d, wide = small ? 26 : 58;
      if (small) d = 'M17 0V' + (H + 40);
      else {
        var stops = [].map.call(route.querySelectorAll('.stop .model'), function (m) { var r = m.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top, b: r.bottom - box.top }; });
        d = 'M' + stops[0].x + ' 0V' + (stops[0].b - 90);
        for (var i = 1; i < stops.length; i++) {
          var a = stops[i - 1], b = stops[i], y0 = a.b - 90, y1 = b.y + 130, m = (y0 + y1) / 2;
          d += 'C' + a.x + ' ' + m + ' ' + b.x + ' ' + m + ' ' + b.x + ' ' + y1 + 'V' + (b.b - 90);
          var dir = b.x > a.x ? 1 : -1;
          [
            [['palm', a.x - dir * 78, y0 + 74, 104], ['saman', a.x + dir * 205, y0 + 26, 118], ['house', b.x - dir * 235, y1 - 90, 128], ['palm', b.x + dir * 96, y1 - 74, 92]],
            [['saman', a.x - dir * 96, y0 + 96, 130], ['saman', a.x - dir * 10, y0 + 168, 92], ['palm', a.x + dir * 230, y0 + 34, 96], ['house', b.x + dir * 118, y1 - 96, 124]],
            [['house', a.x - dir * 104, y0 + 112, 126], ['palm', a.x + dir * 180, y0 + 14, 84], ['palm', a.x + dir * 246, y0 + 52, 108], ['saman', b.x - dir * 200, y1 - 76, 112], ['saman', b.x + dir * 104, y1 - 60, 92]]
          ][(i - 1) % 3].forEach(function (s) {
            var im = new Image(s[3], s[3]); im.src = base + 'dioramas/top-' + s[0] + '.webp'; im.alt = ''; im.className = 'side'; im.loading = 'lazy'; im.style.left = s[1] + 'px'; im.style.top = s[2] + 'px'; route.insertBefore(im, truck); sides.push(im);
          });
        }
      }
      lines.forEach(function (p, i) { p.setAttribute('d', d); p.setAttribute('stroke-width', [wide + (small ? 8 : 16), wide, small ? 2 : 4][i]); }); lines[2].setAttribute('stroke-dasharray', small ? '12 11' : '26 22');
      truck.style.width = pic.style.width = (small ? 30 : 62) + 'px'; pic.style.height = (small ? 60 : 124) + 'px';
      total = lines[1].getTotalLength(); table = []; for (var k = 0; k <= 600; k++) table.push(lines[1].getPointAtLength(total * k / 600).y);
      go(true);
    };
    var lengthAt = function (y) { var lo = 0, hi = 600; while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (table[mid] < y) lo = mid; else hi = mid; } var span = table[hi] - table[lo] || 1; return (lo + Math.max(0, Math.min(1, (y - table[lo]) / span))) / 600 * total; };
    var place = function (s) {
      var p = lines[1].getPointAtLength(s), q = lines[1].getPointAtLength(Math.min(total, s + 14)), o = lines[1].getPointAtLength(Math.max(0, s - 14)), ang = Math.atan2(q.y - o.y, q.x - o.x), off = small ? 0 : 13, w = small ? 30 : 62, h = small ? 60 : 124;
      truck.style.transform = 'translate(' + (p.x - Math.sin(ang) * off - w / 2) + 'px,' + (p.y + Math.cos(ang) * off - h / 2) + 'px) rotate(' + (ang * 180 / Math.PI - 90) + 'deg)';
    };
    var go = function (jump) {
      if (!table.length) return; var target = calm.matches ? lengthAt(90) : lengthAt(Math.max(70, innerHeight * .5 - route.getBoundingClientRect().top));
      if (at === null || jump === true || calm.matches) { at = target; place(at); return; }
      if (busy) return; busy = true;
      requestAnimationFrame(function () { busy = false; at += (target - at) * .16; if (Math.abs(target - at) > .6) { place(at); go(); } else { at = target; place(at); } });
    };
    layout(); addEventListener('scroll', go, { passive: true }); new ResizeObserver(layout).observe(route);
  }

  // Pictures of a project: a click enlarges them, and the arrows go from one to the next.
  var viewer = document.querySelector('.viewer'), zooms = [].slice.call(document.querySelectorAll('.zoom')), now = 0;
  if (viewer && viewer.showModal) {
    var big = new Image(), says = viewer.querySelector('p'); viewer.prepend(big);
    var show = function (i) { now = (i + zooms.length) % zooms.length; var im = zooms[now].querySelector('img'); big.width = im.naturalWidth || im.width; big.height = im.naturalHeight || im.height; big.src = zooms[now].href; says.textContent = im.alt; };
    viewer.classList.toggle('one', zooms.length < 2);
    zooms.forEach(function (z, i) { z.addEventListener('click', function (e) { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); show(i); viewer.showModal(); viewer.querySelector('.btn').focus(); }); });
    viewer.addEventListener('click', function (e) { var b = e.target.closest('[data-go]'); if (e.target === viewer || e.target === big || (b && b.dataset.go === '0')) viewer.close(); else if (b) show(now + Number(b.dataset.go)); });
    viewer.addEventListener('keydown', function (e) { if (zooms.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); show(now + (e.key === 'ArrowRight' ? 1 : -1)); } });
    viewer.addEventListener('close', function () { zooms[now].focus(); });
  }

  // Live 3D, only when it's worth it: after the page has loaded, and not with reduced motion or data saver on.
  var hero = document.getElementById('valley'), turn = document.querySelector('.turn'), net = navigator.connection || {};
  if ((hero || turn) && !net.saveData && !(hero && calm.matches) && 'noModule' in HTMLScriptElement.prototype) addEventListener('load', function () {
    (window.requestIdleCallback || setTimeout)(function () {
      import(base + 'world.js').then(function (w) { if (hero) w.valley(hero); if (turn) w.turntable(turn, turn.dataset.model); }).catch(function () { /* the still picture stays */ });
    });
  });
})();
