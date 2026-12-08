/* Nawla components: plain JavaScript, no framework. Assigns window.Nawla. */
(function () {
  'use strict';
  var W = window, D = document;
  var reduced = function () { return W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------------- icons (one set: 1.5 stroke, round caps) ---------------- */
  var ICON = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6"/></svg>',
    globe: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="10" r="7.25"/><path d="M2.75 10h14.5M10 2.75c2 2.1 3 4.5 3 7.25s-1 5.15-3 7.25c-2-2.1-3-4.5-3-7.25s1-5.15 3-7.25Z"/></svg>',
    menu: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M3.5 7h13M3.5 13h13"/></svg>',
    pause: '<svg class="nw-i-pause" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="2.6" height="10" rx="1"/><rect x="9.4" y="3" width="2.6" height="10" rx="1"/></svg>',
    play: '<svg class="nw-i-play" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.4-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"/></svg>',
    check: '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 7.4 2.6 2.4L11 4.2"/></svg>'
  };

  /* ---------------- garments: drawn stand-ins until product photos exist ---------------- */
  var uid = 0;
  function shade(hex, amt) {
    var h = hex.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&');
    var n = parseInt(h, 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    var f = function (c) { return Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt); };
    return '#' + [f(r), f(g), f(b)].map(function (c) { return ('0' + c.toString(16)).slice(-2); }).join('');
  }
  function defs(id, c) {
    return '<defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="1" y2="0.35">' +
      '<stop offset="0" stop-color="' + shade(c, 0.16) + '"/><stop offset="0.48" stop-color="' + c + '"/><stop offset="1" stop-color="' + shade(c, -0.34) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient></defs>';
  }
  var FOLD = 'fill="none" stroke="#000" stroke-opacity=".16" stroke-width="3" stroke-linecap="round"';
  var LITE = 'fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="2" stroke-linecap="round"';
  function ribs(x1, x2, y1, y2, step) {
    var s = ''; for (var x = x1 + step; x < x2; x += step) s += 'M' + x + ' ' + y1 + 'V' + y2;
    return '<path d="' + s + '" stroke="#000" stroke-opacity=".12" stroke-width="1.2"/>';
  }
  var GARMENTS = {
    hoodie: function (id, c, trim) {
      var body = 'M84 52C70 54 58 58 50 64C38 72 32 86 30 104L18 224C17 232 22 236 28 236L48 238C54 238 57 234 57 228L64 128V258C64 266 70 270 78 270H162C170 270 176 266 176 258V128L183 228C183 234 186 238 192 238L212 236C218 236 223 232 222 224L210 104C208 86 202 72 190 64C182 58 170 54 156 52Z';
      return '<path d="M76 62C70 36 94 20 120 20S170 36 164 62Z" fill="' + shade(c, -0.38) + '"/>' +
        '<path d="' + body + '" fill="url(#' + id + 'g)"/><path d="' + body + '" fill="url(#' + id + 'v)"/>' +
        '<path d="M90 54C98 70 108 76 120 76S142 70 150 54C142 46 132 43 120 43S98 46 90 54Z" fill="' + shade(c, -0.55) + '"/>' +
        '<path d="M84 52C94 78 106 88 120 88S146 78 156 52" fill="none" stroke="' + shade(c, -0.12) + '" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M84 52C94 78 106 88 120 88S146 78 156 52" fill="none" stroke="' + shade(c, 0.14) + '" stroke-width="2" stroke-linecap="round" transform="translate(0 -4)"/>' +
        '<path d="M110 88 108 146M130 88 132 146" stroke="' + trim + '" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="105.5" y="144" width="5" height="11" rx="1.5" fill="' + shade(trim, -0.12) + '"/><rect x="129.5" y="144" width="5" height="11" rx="1.5" fill="' + shade(trim, -0.12) + '"/>' +
        '<path d="M84 196H156L168 246H72Z" fill="#000" fill-opacity=".08"/><path d="M84 196H156L168 246M84 196 72 246" ' + LITE + '/>' +
        '<path d="M64 252H176V258C176 266 170 270 162 270H78C70 270 64 266 64 258Z" fill="#000" fill-opacity=".14"/>' + ribs(64, 176, 253, 269, 5) +
        '<path d="M19 216 56 219 57 228C57 234 54 238 48 238L28 236C22 236 17 232 18 224Z" fill="#000" fill-opacity=".14"/>' +
        '<path d="M221 216 184 219 183 228C183 234 186 238 192 238L212 236C218 236 223 232 222 224Z" fill="#000" fill-opacity=".14"/>' +
        '<path d="M44 118C48 150 46 182 40 208M196 118C192 150 194 182 200 208M98 132C102 160 100 178 96 194M144 132C140 160 142 178 146 194" ' + FOLD + '/>' +
        '<path d="M64 128C66 112 68 96 74 84M176 128C174 112 172 96 166 84" ' + FOLD + '/>';
    },
    tee: function (id, c) {
      var body = 'M78 30 46 42 14 80 42 104 64 88V258C64 265 69 270 76 270H164C171 270 176 265 176 258V88L198 104 226 80 194 42 162 30C154 50 138 58 120 58S86 50 78 30Z';
      return '<path d="' + body + '" fill="url(#' + id + 'g)"/><path d="' + body + '" fill="url(#' + id + 'v)"/>' +
        '<path d="M78 30C86 50 102 58 120 58S154 50 162 30C150 24 136 22 120 22S90 24 78 30Z" fill="' + shade(c, -0.4) + '"/>' +
        '<path d="M78 30C86 50 102 58 120 58S154 50 162 30" fill="none" stroke="' + shade(c, -0.18) + '" stroke-width="6"/>' +
        '<path d="M42 104 64 88M198 104 176 88M22 72 48 96M218 72 192 96" ' + FOLD + '/>' +
        '<path d="M96 110C100 150 98 200 92 240M146 110C142 150 144 200 150 240" ' + FOLD + '/>';
    },
    polo: function (id, c, trim) {
      return GARMENTS.tee(id, c) +
        '<path d="M120 58V112" stroke="' + shade(c, -0.25) + '" stroke-width="10"/><circle cx="120" cy="76" r="2.6" fill="' + trim + '"/><circle cx="120" cy="96" r="2.6" fill="' + trim + '"/>' +
        '<path d="M80 30 104 70 120 58Z" fill="' + shade(c, 0.08) + '"/><path d="M160 30 136 70 120 58Z" fill="' + shade(c, -0.08) + '"/>';
    },
    longsleeve: function (id, c) {
      var body = 'M80 30 52 40C40 46 34 58 32 74L20 226C19 233 24 238 31 238H48C54 238 58 234 58 228L66 104V258C66 265 71 270 78 270H162C169 270 174 265 174 258V104L182 228C182 234 186 238 192 238H209C216 238 221 233 220 226L208 74C206 58 200 46 188 40L160 30C152 48 138 56 120 56S88 48 80 30Z';
      return '<path d="' + body + '" fill="url(#' + id + 'g)"/><path d="' + body + '" fill="url(#' + id + 'v)"/>' +
        '<path d="M80 30C88 48 102 56 120 56S152 48 160 30C148 25 136 23 120 23S92 25 80 30Z" fill="' + shade(c, -0.4) + '"/>' +
        '<path d="M44 110C48 150 46 186 40 214M196 110C192 150 194 186 200 214M98 120C102 160 100 210 94 246M142 120C138 160 140 210 146 246" ' + FOLD + '/>';
    },
    joggers: function (id, c) {
      var body = 'M62 26H178L186 258C186 265 181 270 174 270H134C128 270 124 266 123 260L120 104L117 260C116 266 112 270 106 270H66C59 270 54 265 54 258Z';
      return '<path d="' + body + '" fill="url(#' + id + 'g)"/><path d="' + body + '" fill="url(#' + id + 'v)"/>' +
        '<path d="M62 26H178L179 50H61Z" fill="#000" fill-opacity=".16"/>' + ribs(62, 178, 28, 49, 6) +
        '<path d="M110 50 108 74M130 50 132 74" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M55 244H118L117 260C116 266 112 270 106 270H66C59 270 54 265 54 258ZM185 244H122L123 260C124 266 128 270 134 270H174C181 270 186 265 186 258Z" fill="#000" fill-opacity=".16"/>' +
        '<path d="M80 70C76 120 80 180 86 236M160 70C164 120 160 180 154 236M66 62C72 80 84 92 100 96M174 62C168 80 156 92 140 96" ' + FOLD + '/>';
    },
    set: function (id, c, trim) {
      var top = 'M84 18 58 28 32 58 54 78 70 66V150C70 156 74 160 80 160H160C166 160 170 156 170 150V66L186 78 208 58 182 28 156 18C150 34 136 40 120 40S90 34 84 18Z';
      var bot = 'M74 172H166L174 258C174 265 169 270 162 270H130C125 270 122 266 121 261L120 218L119 261C118 266 115 270 110 270H78C71 270 66 265 66 258Z';
      return '<path d="' + top + '" fill="url(#' + id + 'g)"/><path d="' + top + '" fill="url(#' + id + 'v)"/>' +
        '<path d="M84 18C90 34 104 40 120 40S150 34 156 18" fill="none" stroke="' + shade(c, -0.25) + '" stroke-width="6"/>' +
        '<path d="' + bot + '" fill="' + trim + '"/><path d="' + bot + '" fill="url(#' + id + 'v)"/>' +
        '<path d="M74 172H166L167 186H73Z" fill="#000" fill-opacity=".14"/>' +
        '<path d="M98 80C102 110 100 130 96 148M142 80C138 110 140 130 144 148" ' + FOLD + '/>';
    }
  };
  function garment(kind, color, opts) {
    opts = opts || {};
    var id = 'nwg' + (++uid), c = color || '#1b2a4e', trim = opts.trim || '#fbf8f3';
    var draw = GARMENTS[kind] || GARMENTS.tee;
    return '<svg viewBox="0 0 240 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(opts.label || '') + '"' + (opts.label ? '' : ' aria-hidden="true"') + '>' +
      defs(id, c) + draw(id, c, trim) + '</svg>';
  }
  function mountGarments(root) {
    (root || D).querySelectorAll('[data-garment], [data-src]').forEach(function (el) {
      if (el.querySelector('svg, img')) return;
      var src = el.getAttribute('data-src');
      if (src) { el.innerHTML = '<img src="' + esc(src) + '" alt="' + esc(el.getAttribute('data-label') || '') + '" decoding="async">'; return; }
      el.innerHTML = garment(el.getAttribute('data-garment'), el.getAttribute('data-color'), { trim: el.getAttribute('data-trim') || undefined, label: el.getAttribute('data-label') || '' });
    });
  }

  /* ---------------- catalogue (from the Nawla Basics site, 2026 list). img: the product photo in assets/Products; on your own site, point it at your copy ---------------- */
  var catalog = [
    { id: 'hoodie', img: 'ds/assets/Products/fleece-hoodie.webp', kind: 'hoodie', color: '#44474f', price: 420, unit: 'piece', en: 'Fleece hoodie', ar: 'هودي فليس' },
    { id: 'tee', img: 'ds/assets/Products/crew-neck-tshirt.webp', kind: 'tee', color: '#1f4e79', price: 165, unit: 'piece', en: 'Crew-neck t-shirt', ar: 'تيشيرت رقبة دائرية' },
    { id: 'polo', img: 'ds/assets/Products/pique-polo.webp', kind: 'polo', color: '#2f6b4f', price: 245, unit: 'piece', en: 'Piqué polo shirt', ar: 'قميص بولو بيكيه' },
    { id: 'joggers', img: 'ds/assets/Products/joggers.webp', kind: 'joggers', color: '#1d2433', price: 330, unit: 'piece', en: 'Joggers', ar: 'بنطلون جوجر' },
    { id: 'oversized', img: 'ds/assets/Products/oversized-tshirt.webp', kind: 'tee', color: '#c2683a', price: 175, unit: 'piece', en: 'Oversized t-shirt', ar: 'تيشيرت أوفرسايز' },
    { id: 'modest', img: 'ds/assets/Products/long-sleeve-modest-top.webp', kind: 'longsleeve', color: '#7a3b5e', price: 215, unit: 'piece', en: 'Long-sleeve modest top', ar: 'بلوزة كم طويل محتشمة' },
    { id: 'tracksuit', img: 'ds/assets/Products/kids-tracksuit.webp', kind: 'hoodie', color: '#2f6b4f', price: 360, unit: 'set', en: "Kids' tracksuit", ar: 'ترنج أطفال' },
    { id: 'kidsset', img: 'ds/assets/Products/kids-tshirt-shorts-set.webp', kind: 'set', color: '#e0a330', trim: '#5b7fa6', price: 210, unit: 'set', en: "Kids' t-shirt & shorts set", ar: 'طقم تيشيرت وشورت أطفال' }
  ];

  /* ---------------- language ---------------- */
  var dict = { en: {}, ar: {} };
  var UNIT = { en: { piece: 'per piece', set: 'per set' }, ar: { piece: 'للقطعة', set: 'للطقم' } };
  function addStrings(d) { Object.keys(d).forEach(function (l) { dict[l] = Object.assign(dict[l] || {}, d[l]); }); }
  function money(n, lang) {
    try {
      return lang === 'ar'
        ? new Intl.NumberFormat('ar-EG', { style: 'currency', currency: 'EGP', maximumFractionDigits: 0 }).format(n)
        : 'EGP ' + new Intl.NumberFormat('en-US').format(n);
    } catch (e) { return (lang === 'ar' ? n + ' ج.م' : 'EGP ' + n); }
  }
  function num(n, lang) { try { return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(n); } catch (e) { return String(n); } }
  function scopeOf(root) { return root || D.documentElement; }
  function getLang(root) { var s = scopeOf(root); return (s.getAttribute('lang') || 'en').slice(0, 2) === 'ar' ? 'ar' : 'en'; }
  function apply(scope, lang) {
    var t = dict[lang] || {};
    scope.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n'); if (t[k] != null) el.innerHTML = t[k];
    });
    scope.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':'); if (p.length === 2 && t[p[1].trim()] != null) el.setAttribute(p[0].trim(), t[p[1].trim()]);
      });
    });
    scope.querySelectorAll('[data-price]').forEach(function (el) {
      var u = el.getAttribute('data-unit');
      el.innerHTML = money(+el.getAttribute('data-price'), lang) + (u ? '<span class="nw-pcard__unit">' + UNIT[lang][u] + '</span>' : '');
    });
    scope.querySelectorAll('[data-num]').forEach(function (el) { el.textContent = num(+el.getAttribute('data-num'), lang); });
    scope.querySelectorAll('[data-lang-toggle]').forEach(function (b) {
      var next = lang === 'ar' ? 'en' : 'ar';
      var label = b.querySelector('.nw-lang__label');
      if (label) { label.textContent = next === 'ar' ? 'العربية' : 'English'; label.setAttribute('lang', next); }
      b.setAttribute('aria-label', next === 'ar' ? 'التبديل إلى العربية' : 'Switch to English');
    });
  }
  function setLang(lang, root, opts) {
    opts = opts || {};
    var scope = scopeOf(root);
    var nwRoot = scope.classList.contains('nw') ? scope : (scope.querySelector('.nw') || scope);
    var run = function () {
      scope.setAttribute('lang', lang);
      scope.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      apply(scope, lang);
      try { if (!opts.noStore) W.localStorage.setItem('nawla-lang', lang); } catch (e) { /* storage blocked */ }
      scope.dispatchEvent(new CustomEvent('nawla:lang', { bubbles: true, detail: { lang: lang } }));
    };
    if (opts.instant || reduced()) { run(); return; }
    nwRoot.classList.add('nw-lang-switching');
    setTimeout(function () { run(); requestAnimationFrame(function () { nwRoot.classList.remove('nw-lang-switching'); }); }, 180);
  }
  function initLang(root, opts) {
    opts = opts || {};
    var scope = scopeOf(root), saved = null;
    try { saved = W.localStorage.getItem('nawla-lang'); } catch (e) { /* storage blocked */ }
    var lang = opts.lang || saved || getLang(scope);
    setLang(lang, root, { instant: true, noStore: true });
    scope.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-lang-toggle]');
      if (b && scope.contains(b)) setLang(getLang(scope) === 'ar' ? 'en' : 'ar', root);
    });
  }

  /* ---------------- header menu (small screens) ---------------- */
  function header(el) {
    var btn = el.querySelector('.nw-menu-btn'); if (!btn) return;
    btn.addEventListener('click', function () {
      var open = el.classList.toggle('is-open'); btn.setAttribute('aria-expanded', String(open));
    });
    D.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('is-open')) { el.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); btn.focus(); } });
  }

  /* ---------------- product card ---------------- */
  function productCard(p, lang) {
    lang = lang || 'en';
    return '<article class="nw-pcard" data-id="' + esc(p.id) + '">' +
      '<div class="nw-pcard__text"><h3 class="nw-pcard__name" data-i18n="product.' + esc(p.id) + '">' + esc(p[lang]) + '</h3>' +
      '<p class="nw-pcard__price" data-price="' + p.price + '" data-unit="' + p.unit + '">' + money(p.price, lang) + '<span class="nw-pcard__unit">' + UNIT[lang][p.unit] + '</span></p>' +
      '<a class="nw-btn nw-btn--dark" href="wholesale-pricing.html#how-many" data-i18n="cta.order">' + (lang === 'ar' ? 'اطلب باكت' : 'Order a pack') + '</a></div>' +
      '<div class="nw-pcard__pic">' + (p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p[lang]) + '" loading="lazy" decoding="async">' : garment(p.kind, p.color, { trim: p.trim })) + '</div></article>';
  }
  function catalogStrings() {
    var d = { en: {}, ar: {} };
    catalog.forEach(function (p) { d.en['product.' + p.id] = esc(p.en); d.ar['product.' + p.id] = esc(p.ar); });
    d.en['cta.order'] = 'Order a pack'; d.ar['cta.order'] = 'اطلب باكت';
    return d;
  }
  addStrings(catalogStrings());

  /* ---------------- carousel: moves on its own, stops on the card you point at ---------------- */
  function carousel(root, opts) {
    opts = opts || {};
    var viewport = root.querySelector('.nw-carousel__viewport'), track = root.querySelector('.nw-carousel__track');
    if (!viewport || !track || root.__nw) return root.__nw;
    var originals = Array.prototype.slice.call(track.children);
    var speed = opts.speed || 42; // px per second
    var x = 0, v = 0, last = 0, half = 0, held = false, userPaused = false, visible = true, raf = 0;
    var pauseBtn = root.querySelector('.nw-carousel__pause');
    function rtl() { return getComputedStyle(root).direction === 'rtl'; }
    function cloneSet() {
      track.querySelectorAll('[data-clone]').forEach(function (n) { n.remove(); });
      originals.forEach(function (n) {
        var c = n.cloneNode(true); c.setAttribute('data-clone', ''); c.setAttribute('aria-hidden', 'true');
        c.querySelectorAll('a, button').forEach(function (f) { f.setAttribute('tabindex', '-1'); });
        track.appendChild(c);
      });
    }
    function measure() {
      var first = originals[0], firstClone = track.querySelector('[data-clone]');
      if (!first || !firstClone) return;
      half = Math.abs(firstClone.getBoundingClientRect().left - first.getBoundingClientRect().left + (x * 0));
      // translate does not change the distance between the two, so this is the loop length
    }
    function frame(t) {
      raf = requestAnimationFrame(frame);
      if (!last) last = t; var dt = Math.min(0.05, (t - last) / 1000); last = t;
      var target = (held || userPaused || !visible) ? 0 : speed;
      v += (target - v) * Math.min(1, dt * (target ? 3 : 7)); // ease in and out of motion
      if (Math.abs(v) < 0.01 && !target) v = 0;
      var dir = rtl() ? 1 : -1;
      x += dir * v * dt;
      if (half) { if (dir < 0 && x <= -half) x += half; if (dir > 0 && x >= half) x -= half; }
      track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
    }
    function start() { if (!raf && !reduced()) { last = 0; raf = requestAnimationFrame(frame); } }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function setActive(card) {
      track.querySelectorAll('.nw-pcard.is-active').forEach(function (c) { if (c !== card) c.classList.remove('is-active'); });
      if (card) card.classList.add('is-active');
    }
    track.addEventListener('pointerover', function (e) { var c = e.target.closest('.nw-pcard'); if (c) { held = true; setActive(c); } });
    track.addEventListener('pointerout', function (e) { var c = e.target.closest('.nw-pcard'); if (c && !c.contains(e.relatedTarget)) { held = false; setActive(null); } });
    track.addEventListener('focusin', function (e) { var c = e.target.closest('.nw-pcard'); held = true; setActive(c);
      if (c) { // keep the focused card inside the viewport
        var vr = viewport.getBoundingClientRect(), cr = c.getBoundingClientRect();
        if (cr.left < vr.left + 24) x += (vr.left + 24 - cr.left); else if (cr.right > vr.right - 24) x -= (cr.right - vr.right + 24);
      } });
    track.addEventListener('focusout', function (e) { if (!track.contains(e.relatedTarget)) { held = false; setActive(null); } });
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      userPaused = !userPaused; pauseBtn.setAttribute('aria-pressed', String(userPaused));
      var t = dict[getLang(root.closest('[lang]') || undefined)] || {};
      pauseBtn.setAttribute('aria-label', userPaused ? (t['carousel.play'] || 'Play the carousel') : (t['carousel.pause'] || 'Pause the carousel'));
    });
    if ('IntersectionObserver' in W) new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(root);
    function rebuild() { x = 0; cloneSet(); requestAnimationFrame(measure); }
    rebuild();
    if (W.ResizeObserver) new ResizeObserver(function () { measure(); }).observe(track);
    var langHost = root.closest('[lang]') || D.documentElement;
    langHost.addEventListener('nawla:lang', function () { originals = Array.prototype.slice.call(track.querySelectorAll('.nw-pcard:not([data-clone])')); rebuild(); });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(measure);
    start();
    root.__nw = { pause: function () { userPaused = true; }, play: function () { userPaused = false; }, destroy: stop };
    return root.__nw;
  }

  /* ---------------- site copy, English and Arabic (Egyptian, as the Nawla site speaks) ---------------- */
  addStrings({
    en: {
      'nav.label': 'Main', 'nav.home': 'Home', 'nav.products': 'Products', 'nav.wholesale': 'Wholesale', 'nav.about': 'About', 'nav.contact': 'Contact', 'menu.open': 'Menu',
      'hero.word': 'COTTON', 'hero.pitch': 'Winter fleece, ready for your shelves', 'hero.cta': 'See the winter range',
      'offer.big': '14 days', 'offer.small': 'Size exchange', 'offer.line': '<b>10% off</b> orders of 300+ pieces',
      'carousel.title': 'Bestsellers', 'carousel.lede': 'Adult styles in packs of 12, kids’ in packs of 6.', 'carousel.all': 'View all',
      'carousel.pause': 'Pause the carousel', 'carousel.play': 'Play the carousel',
      'tiers.title': 'Wholesale prices that drop as your order grows', 'tiers.lede': 'Mix any styles and colours. The minimum is 60 pieces.',
      'tier1.qty': '60–149', 'tier2.qty': '150–299', 'tier3.qty': '300+',
      'tier1.unit': 'pieces', 'tier1.deal': 'List price', 'tier1.a': 'Mix any styles and colours', 'tier1.b': '2–3 working days to Cairo and Giza',
      'tier2.unit': 'pieces', 'tier2.deal': '5% off', 'tier2.flag': 'Most one-branch shops start here', 'tier2.a': 'Free delivery in Cairo and Giza', 'tier2.b': 'Bestsellers restocked every month',
      'tier3.unit': 'pieces', 'tier3.deal': '10% off', 'tier3.a': 'Free delivery to every governorate', 'tier3.b': 'Your own label from 300 pieces a style',
      'cta.account': 'Open a wholesale account',
      'why.title': 'Why shops choose Nawla',
      'why.1t': 'Made in Egypt', 'why.1d': 'Egyptian cotton, knitted, dyed and sewn in our own workshop.',
      'why.2t': 'Always in stock', 'why.2d': 'Core colours and sizes are restocked every month.',
      'why.3t': 'Retail-ready', 'why.3d': 'Folded, tagged and bagged, ready for your shelf.',
      'why.4t': 'Healthy margins', 'why.4d': 'Room for a 40–60% shop margin at normal Egyptian retail prices.',
      'promo.title': 'Hoodies, joggers and tracksuits for the winter season', 'promo.lede': 'The winter range runs September to February: brushed cotton fleece, S to 3XL, in packs of 12.',
      'contact.title': 'Send your shop name and city. We reply with the price list within one working day.', 'contact.hours': 'Sunday to Thursday, 9 am to 5 pm',
      'footer.note': 'Nawla Basics is a fictional demo company. The contact details are placeholders.'
    },
    ar: {
      'nav.label': 'القائمة الرئيسية', 'nav.home': 'الرئيسية', 'nav.products': 'المنتجات', 'nav.wholesale': 'الجملة', 'nav.about': 'مين إحنا', 'nav.contact': 'تواصل معانا', 'menu.open': 'القائمة',
      'hero.word': 'قطن', 'hero.pitch': 'فليس الشتا، جاهز لرفوف محلك', 'hero.cta': 'شوف تشكيلة الشتا',
      'offer.big': '١٤ يوم', 'offer.small': 'استبدال المقاسات', 'offer.line': '<b>خصم ١٠٪</b> على طلبات ٣٠٠ قطعة وأكتر',
      'carousel.title': 'الأكثر طلبًا', 'carousel.lede': 'موديلات الكبار باكت ١٢ قطعة، والأطفال باكت ٦.', 'carousel.all': 'عرض الكل',
      'carousel.pause': 'إيقاف العرض', 'carousel.play': 'تشغيل العرض',
      'tiers.title': 'أسعار جملة بتقل كل ما طلبك يكبر', 'tiers.lede': 'اخلط أي موديلات وألوان. أقل طلب ٦٠ قطعة.',
      'tier1.qty': '٦٠–١٤٩', 'tier2.qty': '١٥٠–٢٩٩', 'tier3.qty': '٣٠٠+',
      'tier1.unit': 'قطعة', 'tier1.deal': 'سعر القائمة', 'tier1.a': 'اخلط أي موديلات وألوان', 'tier1.b': 'التوصيل في ٢–٣ أيام عمل للقاهرة والجيزة',
      'tier2.unit': 'قطعة', 'tier2.deal': 'خصم ٥٪', 'tier2.flag': 'أغلب المحلات بتبدأ من هنا', 'tier2.a': 'توصيل مجاني للقاهرة والجيزة', 'tier2.b': 'الأكثر طلبًا بيتجدد كل شهر',
      'tier3.unit': 'قطعة', 'tier3.deal': 'خصم ١٠٪', 'tier3.a': 'توصيل مجاني لكل المحافظات', 'tier3.b': 'ماركتك الخاصة من ٣٠٠ قطعة للموديل',
      'cta.account': 'افتح حساب جملة',
      'why.title': 'ليه المحلات بتختار نَوْلة',
      'why.1t': 'صناعة مصرية', 'why.1d': 'قطن مصري، بنغزله ونصبغه ونخيطه في ورشتنا.',
      'why.2t': 'متوفر دايمًا', 'why.2d': 'الألوان والمقاسات الأساسية بتتجدد كل شهر.',
      'why.3t': 'جاهز للعرض', 'why.3d': 'متطبق وعليه التيكت ومتغلف، جاهز للرف.',
      'why.4t': 'هامش ربح كويس', 'why.4d': 'يسيبلك هامش ربح ٤٠–٦٠٪ بأسعار البيع العادية في مصر.',
      'promo.title': 'هوديز وجوجر وترنجات لموسم الشتا', 'promo.lede': 'تشكيلة الشتا من سبتمبر لفبراير: فليس قطن، مقاسات من S لحد 3XL، باكت ١٢ قطعة.',
      'contact.title': 'ابعت اسم محلك ومدينتك، ونرد عليك بقايمة الأسعار خلال يوم عمل.', 'contact.hours': 'من الأحد للخميس، من ٩ الصبح لـ ٥ المسا',
      'footer.note': 'نَوْلة شركة تجريبية للعرض فقط، وبيانات التواصل للتوضيح.'
    }
  });

  /* ---------------- one call for a whole page ---------------- */
  function init(opts) {
    opts = opts || {};
    var root = opts.root || D.documentElement;
    if (opts.strings) addStrings(opts.strings);
    mountGarments(root);
    root.querySelectorAll('.nw-header').forEach(header);
    initLang(root === D.documentElement ? undefined : root, { lang: opts.lang });
    root.querySelectorAll('.nw-carousel').forEach(function (c) { carousel(c, opts.carousel); });
  }

  W.Nawla = Object.assign(W.Nawla || {}, {
    icons: ICON, garment: garment, mountGarments: mountGarments, catalog: catalog,
    strings: dict, addStrings: addStrings, setLang: setLang, initLang: initLang, getLang: getLang, money: money, num: num,
    productCard: productCard, carousel: carousel, header: header, init: init
  });
})();
