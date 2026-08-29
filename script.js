/* Never Sleep — site behaviour. No dependencies. */
(function () {
  'use strict';

  var doc  = document;
  var body = doc.body;

  doc.documentElement.classList.remove('no-js');

  /* ============================================================
     24-hour scroll clock
     The runway is one full day. It opens at 3:00 AM, scrubs
     through the afternoon, and comes back round to 3:00 AM.
     ============================================================ */
  var clock  = doc.getElementById('always');
  var stage  = clock && clock.querySelector('.clock__stage');
  var elBand = doc.getElementById('cband');

  var START = 180;    /* 03:00, in minutes */
  var SPAN  = 1440;   /* a full 24 h        */

  /* Three drums, iPhone-picker style. `step` is the angle between
     neighbouring items around the cylinder. */
  var WHEELS = [
    { id: 'wh', step: 30, items: ['12','1','2','3','4','5','6','7','8','9','10','11'] },
    { id: 'wm', step: 30, items: ['00','05','10','15','20','25','30','35','40','45','50','55'] },
    { id: 'wa', step: 90, items: ['AM','PM','AM','PM'] }
  ];

  WHEELS.forEach(function (w) {
    var host = doc.getElementById(w.id);
    if (!host) return;
    var inner = host.querySelector('.wheel__inner');
    w.nodes = w.items.map(function (txt) {
      var n = doc.createElement('div');
      n.className = 'wheel__item';
      n.textContent = txt;
      inner.appendChild(n);
      return n;
    });
  });

  /* Radius that lands neighbouring items exactly `step` degrees apart,
     so the drum reads as a solid cylinder rather than a fan. */
  function measureWheels() {
    WHEELS.forEach(function (w) {
      if (!w.nodes || !w.nodes.length) return;
      var h = w.nodes[0].offsetHeight;
      w.radius = (h / 2) / Math.tan((w.step / 2) * Math.PI / 180);
    });
  }

  /* Eases quickly through the gap between values so the drum dwells on a
     reading instead of resting halfway — the detent a real picker has. */
  function detent(x, lo, hi) {
    var i = Math.floor(x), f = x - i;
    var t = (f - lo) / (hi - lo);
    t = t < 0 ? 0 : (t > 1 ? 1 : t);
    return i + t * t * (3 - 2 * t);
  }

  function spin(w, pos) {
    if (!w.nodes || !w.radius) return;
    for (var i = 0; i < w.nodes.length; i++) {
      var a = (i - pos) * w.step;
      a = ((a + 180) % 360 + 360) % 360 - 180;     /* take the short way round */
      var node = w.nodes[i];
      var face = Math.cos(a * Math.PI / 180);
      if (face <= 0.03) { node.style.opacity = '0'; continue; }
      node.style.transform = 'rotateX(' + (-a) + 'deg) translateZ(' + w.radius + 'px)';
      node.style.opacity = Math.pow(face, 1.7).toFixed(3);
    }
  }

  /* 24 hour ticks */
  var ticks = [];
  var tickWrap = doc.getElementById('dayticks');
  if (tickWrap) {
    for (var t = 0; t < 24; t++) {
      var bar = doc.createElement('i');
      tickWrap.appendChild(bar);
      ticks.push(bar);
    }
  }

  function bandFor(h) {
    if (h < 5)  return 'Middle of the night';
    if (h < 12) return 'Morning';
    if (h < 17) return 'Afternoon';
    if (h < 21) return 'Evening';
    return 'Late night';
  }

  var lastHour = -1;

  function tickClock() {
    if (!stage) return;

    var rect   = stage.getBoundingClientRect();
    var runway = rect.height - window.innerHeight;
    var p      = runway > 0 ? -rect.top / runway : 0;
    p = p < 0 ? 0 : (p > 1 ? 1 : p);

    var mins = START + p * SPAN;

    spin(WHEELS[0], detent(mins / 60,  0.38, 0.62));   /* a turn every 12 h */
    spin(WHEELS[1], detent(mins / 5,   0.38, 0.62));   /* a turn every hour */
    spin(WHEELS[2], detent(mins / 720, 0.90, 1.00));   /* flips at noon and midnight */

    /* daylight curve — peaks at 13:00, bottoms out at 01:00 */
    var dec = ((mins % 1440) + 1440) % 1440 / 60;
    var sun = 0.5 + 0.5 * Math.cos(((dec - 13) / 24) * 2 * Math.PI);
    clock.style.setProperty('--sun', sun.toFixed(3));

    /* the label and the tick bar only change on the hour */
    var h = Math.floor(dec);
    if (h === lastHour) return;
    lastHour = h;

    elBand.textContent = bandFor(h);
    for (var i = 0; i < ticks.length; i++) {
      ticks[i].className = i < h ? 'on' : (i === h ? 'now' : '');
    }
  }

  /* ---------- nav: solid background once scrolled ---------- */
  var nav = doc.getElementById('nav');

  function paintNav() {
    nav.classList.toggle('is-stuck', window.scrollY > 24);
  }

  /* ---------- one rAF-throttled scroll loop for both ---------- */
  var queued = false;

  function onScroll() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      paintNav();
      tickClock();
      queued = false;
    });
  }

  function onResize() { measureWheels(); onScroll(); }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('orientationchange', onResize);
  window.addEventListener('load', onResize);
  paintNav();
  measureWheels();
  tickClock();

  /* ---------- mobile menu ---------- */
  var burger = doc.getElementById('burger');
  var menu   = doc.getElementById('menu');

  function setMenu(open) {
    body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', function () {
    setMenu(!body.classList.contains('menu-open'));
  });

  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('menu-open')) setMenu(false);
  });

  var wide = window.matchMedia('(min-width: 761px)');
  var onWide = function (e) { if (e.matches) setMenu(false); };
  if (wide.addEventListener) { wide.addEventListener('change', onWide); }
  else if (wide.addListener) { wide.addListener(onWide); }

  /* ---------- scroll reveal ---------- */
  var items = doc.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    Array.prototype.forEach.call(items, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  /* ---------- footer year ---------- */
  var yr = doc.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
