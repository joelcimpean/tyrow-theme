/* TYROW Aesthetics – Concept V3 "DUALITY" – shared script (home + PDP)
   Vanilla JS, no dependencies. Works from file:// and a static server. */
(function () {
  'use strict';

  var CART_KEY = 'tyrow_cart_v3-duality';
  var ASSETS = '../tyrow-assets/';
  var PRODUCTS = {
    black: { id: 'black', title: 'TYROW Gym Towel', colour: 'Black', price: 39.9, img: ASSETS + 'packshots/packshot_black_cutout_1x1.webp' },
    white: { id: 'white', title: 'TYROW Gym Towel', colour: 'White', price: 39.9, img: ASSETS + 'packshots/packshot_white_cutout_1x1.webp' }
  };

  var root = document.documentElement;
  var page = document.body.getAttribute('data-page');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function fmt(n) { return '€' + n.toFixed(2); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function other(c) { return c === 'black' ? 'white' : 'black'; }
  function clampQty(v) { v = parseInt(v, 10); if (isNaN(v) || v < 1) return 1; return Math.min(v, 10); }

  /* ---------- Live region ---------- */
  var live = $('[data-live]');
  function announce(msg) {
    if (!live) return;
    live.textContent = '';
    window.setTimeout(function () { live.textContent = msg; }, 60);
  }

  /* ---------- Cart state ---------- */
  var cart = loadCart();
  function loadCart() {
    try {
      var data = JSON.parse(localStorage.getItem(CART_KEY));
      if (Array.isArray(data)) {
        return data.filter(function (l) { return l && PRODUCTS[l.id] && l.qty > 0; })
                   .map(function (l) { return { id: l.id, qty: Math.min(parseInt(l.qty, 10) || 1, 99) }; });
      }
    } catch (e) { /* storage unavailable */ }
    return [];
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ }
  }
  function cartCount() { return cart.reduce(function (s, l) { return s + l.qty; }, 0); }
  function cartTotal() { return cart.reduce(function (s, l) { return s + l.qty * PRODUCTS[l.id].price; }, 0); }

  function addToCart(id, qty) {
    var line = cart.filter(function (l) { return l.id === id; })[0];
    if (line) line.qty = Math.min(line.qty + qty, 99);
    else cart.push({ id: id, qty: qty });
    saveCart();
    renderCart();
    $$('[data-cart-count]').forEach(function (el) {
      el.classList.remove('is-bump'); void el.offsetWidth; el.classList.add('is-bump');
    });
    announce(qty + ' × ' + PRODUCTS[id].title + ' – ' + PRODUCTS[id].colour + ' added to cart.');
  }
  function setLineQty(id, qty) {
    if (qty <= 0) { cart = cart.filter(function (l) { return l.id !== id; }); }
    else { cart.forEach(function (l) { if (l.id === id) l.qty = Math.min(qty, 99); }); }
    saveCart();
    renderCart();
  }

  var linesEl = $('[data-cart-lines]');
  function renderCart() {
    var count = cartCount();
    $$('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    $$('[data-cart-count-text]').forEach(function (el) { el.textContent = '(' + count + ')'; });
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-label', 'Open cart, ' + count + (count === 1 ? ' item' : ' items')); });
    $$('[data-cart-subtotal]').forEach(function (el) { el.textContent = fmt(cartTotal()); });
    var empty = $('[data-cart-empty]');
    if (empty) empty.hidden = cart.length > 0;
    if (!linesEl) return;
    linesEl.innerHTML = cart.map(function (l) {
      var p = PRODUCTS[l.id];
      return '<li class="cart-line" data-line="' + l.id + '">' +
        '<div class="cart-line__media" data-colour="' + l.id + '"><img src="' + p.img + '" alt="" width="1600" height="1600"></div>' +
        '<div class="cart-line__info">' +
          '<div class="cart-line__top"><div><p class="cart-line__title">' + p.title + '</p>' +
          '<p class="cart-line__variant">Colour: ' + p.colour + ' · ' + fmt(p.price) + ' each</p></div>' +
          '<span class="cart-line__price">' + fmt(p.price * l.qty) + '</span></div>' +
          '<div class="cart-line__controls">' +
            '<div class="qty" role="group" aria-label="Quantity, ' + p.colour + '">' +
              '<button class="qty__btn" type="button" data-line-dec="' + l.id + '" aria-label="Decrease quantity of ' + p.colour + ' towel"><svg class="icon" aria-hidden="true"><use href="#i-minus"/></svg></button>' +
              '<span class="qty__value" aria-live="polite">' + l.qty + '</span>' +
              '<button class="qty__btn" type="button" data-line-inc="' + l.id + '" aria-label="Increase quantity of ' + p.colour + ' towel"><svg class="icon" aria-hidden="true"><use href="#i-plus"/></svg></button>' +
            '</div>' +
            '<button class="cart-line__remove" type="button" data-line-remove="' + l.id + '">Remove<span class="visually-hidden"> ' + p.colour + ' towel</span></button>' +
          '</div>' +
        '</div></li>';
    }).join('');
  }

  if (linesEl) {
    linesEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button');
      if (!btn) return;
      var id, attr;
      ['data-line-dec', 'data-line-inc', 'data-line-remove'].forEach(function (a) { if (btn.hasAttribute(a)) { attr = a; id = btn.getAttribute(a); } });
      if (!id) return;
      var line = cart.filter(function (l) { return l.id === id; })[0];
      if (!line) return;
      if (attr === 'data-line-remove') {
        setLineQty(id, 0);
        announce(PRODUCTS[id].colour + ' towel removed from cart.');
        var next = $('[data-line-remove]', linesEl) || $('[data-cart-close]');
        if (next) next.focus();
        return;
      }
      var q = line.qty + (attr === 'data-line-inc' ? 1 : -1);
      setLineQty(id, q);
      if (q <= 0) {
        announce(PRODUCTS[id].colour + ' towel removed from cart.');
        var n = $('[data-line-remove]', linesEl) || $('[data-cart-close]');
        if (n) n.focus();
      } else {
        var same = $('[' + attr + '="' + id + '"]', linesEl);
        if (same) same.focus();
      }
    });
  }

  /* ---------- Overlay helpers (scroll lock + inert background) ---------- */
  function backgroundEls() {
    return $$('body > header, body > main, body > footer, body > .announcement, body > .skip-link, body > [data-sticky-atc]');
  }
  function lockPage(lock) {
    root.style.overflow = lock ? 'hidden' : '';
  }

  /* ---------- Cart drawer ---------- */
  var drawer = $('#cart-drawer');
  var overlay = $('[data-cart-overlay]');
  var lastFocus = null;
  var closeTimer = null;

  function drawerTheme() {
    if (page === 'product') return root.getAttribute('data-theme') || 'black';
    return homeColour;
  }
  function openDrawer() {
    if (!drawer) return;
    closeMenu();
    window.clearTimeout(closeTimer);
    lastFocus = document.activeElement;
    drawer.setAttribute('data-theme', drawerTheme());
    drawer.hidden = false; overlay.hidden = false;
    void drawer.offsetWidth;
    drawer.classList.add('is-open'); overlay.classList.add('is-open');
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    backgroundEls().forEach(function (el) { el.inert = true; });
    lockPage(true);
    var close = $('[data-cart-close]', drawer);
    if (close) close.focus();
    document.addEventListener('keydown', drawerKeys);
  }
  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open'); overlay.classList.remove('is-open');
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    backgroundEls().forEach(function (el) { el.inert = false; });
    syncStickyInert();
    lockPage(false);
    document.removeEventListener('keydown', drawerKeys);
    closeTimer = window.setTimeout(function () { drawer.hidden = true; overlay.hidden = true; }, reducedMotion.matches ? 0 : 450);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  function drawerKeys(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', drawer)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!drawer.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }
  $$('[data-cart-open]').forEach(function (b) { b.addEventListener('click', openDrawer); });
  $$('[data-cart-close]').forEach(function (b) { b.addEventListener('click', closeDrawer); });
  if (overlay) overlay.addEventListener('click', closeDrawer);

  /* ---------- Mobile menu ---------- */
  var menuBtn = $('[data-menu-toggle]');
  var menu = $('#mobile-menu');
  function openMenu() {
    if (!menu) return;
    menu.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close menu');
    $('use', menuBtn).setAttribute('href', '#i-close');
    lockPage(true);
    var first = $('a', menu); if (first) first.focus();
    document.addEventListener('keydown', menuKeys);
  }
  function closeMenu(returnFocus) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    $('use', menuBtn).setAttribute('href', '#i-menu');
    lockPage(false);
    document.removeEventListener('keydown', menuKeys);
    if (returnFocus) menuBtn.focus();
  }
  function menuKeys(e) {
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', function () { if (menu.hidden) openMenu(); else closeMenu(true); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) closeMenu(); });
  }

  /* ---------- Accordions ---------- */
  $$('[data-accordion]').forEach(function (acc) {
    var btns = $$('.acc-item__btn', acc);
    btns.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!open));
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        if (panel) panel.hidden = open;
      });
      btn.addEventListener('keydown', function (e) {
        var t = null;
        if (e.key === 'ArrowDown') t = btns[(i + 1) % btns.length];
        else if (e.key === 'ArrowUp') t = btns[(i - 1 + btns.length) % btns.length];
        else if (e.key === 'Home') t = btns[0];
        else if (e.key === 'End') t = btns[btns.length - 1];
        if (t) { e.preventDefault(); t.focus(); }
      });
    });
  });

  /* ---------- Quantity steppers ---------- */
  $$('[data-qty]').forEach(function (q) {
    var input = $('input', q);
    if (!input) return;
    $('[data-qty-dec]', q).addEventListener('click', function () { input.value = clampQty(+input.value - 1); });
    $('[data-qty-inc]', q).addEventListener('click', function () { input.value = clampQty(+input.value + 1); });
    input.addEventListener('change', function () { input.value = clampQty(input.value); });
  });

  /* ---------- Add to cart ---------- */
  $$('[data-add-to-cart]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.getAttribute('aria-disabled') === 'true') return;
      var id = btn.getAttribute('data-colour');
      var src = btn.getAttribute('data-qty-source');
      var input = src ? $(src) : null;
      var qty = input ? clampQty(input.value) : 1;
      if (!PRODUCTS[id]) return;
      addToCart(id, qty);
      openDrawer();
    });
  });

  /* ---------- Newsletter ---------- */
  $$('[data-newsletter]').forEach(function (form) {
    var input = $('input[type="email"]', form);
    var msg = $('.nl-form__msg', form);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (!ok) {
        input.setAttribute('aria-invalid', 'true');
        msg.textContent = v ? 'Please enter a valid email address, e.g. name@example.com.' : 'Please enter your email address.';
        input.focus();
        return;
      }
      input.removeAttribute('aria-invalid');
      msg.textContent = 'Thanks – you’re on the list. (Concept demo: nothing was sent.)';
      form.reset();
    });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true') { input.removeAttribute('aria-invalid'); msg.textContent = ''; }
    });
  });

  /* ---------- Home: featured product colour choice ---------- */
  var homeColour = 'black';
  var fpRadios = $$('input[name="fp-colour"]');
  function setFeatured(c) {
    homeColour = c;
    $$('[data-fp-img]').forEach(function (img) {
      var on = img.getAttribute('data-fp-img') === c;
      img.classList.toggle('is-active', on);
      if (on) img.removeAttribute('aria-hidden'); else img.setAttribute('aria-hidden', 'true');
    });
    $$('[data-fp-label]').forEach(function (el) { el.textContent = cap(c); });
    var badge = $('[data-fp-badge]');
    if (badge) { badge.textContent = cap(c) + ' – ' + other(c) + ' branding'; badge.setAttribute('data-theme', c); }
    var link = $('[data-fp-link]');
    if (link) link.setAttribute('href', 'product.html?color=' + c);
    $$('#shop [data-add-to-cart]').forEach(function (b) { b.setAttribute('data-colour', c); });
    if (drawer && drawer.hidden) drawer.setAttribute('data-theme', c);
  }
  if (fpRadios.length) {
    fpRadios.forEach(function (r) { r.addEventListener('change', function () { if (r.checked) setFeatured(r.value); }); });
    var checked = fpRadios.filter(function (r) { return r.checked; })[0];
    setFeatured(checked ? checked.value : 'black');
  }

  /* ---------- PDP: per-variant theme switch ---------- */
  var current = null;
  var stickyBar = $('[data-sticky-atc]');
  var stickyShown = false;
  function syncStickyInert() {
    if (!stickyBar) return;
    stickyBar.inert = !stickyShown;
    stickyBar.setAttribute('aria-hidden', String(!stickyShown));
  }

  function applyColour(c) {
    current = c;
    var o = other(c);
    root.setAttribute('data-theme', c);
    $$('input[name="pdp-colour"]').forEach(function (r) { r.checked = r.value === c; });
    $$('[data-colour-name]').forEach(function (el) { el.textContent = cap(c); });
    $$('[data-other-name]').forEach(function (el) { el.textContent = cap(o); });
    $$('[data-branding]').forEach(function (el) { el.textContent = o; });
    $$('[data-inverse]').forEach(function (el) { el.setAttribute('data-theme', o); });
    $$('[data-gallery]').forEach(function (g) { g.hidden = g.getAttribute('data-gallery') !== c; });
    $$('[data-swap-src]').forEach(function (img) {
      img.src = img.getAttribute('data-swap-src').replace(/\{c\}/g, c).replace(/\{o\}/g, o);
      var alt = img.getAttribute('data-swap-alt');
      if (alt) img.alt = alt.replace(/\{c\}/g, c).replace(/\{o\}/g, o).replace(/\{O\}/g, cap(o));
    });
    $$('[data-add-to-cart]').forEach(function (b) {
      b.setAttribute('data-colour', b.hasAttribute('data-other-atc') ? o : c);
    });
    if (drawer) drawer.setAttribute('data-theme', c);
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', c === 'black' ? '#000000' : '#ffffff');
    document.title = 'TYROW Gym Towel – ' + cap(c) + ' | TYROW Aesthetics';
    setupGallery();
  }

  function setColour(c, animate) {
    if (c === current || !PRODUCTS[c]) return;
    try {
      var u = new URL(window.location.href);
      u.searchParams.set('color', c);
      window.history.replaceState(null, '', u.href);
    } catch (e) { /* file:// edge cases */ }
    var motion = animate && !reducedMotion.matches;
    if (motion && typeof document.startViewTransition === 'function') {
      root.setAttribute('data-wipe', c);
      document.startViewTransition(function () { applyColour(c); });
    } else if (motion) {
      root.classList.add('is-theming');
      applyColour(c);
      window.setTimeout(function () { root.classList.remove('is-theming'); }, 700);
    } else {
      applyColour(c);
    }
    announce(cap(c) + ' selected. The page switched to ' + c + '.');
  }

  /* Gallery: counter + dots for the visible colour set (mobile swipe) */
  var galleryCleanup = null;
  function setupGallery() {
    if (galleryCleanup) galleryCleanup();
    var set = $('[data-gallery]:not([hidden])');
    var dotsWrap = $('[data-gallery-dots]');
    var curEl = $('[data-gallery-current]');
    var totEl = $('[data-gallery-total]');
    if (!set || !dotsWrap) return;
    var track = $('[data-gallery-track]', set);
    var items = $$('.gallery__item', track);
    track.scrollLeft = 0;
    totEl.textContent = items.length;
    dotsWrap.innerHTML = items.map(function (_, i) {
      return '<button class="gallery__dot" type="button" aria-label="Show image ' + (i + 1) + ' of ' + items.length + '"' + (i === 0 ? ' aria-current="true"' : '') + '></button>';
    }).join('');
    var dots = $$('.gallery__dot', dotsWrap);
    var idx = 0, ticking = false;
    function step() { return items[0] ? items[0].getBoundingClientRect().width : track.clientWidth; }
    function update() {
      ticking = false;
      var i = Math.max(0, Math.min(items.length - 1, Math.round(track.scrollLeft / Math.max(1, step()))));
      if (i === idx) return;
      idx = i;
      curEl.textContent = i + 1;
      dots.forEach(function (d, j) { if (j === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
    }
    function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }
    function go(i) {
      i = Math.max(0, Math.min(items.length - 1, i));
      track.scrollTo({ left: i * step(), behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
    function onKey(e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    }
    dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
    curEl.textContent = 1;
    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('keydown', onKey);
    galleryCleanup = function () {
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('keydown', onKey);
    };
  }

  if (page === 'product') {
    var initial = 'black';
    try {
      var p = new URLSearchParams(window.location.search).get('color');
      if (p === 'white' || p === 'black') initial = p;
      else initial = root.getAttribute('data-theme') === 'white' ? 'white' : 'black';
    } catch (e) { /* ignore */ }
    applyColour(initial);

    $$('input[name="pdp-colour"]').forEach(function (r) {
      r.addEventListener('change', function () { if (r.checked) setColour(r.value, true); });
    });
    $$('[data-switch-other]').forEach(function (b) {
      b.addEventListener('click', function () {
        setColour(other(current), true);
        window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
        var r = $('input[name="pdp-colour"]:checked');
        if (r) r.focus({ preventScroll: true });
      });
    });

    /* Sticky add-to-cart bar: visible once the main buy row has scrolled above the viewport */
    var buy = $('#pdp-buy');
    if (stickyBar && buy && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          stickyShown = !en.isIntersecting && en.boundingClientRect.top < 0;
          stickyBar.classList.toggle('is-visible', stickyShown);
          if (!drawer || drawer.hidden || !drawer.classList.contains('is-open')) syncStickyInert();
        });
      }, { threshold: 0 });
      io.observe(buy);
    }
  }

  renderCart();
})();
