/* Pixel animations + small components. Add after main.js. Safe to delete. */
(function () {
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, id, txt) { var e = document.createElement(tag); if (id) e.id = id; if (txt) e.textContent = txt; document.body.appendChild(e); return e; }

  /* 1. Boot screen: one per visit, click or key to skip */
  var seen = false; try { seen = sessionStorage.getItem('px_boot'); } catch (e) {}
  if (!seen && !reduced) {
    var b = el('div', 'pxBoot'); b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', 'Loading');
    b.innerHTML = '<div><img src="/assets/logo.png" alt="" width="92" height="73"><h2>BUILDERS<br>CHALLENGE</h2><i></i><p>PRESS START</p></div>';
    var done = function () { if (b.classList.contains('out')) return; b.classList.add('out'); try { sessionStorage.setItem('px_boot', '1'); } catch (e) {} setTimeout(function () { b.remove(); }, 400); };
    b.addEventListener('click', done); addEventListener('keydown', done, { once: true }); setTimeout(done, 2300);
  }

  /* 2. Scroll progress bar + back-to-top */
  var bar = el('div', 'pxProgress'), top = el('button', 'pxTop', '▲'); top.setAttribute('aria-label', 'Back to top');
  top.onclick = function () { scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); };
  var tick = false, maxScroll = 0, topOn = false;
  function measure() { maxScroll = document.documentElement.scrollHeight - innerHeight; }   // measured rarely, not on every scroll frame
  measure(); addEventListener('resize', measure); addEventListener('load', measure);
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);
  addEventListener('scroll', function () { if (tick) return; tick = true; requestAnimationFrame(function () {
    bar.style.transform = 'scaleX(' + (maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0) + ')';
    var on = scrollY > 600; if (on !== topOn) { topOn = on; top.classList.toggle('on', on); } tick = false; }); }, { passive: true });

  /* 3. Toast (used by copy buttons) */
  var toast = el('div', 'pxToast'); toast.setAttribute('role', 'status'); var tt;
  function say(msg) { toast.textContent = msg; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 1800); }
  ['#copyEmailBtn', '#portalCopyLinkBtn'].forEach(function (s) { var x = $(s); if (x) x.addEventListener('click', function () { say(s === '#copyEmailBtn' ? 'EMAIL COPIED!' : 'LINK COPIED!'); }); });

  /* 4. Stats count up in 8-bit steps when first seen */
  document.querySelectorAll('b.tabular-nums').forEach(function (n) {
    var m = n.textContent.trim().match(/^([\d,]+)(\+?)$/); if (!m || reduced) return;
    var end = +m[1].replace(/,/g, ''), plus = m[2], io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect(); var i = 0, id = setInterval(function () {
        i++; n.textContent = Math.round(end * i / 12).toLocaleString('en-US') + (i === 12 ? plus : ''); if (i === 12) clearInterval(id); }, 70); });
    io.observe(n);
  });

  /* 5. Track cards slide in one by one, also after every filter click */
  var grid = $('#trackGrid');
  if (grid && !reduced) new MutationObserver(function () { Array.prototype.forEach.call(grid.children, function (c, i) {
    c.classList.add('px-in'); c.style.animationDelay = (i * 60) + 'ms'; }); }).observe(grid, { childList: true });

  /* 6. Home <-> Loophouse portal switch slides in */
  /* Only the short portal page fades in; animating the tall home page makes mobile browsers build a huge layer and lag. */
  ['#portalView'].forEach(function (s) { var v = $(s); if (!v || reduced) return; var was = v.classList.contains('hidden');
    new MutationObserver(function () { var hid = v.classList.contains('hidden'); if (was && !hid) { v.classList.remove('px-view-in'); void v.offsetWidth; v.classList.add('px-view-in'); } was = hid; })
      .observe(v, { attributes: true, attributeFilter: ['class'] });
    v.addEventListener('animationend', function () { v.classList.remove('px-view-in'); }); });

  /* 7. Click the cat: it jumps and hearts float up */
  var cat = $('.sc-cat');
  if (cat) { cat.tabIndex = 0; cat.setAttribute('role', 'button'); cat.setAttribute('aria-label', 'Pet the sleeping cat');
    var pet = function () { if (reduced) { say('MRRP!'); return; } cat.classList.remove('jump'); void cat.offsetWidth; cat.classList.add('jump'); say('MRRP!');
      var r = cat.getBoundingClientRect(); for (var i = 0; i < 3; i++) { var h = document.createElement('span'); h.className = 'px-heart'; h.textContent = '♥';
        h.style.left = (r.left + r.width * (0.3 + i * 0.2)) + 'px'; h.style.top = (r.top + 6) + 'px'; h.style.animationDelay = (i * 120) + 'ms';
        document.body.appendChild(h); setTimeout(function (x) { x.remove(); }, 1500, h); } };
    cat.addEventListener('click', pet); cat.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pet(); } }); }

  /* 8. Scroll reveal: sections fade up once when they enter the screen */
  var rv = document.documentElement.classList.contains('rv'), targets = document.querySelectorAll('[data-reveal],[data-stagger]');
  if (rv && 'IntersectionObserver' in window) {
    var ro = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) { ro.observe(t); });
  } else { targets.forEach(function (t) { t.classList.add('is-in'); }); }
  window.__rvReady = true;
})();
