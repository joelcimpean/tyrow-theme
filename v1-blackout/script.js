/* TYROW Aesthetics – Concept V1 "BLACKOUT" – shared vanilla JS (home + PDP) */
(function () {
  'use strict';

  var VARIANT = 'v1-blackout';
  var CART_KEY = 'tyrow_cart_' + VARIANT;
  var A = '../tyrow-assets/';
  var PRICE = 39.9; // placeholder price

  var PRODUCTS = {
    black: { id: 'towel-black', name: 'TYROW Gym Towel', color: 'Black', price: PRICE, thumb: A + 'packshots/packshot_black_flat_4x5.webp' },
    white: { id: 'towel-white', name: 'TYROW Gym Towel', color: 'White', price: PRICE, thumb: A + 'packshots/packshot_white_flat_4x5.webp' }
  };

  var BRANDING = {
    black: 'Black with white branding.',
    white: 'White with black branding.'
  };

  /* Per-colour gallery (PDP). Uses the per-colour packshots + box + lifestyle. */
  var GALLERY = {
    black: [
      { src: 'packshots/packshot_black_flat_4x5.webp', cap: 'Flat · 45 × 110 cm', alt: 'Black TYROW towel laid flat, top view: white outline TYROW wordmark along the long side, T-monogram and AESTHETICS on the short end' },
      { src: 'packshots/packshot_black_flip_open_4x5.webp', cap: 'Flip opening', alt: 'Black towel with the top layer folded back at the short-end opening, showing the light grey interior with grip dots' },
      { src: 'packshots/packshot_black_underside_dots_4x5.webp', cap: 'Underside · grip dots', alt: 'Underside of the black towel: plain black suede covered with flat silicone grip dots' },
      { src: 'packshots/packshot_black_folded_4x5.webp', cap: 'Folded', alt: 'Black towel folded into a compact rectangle with the white T-monogram and AESTHETICS on top' },
      { src: 'packaging/packaging_box_open_black_34_4x5.webp', cap: 'Gift box', alt: 'Open black gift box holding the folded black towel' },
      { src: 'lifestyle/lifestyle_bench_dark_4x5.webp', cap: 'On the bench', alt: 'Black towel lying flat on a flat bench in a dark gym' }
    ],
    white: [
      { src: 'packshots/packshot_white_flat_4x5.webp', cap: 'Flat · 45 × 110 cm', alt: 'White TYROW towel laid flat on a dark background, top view: black outline TYROW wordmark along the long side, T-monogram and AESTHETICS on the short end' },
      { src: 'packshots/packshot_white_flip_open_4x5.webp', cap: 'Flip opening', alt: 'White towel with the top layer folded back at the short-end opening, showing the light grey interior with grip dots' },
      { src: 'packshots/packshot_white_underside_dots_4x5.webp', cap: 'Underside · grip dots', alt: 'Underside of the white towel: plain white suede covered with flat light grey silicone grip dots' },
      { src: 'packshots/packshot_white_folded_4x5.webp', cap: 'Folded', alt: 'White towel folded into a compact rectangle with the black T-monogram and AESTHETICS on top' },
      { src: 'packaging/packaging_box_open_white_34_4x5.webp', cap: 'Gift box', alt: 'Open black gift box holding the folded white towel' },
      { src: 'lifestyle/lifestyle_bench_light_4x5.webp', cap: 'On the bench', alt: 'White towel lying flat on a flat bench in a bright concrete studio' }
    ]
  };

  var FEATURED = {
    black: {
      flat: { src: 'packshots/packshot_black_flat_4x5.webp', alt: 'Black TYROW towel laid flat, top view, white outline wordmark and T-monogram' },
      flip: { src: 'packshots/packshot_black_flip_open_4x5.webp', alt: 'Black TYROW towel with the top layer folded back at the opening, showing the light grey interior with grip dots' },
      under: { src: 'packshots/packshot_black_underside_dots_4x5.webp', alt: 'Underside of the black towel: plain black suede with flat silicone grip dots' },
      fold: { src: 'packshots/packshot_black_folded_4x5.webp', alt: 'Black towel folded, white T-monogram and AESTHETICS on top' }
    },
    white: {
      flat: { src: 'packshots/packshot_white_flat_4x5.webp', alt: 'White TYROW towel laid flat, top view, black outline wordmark and T-monogram' },
      flip: { src: 'packshots/packshot_white_flip_open_4x5.webp', alt: 'White TYROW towel with the top layer folded back at the opening, showing the light grey interior with grip dots' },
      under: { src: 'packshots/packshot_white_underside_dots_4x5.webp', alt: 'Underside of the white towel: plain white suede with flat light grey silicone grip dots' },
      fold: { src: 'packshots/packshot_white_folded_4x5.webp', alt: 'White towel folded, black T-monogram and AESTHETICS on top' }
    }
  };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var money = function (n) { return '€' + n.toFixed(2); };
  var cap = function (c) { return c.charAt(0).toUpperCase() + c.slice(1); };
  var other = function (c) { return c === 'black' ? 'white' : 'black'; };

  var liveEl = null;
  function announce(msg) {
    if (!liveEl) liveEl = $('[data-live]');
    if (!liveEl) return;
    liveEl.textContent = '';
    window.setTimeout(function () { liveEl.textContent = msg; }, 60);
  }

  /* ------------------------------------------------------------------ */
  /* Cart state (localStorage)                                          */
  /* ------------------------------------------------------------------ */
  var cart = [];
  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      cart = Array.isArray(parsed) ? parsed.filter(function (l) { return l && PRODUCTS[l.color] && l.qty > 0; }) : [];
    } catch (e) { cart = []; }
  }
  function saveCart() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
  }
  function cartCount() { return cart.reduce(function (n, l) { return n + l.qty; }, 0); }
  function cartTotal() { return cart.reduce(function (n, l) { return n + l.qty * PRODUCTS[l.color].price; }, 0); }

  function addToCart(color, qty) {
    qty = Math.max(1, Math.min(10, parseInt(qty, 10) || 1));
    var line = cart.filter(function (l) { return l.color === color; })[0];
    if (line) line.qty = Math.min(99, line.qty + qty);
    else cart.push({ color: color, qty: qty });
    saveCart();
    renderCart();
    announce(qty + ' × TYROW Gym Towel – ' + cap(color) + ' added to cart.');
  }
  function setQty(color, qty) {
    cart = cart.map(function (l) { if (l.color === color) l.qty = qty; return l; }).filter(function (l) { return l.qty > 0; });
    saveCart();
    renderCart();
  }

  function renderCart() {
    var count = cartCount();
    $$('[data-cart-count]').forEach(function (el) {
      if (el.textContent !== String(count)) {
        el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump');
      }
      el.textContent = count;
      el.setAttribute('data-count', count);
    });
    $$('[data-cart-count-label]').forEach(function (el) { el.textContent = ', ' + count + (count === 1 ? ' item' : ' items'); });
    $$('[data-cart-heading-count]').forEach(function (el) { el.textContent = '(' + count + ')'; });

    var list = $('[data-cart-lines]');
    if (!list) return;
    var empty = $('[data-cart-empty]');
    var foot = $('[data-cart-foot]');
    list.innerHTML = '';
    cart.forEach(function (l) {
      var p = PRODUCTS[l.color];
      var li = document.createElement('li');
      li.className = 'cart-line';
      li.innerHTML =
        '<img src="' + p.thumb + '" width="1280" height="1600" alt="' + p.name + ' in ' + p.color + ', flat view">' +
        '<div>' +
          '<div class="cart-line__top"><div><p class="cart-line__name">' + p.name + '</p>' +
          '<p class="cart-line__meta">Colour: ' + p.color + ' · 45 × 110 cm</p></div>' +
          '<p class="cart-line__price">' + money(p.price * l.qty) + '</p></div>' +
          '<div class="cart-line__actions">' +
            '<div class="qty qty--sm">' +
              '<button type="button" data-line-dec="' + l.color + '" aria-label="Decrease quantity of ' + p.color + ' towel"><svg aria-hidden="true"><use href="#i-minus"/></svg></button>' +
              '<input type="number" min="0" max="99" value="' + l.qty + '" aria-label="Quantity of ' + p.color + ' towel" data-line-qty="' + l.color + '">' +
              '<button type="button" data-line-inc="' + l.color + '" aria-label="Increase quantity of ' + p.color + ' towel"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>' +
            '</div>' +
            '<button type="button" class="cart-line__remove" data-line-remove="' + l.color + '">Remove<span class="visually-hidden"> ' + p.color + ' towel</span></button>' +
          '</div>' +
        '</div>';
      list.appendChild(li);
    });
    if (empty) empty.hidden = cart.length > 0;
    if (foot) foot.hidden = cart.length === 0;
    var sub = $('[data-cart-subtotal]');
    if (sub) sub.textContent = money(cartTotal());
  }

  /* ------------------------------------------------------------------ */
  /* Drawer (dialog with focus trap)                                    */
  /* ------------------------------------------------------------------ */
  var drawer, lastFocus = null;
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    document.body.classList.add('is-locked');
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    closeMenu();
    window.setTimeout(function () { var c = $('[data-cart-close]', drawer); if (c) c.focus(); }, 30);
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus && document.contains(lastFocus) && lastFocus.offsetParent !== null) lastFocus.focus();
    else { var b = $('[data-cart-open]'); if (b) b.focus(); }
  }
  function trapFocus(e) {
    if (e.key !== 'Tab' || !drawer.classList.contains('is-open')) return;
    var items = $$(FOCUSABLE, drawer).filter(function (el) { return el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!drawer.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------------ */
  /* Mobile menu                                                        */
  /* ------------------------------------------------------------------ */
  var menuBtn, menu;
  function setMenuTop() {
    var header = $('.site-header');
    if (header && menu) menu.style.setProperty('--menu-top', Math.max(0, header.getBoundingClientRect().bottom) + 'px');
  }
  function openMenu() {
    setMenuTop();
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
    var first = $('a', menu); if (first) first.focus();
  }
  function closeMenu(returnFocus) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
    if (returnFocus) menuBtn.focus();
  }

  /* ------------------------------------------------------------------ */
  /* Accordions                                                         */
  /* ------------------------------------------------------------------ */
  function initAccordions() {
    $$('[data-accordion]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        btn.setAttribute('aria-expanded', String(!open));
        if (panel) panel.hidden = open;
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* Newsletter                                                         */
  /* ------------------------------------------------------------------ */
  function initNewsletter() {
    var form = $('[data-newsletter]');
    if (!form) return;
    var input = $('input[type="email"]', form);
    var err = $('#nl-error');
    var row = $('.form-row', form);
    var success = $('[data-newsletter-success]');
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    function showError(msg) {
      err.textContent = msg; err.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', 'nl-error nl-legal');
      row.setAttribute('data-invalid', 'true');
    }
    function clearError() {
      err.hidden = true; err.textContent = '';
      input.removeAttribute('aria-invalid');
      input.setAttribute('aria-describedby', 'nl-legal');
      row.removeAttribute('data-invalid');
    }
    input.addEventListener('input', function () { if (input.getAttribute('aria-invalid')) clearError(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) { showError('Please enter your email address.'); input.focus(); return; }
      if (!re.test(v)) { showError('That doesn’t look like a valid email address.'); input.focus(); return; }
      clearError();
      form.hidden = true;
      success.hidden = false;
      success.textContent = 'You’re on the list. (Demo – no data was sent.)';
      success.focus();
    });
  }

  /* ------------------------------------------------------------------ */
  /* Featured product (home)                                            */
  /* ------------------------------------------------------------------ */
  function initFeatured() {
    var root = $('[data-featured]');
    if (!root) return;
    $$('input[name="feat-color"]', root).forEach(function (r) {
      r.addEventListener('change', function () {
        var c = r.value, data = FEATURED[c];
        ['flat', 'flip', 'under', 'fold'].forEach(function (k) {
          var img = $('[data-feat-img="' + k + '"]', root);
          img.src = A + data[k].src; img.alt = data[k].alt;
        });
        $('[data-color-label]', root).textContent = cap(c);
        $('[data-feat-branding]', root).textContent = BRANDING[c];
        $('[data-add-to-cart]', root).setAttribute('data-color', c);
        $('[data-feat-link]', root).setAttribute('href', 'product.html?color=' + c);
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* PDP: colour switch, gallery, qty, sticky ATC                       */
  /* ------------------------------------------------------------------ */
  function initPDP() {
    var pdp = $('[data-pdp]');
    if (!pdp) return;
    var track = $('[data-gallery]');
    var counter = $('[data-gallery-counter]');
    var dotsWrap = $('[data-gallery-dots]');
    var current = 'black';

    function buildDots(n) {
      dotsWrap.innerHTML = '';
      for (var i = 0; i < n; i++) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'gallery__dot';
        b.setAttribute('aria-label', 'Show image ' + (i + 1) + ' of ' + n);
        b.setAttribute('aria-current', i === 0 ? 'true' : 'false');
        (function (idx) {
          b.addEventListener('click', function () {
            var slide = track.children[idx];
            if (slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
          });
        })(i);
        dotsWrap.appendChild(b);
      }
    }
    function updateIndex() {
      var first = track.children[0];
      var w = (first && first.offsetWidth) || track.clientWidth || 1;
      var idx = Math.round(track.scrollLeft / w);
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) idx = track.children.length - 1;
      var n = track.children.length;
      idx = Math.max(0, Math.min(n - 1, idx));
      counter.textContent = (idx + 1) + ' / ' + n;
      $$('.gallery__dot', dotsWrap).forEach(function (d, i) { d.setAttribute('aria-current', i === idx ? 'true' : 'false'); });
    }
    function renderGallery(color) {
      var items = GALLERY[color];
      track.innerHTML = items.map(function (it, i) {
        return '<li class="gallery__slide"><figure><img src="' + A + it.src + '" width="1280" height="1600" ' +
          (i === 0 ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"') + ' decoding="async" alt="' + it.alt + '">' +
          '<figcaption>' + it.cap + '</figcaption></figure></li>';
      }).join('');
      track.scrollLeft = 0;
      buildDots(items.length);
      updateIndex();
    }
    track.addEventListener('scroll', function () { window.requestAnimationFrame(updateIndex); }, { passive: true });

    function setColor(color, opts) {
      opts = opts || {};
      if (!GALLERY[color]) color = 'black';
      var changed = color !== current || opts.force;
      current = color;
      var radio = document.getElementById('color-' + color);
      if (radio) radio.checked = true;
      $$('[data-color-label]').forEach(function (el) { el.textContent = cap(color); });
      var br = $('[data-branding]'); if (br) br.textContent = BRANDING[color];
      var brl = $('[data-branding-long]');
      if (brl) brl.innerHTML = '<strong>' + cap(color) + '</strong> with ' + (color === 'black' ? 'white' : 'black') + ' branding: T-monogram + AESTHETICS on one short end, TYROW wordmark along the long side.';
      $$('[data-pdp] [data-add-to-cart], [data-sticky-atc] [data-add-to-cart]').forEach(function (b) { b.setAttribute('data-color', color); });
      var st = $('[data-sticky-img]'); if (st) st.src = A + 'packshots/packshot_' + color + '_flat_4x5.webp';
      var box = $('[data-box-img]');
      if (box) {
        box.src = A + 'packaging/packaging_box_open_' + color + '_top_1x1.webp';
        box.alt = 'Top view of the open black gift box with the folded ' + color + ' towel inside, lid opened flat behind it';
      }
      var seam = $('[data-seam]');
      if (seam) {
        seam.src = A + 'details/detail_seam_' + color + '_1x1.webp';
        seam.alt = 'Macro of the stitched hem on ' + color + ' microfiber suede';
      }
      // Cross-sell shows the other colour
      var o = other(color);
      var xi = $('[data-xsell-img]');
      if (xi) {
        xi.src = A + 'packshots/packshot_' + o + '_flat_4x5.webp';
        xi.alt = cap(o) + ' TYROW towel laid flat, ' + (o === 'black' ? 'white' : 'black') + ' outline wordmark';
      }
      var xn = $('[data-xsell-name]'); if (xn) xn.textContent = cap(o);
      var xa = $('[data-xsell-add]'); if (xa) { xa.setAttribute('data-color', o); xa.textContent = 'Add ' + cap(o); }
      var xv = $('[data-xsell-view]'); if (xv) { xv.setAttribute('data-switch-color', o); xv.textContent = 'View ' + cap(o); }
      var xl = $('[data-xsell-link]'); if (xl) xl.setAttribute('href', 'product.html?color=' + o);

      if (changed) renderGallery(color);
      if (opts.updateUrl) {
        try {
          var url = new URL(window.location.href);
          url.searchParams.set('color', color);
          window.history.replaceState(null, '', url.toString());
        } catch (e) { /* file:// may reject replaceState in some browsers */ }
      }
    }

    $$('input[name="color"]').forEach(function (r) {
      r.addEventListener('change', function () { setColor(r.value, { updateUrl: true }); announce('Colour: ' + cap(r.value) + '. Gallery updated.'); });
    });
    document.addEventListener('click', function (e) {
      var sw = e.target.closest('[data-switch-color]');
      if (!sw) return;
      setColor(sw.getAttribute('data-switch-color'), { updateUrl: true });
      var top = $('.pdp');
      if (top) top.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      var r = document.getElementById('color-' + current); if (r) r.focus({ preventScroll: true });
    });

    var initial = 'black';
    try { var q = new URLSearchParams(window.location.search).get('color'); if (q && GALLERY[q.toLowerCase()]) initial = q.toLowerCase(); } catch (e) {}
    setColor(initial, { force: true });

    // Qty stepper
    var qInput = $('[data-qty-input]');
    var clamp = function (v) { return Math.max(1, Math.min(10, parseInt(v, 10) || 1)); };
    $('[data-qty-dec]').addEventListener('click', function () { qInput.value = clamp(qInput.value - 1); });
    $('[data-qty-inc]').addEventListener('click', function () { qInput.value = clamp(+qInput.value + 1); });
    qInput.addEventListener('change', function () { qInput.value = clamp(qInput.value); });

    // Sticky ATC
    var sticky = $('[data-sticky-atc]');
    var mainAtc = $('#main-atc');
    if (sticky && mainAtc && 'IntersectionObserver' in window) {
      var stickyBtn = $('button', sticky);
      new IntersectionObserver(function (entries) {
        var en = entries[0];
        var show = !en.isIntersecting && en.boundingClientRect.top < 0;
        sticky.classList.toggle('is-visible', show);
        sticky.setAttribute('aria-hidden', show ? 'false' : 'true');
        stickyBtn.tabIndex = show ? 0 : -1;
      }, { threshold: 0 }).observe(mainAtc);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Boot                                                               */
  /* ------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    drawer = $('[data-drawer]');
    menuBtn = $('.menu-toggle');
    menu = $('#mobile-menu');

    loadCart();
    renderCart();
    initAccordions();
    initNewsletter();
    initFeatured();
    initPDP();

    document.addEventListener('click', function (e) {
      var t = e.target;
      var add = t.closest('[data-add-to-cart]');
      if (add) {
        var qty = 1;
        if (add.hasAttribute('data-qty-source')) { var qi = $('[data-qty-input]'); if (qi) qty = qi.value; }
        addToCart(add.getAttribute('data-color') || 'black', qty);
        openDrawer();
        return;
      }
      if (t.closest('[data-cart-open]')) { openDrawer(); return; }
      if (t.closest('[data-cart-close]')) { closeDrawer(); return; }
      var dec = t.closest('[data-line-dec]');
      if (dec) { var c1 = dec.getAttribute('data-line-dec'); var l1 = cart.filter(function (l) { return l.color === c1; })[0]; if (l1) { setQty(c1, l1.qty - 1); refocus('[data-line-dec="' + c1 + '"]'); } return; }
      var inc = t.closest('[data-line-inc]');
      if (inc) { var c2 = inc.getAttribute('data-line-inc'); var l2 = cart.filter(function (l) { return l.color === c2; })[0]; if (l2) { setQty(c2, Math.min(99, l2.qty + 1)); refocus('[data-line-inc="' + c2 + '"]'); } return; }
      var rm = t.closest('[data-line-remove]');
      if (rm) { var c3 = rm.getAttribute('data-line-remove'); setQty(c3, 0); announce('TYROW Gym Towel – ' + cap(c3) + ' removed.'); refocus('[data-cart-close]'); return; }
      if (menuBtn && t.closest('.menu-toggle')) { if (menu.hidden) openMenu(); else closeMenu(true); return; }
      if (menu && !menu.hidden && t.closest('#mobile-menu a')) closeMenu();
    });

    document.addEventListener('change', function (e) {
      var q = e.target.closest('[data-line-qty]');
      if (q) setQty(q.getAttribute('data-line-qty'), Math.max(0, Math.min(99, parseInt(q.value, 10) || 0)));
    });

    function refocus(sel) {
      var el = drawer && $(sel, drawer);
      if (!el) el = $('[data-cart-close]', drawer);
      if (el) el.focus();
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (drawer && drawer.classList.contains('is-open')) { closeDrawer(); return; }
        if (menu && !menu.hidden) closeMenu(true);
      }
      if (drawer) trapFocus(e);
    });

    window.addEventListener('resize', function () {
      if (menu && !menu.hidden) {
        if (window.innerWidth >= 1024) closeMenu(); else setMenuTop();
      }
    });

    // Keep other tabs in sync
    window.addEventListener('storage', function (e) { if (e.key === CART_KEY) { loadCart(); renderCart(); } });
  });
})();
