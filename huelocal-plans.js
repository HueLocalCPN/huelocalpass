/* HueLocal Pass – HỆ THỐNG GÓI (Free / Plus / Premium): quyền hạn thật, dùng thử, mã kích hoạt, thanh toán, quản trị. */
(function () {
  'use strict';
  var D = document;
  var $ = function (s, r) { return (r || D).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  function merge(a, b) { for (var k in b) { if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k])) { a[k] = merge(a[k] || {}, b[k]); } else a[k] = b[k]; } return a; }
  var C = merge({
    currency: 'USD', prices: { plus: { month: 4.99, year: 49 }, premium: { month: 9.99, year: 99 } }, trialDays: 7,
    free: { aiPerDay: 5, stamps: 5 }, bonusPct: { plus: 10, premium: 25 }, packBonus: 50,
    payment: { bankName: '', accountNumber: '', accountHolder: '', qrImage: '' }, activationSecret: 'DOI-CHUOI-BI-MAT-NAY-TRUOC-KHI-DUNG'
  }, JSON.parse(JSON.stringify(window.HL_CONFIG || {})));
  var DAY = 864e5, GUEST_VI = 'Khách trải nghiệm (Guest)';

  /* ---------- tiện ích ---------- */
  function T(k, v) {
    var t = (typeof getT === 'function' && getT()) || {}, s = t[k];
    if (s === undefined) { var all = window.HUELOCAL_I18N || {}; s = (all.en && all.en[k]) || (all.vi && all.vi[k]) || k; }
    return v ? String(s).replace(/\{(\w+)\}/g, function (m, x) { return v[x] !== undefined ? v[x] : m; }) : s;
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function notice(m) { if (typeof showNotice === 'function') showNotice(m); }
  function money(n) { return C.currency === 'VND' ? Math.round(n).toLocaleString('vi-VN') + ' ₫' : '$' + (n % 1 ? n.toFixed(2) : n); }
  function fmtDate(ts) {
    var map = { vi: 'vi-VN', en: 'en-GB', ja: 'ja-JP', ko: 'ko-KR', zh: 'zh-CN', fr: 'fr-FR', de: 'de-DE', es: 'es-ES', th: 'th-TH-u-ca-gregory', lo: 'en-GB' };
    try { return new Date(ts).toLocaleDateString(map[window.currentLang] || 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }); } catch (e) { return new Date(ts).toISOString().slice(0, 10); }
  }
  var NAMES = { free: 'Free', plus: 'Plus', premium: 'Premium' };
  var ICON = { free: 'fa-seedling', plus: 'fa-compass', premium: 'fa-crown' };
  var ORDER = ['free', 'plus', 'premium'];
  function price(id, cycle) { return C.prices[id][cycle === 'year' ? 'year' : 'month']; }

  /* ---------- trạng thái gói trong hộ chiếu ---------- */
  function P() {
    var p = db.passport;
    if (p.sub === undefined) p.sub = null;
    if (!Array.isArray(p.usedCodes)) p.usedCodes = [];
    if (!Array.isArray(p.orders)) p.orders = [];
    if (!p.packsDone) p.packsDone = {};
    if (p.trialUsed === undefined) p.trialUsed = false;
    return p;
  }
  function curId() { var s = P().sub; return (s && s.end > Date.now()) ? s.plan : 'free'; }
  function LIM(id) {
    id = id || curId();
    return {
      ai: id === 'free' ? C.free.aiPerDay : Infinity, stamps: id === 'free' ? C.free.stamps : Infinity,
      perks: id !== 'free', bonus: id === 'free' ? 0 : C.bonusPct[id] / 100, packs: id === 'premium', priority: id === 'premium', gold: id === 'premium', deep: id === 'premium'
    };
  }
  function expireCheck() {
    var p = P();
    if (p.sub && p.sub.end <= Date.now()) { p.sub = null; saveDB(); notice(T('nExpired')); renderAll(); }
  }
  function grant(planId, days, source, code) {
    var p = P(), now = Date.now(), s = p.sub, same = s && s.end > now && s.plan === planId;
    p.sub = { plan: planId, start: same ? s.start : now, end: (same ? s.end : now) + days * DAY, source: source, code: code || '' };
    saveDB(); renderAll(); if (typeof renderPassport === 'function') renderPassport(); checkPacks();
    return p.sub;
  }
  function startTrial(planId) {
    var p = P();
    if (p.trialUsed) { notice(T('nTrialUsed')); return false; }
    p.trialUsed = true; grant(planId, C.trialDays, 'trial');
    notice(T('nTrialOn', { plan: NAMES[planId], n: C.trialDays })); return true;
  }
  window.hlCancelPlan = function () {
    if (!confirm(T('confirmCancel'))) return;
    P().sub = null; saveDB(); renderAll(); if (typeof renderPassport === 'function') renderPassport(); notice(T('nCancelled'));
  };

  /* ---------- mã kích hoạt ---------- */
  var AL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', DUR = { W: 7, M: 30, Q: 90, Y: 365 }, PLN = { P: 'plus', X: 'premium' };
  function hash(str) {
    var h1 = 0x811c9dc5, h2 = 0x1b873593;
    for (var i = 0; i < str.length; i++) { var c = str.charCodeAt(i); h1 ^= c; h1 = Math.imul(h1, 16777619) >>> 0; h2 ^= c + i; h2 = Math.imul(h2, 2246822519) >>> 0; }
    return [h1, h2];
  }
  function checkOf(payload) {
    var h = hash(payload + '|' + C.activationSecret), s = '', n = h[0], i;
    for (i = 0; i < 3; i++) { s += AL[n % 32]; n = Math.floor(n / 32); }
    n = h[1]; for (i = 0; i < 3; i++) { s += AL[n % 32]; n = Math.floor(n / 32); }
    return s;
  }
  function rnd(n) {
    var a = new Uint8Array(n), s = ''; (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < n; i++) s += AL[a[i] % 32]; return s;
  }
  function genCode(planId, durKey) {
    var payload = (planId === 'plus' ? 'P' : 'X') + durKey + rnd(8), raw = payload + checkOf(payload);
    return 'HLP-' + raw.match(/.{1,4}/g).join('-');
  }
  function parseCode(s) {
    s = String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (s.indexOf('HLP') !== 0) return null; s = s.slice(3); if (s.length !== 16) return null;
    var payload = s.slice(0, 10); if (s.slice(10) !== checkOf(payload)) return null;
    var pl = PLN[payload[0]], d = DUR[payload[1]]; if (!pl || !d) return null;
    return { plan: pl, days: d, key: s };
  }
  function usedKeys() { try { return JSON.parse(localStorage.getItem('hl_used_codes') || '[]'); } catch (e) { return []; } }
  function redeem(code) {
    var c = parseCode(code);
    if (!c) { notice(T('nCodeBad')); return false; }
    var used = usedKeys();
    if (used.indexOf(c.key) > -1 || P().usedCodes.indexOf(c.key) > -1) { notice(T('nCodeUsed')); return false; }
    used.push(c.key); try { localStorage.setItem('hl_used_codes', JSON.stringify(used)); } catch (e) {}
    P().usedCodes.push(c.key);
    var s = grant(c.plan, c.days, 'code', c.key);
    notice(T('nActivated', { plan: NAMES[c.plan], date: fmtDate(s.end) })); return true;
  }

  /* ---------- cửa sổ (modal) ---------- */
  function closeHL() { var m = $('#hl-modal'); if (m) m.remove(); D.removeEventListener('keydown', onKey); }
  function onKey(e) { if (e.key === 'Escape') closeHL(); }
  function openHL(html) {
    closeHL(); var m = D.createElement('div'); m.id = 'hl-modal';
    m.className = 'fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm';
    m.innerHTML = '<div class="bg-cream text-black rounded-3xl w-full max-w-lg max-h-[92vh] overflow-y-auto shadow-2xl border border-[#0D3322]/20 relative">' + html + '</div>';
    m.addEventListener('mousedown', function (e) { if (e.target === m) closeHL(); });
    D.body.appendChild(m); D.addEventListener('keydown', onKey); return m;
  }
  function goPlans() { closeHL(); if (location.hash === '#plans') { if (window.HLPages) HLPages.show('plans'); } else location.hash = '#plans'; }
  window.hlGoPlans = goPlans; window.hlCloseModal = closeHL;
  function paywall(key, vars) {
    openHL('<div class="p-7 text-center space-y-4"><div class="w-14 h-14 mx-auto rounded-2xl bg-[#0D3322] text-[#F3C68F] flex items-center justify-center text-2xl"><i class="fa-solid fa-lock"></i></div>' +
      '<h3 class="font-serif text-2xl font-bold text-[#0D3322]">' + esc(T('pwTitle')) + '</h3><p class="text-sm text-black/80 leading-relaxed">' + esc(T(key, vars)) + '</p>' +
      '<div class="flex gap-3 justify-center pt-2"><button onclick="hlGoPlans()" class="bg-[#0D3322] text-cream px-6 py-3 rounded-xl font-bold text-sm">' + esc(T('pwUpgrade')) + '</button>' +
      '<button onclick="hlCloseModal()" class="px-6 py-3 rounded-xl font-bold text-sm border border-[#0D3322]/25">' + esc(T('pwLater')) + '</button></div></div>');
  }

  /* ---------- thanh toán / đăng ký ---------- */
  var coState = { plan: 'plus', cycle: 'month' };
  function openCheckout(planId, cycle) {
    coState.plan = planId; coState.cycle = cycle || (window.__hlBilling === 'year' ? 'year' : 'month'); drawCheckout();
  }
  function drawCheckout(sent) {
    var id = coState.plan, cyc = coState.cycle, p = P(), total = price(id, cyc);
    var nameVal = p.holderName && p.holderName !== GUEST_VI ? p.holderName : '';
    var cycBtn = function (k, label) { return '<button type="button" data-cyc="' + k + '" class="flex-1 py-2 rounded-lg text-sm font-bold transition ' + (cyc === k ? 'bg-[#0D3322] text-[#F3C68F]' : 'text-[#0D3322]') + '">' + esc(label) + '</button>'; };
    var pay = C.payment, hasPay = pay.bankName || pay.accountNumber || pay.qrImage;
    var payBlock = '<div class="rounded-2xl bg-white border border-[#0D3322]/15 p-4 text-sm space-y-1"><div class="font-bold text-[#0D3322] mb-1">' + esc(T('coPayInfo')) + '</div>' +
      (hasPay ? ((pay.bankName ? '<div>' + esc(pay.bankName) + '</div>' : '') + (pay.accountNumber ? '<div class="font-mono font-bold">' + esc(pay.accountNumber) + '</div>' : '') + (pay.accountHolder ? '<div>' + esc(pay.accountHolder) + '</div>' : '') +
        '<div class="text-xs text-black/60 pt-1">HLP ' + esc(p.code) + ' ' + NAMES[id].toUpperCase() + '</div>' + (pay.qrImage ? '<img src="' + esc(pay.qrImage) + '" alt="QR" class="w-40 h-40 object-contain mt-2 rounded-lg border">' : '')) : '<div class="text-black/70">' + esc(T('coPayNone')) + '</div>') + '</div>';
    var codeBlock = '<div class="pt-4 border-t border-[#0D3322]/15 space-y-2"><div class="text-xs font-bold uppercase tracking-wider text-[#0D3322]">' + esc(T('coHaveCode')) + '</div>' +
      '<div class="flex gap-2"><input id="hl-code" placeholder="' + esc(T('coCodePh')) + '" class="flex-1 min-w-0 bg-white border border-[#0D3322]/20 rounded-xl px-3 py-2.5 text-sm font-mono uppercase"><button id="hl-redeem" class="bg-[#F3C68F] text-[#0D3322] px-4 rounded-xl font-extrabold text-sm">' + esc(T('coActivate')) + '</button></div></div>';
    var body;
    if (sent) body = '<div class="p-6 space-y-4"><div class="rounded-2xl bg-emerald-50 border border-emerald-600/30 text-emerald-900 p-4 text-sm font-semibold"><i class="fa-solid fa-circle-check mr-1.5"></i>' + esc(T('coSent')) + '</div>' + payBlock + codeBlock + '<button onclick="hlCloseModal()" class="w-full py-3 rounded-xl border border-[#0D3322]/25 font-bold text-sm">' + esc(T('coClose')) + '</button></div>';
    else body = '<div class="p-6 space-y-4"><div class="flex justify-between items-start"><h3 class="font-serif text-2xl font-bold text-[#0D3322]">' + esc(T('coTitle', { plan: NAMES[id] })) + '</h3><button onclick="hlCloseModal()" class="text-black/50 text-xl" aria-label="' + esc(T('coClose')) + '"><i class="fa-solid fa-xmark"></i></button></div>' +
      '<div class="flex gap-1 bg-white border border-[#0D3322]/15 rounded-xl p-1">' + cycBtn('month', T('billMonthly')) + cycBtn('year', T('billYearly')) + '</div>' +
      '<div class="flex justify-between items-baseline"><span class="text-sm text-black/70">' + esc(T('coTotal')) + '</span><span class="font-serif text-3xl font-black text-[#0D3322]">' + esc(money(total)) + '<small class="text-sm font-sans font-semibold text-black/50"> ' + esc(T(cyc === 'year' ? 'perYear' : 'perMonth')) + '</small></span></div>' +
      (!p.trialUsed && curId() === 'free' ? '<button id="hl-trial" class="w-full py-3 rounded-xl bg-[#A3E635] text-[#0D3322] font-extrabold text-sm"><i class="fa-solid fa-gift mr-1.5"></i>' + esc(T('btnTrial', { n: C.trialDays })) + '</button><p class="text-[11px] text-black/60 -mt-2">' + esc(T('coTrialNote')) + '</p>' : '') +
      '<form id="hl-order" class="space-y-3"><input id="hl-name" required value="' + esc(nameVal) + '" placeholder="' + esc(T('coName')) + '" class="w-full bg-white border border-[#0D3322]/20 rounded-xl px-3 py-2.5 text-sm">' +
      '<input id="hl-contact" required placeholder="' + esc(T('coContact')) + '" class="w-full bg-white border border-[#0D3322]/20 rounded-xl px-3 py-2.5 text-sm"><button class="w-full py-3 rounded-xl bg-[#0D3322] text-cream font-extrabold text-sm">' + esc(T('coSend')) + '</button></form>' + codeBlock + '</div>';
    var m = openHL(body);
    $$('[data-cyc]', m).forEach(function (b) { b.onclick = function () { coState.cycle = b.getAttribute('data-cyc'); drawCheckout(); }; });
    var tb = $('#hl-trial', m); if (tb) tb.onclick = function () { if (startTrial(id)) closeHL(); };
    var rb = $('#hl-redeem', m); if (rb) rb.onclick = function () { if (redeem($('#hl-code', m).value)) closeHL(); };
    var f = $('#hl-order', m);
    if (f) f.onsubmit = function (e) {
      e.preventDefault(); var name = $('#hl-name', m).value.trim(), contact = $('#hl-contact', m).value.trim();
      if (!contact) { notice(T('coNeedContact')); return; }
      var o = { id: 'ORD-' + Date.now().toString(36).toUpperCase(), plan: id, cycle: cyc, price: total, name: name, contact: contact, passport: P().code, at: Date.now(), status: 'pending' };
      var msg = '[UPGRADE ' + id.toUpperCase() + ' ' + cyc + '] ' + money(total) + ' | Passport ' + o.passport + ' | ' + o.id;
      var item = { type: 'booking', fullName: name, contact: contact, date: '', guests: '', message: msg, 'Ho Ten': name, 'Lien He': contact, 'Ngay Di': '', 'So Khach': '', 'Loi Nhan': msg, 'Thoi Gian': new Date().toLocaleString() };
      P().orders.push(o); db.bookings.push(item); saveDB();
      try { if (typeof HUELOCAL_GAS_URL !== 'undefined') fetch(HUELOCAL_GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(item) }).catch(function () {}); } catch (err) {}
      drawCheckout(true);
    };
  }
  window.hlOpenCheckout = openCheckout; window.hlStartTrial = startTrial;

  /* ---------- Trang "Gói": thẻ gói, tài khoản, bảng so sánh ---------- */
  var billing = 'month'; window.__hlBilling = billing;
  window.setBilling = function (b) { billing = b === 'yearly' || b === 'year' ? 'year' : 'month'; window.__hlBilling = billing; renderPlansPage(); };
  var BULLETS = {
    free: [['planFreeF1'], ['planFreeF2'], ['planFreeF3', function () { return { n: C.free.stamps }; }], ['planFreeF4', function () { return { n: C.free.aiPerDay }; }]],
    plus: [['planPlusF1'], ['planPlusF2'], ['planPlusF3'], ['planPlusF4'], ['planPlusF5', function () { return { n: C.bonusPct.plus }; }]],
    premium: [['planPremiumF1'], ['planPremiumF2'], ['planPremiumF3', function () { return { n: PACKS.length }; }], ['planPremiumF4'], ['planPremiumF5', function () { return { n: C.bonusPct.premium }; }]]
  };
  var TAG = { free: 'planFreeTag', plus: 'planPlusTag', premium: 'planPremiumTag' };
  function renderSubPanel() {
    var box = $('#hl-sub-panel'); if (!box) return; var id = curId(), s = P().sub;
    var line = id === 'free' ? T('subFree') : T('subUntil', { date: fmtDate(s.end), n: Math.max(0, Math.ceil((s.end - Date.now()) / DAY)) });
    box.innerHTML = '<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/95 border border-[#0D3322]/15 rounded-3xl p-5 shadow-lg">' +
      '<div class="flex items-center gap-4"><div class="w-12 h-12 rounded-2xl flex items-center justify-center text-xl ' + (id === 'premium' ? 'bg-[#F3C68F] text-[#0D3322]' : 'bg-[#0D3322] text-[#F3C68F]') + '"><i class="fa-solid ' + ICON[id] + '"></i></div>' +
      '<div><div class="text-[11px] font-extrabold uppercase tracking-widest text-black/50">' + esc(T('subTitle')) + '</div><div class="font-serif text-xl font-bold text-[#0D3322]">' + NAMES[id] + (s && s.source === 'trial' && id !== 'free' ? ' <span class="text-[10px] align-middle bg-[#A3E635] text-[#0D3322] px-2 py-0.5 rounded-full font-extrabold">' + esc(T('subTrialTag')) + '</span>' : '') + '</div><div class="text-xs text-black/70">' + esc(line) + '</div></div></div>' +
      '<div class="flex flex-wrap gap-2"><button onclick="hlOpenCheckout(\'' + (id === 'free' ? 'plus' : id) + '\')" class="px-4 py-2.5 rounded-xl border border-[#0D3322]/25 font-bold text-xs hover:bg-[#0D3322]/10">' + esc(T('btnHaveCode')) + '</button>' +
      (id !== 'free' ? '<button onclick="hlCancelPlan()" class="px-4 py-2.5 rounded-xl border border-red-500/40 text-red-700 font-bold text-xs hover:bg-red-50">' + esc(T('btnCancel')) + '</button>' : '') + '</div></div>';
  }
  function renderCards() {
    var grid = $('#plans-grid'); if (!grid) return; var cur = curId(), yearly = billing === 'year';
    var on = 'bg-[#0D3322] text-[#F3C68F]', off = 'text-[#0D3322] hover:bg-[#0D3322]/10';
    var bm = $('#bill-monthly'), by = $('#bill-yearly');
    if (bm) bm.className = 'px-5 py-1.5 rounded-full text-sm font-bold transition ' + (yearly ? off : on);
    if (by) by.className = 'px-5 py-1.5 rounded-full text-sm font-bold transition inline-flex items-center gap-2 ' + (yearly ? on : off);
    grid.innerHTML = ORDER.map(function (id) {
      var prem = id === 'premium', pop = id === 'plus', isCur = cur === id;
      var ps = id === 'free' ? money(0) : money(price(id, billing)), per = id === 'free' ? '' : T(yearly ? 'perYear' : 'perMonth');
      var box = prem ? 'plan-shine bg-[#0D3322] text-cream border-[#F3C68F]/50 shadow-2xl' : pop ? 'bg-white border-[#F3C68F] shadow-xl' : 'bg-white/95 border-[#0D3322]/15 shadow-lg';
      var btnCls = isCur && id === 'free' ? 'bg-[#A3E635] text-[#0D3322] cursor-default' : prem ? 'bg-[#F3C68F] text-[#0D3322] hover:brightness-105' : pop ? 'bg-[#0D3322] text-cream hover:bg-[#0D3322]/90' : 'bg-cream text-[#0D3322] border border-[#0D3322]/25 hover:bg-[#0D3322]/10';
      var act, label;
      if (id === 'free') { label = isCur ? T('currentPlanBtn') : T('btnCancel'); act = isCur ? '' : 'hlCancelPlan()'; }
      else { label = isCur ? T('btnRenew') : T('choosePlan'); act = "hlOpenCheckout('" + id + "')"; if (isCur) btnCls = 'bg-[#A3E635] text-[#0D3322]'; }
      var trial = (id !== 'free' && !isCur && !P().trialUsed && cur === 'free') ? '<button onclick="hlOpenCheckout(\'' + id + '\')" class="mt-2 text-xs font-bold underline ' + (prem ? 'text-[#F3C68F]' : 'text-[#0D3322]') + '">' + esc(T('btnTrial', { n: C.trialDays })) + '</button>' : '';
      return '<div class="plan-card relative flex flex-col rounded-3xl p-7 border-2 ' + box + ' ' + (isCur ? 'ring-4 ring-[#A3E635]' : '') + '">' +
        (pop ? '<span class="absolute -top-3 right-6 bg-[#F3C68F] text-[#0D3322] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow">' + esc(T('mostPopular')) + '</span>' : '') +
        '<div class="w-12 h-12 rounded-2xl flex items-center justify-center text-xl ' + (prem ? 'bg-[#F3C68F] text-[#0D3322]' : 'bg-[#0D3322] text-[#F3C68F]') + '"><i class="fa-solid ' + ICON[id] + '"></i></div>' +
        '<h3 class="font-serif text-2xl font-bold mt-4">' + NAMES[id] + '</h3><p class="text-xs mt-1 ' + (prem ? 'text-cream/70' : 'text-black/60') + '">' + esc(T(TAG[id])) + '</p>' +
        '<div class="font-serif text-4xl font-black mt-5">' + esc(ps) + '<span class="text-sm font-semibold ' + (prem ? 'text-cream/70' : 'text-black/50') + ' font-sans"> ' + esc(per) + '</span></div>' +
        '<ul class="space-y-2.5 mt-6 mb-7 flex-1 text-sm leading-snug">' + BULLETS[id].map(function (b) { return '<li class="flex gap-2 items-start"><i class="fa-solid fa-check mt-1 text-xs ' + (prem ? 'text-[#F3C68F]' : 'text-emerald-700') + '"></i><span>' + esc(T(b[0], b[1] ? b[1]() : null)) + '</span></li>'; }).join('') + '</ul>' +
        '<button type="button" ' + (isCur && id === 'free' ? 'disabled' : '') + ' ' + (act ? 'onclick="' + act + '"' : '') + ' class="w-full py-3 rounded-xl font-bold text-sm transition shadow ' + btnCls + '">' + esc(label) + '</button>' + (trial ? '<div class="text-center">' + trial + '</div>' : '') + '</div>';
    }).join('');
  }
  function renderCompare() {
    var box = $('#hl-compare'); if (!box) return;
    var ck = '<i class="fa-solid fa-check text-emerald-700"></i>', no = '<span class="text-black/30">—</span>';
    var rows = [
      [T('rowAi'), T('valAi', { n: C.free.aiPerDay }), T('valUnlimited'), T('valDeep')],
      [T('rowStamps'), String(C.free.stamps), T('valUnlimited'), T('valUnlimited')],
      [T('rowPerks'), no, ck, ck],
      [T('rowBonus'), no, '+' + C.bonusPct.plus + '%', '+' + C.bonusPct.premium + '%'],
      [T('packsTitle'), no, no, T('valPacks', { n: PACKS.length })],
      [T('rowPriority'), no, no, ck],
      [T('rowCard'), no, no, ck]
    ];
    box.innerHTML = '<h3 class="font-serif text-2xl font-bold text-[#0D3322] text-center mb-5">' + esc(T('compareTitle')) + '</h3><div class="overflow-x-auto rounded-3xl border border-[#0D3322]/15 bg-white shadow-lg"><table class="w-full text-sm text-center"><thead><tr class="bg-[#0D3322] text-cream"><th class="text-left p-4 font-bold">' + esc(T('colFeature')) + '</th><th class="p-4">Free</th><th class="p-4">Plus</th><th class="p-4 text-[#F3C68F]">Premium</th></tr></thead><tbody>' +
      rows.map(function (r, i) { return '<tr class="' + (i % 2 ? 'bg-cream/50' : '') + '"><td class="text-left p-4 font-semibold text-[#0D3322]">' + esc(r[0]) + '</td><td class="p-4">' + (r[1].indexOf('<') === 0 ? r[1] : esc(r[1])) + '</td><td class="p-4">' + (r[2].indexOf('<') === 0 ? r[2] : esc(r[2])) + '</td><td class="p-4 font-bold bg-[#F3C68F]/15">' + (r[3].indexOf('<') === 0 ? r[3] : esc(r[3])) + '</td></tr>'; }).join('') + '</tbody></table></div>';
  }
  function renderPlansPage() { renderSubPanel(); renderCards(); renderCompare(); }

  /* ---------- bộ nhiệm vụ đặc biệt (Premium) ---------- */
  var PACKS = [
    { id: 'culture', name: 'Cultural Journey', icon: '🏯', spots: ['dainoi', 'khaidinh', 'thienmu', 'minhmang', 'andinh'] },
    { id: 'craft', name: 'Traditional Craft', icon: '🎨', spots: ['nonla', 'huong', 'hoagiay'] },
    { id: 'hidden', name: 'Hidden Hue Adventure', icon: '🌅', spots: ['tamgiang', 'vongcanh', 'thuytien'] },
    { id: 'exp', name: 'Local Experience', icon: '☕', spots: ['colau', 'aodai'] }
  ];
  function packDone(pk) { var d = P().completedSpots; return pk.spots.filter(function (s) { return d.indexOf(s) > -1; }).length; }
  function checkPacks() {
    if (!LIM().packs) return; var p = P(), changed = false;
    PACKS.forEach(function (pk) {
      if (!p.packsDone[pk.id] && packDone(pk) >= pk.spots.length) {
        p.packsDone[pk.id] = Date.now(); p.points += C.packBonus; changed = true;
        notice(T('packDoneNotice', { name: pk.name, n: C.packBonus }));
      }
    });
    if (changed) { saveDB(); if (typeof renderPassport === 'function') renderPassport(); }
  }
  function renderPacks() {
    var anchor = $('#badges-container'); if (!anchor) return; var host = anchor.parentElement; var box = $('#hl-packs');
    if (!box) { box = D.createElement('div'); box.id = 'hl-packs'; box.className = 'bg-cream/80 rounded-2xl p-5 border border-[#0D3322]/15'; host.parentElement.insertBefore(box, host.nextSibling); }
    var ok = LIM().packs;
    box.innerHTML = '<h3 class="font-bold text-[#0D3322] text-sm uppercase tracking-wider mb-1 flex items-center gap-2"><i class="fa-solid fa-crown text-amber-600"></i> ' + esc(T('packsTitle')) + '</h3><p class="text-[11px] text-black/60 mb-3">' + esc(T('packsSub')) + '</p>' +
      '<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">' + PACKS.map(function (pk) {
        var n = packDone(pk), tot = pk.spots.length, done = !!P().packsDone[pk.id], pct = Math.round(n / tot * 100);
        return '<div class="relative rounded-xl border ' + (done ? 'border-[#0D3322] bg-white' : 'border-black/10 bg-white/70') + ' p-3.5 ' + (ok ? '' : 'overflow-hidden') + '">' +
          '<div class="flex items-center justify-between"><div class="font-bold text-[13px] text-[#0D3322]"><span class="mr-1.5">' + pk.icon + '</span>' + pk.name + '</div>' + (done ? '<span class="text-[10px] font-extrabold bg-[#A3E635] text-[#0D3322] px-2 py-0.5 rounded-full">' + esc(T('packDone')) + '</span>' : '') + '</div>' +
          '<div class="h-1.5 rounded-full bg-black/10 mt-2.5 overflow-hidden"><div class="h-full bg-[#0D3322] rounded-full transition-all duration-700" style="width:' + (ok ? pct : 0) + '%"></div></div>' +
          '<div class="flex justify-between text-[11px] text-black/70 mt-1.5"><span>' + esc(T('packProg', { a: ok ? n : 0, b: tot })) + '</span><span class="font-bold">' + esc(T('packBonus', { n: C.packBonus })) + '</span></div>' +
          (ok ? '' : '<button onclick="HLPlan.paywall(\'pwPack\')" class="absolute inset-0 bg-[#0D3322]/80 text-[#F3C68F] font-extrabold text-xs flex items-center justify-center gap-2 backdrop-blur-[1px]"><i class="fa-solid fa-lock"></i>' + esc(T('packLocked')) + '</button>') + '</div>';
      }).join('') + '</div>';
  }

  /* ---------- hộ chiếu: huy hiệu độc quyền, khóa quà tặng, tên mặc định ---------- */
  function afterPassport() {
    var p = P(), id = curId(), nm = $('#passport-holder-name'); if (nm) nm.innerText = displayName(p);
    var bc = $('#badges-container');
    if (bc) {
      $$('.hl-xb', bc).forEach(function (n) { n.remove(); });
      var extra = '';
      var mk = function (icon, name, req) { return '<div class="hl-xb p-3 rounded-xl border bg-gradient-to-br from-[#0D3322] to-[#1d5a3a] border-[#F3C68F] shadow-sm text-center space-y-1"><div class="text-2xl">' + icon + '</div><div class="font-bold text-[11px] text-[#F3C68F]">' + esc(name) + '</div><div class="text-[10px] text-cream/80">' + esc(req) + '</div></div>'; };
      if (id === 'premium') extra += mk('👑', T('badgePremium'), T('badgePremiumReq'));
      PACKS.forEach(function (pk) { if (p.packsDone[pk.id]) extra += mk(pk.icon, pk.name, T('packDone')); });
      bc.insertAdjacentHTML('beforeend', extra);
    }
    var perks = LIM().perks;
    $$('#rewards-container > div').forEach(function (card) {
      var btn = $('button', card), code = $('.font-mono', card);
      if (!perks) {
        if (code && code.textContent.indexOf(':') > -1) code.innerHTML = '<i class="fa-solid fa-lock mr-1"></i>Plus';
        if (btn) { btn.innerHTML = '<i class="fa-solid fa-lock mr-1"></i>' + btn.innerHTML; btn.className = btn.className.replace('bg-[#0D3322]', 'bg-[#0D3322]/70'); }
      }
    });
    var chip = $('#passport-plan-chip'); if (chip) chip.textContent = T('currentPlan') + ': ' + NAMES[id];
    var img = $('#passport-preview-img'); if (img) img.alt = T('passportPreviewAlt');
    renderPacks();
  }
  function displayName(p) { return (p.holderName === GUEST_VI) ? T('guestName') : p.holderName; }
  function decorateCanvas(ctx, canvas) {
    var id = curId(); if (id === 'free') return; var w = canvas.width, h = canvas.height;
    ctx.save();
    if (id === 'premium') {
      var g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#F9E7A8'); g.addColorStop(.5, '#C8963E'); g.addColorStop(1, '#F3C68F');
      ctx.strokeStyle = g; ctx.lineWidth = 14; ctx.strokeRect(10, 10, w - 20, h - 20);
      ctx.lineWidth = 3; ctx.strokeRect(34, 34, w - 68, h - 68);
    } else { ctx.strokeStyle = '#B8C2CC'; ctx.lineWidth = 8; ctx.strokeRect(12, 12, w - 24, h - 24); }
    ctx.fillStyle = id === 'premium' ? '#C8963E' : '#8A97A3'; ctx.font = 'bold 30px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
    var tw = ctx.measureText(NAMES[id].toUpperCase()).width + 44; ctx.beginPath();
    (ctx.roundRect ? ctx.roundRect(w / 2 - tw / 2, 18, tw, 46, 23) : ctx.rect(w / 2 - tw / 2, 18, tw, 46)); ctx.fill();
    ctx.fillStyle = '#0D3322'; ctx.fillText(NAMES[id].toUpperCase(), w / 2, 51); ctx.restore();
  }

  /* ---------- AI: giới hạn lượt hỏi + chế độ chuyên sâu ---------- */
  function today() { return new Date().toISOString().slice(0, 10); }
  function aiUsed() { try { var u = JSON.parse(localStorage.getItem('hl_ai_usage') || '{}'); return u.d === today() ? u.n : 0; } catch (e) { return 0; } }
  function aiBump() { try { localStorage.setItem('hl_ai_usage', JSON.stringify({ d: today(), n: aiUsed() + 1 })); } catch (e) {} }
  function aiLeft() { var m = LIM().ai; return m === Infinity ? Infinity : Math.max(0, m - aiUsed()); }
  function renderMeter() {
    var form = $('#ai-chat-form'); if (!form) return; var el = $('#hl-ai-meter');
    if (!el) { el = D.createElement('div'); el.id = 'hl-ai-meter'; el.className = 'mt-2 flex items-center justify-between gap-2 text-[11px] font-bold'; form.insertAdjacentElement('afterend', el); }
    var l = aiLeft(), id = curId();
    el.innerHTML = '<span class="px-3 py-1 rounded-full ' + (l === 0 ? 'bg-red-100 text-red-800' : 'bg-[#0D3322]/10 text-[#0D3322]') + '"><i class="fa-solid fa-bolt mr-1"></i>' + esc(l === Infinity ? T('aiUnlimited') : T('aiLeft', { n: l, max: LIM().ai })) + '</span>' +
      (id === 'premium' ? '<span class="px-3 py-1 rounded-full bg-[#F3C68F]/50 text-[#0D3322]"><i class="fa-solid fa-crown mr-1"></i>' + esc(T('aiDeep')) + '</span>' : (id === 'free' ? '<a href="#plans" class="underline text-[#0D3322]">' + esc(T('pwUpgrade')) + '</a>' : ''));
  }
  function wrapFunctions() {
    var aiSubmit = window.handleAiChatSubmit;
    window.handleAiChatSubmit = function (e) {
      var inp = $('#ai-chat-input'), has = inp && inp.value.trim(), busy = (typeof isAiSending !== 'undefined') && isAiSending;
      if (has && !busy && aiLeft() <= 0) { e.preventDefault(); paywall('pwAi', { n: LIM().ai }); renderMeter(); return; }
      var r = aiSubmit.apply(this, arguments);
      if (has && !busy) { aiBump(); renderMeter(); }
      return r;
    };
    var aiCall = window.callAutoAppsScriptAi;
    window.callAutoAppsScriptAi = function (history) {
      var h = history.map(function (x) { return { role: x.role, content: x.content }; }), last = h[h.length - 1], id = curId();
      if (last && last.role === 'user') {
        if (id === 'premium') last.content += '\n\n[Premium plan] Answer in depth: a time-slotted itinerary, estimated costs, etiquette tips and backup options.';
        else if (id === 'free') last.content += '\n\n[Free plan] Keep the answer short, under 120 words.';
      }
      return aiCall.call(this, h);
    };
    var submitQ = window.submitQuestAnswer;
    window.submitQuestAnswer = function (i) {
      var spot = (typeof activeSpot !== 'undefined') ? activeSpot : null;
      if (!spot) return submitQ.apply(this, arguments);
      var p = P(), wasDone = p.completedSpots.indexOf(spot.id) > -1, ok = (i === spot.answerIdx), lim = LIM();
      if (ok && !wasDone && p.completedSpots.length >= lim.stamps) { paywall('pwStamp', { n: C.free.stamps }); return; }
      var before = p.points, r = submitQ.apply(this, arguments);
      if (ok && !wasDone) {
        var gain = P().points - before, bonus = Math.round(gain * lim.bonus);
        if (bonus > 0) { P().points += bonus; saveDB(); if (typeof renderPassport === 'function') renderPassport(); notice(T('bonusNotice', { n: bonus, plan: NAMES[curId()] })); }
        checkPacks();
      }
      return r;
    };
    var reward = window.applyRewardToBooking;
    window.applyRewardToBooking = function () { if (!LIM().perks) { paywall('pwPerk'); return; } return reward.apply(this, arguments); };
    var contact = window.handleContactSubmit;
    window.handleContactSubmit = function (e) {
      var msg = $('#contactMsg'), orig = msg ? msg.value : '', id = curId();
      if (msg) msg.value = '[PLAN:' + id.toUpperCase() + (LIM().priority ? ' PRIORITY' : '') + ' | ' + P().code + '] ' + orig;
      var r = contact.apply(this, arguments); if (msg) msg.value = orig;
      if (LIM().priority) setTimeout(function () { notice(T('priorityOk')); }, 1600);
      return r;
    };
    var rp = window.renderPassport; window.renderPassport = function () { var r = rp.apply(this, arguments); try { afterPassport(); } catch (e) { console.error(e); } return r; };
    var rat = window.renderAdminTables; if (rat) window.renderAdminTables = function () { var r = rat.apply(this, arguments); try { adminTools(); } catch (e) { console.error(e); } return r; };
  }

  /* ---------- thanh trên cùng, banner ưu tiên, công cụ quản trị ---------- */
  function renderPill() {
    var id = curId(), el = $('#hl-plan-pill');
    if (!el) { var anchor = $('#lang-switcher-link'); if (!anchor) return; el = D.createElement('a'); el.id = 'hl-plan-pill'; el.href = '#plans'; anchor.parentElement.insertBefore(el, anchor); }
    el.className = 'px-2.5 py-0.5 rounded-full font-extrabold text-[11px] inline-flex items-center gap-1 transition ' + (id === 'premium' ? 'bg-[#F3C68F] text-[#0D3322]' : id === 'plus' ? 'bg-[#A3E635] text-[#0D3322]' : 'bg-white/10 text-cream hover:bg-white/20');
    el.innerHTML = '<i class="fa-solid ' + ICON[id] + '"></i> ' + NAMES[id];
  }
  function renderPriority() {
    var form = $('form[onsubmit*="handleContactSubmit"]'); if (!form) return; var el = $('#hl-priority');
    if (!LIM().priority) { if (el) el.remove(); return; }
    if (!el) { el = D.createElement('div'); el.id = 'hl-priority'; el.className = 'rounded-2xl bg-[#F3C68F]/40 border border-[#C8963E] text-[#0D3322] px-4 py-2.5 text-xs font-extrabold flex items-center gap-2'; form.insertBefore(el, form.firstChild); }
    el.innerHTML = '<i class="fa-solid fa-crown"></i>' + esc(T('priorityNote'));
  }
  function adminTools() {
    var host = $('#adminDashboardModal .overflow-y-auto'); if (!host) return; var box = $('#hl-admin-codes');
    var weak = C.activationSecret === 'DOI-CHUOI-BI-MAT-NAY-TRUOC-KHI-DUNG';
    var orders = db.bookings.filter(function (b) { return String(b.message || '').indexOf('[UPGRADE') > -1; });
    if (!box) { box = D.createElement('div'); box.id = 'hl-admin-codes'; box.className = 'bg-white p-6 rounded-3xl shadow-lg border border-[#0D3322]/15 space-y-4'; host.appendChild(box); }
    box.innerHTML = '<h4 class="font-bold text-[#0D3322] text-base">4. Gói & mã kích hoạt (' + orders.length + ' đơn nâng cấp)</h4>' +
      (weak ? '<div class="rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs p-3 font-semibold">Chưa đổi activationSecret trong huelocal-config.js: mã sinh ra có thể bị người khác tự tạo. Hãy đổi chuỗi bí mật trước khi bán gói.</div>' : '') +
      '<div class="flex flex-wrap items-end gap-3 text-xs"><label class="font-bold">Gói<select id="hl-g-plan" class="block mt-1 border rounded-lg px-3 py-2"><option value="plus">Plus</option><option value="premium">Premium</option></select></label>' +
      '<label class="font-bold">Thời hạn<select id="hl-g-dur" class="block mt-1 border rounded-lg px-3 py-2"><option value="W">7 ngày</option><option value="M" selected>30 ngày</option><option value="Q">90 ngày</option><option value="Y">365 ngày</option></select></label>' +
      '<label class="font-bold">Số lượng<input id="hl-g-qty" type="number" min="1" max="50" value="1" class="block mt-1 border rounded-lg px-3 py-2 w-20"></label>' +
      '<button id="hl-g-go" class="bg-[#0D3322] text-white px-5 py-2.5 rounded-xl font-bold">Tạo mã</button></div>' +
      '<textarea id="hl-g-out" readonly rows="4" class="w-full border rounded-xl p-3 font-mono text-xs bg-cream" placeholder="Mã kích hoạt sẽ hiện ở đây, mỗi dòng một mã"></textarea>' +
      '<div class="text-xs text-black/70">' + (orders.length ? orders.slice(-8).reverse().map(function (o) { return '<div class="border-b py-1.5"><b>' + esc(o.fullName || '') + '</b> · ' + esc(o.contact || '') + ' · ' + esc(o.message) + '</div>'; }).join('') : 'Chưa có đơn nâng cấp.') + '</div>';
    $('#hl-g-go', box).onclick = function () {
      var n = Math.max(1, Math.min(50, +$('#hl-g-qty', box).value || 1)), out = [];
      for (var i = 0; i < n; i++) out.push(genCode($('#hl-g-plan', box).value, $('#hl-g-dur', box).value));
      $('#hl-g-out', box).value = out.join('\n');
    };
  }

  /* ---------- tổng hợp ---------- */
  function renderAll() {
    renderPlansPage(); renderPill(); renderMeter(); renderPriority();
    var bt = $('#fx-top'); if (bt) bt.setAttribute('aria-label', T('backToTop'));
    if (typeof renderPassport === 'function' && typeof db !== 'undefined') { try { renderPassport(); } catch (e) { console.error(e); } }
  }
  window.renderPlans = renderAll;
  window.HLPlan = { plan: curId, limits: LIM, paywall: paywall, openCheckout: openCheckout, genCode: genCode, parseCode: parseCode, redeem: redeem, displayName: displayName, decorateCanvas: decorateCanvas, startTrial: startTrial, config: C };
  expireCheck(); wrapFunctions(); renderAll(); checkPacks();
  setInterval(expireCheck, 60000);
})();
