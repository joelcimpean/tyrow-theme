/* TYROW Aesthetics — V4 "Training Lab" — shared script (home + PDP)
   Vanilla JS, no build. Works on file:// and via a static server. */
(function () {
  'use strict';

  var VARIANT = 'v4-training-lab';
  var CART_KEY = 'tyrow_cart_' + VARIANT;
  var ASSETS = '../tyrow-assets/';
  var PRICE = 39.9;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var PRODUCTS = {
    black: {
      id: 'tyr-gt-01-black', title: 'TYROW Gym Towel', variant: 'Black · white branding', sku: 'TYR-GT-01-BLK',
      price: PRICE, img: ASSETS + 'packshots/packshot_black_flat_1x1.webp',
      alt: 'Black TYROW towel, top view'
    },
    white: {
      id: 'tyr-gt-01-white', title: 'TYROW Gym Towel', variant: 'White · black branding', sku: 'TYR-GT-01-WHT',
      price: PRICE, img: ASSETS + 'packshots/packshot_white_flat_1x1.webp',
      alt: 'White TYROW towel, top view'
    }
  };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var money = function (n) { return '€' + n.toFixed(2); };

  /* ------------------------------------------------------------------
     Cart state (localStorage)
     ------------------------------------------------------------------ */
  var cart = load();

  function load() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      var data = raw ? JSON.parse(raw) : [];
      return Array.isArray(data) ? data.filter(function (l) { return PRODUCTS[l.color] && l.qty > 0; }) : [];
    } catch (e) { return []; }
  }
  function save() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
  }
  function addItem(color, qty) {
    qty = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
    var line = cart.filter(function (l) { return l.color === color; })[0];
    if (line) line.qty = Math.min(99, line.qty + qty);
    else cart.push({ color: color, qty: qty });
    save(); render();
  }
  function setQty(color, qty) {
    cart = cart.map(function (l) { if (l.color === color) l.qty = Math.min(99, qty); return l; })
               .filter(function (l) { return l.qty > 0; });
    save(); render();
  }
  function removeItem(color) {
    cart = cart.filter(function (l) { return l.color !== color; });
    save(); render();
  }
  function count() { return cart.reduce(function (s, l) { return s + l.qty; }, 0); }
  function subtotal() { return cart.reduce(function (s, l) { return s + l.qty * PRODUCTS[l.color].price; }, 0); }

  /* ------------------------------------------------------------------
     Cart drawer rendering
     ------------------------------------------------------------------ */
  var drawer = $('#cart');
  var scrim = $('[data-cart-scrim]');
  var body = $('[data-cart-body]');
  var foot = $('[data-cart-foot]');
  var lastTrigger = null;

  function render() {
    var n = count();
    $$('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      el.setAttribute('data-empty', n === 0 ? 'true' : 'false');
    });
    $$('[data-cart-open]').forEach(function (btn) {
      btn.setAttribute('aria-label', 'Open cart, ' + n + (n === 1 ? ' item' : ' items'));
    });
    var hc = $('[data-cart-heading-count]');
    if (hc) hc.textContent = '(' + n + ')';
    if (!body) return;

    if (!cart.length) {
      body.innerHTML =
        '<div class="drawer__empty">' +
          '<p class="lbl">Status: empty</p>' +
          '<p class="h-lg">Nothing on the bench yet.</p>' +
          '<a class="btn" href="product.html">Shop the towel <span class="arrow" aria-hidden="true">→</span></a>' +
        '</div>';
      if (foot) foot.hidden = true;
      return;
    }
    if (foot) foot.hidden = false;

    body.innerHTML = '<ul aria-label="Cart items">' + cart.map(function (l) {
      var p = PRODUCTS[l.color];
      return '<li class="line" data-line="' + l.color + '">' +
        '<img class="line__img" src="' + p.img + '" alt="' + p.alt + '" width="84" height="84" loading="lazy">' +
        '<div>' +
          '<div class="line__top"><div><p class="line__title">' + p.title + '</p><p class="line__var">' + p.variant + ' · ' + p.sku + '</p></div>' +
          '<p class="line__price">' + money(p.price * l.qty) + '</p></div>' +
          '<div class="line__ctrl">' +
            '<div class="qty qty--sm" role="group" aria-label="Quantity, ' + p.variant + '">' +
              '<button type="button" data-line-dec aria-label="Decrease quantity">−</button>' +
              '<output aria-live="polite">' + l.qty + '</output>' +
              '<button type="button" data-line-inc aria-label="Increase quantity"' + (l.qty >= 99 ? ' disabled' : '') + '>+</button>' +
            '</div>' +
            '<button type="button" class="line__rm" data-line-rm>Remove</button>' +
          '</div>' +
        '</div>' +
      '</li>';
    }).join('') + '</ul>';

    var st = $('[data-cart-subtotal]');
    if (st) st.textContent = money(subtotal());
  }

  if (body) {
    body.addEventListener('click', function (e) {
      var li = e.target.closest('[data-line]');
      if (!li) return;
      var color = li.getAttribute('data-line');
      var line = cart.filter(function (l) { return l.color === color; })[0];
      if (!line) return;
      var focusSel = null;
      if (e.target.closest('[data-line-inc]')) { setQty(color, line.qty + 1); focusSel = '[data-line-inc]'; }
      else if (e.target.closest('[data-line-dec]')) { setQty(color, line.qty - 1); focusSel = '[data-line-dec]'; }
      else if (e.target.closest('[data-line-rm]')) { removeItem(color); }
      else return;
      // keep keyboard focus sensible after re-render
      var again = body.querySelector('[data-line="' + color + '"]');
      var target = (again && focusSel && again.querySelector(focusSel)) || body.querySelector('[data-line] button') || $('[data-cart-close]', drawer);
      if (target) target.focus();
    });
  }

  function focusables(root) {
    return $$('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }

  function setInert(on) {
    ['header.hdr', 'main', 'footer', '.ann', '.satc', '.skip'].forEach(function (sel) {
      $$(sel).forEach(function (el) {
        if (on) el.setAttribute('inert', '');
        else if (!el.matches('.satc') || el.classList.contains('is-visible')) el.removeAttribute('inert');
      });
    });
  }

  function openCart(trigger) {
    if (!drawer) return;
    lastTrigger = trigger || document.activeElement;
    render();
    drawer.hidden = false; scrim.hidden = false;
    // force reflow so the transition runs
    void drawer.offsetWidth;
    drawer.classList.add('is-open'); scrim.classList.add('is-open');
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    setInert(true);
    document.documentElement.style.overflow = 'hidden';
    var first = $('[data-cart-close]', drawer);
    if (first) first.focus();
  }
  function closeCart() {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open'); scrim.classList.remove('is-open');
    $$('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    setInert(false);
    document.documentElement.style.overflow = '';
    var done = function () { drawer.hidden = true; scrim.hidden = true; };
    if (reduceMotion) done(); else window.setTimeout(done, 420);
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  }

  $$('[data-cart-open]').forEach(function (b) { b.addEventListener('click', function () { openCart(b); }); });
  $$('[data-cart-close]').forEach(function (b) { b.addEventListener('click', closeCart); });
  if (scrim) scrim.addEventListener('click', closeCart);

  document.addEventListener('keydown', function (e) {
    if (drawer && !drawer.hidden && drawer.classList.contains('is-open')) {
      if (e.key === 'Escape') { e.preventDefault(); closeCart(); return; }
      if (e.key === 'Tab') {
        var f = focusables(drawer);
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        else if (!drawer.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      }
    }
  });

  /* ------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------ */
  var menuBtn = $('[data-menu-toggle]');
  var mnav = $('#mnav');
  function setMenu(open) {
    if (!menuBtn || !mnav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mnav.hidden = !open;
    var use = menuBtn.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-close' : '#i-menu');
    var sr = menuBtn.querySelector('.sr-only');
    if (sr) sr.textContent = open ? 'Close menu' : 'Menu';
  }
  if (menuBtn && mnav) {
    menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1024) setMenu(false); });
  }

  /* ------------------------------------------------------------------
     Colour scopes: [data-color-scope] holds data-color; children with
     data-src-black / data-src-white etc. swap with the colour.
     ------------------------------------------------------------------ */
  function applyColor(scope, color, opts) {
    opts = opts || {};
    scope.setAttribute('data-color', color);
    $$('[data-src-' + color + ']', scope).forEach(function (img) {
      var src = img.getAttribute('data-src-' + color);
      if (img.getAttribute('src') !== src) img.setAttribute('src', src);
      var alt = img.getAttribute('data-alt-' + color);
      if (alt !== null) img.setAttribute('alt', alt);
    });
    $$('[data-text-' + color + ']', scope).forEach(function (el) { el.textContent = el.getAttribute('data-text-' + color); });
    $$('[data-ink-' + color + ']', scope).forEach(function (el) { el.setAttribute('data-ink', el.getAttribute('data-ink-' + color)); });
    $$('[data-href-' + color + ']', scope).forEach(function (el) { el.setAttribute('href', el.getAttribute('data-href-' + color)); });
    $$('[data-color-switch]', scope).forEach(function (group) {
      $$('[role="radio"]', group).forEach(function (r) {
        var on = r.getAttribute('data-color') === color;
        r.setAttribute('aria-checked', on ? 'true' : 'false');
        r.setAttribute('tabindex', on ? '0' : '-1');
      });
    });
    if (scope.hasAttribute('data-url-sync') && !opts.skipUrl) {
      try {
        var url = new URL(window.location.href);
        url.searchParams.set('color', color);
        window.history.replaceState(null, '', url.toString());
      } catch (e) { /* file:// in some browsers */ }
    }
    var gal = $('[data-gallery]', scope);
    if (gal && !opts.keepGallery) {
      var track = $('.gal__track', gal);
      if (track) track.scrollTo({ left: 0, behavior: 'auto' });
      updateGalleryCount(gal);
    }
  }

  $$('[data-color-scope]').forEach(function (scope) {
    // initial colour from URL (PDP)
    if (scope.hasAttribute('data-url-sync')) {
      var q = null;
      try { q = new URLSearchParams(window.location.search).get('color'); } catch (e) { q = null; }
      if (q === 'black' || q === 'white') applyColor(scope, q, { skipUrl: true });
    }
    $$('[data-color-switch]', scope).forEach(function (group) {
      var radios = $$('[role="radio"]', group);
      radios.forEach(function (r, i) {
        r.addEventListener('click', function () { applyColor(scope, r.getAttribute('data-color')); });
        r.addEventListener('keydown', function (e) {
          var dir = (e.key === 'ArrowRight' || e.key === 'ArrowDown') ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp') ? -1 : 0;
          if (!dir) return;
          e.preventDefault();
          var next = radios[(i + dir + radios.length) % radios.length];
          applyColor(scope, next.getAttribute('data-color'));
          next.focus();
        });
      });
    });
  });

  /* ------------------------------------------------------------------
     Quantity steppers + add to cart
     ------------------------------------------------------------------ */
  $$('[data-qty]').forEach(function (wrap) {
    var input = $('input', wrap);
    var dec = $('[data-qty-dec]', wrap), inc = $('[data-qty-inc]', wrap);
    function clamp() {
      var v = Math.max(1, Math.min(99, parseInt(input.value, 10) || 1));
      input.value = v;
      if (dec) dec.disabled = v <= 1;
      if (inc) inc.disabled = v >= 99;
      return v;
    }
    if (dec) dec.addEventListener('click', function () { input.value = (parseInt(input.value, 10) || 1) - 1; clamp(); });
    if (inc) inc.addEventListener('click', function () { input.value = (parseInt(input.value, 10) || 1) + 1; clamp(); });
    input.addEventListener('change', clamp);
    clamp();
  });

  $$('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var scope = btn.closest('[data-color-scope]') || document.body;
      var current = scope.getAttribute('data-color') || 'black';
      var mode = btn.getAttribute('data-add');
      var color = mode === 'current' ? current : mode === 'other' ? (current === 'black' ? 'white' : 'black') : mode;
      var qtyInput = mode === 'current' ? $('[data-qty] input', scope) : null;
      addItem(color, qtyInput ? qtyInput.value : 1);
      openCart(btn);
    });
  });

  /* ------------------------------------------------------------------
     Accordions
     ------------------------------------------------------------------ */
  $$('[data-accordion]').forEach(function (acc) {
    var btns = $$('.acc__btn', acc);
    btns.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        var open = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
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

  /* ------------------------------------------------------------------
     Newsletter (client-side only)
     ------------------------------------------------------------------ */
  $$('[data-newsletter]').forEach(function (form) {
    var input = $('input[type="email"]', form);
    var msg = $('.form-msg', form);
    var re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (input.value || '').trim();
      if (!v) { fail('Enter your email address.'); return; }
      if (!re.test(v)) { fail('Check the format — e.g. name@domain.com.'); return; }
      input.removeAttribute('aria-invalid');
      msg.setAttribute('data-state', 'ok');
      msg.textContent = 'Logged. You are on the list for release notes. (Concept — nothing was sent.)';
      form.reset();
    });
    input.addEventListener('input', function () {
      if (input.getAttribute('aria-invalid') === 'true' && re.test(input.value.trim())) {
        input.removeAttribute('aria-invalid'); msg.textContent = ''; msg.removeAttribute('data-state');
      }
    });
    function fail(t) {
      input.setAttribute('aria-invalid', 'true');
      msg.setAttribute('data-state', 'error');
      msg.textContent = t;
      input.focus();
    }
  });

  /* ------------------------------------------------------------------
     PDP gallery: counter + dots for the mobile scroll-snap track
     ------------------------------------------------------------------ */
  function updateGalleryCount(gal) {
    var track = $('.gal__track', gal);
    var slides = $$('.gal__slide', gal);
    if (!track || !slides.length) return;
    var w = slides[0].getBoundingClientRect().width || 1;
    var idx = Math.max(0, Math.min(slides.length - 1, Math.round(track.scrollLeft / w)));
    var c = $('[data-gal-current]', gal);
    if (c) c.textContent = String(idx + 1).padStart(2, '0');
    $$('.gal__dot', gal).forEach(function (d, i) { d.setAttribute('aria-current', i === idx ? 'true' : 'false'); });
  }
  $$('[data-gallery]').forEach(function (gal) {
    var track = $('.gal__track', gal);
    var slides = $$('.gal__slide', gal);
    var dots = $('.gal__dots', gal);
    var total = $('[data-gal-total]', gal);
    if (total) total.textContent = String(slides.length).padStart(2, '0');
    if (dots) {
      dots.innerHTML = slides.map(function (_, i) {
        return '<button type="button" class="gal__dot" aria-label="Show image ' + (i + 1) + ' of ' + slides.length + '" aria-current="' + (i === 0) + '"></button>';
      }).join('');
      $$('.gal__dot', dots).forEach(function (d, i) {
        d.addEventListener('click', function () {
          track.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
        });
      });
    }
    var raf = 0;
    track.addEventListener('scroll', function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () { updateGalleryCount(gal); });
    }, { passive: true });
    updateGalleryCount(gal);
  });

  /* ------------------------------------------------------------------
     Sticky add-to-cart (mobile PDP)
     ------------------------------------------------------------------ */
  var mainAtc = $('#main-atc');
  var satc = $('[data-sticky-atc]');
  if (mainAtc && satc && 'IntersectionObserver' in window) {
    satc.setAttribute('inert', '');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var show = !en.isIntersecting && en.boundingClientRect.top < 0;
        satc.classList.toggle('is-visible', show);
        satc.setAttribute('aria-hidden', show ? 'false' : 'true');
        if (show) satc.removeAttribute('inert'); else satc.setAttribute('inert', '');
      });
    }, { threshold: 0 });
    io.observe(mainAtc);
  }

  render();
})();
