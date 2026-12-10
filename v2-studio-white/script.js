/* TYROW Aesthetics – V2 "Studio White" – shared script (home + PDP)
   Vanilla JS, no dependencies. Works from file:// and a static server. */
(function () {
  'use strict';

  var CART_KEY = 'tyrow_cart_v2-studio-white';
  var ASSETS = '../tyrow-assets/';
  var MAX_QTY = 10;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var PRODUCTS = {
    'towel-black': {
      id: 'towel-black', color: 'black', title: 'TYROW Gym Towel', option: 'Black', price: 39.9,
      img: ASSETS + 'packshots/packshot_black_cutout_1x1.webp'
    },
    'towel-white': {
      id: 'towel-white', color: 'white', title: 'TYROW Gym Towel', option: 'White', price: 39.9,
      img: ASSETS + 'packshots/packshot_white_cutout_1x1.webp'
    }
  };
  var COLOR_COPY = {
    black: { name: 'Black', hint: 'Black with white branding', desc: 'Black version with white branding.' },
    white: { name: 'White', hint: 'White with black branding', desc: 'White version with black branding.' }
  };

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function money(n) { return '€' + n.toFixed(2); }
  function scrollBehavior() { return reduceMotion.matches ? 'auto' : 'smooth'; }
  function normColor(c) { return c === 'white' ? 'white' : 'black'; }

  /* ---------------- Live announcements + toast ---------------- */
  var srStatus = $('[data-sr-status]');
  function announce(msg) {
    if (!srStatus) return;
    srStatus.textContent = '';
    window.setTimeout(function () { srStatus.textContent = msg; }, 50);
  }
  var toastEl = $('[data-toast]');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
      window.setTimeout(function () { toastEl.textContent = ''; }, 400);
    }, 2600);
  }
  $$('[data-placeholder]').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); toast(el.getAttribute('data-placeholder')); });
  });

  /* ---------------- Header: scrolled state ---------------- */
  var header = $('[data-header]');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Mobile menu ---------------- */
  var menuToggle = $('[data-menu-toggle]');
  var menu = $('#mobile-menu');
  function setMenu(open) {
    if (!menuToggle || !menu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
    if (open) {
      var rect = header.getBoundingClientRect();
      menu.style.setProperty('--menu-top', Math.max(rect.bottom, 0) + 'px');
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add('is-open'); });
      document.body.classList.add('is-locked');
    } else {
      menu.classList.remove('is-open');
      menu.hidden = true;
      document.body.classList.remove('is-locked');
    }
  }
  if (menuToggle && menu) {
    menuToggle.addEventListener('click', function () {
      setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false); menuToggle.focus();
      }
    });
    window.matchMedia('(min-width: 900px)').addEventListener('change', function (mq) { if (mq.matches) setMenu(false); });
  }

  /* ---------------- Accordions ---------------- */
  $$('[data-accordion] .acc-trigger').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    if (btn.getAttribute('aria-expanded') === 'true') panel.classList.add('is-open');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
    });
  });

  /* ---------------- Reveal on scroll ---------------- */
  var revealEls = $$('[data-reveal]');
  if (reduceMotion.matches || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- Cart state ---------------- */
  function loadCart() {
    try {
      var c = JSON.parse(localStorage.getItem(CART_KEY));
      if (c && Array.isArray(c.items)) {
        c.items = c.items.filter(function (i) { return PRODUCTS[i.id] && i.qty > 0; });
        c.note = typeof c.note === 'string' ? c.note : '';
        return c;
      }
    } catch (e) { /* ignore */ }
    return { items: [], note: '' };
  }
  var cart = loadCart();
  function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* ignore */ } }
  function cartCount() { return cart.items.reduce(function (n, i) { return n + i.qty; }, 0); }
  function cartSubtotal() { return cart.items.reduce(function (s, i) { return s + PRODUCTS[i.id].price * i.qty; }, 0); }

  function addToCart(id, qty) {
    var line = cart.items.filter(function (i) { return i.id === id; })[0];
    if (line) line.qty = Math.min(MAX_QTY, line.qty + qty);
    else cart.items.push({ id: id, qty: Math.min(MAX_QTY, qty) });
    saveCart(); renderCart(true);
  }
  function setQty(id, qty) {
    cart.items = cart.items
      .map(function (i) { return i.id === id ? { id: i.id, qty: Math.max(0, Math.min(MAX_QTY, qty)) } : i; })
      .filter(function (i) { return i.qty > 0; });
    saveCart(); renderCart(false);
  }

  /* ---------------- Cart rendering ---------------- */
  var drawer = $('#cart-drawer');
  var linesEl = $('[data-cart-lines]');
  var emptyEl = $('[data-cart-empty]');
  var footEl = $('[data-cart-foot]');
  var noteEl = $('[data-cart-note]');

  function lineMarkup(item) {
    var p = PRODUCTS[item.id];
    var label = p.title + ' – ' + p.option;
    return '' +
      '<li class="cart-line" data-line="' + p.id + '">' +
        '<div class="cart-line__img"><img src="' + p.img + '" width="1600" height="1600" alt="' + label + ' towel"></div>' +
        '<div class="cart-line__info">' +
          '<div class="cart-line__top">' +
            '<div><p class="cart-line__title">' + p.title + '</p><p class="cart-line__meta">' + p.option + ' · 45 × 110 cm</p></div>' +
            '<p class="cart-line__price">' + money(p.price * item.qty) + '</p>' +
          '</div>' +
          '<div class="cart-line__actions">' +
            '<div class="qty qty--sm" role="group" aria-label="Quantity, ' + label + '">' +
              '<button class="qty__btn" type="button" data-action="dec" data-id="' + p.id + '" aria-label="Decrease quantity, ' + label + '">' +
                '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg></button>' +
              '<span class="qty__value" aria-live="polite">' + item.qty + '</span>' +
              '<button class="qty__btn" type="button" data-action="inc" data-id="' + p.id + '" aria-label="Increase quantity, ' + label + '"' + (item.qty >= MAX_QTY ? ' disabled' : '') + '>' +
                '<svg class="icon icon--sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>' +
            '</div>' +
            '<button class="cart-line__remove" type="button" data-action="remove" data-id="' + p.id + '">Remove<span class="visually-hidden"> ' + label + '</span></button>' +
          '</div>' +
        '</div>' +
      '</li>';
  }

  function renderCart(bump) {
    var count = cartCount();
    $$('[data-cart-count]').forEach(function (el) {
      el.textContent = count;
      el.classList.toggle('is-empty', count === 0);
      if (bump && !reduceMotion.matches) {
        el.classList.add('bump');
        window.setTimeout(function () { el.classList.remove('bump'); }, 220);
      }
    });
    $$('[data-cart-label]').forEach(function (el) { el.textContent = 'Cart, ' + count + (count === 1 ? ' item' : ' items'); });
    $$('[data-cart-count-text]').forEach(function (el) { el.textContent = count ? '(' + count + ')' : ''; });
    if (!linesEl) return;
    linesEl.innerHTML = cart.items.map(lineMarkup).join('');
    var empty = cart.items.length === 0;
    emptyEl.hidden = !empty;
    linesEl.hidden = empty;
    footEl.hidden = empty;
    $('[data-cart-subtotal]').textContent = money(cartSubtotal());
    if (noteEl && document.activeElement !== noteEl) noteEl.value = cart.note || '';
  }

  if (linesEl) {
    linesEl.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-action]');
      if (!btn) return;
      var id = btn.getAttribute('data-id');
      var action = btn.getAttribute('data-action');
      var line = cart.items.filter(function (i) { return i.id === id; })[0];
      if (!line) return;
      var label = PRODUCTS[id].title + ' – ' + PRODUCTS[id].option;
      if (action === 'inc') setQty(id, line.qty + 1);
      if (action === 'dec') setQty(id, line.qty - 1);
      if (action === 'remove') { setQty(id, 0); announce(label + ' removed from your bag.'); }
      // Restore focus after re-render
      var same = $('[data-action="' + action + '"][data-id="' + id + '"]', linesEl);
      if (same && !same.disabled) same.focus();
      else if ($('[data-line="' + id + '"] .cart-line__remove', linesEl)) $('[data-line="' + id + '"] .cart-line__remove', linesEl).focus();
      else if ($('.cart-line__remove', linesEl)) $('.cart-line__remove', linesEl).focus();
      else if ($('.cart-empty a', drawer)) $('.cart-empty a', drawer).focus();
    });
  }
  if (noteEl) {
    noteEl.addEventListener('input', function () { cart.note = noteEl.value; saveCart(); });
  }

  /* ---------------- Drawer open/close + focus trap ---------------- */
  var lastFocus = null;
  var openers = $$('[data-cart-open]');
  function focusables() {
    return $$('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])', drawer)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }
  function setInert(on) {
    $$('body > *').forEach(function (el) {
      if (el === drawer || el.tagName === 'SCRIPT' || el.hasAttribute('data-toast') || el.hasAttribute('data-sr-status')) return;
      if (el.hasAttribute('data-sticky-atc')) {
        if (on) el.setAttribute('inert', '');
        else if (!el.classList.contains('is-visible')) el.setAttribute('inert', '');
        else el.removeAttribute('inert');
        return;
      }
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
  }
  function openCart() {
    if (!drawer || !drawer.hidden) return;
    lastFocus = document.activeElement;
    if (menuToggle && menuToggle.getAttribute('aria-expanded') === 'true') setMenu(false);
    drawer.hidden = false;
    setInert(true);
    document.body.classList.add('is-locked');
    openers.forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { drawer.classList.add('is-open'); });
    });
    var close = $('[data-cart-close].icon-btn', drawer);
    (close || $('.drawer__panel', drawer)).focus();
  }
  function closeCart() {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    openers.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    setInert(false);
    document.body.classList.remove('is-locked');
    var finish = function () { drawer.hidden = true; };
    if (reduceMotion.matches) finish(); else window.setTimeout(finish, 450);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }
  openers.forEach(function (b) { b.addEventListener('click', openCart); });
  $$('[data-cart-close]').forEach(function (b) { b.addEventListener('click', closeCart); });
  if (drawer) {
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeCart(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------------- Colour state (home featured + PDP) ---------------- */
  function selectedColor(group) {
    var checked = $('[data-color-group="' + group + '"] input:checked');
    return checked ? normColor(checked.value) : 'black';
  }

  // Add to cart buttons
  $$('[data-add-to-cart]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var color = btn.hasAttribute('data-color') ? btn.getAttribute('data-color') : selectedColor(btn.getAttribute('data-color-from'));
      var qty = 1;
      var qtySel = btn.getAttribute('data-qty-from');
      if (qtySel && $(qtySel)) qty = Math.max(1, Math.min(MAX_QTY, parseInt($(qtySel).value, 10) || 1));
      var id = 'towel-' + normColor(color);
      addToCart(id, qty);
      announce(qty + ' × ' + PRODUCTS[id].title + ' – ' + PRODUCTS[id].option + ' added to your bag.');
      openCart();
    });
  });

  // Home: featured product colour switch
  var featuredGroup = $('[data-color-group="featured"]');
  if (featuredGroup) {
    var applyFeatured = function (color) {
      $$('[data-color-img]').forEach(function (img) { img.classList.toggle('is-active', img.getAttribute('data-color-img') === color); });
      $('[data-color-name]', featuredGroup).textContent = COLOR_COPY[color].name;
      $('[data-color-hint]', featuredGroup).textContent = COLOR_COPY[color].hint;
      var link = $('[data-pdp-link]');
      if (link) link.setAttribute('href', 'product.html?color=' + color);
    };
    featuredGroup.addEventListener('change', function () { applyFeatured(selectedColor('featured')); });
    applyFeatured(selectedColor('featured'));
  }

  /* ---------------- PDP ---------------- */
  var gallery = $('[data-gallery]');
  if (gallery) {
    var track = $('[data-gallery-track]', gallery);
    var curEl = $('[data-gallery-current]', gallery);
    var totalEl = $('[data-gallery-total]', gallery);
    var dotsEl = $('[data-gallery-dots]', gallery);
    var prevBtn = $('[data-gallery-prev]', gallery);
    var nextBtn = $('[data-gallery-next]', gallery);
    var activeColor = 'black';
    var index = 0;

    var visibleSlides = function () { return $$('.slide', track).filter(function (s) { return !s.hidden; }); };
    var visibleThumbs = function () { return $$('.thumb', gallery).filter(function (t) { return !t.hidden; }); };

    var updateUI = function () {
      var slides = visibleSlides();
      curEl.textContent = index + 1;
      totalEl.textContent = slides.length;
      $$('span', dotsEl).forEach(function (d, i) { d.classList.toggle('is-active', i === index); });
      visibleThumbs().forEach(function (t, i) {
        if (i === index) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
      });
      if (prevBtn) prevBtn.disabled = index === 0;
      if (nextBtn) nextBtn.disabled = index === slides.length - 1;
    };
    var goTo = function (i, behavior) {
      var slides = visibleSlides();
      index = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: index * track.clientWidth, behavior: behavior || scrollBehavior() });
      updateUI();
    };
    var buildDots = function () {
      dotsEl.innerHTML = visibleSlides().map(function () { return '<span></span>'; }).join('');
    };

    var scrollTimer;
    track.addEventListener('scroll', function () {
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(function () {
        var i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== index) { index = i; updateUI(); }
      }, 60);
    }, { passive: true });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(index - 1); }
    });
    $$('.thumb', gallery).forEach(function (t) {
      t.addEventListener('click', function () { goTo(parseInt(t.getAttribute('data-index'), 10)); });
    });
    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });
    window.addEventListener('resize', function () { track.scrollLeft = index * track.clientWidth; });

    var setColor = function (color, opts) {
      color = normColor(color);
      opts = opts || {};
      activeColor = color;
      gallery.setAttribute('data-active', color);
      $$('.slide, .thumb', gallery).forEach(function (el) { el.hidden = el.getAttribute('data-color') !== color; });
      // first visible slide image should load immediately
      var firstImg = $('.slide:not([hidden]) img', track);
      if (firstImg) firstImg.loading = 'eager';
      buildDots();
      index = 0;
      track.scrollLeft = 0;
      updateUI();

      var copy = COLOR_COPY[color];
      var other = color === 'black' ? 'white' : 'black';
      var radio = $('[data-color-group="pdp"] input[value="' + color + '"]');
      if (radio) radio.checked = true;
      $$('[data-color-name]').forEach(function (el) { el.textContent = copy.name; });
      $$('[data-color-hint]').forEach(function (el) { el.textContent = copy.hint; });
      $$('[data-color-label]').forEach(function (el) { el.textContent = copy.name; });
      $$('[data-color-desc]').forEach(function (el) { el.textContent = copy.desc; });

      var boxImg = $('[data-box-img]');
      if (boxImg) boxImg.src = ASSETS + 'packaging/packaging_box_open_' + color + '_top_1x1.webp';
      var seamImg = $('[data-seam-img]');
      if (seamImg) seamImg.src = ASSETS + 'details/detail_seam_' + color + '_1x1.webp';
      var stickyImg = $('[data-sticky-img]');
      if (stickyImg) stickyImg.src = PRODUCTS['towel-' + color].img;

      // Cross-sell shows the other colour
      var xs = $('[data-xsell]');
      if (xs) {
        var otherCopy = COLOR_COPY[other];
        $('[data-xsell-img]', xs).src = PRODUCTS['towel-' + other].img;
        $('[data-xsell-img]', xs).alt = otherCopy.name + ' TYROW towel, front view';
        $('[data-xsell-link]', xs).href = 'product.html?color=' + other;
        $('[data-xsell-name]', xs).textContent = otherCopy.name;
        $('[data-xsell-name-btn]', xs).textContent = otherCopy.name;
        $('[data-xsell-desc]', xs).textContent = otherCopy.hint;
        $('[data-xsell-btn]', xs).setAttribute('data-color', other);
      }

      if (opts.updateUrl) {
        try {
          var url = new URL(window.location.href);
          url.searchParams.set('color', color);
          window.history.replaceState(null, '', url.toString());
        } catch (e) { /* file:// edge cases */ }
      }
    };

    // Cross-sell link: switch colour in place instead of reloading
    var xsLink = $('[data-xsell-link]');
    if (xsLink) {
      xsLink.addEventListener('click', function (e) {
        e.preventDefault();
        var target = activeColor === 'black' ? 'white' : 'black';
        setColor(target, { updateUrl: true });
        window.scrollTo({ top: 0, behavior: scrollBehavior() });
        announce('Showing ' + COLOR_COPY[target].name);
      });
    }

    var pdpGroup = $('[data-color-group="pdp"]');
    if (pdpGroup) {
      pdpGroup.addEventListener('change', function () {
        setColor(selectedColor('pdp'), { updateUrl: true });
        announce('Gallery now shows ' + COLOR_COPY[activeColor].name);
      });
    }

    var params;
    try { params = new URLSearchParams(window.location.search); } catch (e) { params = null; }
    setColor(params && params.get('color') ? params.get('color') : 'black', { updateUrl: false });
  }

  // Quantity stepper (PDP)
  $$('[data-qty]').forEach(function (wrap) {
    var input = $('input', wrap);
    var dec = $('[data-qty-dec]', wrap);
    var inc = $('[data-qty-inc]', wrap);
    var sync = function () {
      var v = Math.max(1, Math.min(MAX_QTY, parseInt(input.value, 10) || 1));
      input.value = v;
      dec.disabled = v <= 1;
      inc.disabled = v >= MAX_QTY;
    };
    dec.addEventListener('click', function () { input.value = (parseInt(input.value, 10) || 1) - 1; sync(); });
    inc.addEventListener('click', function () { input.value = (parseInt(input.value, 10) || 1) + 1; sync(); });
    input.addEventListener('change', sync);
    sync();
  });

  // Sticky add-to-cart (appears when the main ATC leaves the viewport upwards)
  var sticky = $('[data-sticky-atc]');
  var mainAtc = $('#pdp-atc');
  if (sticky && mainAtc && 'IntersectionObserver' in window) {
    var stickyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        // root extended far downwards: "not intersecting" only once the ATC has left the viewport at the top
        var show = !entry.isIntersecting;
        sticky.classList.toggle('is-visible', show);
        sticky.setAttribute('aria-hidden', String(!show));
        if (show && (!drawer || drawer.hidden)) sticky.removeAttribute('inert');
        else sticky.setAttribute('inert', '');
      });
    }, { threshold: 0, rootMargin: '0px 0px 100000px 0px' });
    stickyIO.observe(mainAtc);
  }

  /* ---------------- Newsletter ---------------- */
  $$('[data-newsletter]').forEach(function (form) {
    var input = $('input[type="email"]', form);
    var msg = $('.nl-form__msg', form);
    var valid = function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = input.value.trim();
      if (!v) {
        form.setAttribute('data-state', 'error');
        input.setAttribute('aria-invalid', 'true');
        msg.textContent = 'Please enter your email address.';
        input.focus();
        return;
      }
      if (!valid(v)) {
        form.setAttribute('data-state', 'error');
        input.setAttribute('aria-invalid', 'true');
        msg.textContent = 'That email doesn’t look right – please check it.';
        input.focus();
        return;
      }
      form.setAttribute('data-state', 'success');
      input.removeAttribute('aria-invalid');
      $('.nl-form__field', form).hidden = true;
      msg.innerHTML = '<span class="nl-success">You’re on the <em>list.</em></span><br><span class="muted">Demo only – nothing was sent.</span>';
    });
    input.addEventListener('input', function () {
      if (form.getAttribute('data-state') === 'error') {
        form.removeAttribute('data-state');
        input.removeAttribute('aria-invalid');
        msg.textContent = '';
      }
    });
  });

  renderCart(false);
})();
