/* HueLocal Pass – chia website thành từng trang: chỉ hiện trang đang chọn, bấm danh mục để chuyển trang. */
(function () {
  'use strict';
  var D = document, root = D.documentElement;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var ORDER = ['home', 'green-tourism', 'passport', 'explore', 'map-section', 'ai-companion', 'stories', 'partners', 'plans', 'contact', 'about-us'];
  var groups = {};
  ORDER.forEach(function (id) { var el = D.getElementById(id); if (el) groups[id] = [el]; });
  if (!groups.home) { root.classList.remove('pg'); return; }          // an toàn: không đủ cấu trúc thì để trang như cũ

  // Trang chủ = dải đối tác chạy ngang + hero + phần "HueLocal Pass hoạt động thế nào"
  var band = $('.animate-marquee'); band = band && band.closest('body > div'); if (band) groups.home.unshift(band);
  var how = D.getElementById('about'); if (how) groups.home.push(how);
  // Về chúng tôi = phần giới thiệu + ảnh đội ngũ (section không có id ngay sau đó)
  if (groups['about-us']) { var nx = groups['about-us'][0].nextElementSibling; if (nx && nx.tagName === 'SECTION' && !nx.id) groups['about-us'].push(nx); }

  var avail = ORDER.filter(function (id) { return groups[id]; });
  var cur = null, ignoreNext = false;
  function navText(id) { var a = $('header nav a[href="#' + id + '"]'); return a ? a.textContent.replace(/\s+/g, ' ').trim() : id; }

  // Nút "trang trước / trang sau" ở cuối mỗi trang
  avail.forEach(function (id, i) {
    var p = D.createElement('div'); p.className = 'pg-pager';
    var prev = avail[i - 1], next = avail[i + 1];
    p.innerHTML = (prev ? '<a href="#' + prev + '" class="pg-pn pg-prev" data-t="' + prev + '"><i class="fa-solid fa-arrow-left"></i><span></span></a>' : '<span></span>') +
                  (next ? '<a href="#' + next + '" class="pg-pn pg-next" data-t="' + next + '"><span></span><i class="fa-solid fa-arrow-right"></i></a>' : '');
    var last = groups[id][groups[id].length - 1]; last.parentNode.insertBefore(p, last.nextSibling); groups[id].push(p);
  });
  function labels() { $$('.pg-pn').forEach(function (a) { a.querySelector('span').textContent = navText(a.getAttribute('data-t')); }); }
  labels();
  var nav = $('header nav'); if (nav) new MutationObserver(labels).observe(nav, { childList: true, characterData: true, subtree: true });
  avail.forEach(function (id) { groups[id].forEach(function (el) { el.classList.add('pg-box'); }); });

  function pageOf(el) {
    for (var i = 0; i < avail.length; i++) { var g = groups[avail[i]]; for (var j = 0; j < g.length; j++) if (g[j] === el || g[j].contains(el)) return avail[i]; }
    return null;
  }
  var origScroll = Element.prototype.scrollIntoView;
  function updateNav(id) {
    $$('header nav a, #mobile-menu a').forEach(function (a) { a.classList.toggle('fx-active', a.getAttribute('href') === '#' + id); });
  }
  function show(id, target) {
    if (!groups[id]) id = 'home';
    if (id !== cur) {
      avail.forEach(function (k) { groups[k].forEach(function (el) { el.classList.toggle('pg-on', k === id); }); });
      cur = id; updateNav(id);
      window.scrollTo({ top: 0, behavior: 'instant' });
      groups[id].forEach(function (el) { el.classList.add('pg-enter'); setTimeout(function () { el.classList.remove('pg-enter'); }, 800); });
      if (id === 'ai-companion') { var c = D.getElementById('ai-chat-messages'); if (c) c.scrollTop = c.scrollHeight; }
      D.dispatchEvent(new CustomEvent('hl:page', { detail: id }));
    }
    if (target) setTimeout(function () { origScroll.call(target, { behavior: 'smooth', block: 'start' }); }, 70);
  }
  // Mọi chỗ trong code cũ gọi scrollIntoView() tới một mục đang ẩn sẽ tự chuyển sang đúng trang
  Element.prototype.scrollIntoView = function (a) {
    var pid = pageOf(this);
    if (pid && pid !== cur) { show(pid); var self = this; setTimeout(function () { origScroll.call(self, a); }, 90); return; }
    return origScroll.call(this, a);
  };
  function route() {
    var h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    if (!h) { if (!ignoreNext) show('home'); return; }
    if (groups[h]) { show(h); return; }
    var el = D.getElementById(h), pid = el && pageOf(el);
    if (pid) show(pid, el); else show('home');
  }
  D.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#"]');
    if (a) { ignoreNext = true; setTimeout(function () { ignoreNext = false; }, 400); }
  }, true);
  window.addEventListener('hashchange', route);
  window.HLPages = { show: show, current: function () { return cur; }, pages: avail };
  root.classList.add('pg-ready');
  route();
})();
