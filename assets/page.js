/* Shared frame for every inner page. A page only writes its own <main>;
   this adds the background, your name, the back link and the copyright line. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePtr = matchMedia('(pointer: fine)').matches;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
/* a picture that fails to load is tried again, up to 4 times */
$$('img').forEach(im => {
  const src = im.getAttribute('src'); let n = 0;
  const again = () => { if (n++ < 4) setTimeout(() => { im.removeAttribute('src'); im.src = src; }, 500 * n); };
  im.addEventListener('error', again);
  if (im.complete && !im.naturalWidth && im.loading !== 'lazy') again();
});
{
  /* <main data-back="work" data-back-text="All projects"> */
  const main = $('main'), live = /(^|\.)theyashverma\.xyz$/.test(location.hostname), home = live ? '/' : '../index.html';
  /* computers open a Gmail draft, phones open the mail app */
  const to = 'theyashverma18@gmail.com', mail = finePtr ? 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) + '" target="_blank" rel="noopener' : 'mailto:' + to;
  document.body.insertAdjacentHTML('afterbegin', '<div id="gridw" aria-hidden="true"><canvas id="gridb"></canvas></div><canvas id="grid" aria-hidden="true"></canvas><div class="grain" aria-hidden="true"></div><header class="top"><a class="mark" href="' + home + '" aria-label="Yash Verma, home">Yash Verma</a><div class="acts-r"><a class="hire" href="' + mail + '" aria-label="Contact me by email"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17zM4 7l8 6.2L20 7"/></svg><span>Contact me</span></a><button class="mode" type="button" aria-label="Switch to light mode"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2z"/></svg></button></div><button class="more" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drop"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.6" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="12" cy="19.4" r="2.1"/></svg></button><div class="drop" id="drop"><div class="dk"><a class="dr" href="' + mail + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h17v11h-17zM4 7l8 6.2L20 7"/></svg>Contact me</a><button class="dr mode" type="button"><svg class="sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg><svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.2A8.3 8.3 0 0 1 9.8 4a8.3 8.3 0 1 0 10.2 10.2z"/></svg><span class="tl">Light mode</span><span class="td">Dark mode</span></button></div></div></header>');
  /* the back button sits in the top bar, which stays on screen while the page scrolls */
  $('.top .mark').insertAdjacentHTML('afterend', '<a class="pback" href="' + home + '#' + main.dataset.back + '" aria-label="' + main.dataset.backText + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg><span>' + main.dataset.backText + '</span></a>');
  main.insertAdjacentHTML('afterend', '<footer class="copy">Copyright © ' + new Date().getFullYear() + ' - Yash Verma</footer>');

  /* ---------- live blueprint grid ---------- */
  {
    const cv = $('#grid'), x = cv.getContext('2d');
    const base = $('#gridb'), bx = base.getContext('2d');
    let W = 0, H = 0, d = 1, cell = 34, ox = 0, oy = 0, mx = -1e4, my = -1e4, seen = -1e4, raf = 0;
    let gsh = -1;
    const par = () => { const sh = Math.round(((window.scrollY * .35) % (cell * 4)) * d) / d; if (sh !== gsh) { gsh = sh; base.style.transform = 'translate3d(0,' + (-sh) + 'px,0)'; } };
    addEventListener('scroll', par, { passive: true });
    const build = () => {
      const ink = isLight() ? '0,0,0' : '236,233,226', k = isLight() ? 1.3 : 1;
      d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cell = W < 640 ? 28 : 34;
      ox = (W % cell) / 2; oy = (H % cell) / 2;
      const PH = H + cell * 4;
      cv.width = base.width = Math.round(W * d); cv.height = Math.round(H * d); base.height = Math.round(PH * d); base.style.height = PH + 'px'; gsh = -1;
      bx.setTransform(d, 0, 0, d, 0, 0); bx.clearRect(0, 0, W, PH);
      bx.strokeStyle = 'rgba(' + ink + ',' + .035 * k + ')'; bx.lineWidth = 1; bx.beginPath();
      for (let gx = ox; gx <= W; gx += cell * 4) { bx.moveTo(Math.round(gx) + .5, 0); bx.lineTo(Math.round(gx) + .5, PH); }
      for (let gy = oy; gy <= PH; gy += cell * 4) { bx.moveTo(0, Math.round(gy) + .5); bx.lineTo(W, Math.round(gy) + .5); }
      bx.stroke();
      bx.fillStyle = 'rgba(' + ink + ',' + .17 * k + ')';
      for (let gx = ox; gx <= W; gx += cell) for (let gy = oy; gy <= PH; gy += cell) bx.fillRect(Math.round(gx) - .6, Math.round(gy) - .6, 1.2, 1.2);
      bx.fillStyle = 'rgba(' + ink + ',' + .22 * k + ')';
      for (let gx = ox; gx <= W; gx += cell) bx.fillRect(Math.round(gx), 0, 1, (Math.round((gx - ox) / cell) % 4 === 0) ? 9 : 4);
      for (let gy = oy; gy <= PH; gy += cell) bx.fillRect(0, Math.round(gy), (Math.round((gy - oy) / cell) % 4 === 0) ? 9 : 4, 1);
    };
    /* dots light up around the mouse; nothing runs while it is still */
    const draw = () => {
      x.setTransform(d, 0, 0, d, 0, 0);
      x.clearRect(0, 0, W, H);
      const vis = clamp(1 - (performance.now() - seen) / 1800, 0, 1);
      if (vis > 0) {
        const sx = Math.round((mx - ox) / cell) * cell + ox, sy = Math.round((my - oy) / cell) * cell + oy;
        const R = 130;
        for (let gx = sx - cell * 4; gx <= sx + cell * 4; gx += cell) for (let gy = sy - cell * 4; gy <= sy + cell * 4; gy += cell) {
          const k = 1 - Math.hypot(gx - mx, gy - my) / R;
          if (k > 0) { x.fillStyle = (isLight() ? 'rgba(255,94,0,' : 'rgba(205,255,150,') + (k * .85 * vis).toFixed(3) + ')'; x.fillRect(Math.round(gx) - 1, Math.round(gy) - 1, 2, 2); }
        }
      }
    };
    const tick = () => { draw(); raf = performance.now() - seen < 1900 ? requestAnimationFrame(tick) : 0; };
    build(); par(); addEventListener('modechange', () => { build(); par(); });
    if (finePtr) addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mx = e.clientX; my = e.clientY; seen = performance.now(); if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    let gr = 0;
    addEventListener('resize', () => { clearTimeout(gr); gr = setTimeout(() => { build(); par(); }, 150); });
  }
}
