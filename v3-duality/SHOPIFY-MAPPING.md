# V3 "DUALITY" – Shopify mapping (Online Store 2.0, Dawn-based)

Concept: everything is built on Black / White. Homepage sections strictly alternate black and white backgrounds. The hero is a split screen with an inverted headline. On the PDP, choosing a colour switches the whole page theme along with the gallery.

## Typography

**Archivo** (Google Fonts, variable: `wdth 62–125`, `wght 100–900`) is used as one superfamily.
- Headlines: Archivo Expanded (`font-stretch: 125%`, weight 850–900, uppercase).
- Body / UI: normal width (`font-stretch: 100%`, 400/500; UI labels 116% / 600–700).

Rationale: the concept is duality, so the same typeface is pushed to its widest for statements and kept calm for reading. The system stays coherent while the colours flip.

Shopify: Archivo is in the Shopify font library, but the library does not expose the `wdth` axis. Load it the same way as in the concept, via `<link>` in `layout/theme.liquid` (preconnect + `family=Archivo:wdth,wght@62..125,100..900`), or self-host the variable woff2 in `assets/` with `@font-face { font-stretch: 62% 125%; }`. Expose a `type_display_stretch` range setting (100–125) if the merchant should be able to tune it.

## Design tokens → `config/settings_schema.json`

| Concept token | Theme setting | Notes |
|---|---|---|
| `--c-black` / `--c-white` | `colors_solid_black`, `colors_solid_white` (color) | Locked to #000 / #fff by default |
| `--c-grey-300` / `--c-grey-700` | `color_secondary_on_dark`, `color_secondary_on_light` | Secondary text only (AA: 8.6:1 and 6.4:1) |
| `--line`, `--line-strong`, `--bar` | derived in CSS from fg + alpha | Not editable (keeps lines grey-family) |
| Theme sets `[data-theme=black/white]` | Dawn **color schemes**: `scheme-black`, `scheme-white` | Every section gets a `color_scheme` setting. The homepage presets alternate the two |
| `--fs-*`, `--section-y`, `--gutter` | `type_scale` (range), `spacing_sections` (range), `page_width` | Fluid `clamp()` values live in `base.css` |
| `--ease`, `--dur-*`, `--dur-theme` | `animations_enabled` (checkbox), `theme_switch_style` (select: wipe / fade / none) | Reduced motion always wins |
| `--radius: 0`, `--bw: 1.5px` | `buttons_radius`, `buttons_border_thickness` (Dawn settings) | 0 / 1.5 by default |

Semantic tokens (`--bg`, `--fg`, `--muted`, `--line`) are output once per color scheme in `theme.liquid`, e.g. `.color-scheme-black, [data-theme="black"] { --bg: … }`. All component CSS reads only these semantic tokens, so any section or element can be flipped by an attribute alone.

## Homepage (`templates/index.json`)

| # | Concept section | Shopify implementation | Schema settings / blocks |
|---|---|---|---|
| 1 | Announcement bar | Dawn `announcement-bar` (section group `header-group`) | text, link; `color_scheme` (black) |
| 2 | Header + mobile menu | Dawn `header` (customised: wordmark logo, centred nav, icon set) | `logo` (image), `logo_width`, `menu` (link_list "main-menu": Shop/About/FAQ/Contact), `color_scheme`, `sticky_header_type`. Mobile drawer menu adds two "Shop Black / Shop White" links (blocks: `side_link` × 2 → variant URLs) |
| 3 | Split hero | **Custom section** `hero-split.liquid` | `image_left`, `image_right` (image_picker, with focal point), `heading` (inline_richtext, rendered twice: one layer clipped per half), `eyebrow`, `cta_label` / `cta_link` (split button), blocks `side_cta` × 2: label, link (e.g. `{{ product.url }}?variant=<black id>`), caption. Images: first two eager + `fetchpriority="high"` |
| 4 | "Choose your side" featured product | Dawn `featured-product` customised (snippet `side-picker.liquid` replaces the swatch picker) | `product` (product), `color_scheme`, `show_quantity`, `show_view_details`. Media switch is handled by Dawn's `variant-selects` + `media_gallery`. The ATC posts to `/cart/add.js` and opens the cart drawer |
| 5 | USPs + "The flip" | **Custom section** `feature-flip.liquid` + Dawn `multicolumn` | flip: `image`, `inset_image`, `heading`, `text` (richtext), blocks `step` (A/B/C), `note`. USP cards: `multicolumn` blocks with `image`, `icon` (select from the inline SVG set: grip, magnet, layers, box, flip, ruler), `title`, `text` |
| 6 | "How it sits on the bench" | Dawn `image-with-text` extended with `step` blocks | `image` (desktop 16:9), `image_mobile` (4:5, art direction via `<picture>`), `heading`, blocks `step` (number, title, text), button |
| 7 | Packaging / gift | Dawn `image-with-text` variant `gift-box.liquid` (two images, staggered) | `image_1`, `image_2`, `heading`, `text`, blocks `spec_row` (label, value). Values come from metafields (see below) |
| 8 | Duo banner | Dawn `image-banner` (text left, scheme white) | `image`, `heading`, `text`, `badge_text` ("Duo bundle – price TBD"), button → bundle product once it exists |
| 9 | Social grid | Dawn `collage` or a custom `social-grid.liquid`. Later an Instagram app block | blocks `tile` (image, link), `handle` text ("@tyrow.aesthetics – placeholder handle") |
| 10 | FAQ accordion | Dawn `collapsible-content` | `heading`, `color_scheme`, blocks `row` (heading, content richtext or page) |
| 11 | Newsletter | Dawn `newsletter` (`{% form 'customer' %}`), scheme black | `heading`, `subheading`. Shopify handles validation/success. The concept's client-side validation stays as progressive enhancement |
| 12 | Footer | Dawn `footer` (section group `footer-group`) | blocks `link_list` (Shop / Help / Legal), `brand` (T-mark + claim), `show_wordmark` checkbox. Legal pages map to Shopify policies (Impressum = custom page, Datenschutz = privacy policy, AGB = terms of service, Widerruf = refund policy) |

Alternation rule: in `index.json` each section's `color_scheme` alternates black / white. The section order is locked in the preset, and a short note in the section descriptions tells merchants to keep the alternation.

## Product page (`templates/product.json`)

| Concept element | Shopify implementation |
|---|---|
| Gallery (desktop grid, mobile scroll-snap + counter/dots) | Dawn `main-product` → `media_gallery` with layout `stacked` (desktop), mobile `slider` with counter. Media is **filtered per variant** (see below) |
| Title, price, tax line | Blocks `title`, `price` (Dawn renders "Tax included" via `cart.taxes_included`; the §19 UStG note is a `text` block / translation string) |
| Black / White switch | Block `variant_picker`, rendered by custom snippet `side-picker.liquid` (radio tiles: Black tile always black, White tile always white) |
| Quantity, Add to cart | Blocks `quantity_selector`, `buy_buttons` (Dawn `product-form` → AJAX `/cart/add.js`) |
| Shop Pay / PayPal | `buy_buttons` → "Show dynamic checkout buttons" (`{{ form | payment_button }}`). Monochrome styling is limited: Shopify renders brand buttons. The concept shows labelled placeholders |
| USP icon row | Custom block `icon_row` (up to 6 × icon select + label) |
| Accordions | Blocks `collapsible_tab` × 4. Content from metafields: Description = `product.description`, Material & dimensions = `custom.material` + `custom.dimensions`, Care = `custom.care` (placeholder until the sample), Shipping & returns = shop page / policy |
| What's in the box | Custom section `box-contents.liquid`: image = variant metafield `custom.box_image` (per colour), list = `custom.box_contents` (list.single_line_text_field) |
| Feature detail bento | Custom section `feature-bento.liquid`. Blocks = `custom.features` (list of metaobject `feature`: image, title, text, `colour_specific` boolean) |
| Reviews placeholder | **App block** slot (e.g. Judge.me / Shopify Product Reviews) inside an `apps` section. Placeholder card markup until reviews exist |
| Complete the set | Custom section `complete-set.liquid` with `color_scheme: inverse` (see theme switch). Card 1 = same product, other variant (AJAX add with that variant id). Card 2 = bundle product via `custom.bundle_product` (product reference). Shows "price TBD" while it is unset |
| Sticky mobile ATC | Custom snippet `sticky-atc.liquid` + IntersectionObserver on the main product form (in `product-sticky.js`) |
| Cart drawer | Dawn `cart-drawer` (Settings → Cart type: Drawer). Customised line-item markup. Theme follows the active page theme (see below) |

### Product setup
- **Option:** `Color` with values `Black`, `White` (2 variants). SKU per variant.
- **Variant media:** upload all images to the product, then assign each to its colour. Use Dawn's "variant images" filter (or alt-text tags such as `#black` / `#white`) so `media_gallery` shows only the selected colour's set:
  - Black: cutout, flat, flip_open, underside_dots, folded, box_open_black_34, lifestyle_bench_dark
  - White: cutout, flat, flip_open, underside_dots, folded, box_open_white_34, lifestyle_bench_light
- **Metafields (product):** `custom.dimensions` ("45 × 110 cm"), `custom.material` ("Microfiber suede – soft, matte, suede-look surface"), `custom.folded_size` ("27.5 × 22.5 cm"), `custom.box_size` ("approx. 30 × 25 × 6 cm (height preliminary)"), `custom.box_contents` (list), `custom.care` (rich text, placeholder), `custom.features` (list of metaobject `feature`), `custom.bundle_product` (product reference).
- **Metafields (variant):** `custom.theme` (single line: `black` | `white`, defaults to the option value), `custom.box_image`, `custom.seam_image` (file references for the colour-specific detail shots).

## Per-variant theme switch (key feature)

How it works in the concept: `<html data-theme="black|white">`, all colours from CSS custom properties, gallery sets swapped, URL `?color=` updated, View Transitions wipe, instant under `prefers-reduced-motion`.

How to build it in Shopify:

1. **First paint (Liquid, no flash).** In `layout/theme.liquid`, compute the theme from the selected variant:
   ```liquid
   {%- liquid
     assign page_theme = settings.default_scheme_theme
     if template.name == 'product'
       assign page_theme = product.selected_or_first_available_variant.metafields.custom.theme | default: product.selected_or_first_available_variant.option1 | downcase
     endif
   -%}
   <html lang="{{ request.locale.iso_code }}" data-theme="{{ page_theme }}">
   ```
   Shopify already resolves `?variant=<id>`. A tiny inline script maps the concept's `?color=white` to it (or just link with `?variant=`).
2. **Variant change (JS).** Dawn publishes `PUB_SUB_EVENTS.variantChange` (in older themes, listen for `change` on `variant-selects`). Subscribe in `assets/theme-switch.js`:
   ```js
   subscribe(PUB_SUB_EVENTS.variantChange, ({ data }) => {
     const theme = (data.variant.option1 || '').toLowerCase(); // or a data-theme attr rendered per option
     const apply = () => { document.documentElement.dataset.theme = theme; syncInverse(theme); };
     const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
     if (!reduce && document.startViewTransition && settings.theme_switch_style === 'wipe') {
       document.documentElement.dataset.wipe = theme;
       document.startViewTransition(apply);
     } else apply();
   });
   ```
   Dawn already swaps the media gallery, price, URL (`?variant=`) and the buy button via the Section Rendering API, so the theme script only flips the attribute.
3. **CSS custom properties.** Color-scheme tokens are emitted for both `[data-theme="black"]` and `[data-theme="white"]`. Sections on the PDP use `color_scheme: "page"` (they inherit from `<html>`), and the "Complete the set" band uses `color_scheme: "inverse"`. `syncInverse()` sets `data-theme` on `[data-inverse]` to the opposite value.
4. **Colour-specific images outside the gallery** (box contents, seam detail, cross-sell cutout): render both URLs as `data-src-black` / `data-src-white` from the variant metafields and swap them in the same handler. Alternatively, re-render those sections through the Section Rendering API (`sections=box-contents,complete-set`).
5. **Cart drawer** reads `document.documentElement.dataset.theme` when it opens. On the homepage it uses the featured-product selection.
6. **Accessibility:** announce "White selected. The page switched to white." in a polite live region. Keep focus on the radio. Both schemes are AA-checked, so the merchant cannot pick non-compliant greys (secondary-text greys are locked settings).

## Custom code vs. theme editor

| Theme editor (no code) | Custom code |
|---|---|
| All texts, images, links, block order, colour-scheme per section, FAQ rows, footer menus, announcement text, product data/metafields, variant media assignment | `hero-split.liquid` (double-layer clipped headline + split button) · `side-picker.liquid` · `theme-switch.js` + `[data-theme]` token CSS · `feature-flip`, `feature-bento`, `box-contents`, `complete-set` sections · sticky mobile ATC · customised cart-drawer line items · Archivo `wdth` loading · reduced-motion handling |

Placeholders to replace before launch: price (€39.90), tax / §19 UStG note, shipping and returns copy, care instructions (from the final sample), final dot layout, reviews, Instagram handle, Duo bundle price, legal pages.
