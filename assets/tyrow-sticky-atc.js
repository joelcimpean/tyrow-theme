/*
 * TYROW sticky add-to-cart bar (sections/tyrow-sticky-atc.liquid), mobile only.
 * - Visible once the main add-to-cart button has left the viewport at the top
 *   (IntersectionObserver with the root extended far downwards).
 * - The button clicks the main submit button, so Dawn's product-form handles variant,
 *   quantity, errors and the cart drawer. If the variant is unavailable it scrolls to the picker.
 * - Price and button label follow Dawn's variantChange; thumbnail and colour name are switched
 *   by the colour scopes in assets/tyrow.js.
 * - Hidden (aria-hidden + inert) while off-screen, on wider screens and while the cart drawer is open.
 */
if (!customElements.get('tyrow-sticky-atc')) {
  customElements.define(
    'tyrow-sticky-atc',
    class TyrowStickyAtc extends HTMLElement {
      connectedCallback() {
        this.productInfo =
          document.querySelector(`product-info[id^="MainProduct-"][data-product-id="${this.dataset.productId}"]`) ||
          document.querySelector('product-info[id^="MainProduct-"]');
        if (!this.productInfo) return;

        this.sectionId = this.productInfo.dataset.section;
        this.button = this.querySelector('[data-tyrow-sticky-button]');
        this.priceEl = this.querySelector('[data-tyrow-sticky-price]');
        this.mql = window.matchMedia('(max-width: 749px)');
        this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        this.pastButton = false;
        this.drawerOpen = false;

        this.onClick = this.onClick.bind(this);
        this.update = this.update.bind(this);
        this.button?.addEventListener('click', this.onClick);
        this.mql.addEventListener?.('change', this.update);

        this.observeMainButton();
        this.observeCartDrawer();
        this.syncFromMain();

        if (typeof subscribe === 'function' && typeof PUB_SUB_EVENTS !== 'undefined') {
          this.unsubscribe = subscribe(PUB_SUB_EVENTS.variantChange, (event) => {
            const id = event?.data?.sectionId;
            if (id !== this.sectionId && id !== this.productInfo.dataset.originalSection) return;
            // Dawn updates the main price and button before publishing variantChange.
            this.syncFromMain();
          });
        }
      }

      disconnectedCallback() {
        this.unsubscribe?.();
        this.observer?.disconnect();
        this.drawerObserver?.disconnect();
        this.mql?.removeEventListener?.('change', this.update);
      }

      mainButton() {
        return document.getElementById(`ProductSubmitButton-${this.sectionId}`);
      }

      observeMainButton() {
        const target = this.mainButton();
        if (!target || !('IntersectionObserver' in window)) return;
        this.observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              // With the root extended downwards, "not intersecting" means: scrolled past at the top.
              this.pastButton = !entry.isIntersecting;
            });
            this.update();
          },
          { threshold: 0, rootMargin: '0px 0px 100000px 0px' }
        );
        this.observer.observe(target);
      }

      observeCartDrawer() {
        const drawer = document.querySelector('cart-drawer');
        if (!drawer) return;
        this.drawerObserver = new MutationObserver(() => {
          this.drawerOpen = drawer.classList.contains('active');
          this.update();
        });
        this.drawerObserver.observe(drawer, { attributes: true, attributeFilter: ['class'] });
      }

      update() {
        const show = this.pastButton && !this.drawerOpen && this.mql.matches;
        this.classList.toggle('is-visible', show);
        this.setAttribute('aria-hidden', String(!show));
        if (show) {
          this.removeAttribute('inert');
        } else {
          // Do not hide the element while it holds focus without moving focus somewhere useful.
          if (this.contains(document.activeElement)) this.mainButton()?.focus({ preventScroll: true });
          this.setAttribute('inert', '');
        }
      }

      syncFromMain() {
        const price = document.querySelector(`#price-${this.sectionId} .price`);
        if (price && this.priceEl) {
          const current = price.classList.contains('price--on-sale')
            ? price.querySelector('.price__sale .price-item--last')
            : price.querySelector('.price__regular .price-item--regular');
          const text = current?.textContent.trim();
          if (text) this.priceEl.textContent = text;
        }

        const main = this.mainButton();
        if (main && this.button && !this.button.hasAttribute('data-has-custom-label')) {
          const label = main.querySelector('span')?.textContent.trim();
          if (label) this.button.textContent = label;
        }
        this.button?.classList.toggle('is-unavailable', !main || main.hasAttribute('disabled'));
      }

      onClick() {
        const main = this.mainButton();
        if (main && !main.hasAttribute('disabled') && main.getAttribute('aria-disabled') !== 'true') {
          main.click();
          return;
        }
        // Unavailable: take the shopper back to the options.
        const picker = this.productInfo.querySelector('variant-selects') || this.productInfo;
        picker.scrollIntoView({
          behavior: this.reducedMotion.matches ? 'auto' : 'smooth',
          block: 'center',
        });
        const input = picker.querySelector('input:checked, select, input');
        input?.focus({ preventScroll: true });
      }
    }
  );
}
