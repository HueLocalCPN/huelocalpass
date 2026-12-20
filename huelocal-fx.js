/* HueLocal Pass – hiệu ứng chuyển động. Không phụ thuộc thư viện; lỗi ở đây không làm hỏng trang. */
(function () {
  'use strict';
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM) return;
  var D = document, root = D.documentElement;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  root.classList.add('fx-ready');

/* ---- 1. Màn chào (1-4s, chỉ lần đầu trong phiên) ---- */
  function intro(done) {
    var finish = function () {
      if (typeof done === 'function') done();
    };
    var seen = false;
    try { seen = sessionStorage.getItem('fxIntro'); } catch (e) {}
    if (seen) { finish(); return; }

    var d = D.createElement('div');
    d.id = 'fx-intro';
    d.innerHTML =
      '<div class="fx-intro-halo"></div>' +
      '<div class="fx-intro-beam"></div>' +
      '<div class="fx-intro-in">' +
        '<img src="avthuelocal.jpg" alt="HueLocal Pass">' +
        '<b>HUE<span>LOCAL</span></b>' +
        '<i>PASS • EXPLORE HUE</i>' +
        '<div class="fx-bar"><u></u></div>' +
      '</div>';

    D.body.appendChild(d);
    try { sessionStorage.setItem('fxIntro', '1'); } catch (e) {}

    var closed = false;
    var leaveTimer = null;

    function closeNow() {
      if (closed) return;
      closed = true;
      clearTimeout(leaveTimer);
      d.classList.add('fx-out');
      finish();
      setTimeout(function () {
        if (d && d.parentNode) d.remove();
      }, 750);
    }

    var skipBtn = d.querySelector('.fx-skip-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', closeNow);
    }

    leaveTimer = setTimeout(closeNow, 2200);
  }

  /* ---- 2. Hero: nhập cảnh lần lượt, quả cầu sáng, chữ ánh kim ---- */
  var home = $('#home');
  if (home) {
    $$('.container > *', home).forEach(function (el, i) { el.classList.add('fx-rise'); el.style.setProperty('--fx-i', i); });
    var h1 = $('h1', home); if (h1) h1.classList.add('fx-shine-text');
    var vid = $('video', home); var frame = vid && vid.closest('.backdrop-blur-md'); if (frame) frame.classList.add('fx-float');
    [['-6%', '-10%', '340px', 'rgba(163,230,53,.38)', '16s', 26], ['72%', '8%', '420px', 'rgba(243,198,143,.55)', '20s', -34], ['38%', '62%', '300px', 'rgba(52,211,153,.30)', '18s', 18]].forEach(function (o) {
      var s = D.createElement('span'); s.className = 'fx-orb';
      s.style.cssText = '--x:' + o[0] + ';--y:' + o[1] + ';--s:' + o[2] + ';--c:' + o[3] + ';--t:' + o[4] + ';--k:' + o[5];
      s.innerHTML = '<i></i>'; home.insertBefore(s, home.firstChild);
    });
    home.addEventListener('pointermove', function (e) {
      var r = home.getBoundingClientRect();
      home.style.setProperty('--mx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
      home.style.setProperty('--my', ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
  }
  var scan = $('[data-i18n="scanQrBtn"]'); if (scan) { var sb = scan.closest('a,button'); if (sb) sb.classList.add('fx-pulse'); }
  intro(function () { root.classList.add('fx-go'); });

  /* ---- 3. Hiện dần khi cuộn (có so le), cả với nội dung vẽ lại bằng JS ---- */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (en) {
    en.forEach(function (x) {
      if (!x.isIntersecting) return;
      var el = x.target; io.unobserve(el); el.classList.add('fx-in');
      setTimeout(function () { el.classList.remove('fx-reveal', 'fx-in', 'fx-l', 'fx-r'); el.style.removeProperty('--fx-d'); }, 1900);
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' }) : null;
  function mark(el, i, dir) {
    if (!el || el.classList.contains('fx-reveal') || el.closest('[id$="Modal"]') || el.id === 'huelocal-notice') return;
    el.classList.add('fx-reveal'); if (dir) el.classList.add(dir);
    el.style.setProperty('--fx-d', Math.min(i, 8) * 85 + 'ms');
    if (io) io.observe(el); else el.classList.add('fx-in');
  }
  var TILT = ['green-tourism', 'explore', 'stories', 'partners', 'about-us'];
  function tiltable(el) {
    var sec = el.closest('section'); if (!sec || TILT.indexOf(sec.id) < 0) return;
    var br = parseFloat(getComputedStyle(el).borderTopLeftRadius); if (br >= 12) el.setAttribute('data-fx-tilt', '');
  }
  function blocks(sec) {
    var kids = Array.prototype.filter.call(sec.children, function (c) { return !/^(SCRIPT|STYLE)$/.test(c.tagName) && !c.classList.contains('fx-orb'); });
    var rootEl = (kids.length === 1 && kids[0].tagName === 'DIV') ? kids[0] : sec;
    return Array.prototype.slice.call(rootEl.children);
  }
  function prep(sec) {
    blocks(sec).forEach(function (b, i) {
      if (b.classList.contains('hidden')) return;
      if (/\bgrid\b/.test(b.className) && b.children.length > 1) {
        Array.prototype.forEach.call(b.children, function (c, k) { mark(c, k, k % 2 ? 'fx-r' : 'fx-l'); tiltable(c); });
      } else mark(b, 0);
      $$('h2', b).forEach(function (h) {
        h.classList.add('fx-h2');
        if (getComputedStyle(h.parentElement).textAlign === 'center' || getComputedStyle(h).textAlign === 'center') h.classList.add('fx-center');
      });
    });
  }
  $$('section, footer').forEach(function (s) { if (s.id !== 'home') prep(s); });
  // nội dung được vẽ lại sau này (lọc điểm đến, gói, nhật ký…)
  new MutationObserver(function (list) {
    list.forEach(function (m) {
      Array.prototype.forEach.call(m.addedNodes, function (n) {
        if (n.nodeType !== 1 || /^fx-/.test(n.className || '') || /fx-/.test(n.id || '')) return;
        var p = n.parentElement; if (!p || !p.closest('section') || p.closest('[id$="Modal"]') || !/\bgrid\b/.test(p.className || '')) return;
        var i = Array.prototype.indexOf.call(p.children, n); mark(n, i, i % 2 ? 'fx-r' : 'fx-l'); tiltable(n);
      });
    });
  }).observe(D.body, { childList: true, subtree: true });

  /* ---- 4. Nghiêng 3D khi rê chuột lên thẻ ---- */
  var lastTilt = null;
  D.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var c = e.target.closest && e.target.closest('[data-fx-tilt]');
    if (lastTilt && lastTilt !== c) { lastTilt.style.transition = 'transform .5s cubic-bezier(.22,1,.36,1)'; lastTilt.style.transform = ''; }
    lastTilt = c; if (!c) return;
    var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transition = 'transform .12s ease-out';
    c.style.transform = 'perspective(900px) rotateX(' + (-y * 6).toFixed(2) + 'deg) rotateY(' + (x * 7).toFixed(2) + 'deg) translateY(-6px)';
  }, { passive: true });
  var ex = $('#explore');
  if (ex) ex.addEventListener('pointermove', function (e) {
    var r = ex.getBoundingClientRect(); ex.style.setProperty('--sx', (e.clientX - r.left) + 'px'); ex.style.setProperty('--sy', (e.clientY - r.top) + 'px');
  }, { passive: true });

  /* ---- 5. Gợn sóng khi bấm nút ---- */
  D.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('button[class*="bg-"],a[class*="bg-"][class*="rounded"]');
    if (!b || b.disabled || b.closest('header nav')) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, sp = D.createElement('span');
    sp.className = 'fx-ripple'; sp.style.cssText = 'width:' + s + 'px;height:' + s + 'px;left:' + (e.clientX - r.left - s / 2) + 'px;top:' + (e.clientY - r.top - s / 2) + 'px';
    var wasStatic = getComputedStyle(b).position === 'static'; if (wasStatic) b.style.position = 'relative';
    b.classList.add('fx-rip-on'); b.appendChild(sp);
    setTimeout(function () { sp.remove(); b.classList.remove('fx-rip-on'); if (wasStatic) b.style.position = ''; }, 700);
  }, { passive: true });

  /* ---- 6. Cuộn: tiến trình, header thu gọn, hero thị sai, nút lên đầu ---- */
  var bar = D.createElement('div'); bar.id = 'fx-progress'; D.body.appendChild(bar);
  var top = D.createElement('button'); top.id = 'fx-top'; top.type = 'button'; top.setAttribute('aria-label', 'Lên đầu trang');
  top.innerHTML = '<svg viewBox="0 0 44 44"><circle class="bg" cx="22" cy="22" r="19"/><circle class="pg" cx="22" cy="22" r="19"/></svg><i class="fa-solid fa-arrow-up"></i>';
  top.onclick = function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }; D.body.appendChild(top);
  var pg = $('.pg', top), header = $('header'), heroText = home && $('.container', home), tick = false;
  function onScroll() {
    tick = false;
    var y = window.scrollY, max = Math.max(1, D.documentElement.scrollHeight - innerHeight), p = Math.min(1, y / max);
    bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (header) header.classList.toggle('fx-scrolled', y > 24);
    top.classList.toggle('fx-show', y > 600); pg.style.strokeDashoffset = (119.4 * (1 - p)).toFixed(1);
    if (heroText && y < innerHeight) heroText.style.transform = 'translate3d(0,' + (y * 0.12).toFixed(1) + 'px,0)';
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* ---- 7. Menu đánh dấu mục đang xem ---- */
  var links = {}; $$('header nav a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window && !window.HLPages) {
    var spy = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting || !links[x.target.id]) return;
        Object.keys(links).forEach(function (k) { links[k].classList.toggle('fx-active', k === x.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) { var s = D.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---- 8. Số điểm/dấu mốc đếm lên mượt ---- */
  function watchNum(id) {
    var el = D.getElementById(id); if (!el) return; var cur = parseInt(el.textContent, 10) || 0, busy = false;
    new MutationObserver(function () {
      if (busy) return; var to = parseInt(el.textContent, 10); if (isNaN(to) || to === cur) return;
      var from = cur, t0 = performance.now(); cur = to; busy = true;
      (function step(t) { var k = Math.min(1, (t - t0) / 800); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); else setTimeout(function () { busy = false; }, 30); })(t0);
    }).observe(el, { childList: true, characterData: true, subtree: true });
  }
  ['passport-points', 'passport-stamps-count', 'referral-count'].forEach(watchNum);
})();
