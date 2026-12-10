/*
 * TYROW Studio White – small progressive enhancements on top of Dawn.
 *
 * 1. Variant media per colour
 *    Product media whose alt text contains a colour tag (e.g. "#black", "#white") belong to that
 *    colour; untagged media belong to every colour. Liquid renders the media of the other colours
 *    with the class "tyrow-media-hidden" (see snippets/product-media-gallery.liquid). This script
 *    re-applies the filter after Dawn's variantChange event and on initial load, keeps the gallery
 *    sliders in sync and moves the active slide to the first visible one.
 *
 * 2. Colour scopes
 *    Elements with [data-tyrow-color-scope][data-product-id] contain children with [data-tyrow-color].
 *    - children with data-tyrow-toggle="class" get "is-active" when they match the selected colour
 *    - scopes with data-tyrow-color-mode="other" hide the child of the selected colour
 *    - otherwise children of other colours are hidden
 *    [data-tyrow-color-name] elements receive the selected colour's name.
 */
(function () {
  'use strict';

  var COLOR_NAMES = ['color', 'colour', 'farbe'];
  var HIDDEN = 'tyrow-media-hidden';

  function handleize(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .normalize('NFKD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/['"]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function isColorOption(name) {
    return COLOR_NAMES.indexOf(String(name || '').trim().toLowerCase()) !== -1;
  }

  /* ---------- 1. Gallery filter ---------- */

  function filterGallery(root, activeColor) {
    if (!root || !activeColor) return;

    root
      .querySelectorAll('media-gallery [data-tyrow-color], .product-media-modal__content [data-tyrow-color]')
      .forEach(function (element) {
        var color = element.getAttribute('data-tyrow-color');
        element.classList.toggle(HIDDEN, Boolean(color) && color !== activeColor);
      });

    root.querySelectorAll('media-gallery').forEach(function (gallery) {
      gallery.setAttribute('data-tyrow-active-color', activeColor);

      var viewer = gallery.querySelector('[id^="GalleryViewer"]');
      if (viewer) {
        var active = viewer.querySelector('[data-media-id].is-active');
        if (!active || active.classList.contains(HIDDEN)) {
          var first = viewer.querySelector('[data-media-id]:not(.' + HIDDEN + ')');
          if (first && typeof gallery.setActiveMedia === 'function') {
            gallery.setActiveMedia(first.dataset.mediaId, false);
          }
        }
      }

      gallery.querySelectorAll('slider-component').forEach(function (slider) {
        if (typeof slider.resetPages === 'function' && slider.slider) slider.resetPages();
      });
    });
  }

  /* ---------- 2. Colour scopes ---------- */

  function applyScopes(productId, activeColor, colorName) {
    if (!productId || !activeColor) return;

    document
      .querySelectorAll('[data-tyrow-color-scope][data-product-id="' + productId + '"]')
      .forEach(function (scope) {
        var mode = scope.getAttribute('data-tyrow-color-mode');
        var items = scope.querySelectorAll('[data-tyrow-color]');
        var toggles = [];

        items.forEach(function (item) {
          var color = item.getAttribute('data-tyrow-color');
          if (item.getAttribute('data-tyrow-toggle') === 'class') {
            toggles.push(item);
          } else if (mode === 'other') {
            item.hidden = color === activeColor;
          } else {
            item.hidden = Boolean(color) && color !== activeColor;
          }
        });

        var match = toggles.some(function (item) {
          return item.getAttribute('data-tyrow-color') === activeColor;
        });
        if (match) {
          toggles.forEach(function (item) {
            item.classList.toggle('is-active', item.getAttribute('data-tyrow-color') === activeColor);
          });
        }

        if (colorName) {
          scope.querySelectorAll('[data-tyrow-color-name]').forEach(function (element) {
            element.textContent = colorName;
          });
        }
      });
  }

  /* ---------- Helpers ---------- */

  function colorFromVariant(variant, position) {
    if (!variant || !position) return null;
    var options = variant.options || [];
    var value = options[position - 1];
    return value == null ? null : value;
  }

  function findProductInfo(sectionId) {
    if (!sectionId) return null;
    return document.querySelector(
      'product-info[data-section="' + sectionId + '"], product-info[data-original-section="' + sectionId + '"]'
    );
  }

  function positionFor(root) {
    var holder = root && root.querySelector('[data-tyrow-color-position]');
    var position = holder ? parseInt(holder.getAttribute('data-tyrow-color-position'), 10) : 0;
    if (!position && root) {
      var productId = root.getAttribute('data-product-id');
      var scope =
        productId && document.querySelector('[data-tyrow-color-scope][data-product-id="' + productId + '"]');
      position = scope ? parseInt(scope.getAttribute('data-tyrow-color-position'), 10) : 0;
    }
    return position || 0;
  }

  /* ---------- Dawn variantChange (after the section HTML was fetched) ---------- */

  function onVariantChange(event) {
    var data = (event && event.data) || {};
    var root = findProductInfo(data.sectionId);
    var html = data.html;

    var productId =
      (root && root.getAttribute('data-product-id')) ||
      (html && html.querySelector('product-info') && html.querySelector('product-info').getAttribute('data-product-id'));

    var position = positionFor(root);
    var colorName = colorFromVariant(data.variant, position);

    // Prefer the handle Liquid computed for the new variant; fall back to handleizing the option value.
    var fromHtml = html && html.querySelector('[data-tyrow-active-color]');
    var activeColor = (fromHtml && fromHtml.getAttribute('data-tyrow-active-color')) || handleize(colorName);
    if (!activeColor) return;

    filterGallery(root, activeColor);
    applyScopes(productId, activeColor, colorName);
  }

  /* ---------- Instant swap on click (before the fetch returns) ---------- */

  function onOptionChange(event) {
    var target = event.target;
    if (!target || !target.closest || !target.closest('variant-selects')) return;

    var name = null;
    var value = null;
    if (target.matches('input[type="radio"]')) {
      if (!target.checked) return;
      name = target.getAttribute('data-option-name');
      value = target.value;
    } else if (target.matches('select')) {
      var option = target.options[target.selectedIndex];
      name = option && option.getAttribute('data-option-name');
      value = target.value;
    }
    if (!isColorOption(name)) return;

    var root = target.closest('product-info');
    var productId = root && root.getAttribute('data-product-id');
    var activeColor = handleize(value);

    applyScopes(productId, activeColor, value);
    if (root) filterGallery(root, activeColor);
  }

  /* ---------- Initial load ---------- */

  function init() {
    document.querySelectorAll('product-info').forEach(function (root) {
      var gallery = root.querySelector('media-gallery[data-tyrow-active-color]');
      var activeColor = gallery && gallery.getAttribute('data-tyrow-active-color');
      if (!activeColor) {
        var script = root.querySelector('variant-selects [data-selected-variant]');
        if (script) {
          try {
            activeColor = handleize(colorFromVariant(JSON.parse(script.textContent), positionFor(root)));
          } catch (error) {
            activeColor = null;
          }
        }
      }
      if (activeColor) filterGallery(root, activeColor);
    });

    document.addEventListener('change', onOptionChange);

    if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined' && PUB_SUB_EVENTS.variantChange) {
      subscribe(PUB_SUB_EVENTS.variantChange, onVariantChange);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/*
 * TYROW accordions: eased open/close for every .accordion <details>
 * (FAQ and product tabs). In the FAQ section only one row is open at a time.
 * Native <details> still works without JS; reduced motion skips the animation.
 */
(function () {
  var DURATION = 380;
  var EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function contentOf(details) {
    return details.querySelector(':scope > .accordion__content');
  }

  function isOpen(details) {
    if (details.dataset.tyrowOpen) return details.dataset.tyrowOpen === '1';
    return details.open;
  }

  function setOpen(details, open) {
    if (isOpen(details) === open) return;
    details.dataset.tyrowOpen = open ? '1' : '0';

    var summary = details.querySelector(':scope > summary');
    if (summary) summary.setAttribute('aria-expanded', open ? 'true' : 'false');

    var content = contentOf(details);
    if (!content || reducedMotion.matches || typeof content.animate !== 'function') {
      details.open = open;
      return;
    }

    var startHeight = details.open ? content.getBoundingClientRect().height : 0;
    var startOpacity = details.open ? parseFloat(getComputedStyle(content).opacity) || 0 : 0;
    if (details._tyrowAnimation) details._tyrowAnimation.cancel();

    details.open = true;
    var endHeight = open ? content.scrollHeight : 0;

    content.style.overflow = 'hidden';
    var animation = content.animate(
      [
        { height: startHeight + 'px', opacity: startOpacity },
        { height: endHeight + 'px', opacity: open ? 1 : 0 },
      ],
      { duration: DURATION, easing: EASING }
    );
    details._tyrowAnimation = animation;

    animation.onfinish = function () {
      details._tyrowAnimation = null;
      content.style.overflow = '';
      if (!open) details.open = false;
    };
    animation.oncancel = function () {
      content.style.overflow = '';
    };
  }

  document.addEventListener('click', function (event) {
    var summary = event.target.closest('.accordion details > summary');
    if (!summary) return;
    var details = summary.parentElement;
    if (!contentOf(details)) return;

    event.preventDefault();
    var open = !isOpen(details);

    if (open) {
      var group = details.closest('.collapsible-content');
      if (group) {
        group.querySelectorAll('.accordion details').forEach(function (other) {
          if (other !== details) setOpen(other, false);
        });
      }
    }
    setOpen(details, open);
  });
})();
