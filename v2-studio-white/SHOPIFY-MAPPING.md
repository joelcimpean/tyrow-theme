# V2 "Studio White" – Shopify mapping (Online Store 2.0, Dawn-based)

Concept: Apple product page meets Aesop. Off-white base, black type, one warm-neutral grey, large floating cut-outs, a dedicated **Unbox** chapter. Static files: `index.html`, `product.html`, `styles.css`, `script.js`.

Recommended base: **Dawn** (free, OS 2.0, has cart drawer, variant media filtering, dynamic checkout). Most sections below are Dawn sections restyled via `base.css` overrides; a few are small custom sections.

---

## 1. Typography

| Role | Font | Weights | Where |
|---|---|---|---|
| UI, body, headlines | **Instrument Sans** | 400–600 (headlines 400, labels/buttons 500) | everything |
| Accent | **Instrument Serif**, italic | 400 | one word per headline (`<em>`), gift note, gift-note textarea |

Rationale: Instrument Sans has the neutral precision of an Apple-style product page – tight and calm at both display and UI sizes. The Instrument Serif italic adds an Aesop-like editorial, crafted tone for the gift and unboxing story without needing any colour.

Shopify: Instrument Sans is available in the Shopify font library → `settings.type_body_font` / `type_header_font`. Instrument Serif may not be in the library: upload the woff2 to `assets/` and declare `@font-face` in `theme.liquid` (or load via Google Fonts as in the concept). Headline italics are authored in richtext/inline_richtext settings with `<em>`, styled by CSS.

---

## 2. Design tokens → theme settings

| Token (`styles.css :root`) | Value | settings_schema.json |
|---|---|---|
| `--c-bg` | #fafafa | Color scheme 1 → background |
| `--c-paper` | #ffffff | Color scheme 2 → background (cards, Unbox, Complete the set) |
| `--c-mist` | #f2f2f2 | Color scheme 3 → background (Details, FAQ, What's in the box, media tiles) |
| `--c-ink` | #111111 | all schemes → text, button background |
| `--c-grey` | #67635e (warm neutral) | custom `color` setting `secondary_text` |
| `--c-stone` / `--c-line` | #e6e4e1 / #dcd9d5 | custom settings `fill_subtle`, `border_subtle` |
| Inverted card (newsletter) | #111 bg / #fff text | Color scheme 4 |
| `--r-m` / `--r-l` | 16px / 20px | `media_radius`, `card_corner_radius` |
| `--r-pill` | 999px | `buttons_radius` = 40 (pill) |
| Type scale `--t-display … --t-micro` | fluid `clamp()` | `heading_scale` (range) + custom CSS |
| `--section-y` | clamp(5rem…10rem) | per-section `padding_top` / `padding_bottom` (range) |
| Motion `--dur-reveal`, `--ease-out` | 1200ms | Dawn `animations_reveal_on_scroll` (checkbox) – replace Dawn's keyframes with the slower fade/rise in CSS |

No accent colours. Gradients are only the neutral white→#f2f2f2 radial behind cut-outs (CSS, not a setting).

---

## 3. Product setup

- Product: **TYROW Gym Towel**, option `Color`: `Black`, `White` (2 variants). Price €39.90 = placeholder.
- Duo bundle: separate product (or Shopify Bundles app) – price TBD, set to "Coming soon"/unavailable until defined.
- **Variant media**: assign images per colour; Dawn's "Hide other variants' media" filters the gallery on variant change (this is what the concept's colour switch does). Alt text per image as in `product.html`.

| Order | Black | White |
|---|---|---|
| 1 | packshot_black_cutout_1x1 (transparent PNG/WebP) | packshot_white_cutout_1x1 |
| 2 | packshot_black_flat_4x5 | packshot_white_flat_4x5 |
| 3 | packshot_black_flip_open_4x5 | packshot_white_flip_open_4x5 |
| 4 | packshot_black_underside_dots_4x5 | packshot_white_underside_dots_4x5 |
| 5 | packshot_black_folded_4x5 | packshot_white_folded_4x5 |
| 6 | packaging_box_open_black_34_4x5 | packaging_box_open_white_34_4x5 |
| 7 | lifestyle_rack_magnet_4x5 | lifestyle_bench_light_4x5 |

- URL `?color=black|white` → in Shopify use the native `?variant=<id>` (Dawn updates it on change).

### Suggested metafields

| Namespace.key | Type | Used in |
|---|---|---|
| `custom.dimensions` | single_line_text ("45 × 110 cm") | Material & dimensions, stage tag |
| `custom.material` | multi_line_text ("Microfiber suede – soft, matte, suede-look surface") | Material & dimensions |
| `custom.folded_size` | single_line_text ("27.5 × 22.5 cm") | What's in the box, FAQ |
| `custom.box_contents` | list of metaobject `box_item` (qty, title, note) | What's in the box |
| `custom.features` | list of metaobject `feature` (title, text, image, icon) | Up close, USP rows |
| `custom.care` | rich_text (placeholder until sample) | Care accordion |
| `custom.dot_layout_note` | single_line_text ("final dot layout confirmed with the production sample") | fine print |
| Variant `custom.branding` | single_line_text ("Black with white branding") | colour hint |
| Variant `custom.box_image` | file_reference (box_open_<colour>_top_1x1) | What's in the box image swap |
| Variant `custom.seam_image` | file_reference (detail_seam_<colour>) | Up close |

Metaobject `feature`: `title` (text), `text` (multi-line), `image` (file), `icon` (choice: flip, grip, magnet, material, box).

---

## 4. Homepage (`templates/index.json`)

| # | Concept section | Shopify section / blocks | Key schema settings | Custom code? |
|---|---|---|---|---|
| 1 | Announcement bar | `announcement-bar` (header group) | text, link, color scheme (4 = black) | Dawn |
| 2 | Header + mobile menu | `header` (header group) | logo (SVG wordmark), menu (Shop/About/FAQ/Contact), sticky = always, color scheme 1 | Dawn; CSS: blurred translucent bar, centred nav, pill hover |
| 3 | Hero "Built for the *bench*." | `image-banner` | image (desktop 21:9 banner), **mobile image** (4:5 – add setting), heading (inline_richtext with `<em>`), text, button label/link, content position "middle right", text width | Dawn + small edit: separate mobile image (`<picture>`) and stacked layout < 1200px |
| – | Statement ("Microfiber suede…") | `rich-text` | richtext (`<span class="tone">` via second paragraph style), alignment centre, size XL | Dawn + CSS |
| 4 | Featured product + colour switch | `featured-product` | product, show variant picker as swatches, media = first variant image, secondary button "View details" | Dawn; CSS: floating cut-out stage, crossfade between variant media |
| 5a | The flip (core USP, 3 steps) | **custom** `steps.liquid` (or `multicolumn` restyled) | heading, lead; blocks `step` (image, number, title, text); stagger toggle; fine-print text | Custom (small) |
| 5b | Details: Grip / Magnets / Material / Box | `multicolumn` | heading; blocks `column` (image, icon choice, title, text); columns desktop 4, mobile = swipe | Dawn (has mobile swipe); icons via `snippets/icon-*.liquid` |
| 6 | On the bench (image with text) | `image-with-text` | image, heading, text, button; blocks `feature_row` (icon, title, text) | Dawn + block type for icon rows |
| 7 | **Unbox** chapter + gift note | **custom** `unbox.liquid` | heading, lead; blocks `step` (image, label, text) ×3; blocks `spec` (label, value); gift card (label, sample note, caption); button | Custom |
| 8 | Social / Instagram grid | `collage` or custom `social-grid.liquid` | heading, handle text, 6 image blocks + link; later swap for an Instagram feed app block | Custom (tiny) or app block |
| 9 | FAQ | `collapsible-content` | heading, caption, blocks `collapsible_row` (heading, richtext / page) | Dawn; layout two-column via CSS |
| 10 | Newsletter | `newsletter` | heading, text, color scheme 4 (inverted card); Shopify customer form handles validation/success | Dawn |
| 11 | Footer | `footer` (footer group) | menus (Shop, Help, Legal: Impressum, Datenschutz, AGB, Widerruf → policy pages), brand text, support email; big wordmark image block | Dawn + image block |

---

## 5. Product page (`templates/product.json`)

| Concept element | Shopify | Notes |
|---|---|---|
| Breadcrumb | custom snippet in `main-product` | optional |
| Gallery: thumbnails left (desktop), swipe + dots/counter (mobile) | `main-product` → media: "Thumbnail carousel" / "Thumbnails" layout, mobile "Show thumbnails = hide", **Hide other variants' media = on** | CSS: light grey tiles, 20px radius, counter pill; cut-out tile style for media with transparent PNG |
| Title, price, price placeholder note, tax line | blocks `title`, `price` (+ `text` block for "Incl. VAT / §19 UStG – placeholder") | Tax line from `settings.tax_note` |
| Short description | `text` block (product.metafields or excerpt) | |
| Colour switch | `variant_picker` block, style "swatch"/pills | Dawn 13+ supports swatches; label shows selected value |
| Quantity + Add to cart | `quantity_selector` + `buy_buttons` | pill buttons |
| Shop Pay / PayPal | `buy_buttons` → **Show dynamic checkout buttons = on** | Concept shows monochrome placeholders; real buttons are rendered by Shopify (brand styling is Shopify-controlled) |
| USP icon row | custom block `icon_row` (4 × icon choice + label) | `snippets/icon-*.liquid` (line icons from the concept) |
| Accordions: Description, Material & dimensions, Care, Shipping & returns | `collapsible_tab` blocks (content from metafields / shipping policy page) | Description open by default |
| Sticky add-to-cart (mobile) | **custom** snippet `sticky-atc.liquid` + IntersectionObserver JS | Hidden ≥1000px; uses same variant + quantity |
| Up close (feature grid) | `multicolumn` or custom `feature-grid.liquid` fed by `custom.features` | Magnet image captioned "illustration" |
| What's in the box | `image-with-text` with dynamic source variant `custom.box_image` + richtext / metaobject list `custom.box_contents` | Image swaps on variant change (needs small JS re-render via section rendering API, as Dawn does for price) |
| Reviews | **App block** from the reviews app (e.g. Judge.me / Shopify Product Reviews) inside an `apps` section | Concept shows placeholder cards only – no ratings until real reviews exist |
| Complete the set | `related-products` with **Search & Discovery** complementary products (other colour + Duo bundle) | "Price TBD" = product with no price / unavailable |

---

## 6. Cart drawer

- Dawn `cart-drawer` (Theme settings → Cart → type "Drawer"). Restyle: off-white panel, line items with cut-out thumbnail on grey tile, pill qty stepper, "Remove" text link.
- **Gift note**: Dawn `cart_note` setting → enable "Cart note"; label "Gift note (optional)", serif italic textarea. How notes are printed/packed = open point (placeholder).
- Checkout button → real Shopify checkout; concept keeps it disabled.
- Concept persists in `localStorage` key `tyrow_cart_v2-studio-white`; in Shopify the cart lives server-side (`/cart.js`).
- Focus trap / Esc / `aria-expanded` are already in Dawn's drawer.

---

## 7. Custom code vs. theme editor

| Theme editor only | Small custom code |
|---|---|
| Announcement, header menus, colour schemes, fonts (Sans), FAQ rows, newsletter, footer menus, product media assignment, metafield content, dynamic checkout toggle, cart drawer + cart note | `base.css` overrides (tokens, pills, radii, cut-out stage, reveal timing); Instrument Serif `@font-face`; hero mobile image + stacked tablet layout; sections `steps`, `unbox`, `social-grid`, `feature-grid`; `icon_row` block + icon snippets; sticky ATC; variant-dependent "What's in the box" image |

Reduced motion: keep `@media (prefers-reduced-motion: reduce)` from `styles.css` (disables reveal, transitions, hover zooms).

## 8. Open placeholders (to replace before launch)

Price (€39.90), tax/§19 UStG line, Duo price, shipping times/costs, return policy, care instructions (after final sample), insert/care card contents, gift-note handling, newsletter incentive & consent text, Instagram handle, legal pages, final dot layout, box height (preliminary). Brand SVGs are traced – replace with original vector files.
