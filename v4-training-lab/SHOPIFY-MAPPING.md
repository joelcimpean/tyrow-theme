# V4 "Training Lab" → Shopify Online Store 2.0 mapping

Concept: engineering datasheet look — dark grey base with a visible 24 px grid, hairlines, square corners, numbered sections (SEC 01 …), monospace spec tables, technical drawings (inline SVG) and labelled callouts over product photos. Base theme assumption: **Dawn** (or any OS 2.0 theme with section groups and app blocks).

## Typography

- **Space Grotesk** (500–700) — headlines, navigation, buttons. Slightly technical, engineered grotesque with squared terminals; it reads modern and athletic without shouting.
- **JetBrains Mono** (400–700) — specs, labels, section numbering, prices, figure captions. Gives the datasheet / lab feel and has clear tabular figures, so measurements such as 45 × 110 cm line up cleanly.
- Shopify: neither font is in the Shopify font library. Self-host both as `.woff2` in `assets/` and declare them via `@font-face` in `theme.liquid` (or keep the Google Fonts `<link>`). Expose `type_header_font` / `type_body_font` only as fallbacks; keep the families fixed in CSS.

## Design tokens → theme settings (`config/settings_schema.json`)

| CSS token | Value | Theme setting (suggested id) | Notes |
|---|---|---|---|
| `--c-bg` | `#1a1a1a` | `colors_background` (color scheme 1 background) | Page base |
| `--c-bg-raise` / `--c-bg-sunk` | `#202020` / `#141414` | `colors_surface`, `colors_footer` | Cards, footer, announcement |
| `--c-text` / `--c-text-2` / `--c-text-3` | `#f2f2f2` / `#b8b8b8` / `#8f8f8f` | `colors_text`, `colors_text_secondary`, `colors_text_muted` | All ≥ 4.5:1 on `#1a1a1a` |
| `--c-line` / `--c-line-soft` / `--c-line-strong` | `#3a3a3a` / `#2c2c2c` / `#5a5a5a` | `colors_border` (+ 2 derived) | Hairlines |
| `--c-grid`, `--c-grid-major` | white @ 3.5 % / 7 % | `grid_opacity` (range 0–10) + `show_grid` (checkbox) | Background grid |
| Button | white bg / black text, inverts on hover | `colors_button`, `colors_button_label` | Square corners |
| `--radius` | `0` | `buttons_radius`, `inputs_radius`, `media_radius` = 0 | Dawn has these ranges |
| `--u`, `--s0…s5` | 24 px base (12/24/48/72/96/144) | `spacing_sections` + per-section `padding_top/bottom` | Keep multiples of 24 |
| `--t-*` | fluid clamp() scale | `heading_scale`, `body_scale` | |
| `--dur`, `--ease` | 200 ms / custom | `animations_reveal_on_scroll` (off), CSS only | All motion disabled under `prefers-reduced-motion` |

Only one colour scheme is needed (dark). Black/white/grey only — no accent setting.

## Product setup

- Product: **TYROW Gym Towel**, handle `tyrow-gym-towel`, SKUs `TYR-GT-01-BLK` / `TYR-GT-01-WHT`.
- Option 1 **Color**: `Black`, `White` (swatches via Dawn's colour swatch option or a `custom.swatch` metafield).
- **Variant media**: assign the per-colour images to each variant and group media by colour (alt text prefixed `#black` / `#white`, or a variant-media app/snippet that filters `product.media` by `media.alt`).
  - Black: `packshot_black_flat_4x5`, `_flip_open_4x5`, `_underside_dots_4x5`, `lifestyle_bench_dark_4x5`, `lifestyle_rack_magnet_4x5`, `packshot_black_folded_4x5`, `packaging_box_open_black_34_4x5`
  - White: `packshot_white_flat_4x5`, `_flip_open_4x5`, `_underside_dots_4x5`, `lifestyle_bench_light_4x5`, `lifestyle_gymbag_4x5`, `packshot_white_folded_4x5`, `packaging_box_open_white_34_4x5`
- Price `€39.90` is a placeholder; tax line ("Incl. VAT / §19 UStG note") comes from `settings` text or the theme's `tax_included` string.
- **Duo bundle**: separate product (or Shopify Bundles app) `tyrow-duo-bundle`, price TBD, media `packshot_duo_flat_1x1`.

### Suggested metafields (namespace `custom`)

| Key | Type | Used in |
|---|---|---|
| `custom.dimensions` | single line text (`45 × 110 cm`) | spec tables, hero data strip, accordion |
| `custom.material` | single line text (`Microfiber suede — soft, matte, suede-look surface`) | spec tables |
| `custom.construction` | multi-line text | spec table row 03 |
| `custom.grip_note` | single line text (`Final dot layout confirmed with the production sample`) | spec / FAQ |
| `custom.magnets_note` | single line text (`Position per manufacturer spec`) | spec |
| `custom.folded_size` | single line text (`27.5 × 22.5 cm`) | box section |
| `custom.box_contents` | list of single line text | "What's in the box" |
| `custom.box_image` | file reference (variant-level) | "What's in the box" image per colour |
| `custom.features` | list of metaobject `feature` (fields: `number`, `title`, `body`, `note`, `image`, `icon`) | SYSTEM grid (01 GRIP … 05 BOX), PDP "Up close" |
| `custom.spec_rows` | list of metaobject `spec_row` (`label`, `value`, `note`) | Spec table (keeps the drawing page editable) |
| `custom.drawing_rev` | single line text (`REV 0.1 / CONCEPT`) | Stamps, title block |
| `custom.care` | rich text (currently placeholder) | Care accordion |

## Homepage (`templates/index.json`)

| # | Concept section | Shopify | Type | Key settings / blocks |
|---|---|---|---|---|
| 1 | Announcement bar (mono, side labels) | `announcement-bar` (header group) | Dawn, restyled | text, link, `left_label`, `right_label` (add) |
| 2 | Header: logo, nav 01–04, search, account, cart count, mobile menu | `header` (header group) | Dawn, restyled | logo (SVG), logo width, menu, `show_nav_numbers` (add) |
| 3 | Hero 21:9 with SVG dimension/callout overlay; mobile 4:5 plate with dimension lines | **custom** `lab-hero` | Custom | `image_desktop`, `image_mobile`, heading, text, 2× button label/link, `data_rows` blocks (label/value), `overlay` select (`bench-21x9` / `none`), `show_coords` checkbox. The SVG overlay is hand-placed for the supplied banner → stored as a snippet `lab-hero-overlay-bench.liquid` |
| 4 | Featured product + colour switch + callouts + add to cart | `featured-product` | Dawn, extended | product, `show_dimension_lines`, callout blocks (`letter`, `label`, `x`, `y`, `side`) — media swap via variant media; ATC posts to `/cart/add.js` and opens cart drawer |
| 5 | USPs "SYSTEM" (02 FLIP core + 01/03/04/05) | **custom** `lab-feature-grid` | Custom | heading, text; blocks `feature` (number, title, body, note, image, icon select, `is_core`), or source = `product.metafields.custom.features` |
| — | Technical drawing + spec table + section schematic + title block | **custom** `lab-spec-drawing` | Custom | heading, text, `drawing` select (`towel-plan`), `show_section`, spec rows from metafield, title-block fields. SVG lives in `snippets/svg-towel-plan.liquid` |
| — | Construction (numbered diagrams + steps) | **custom** `lab-numbered-diagram` | Custom | 2 images, marker blocks (`number`, `x`, `y`, `image_index`, `invert`), step blocks (number, title, text) |
| 6 | Image with text "Flat on the pad" + callouts | `image-with-text` | Dawn, extended | image, heading, text, `callout` blocks (x, y, label, side), list blocks |
| 7 | Packaging / gift + box drawing | **custom** `lab-packaging` (or `multicolumn` + custom liquid) | Custom | 2 images, spec rows, `show_box_drawing`, button |
| 8 | Field log / Instagram grid | `collage` or app block (Instagram/UGC app) | Dawn / App | images ×6 with caption; handle text "@tyrow.aesthetics – placeholder handle" |
| 9 | FAQ accordion | `collapsible-content` | Dawn, restyled | heading, `row` blocks (heading, content/page) |
| 10 | Newsletter | `newsletter` | Dawn, restyled | heading, text, privacy note. Native `{% form 'customer' %}` replaces the client-only demo |
| 11 | Footer (wordmark, 4 columns, title block, legal) | `footer` (footer group) | Dawn, restyled | menus (Shop, Info, Legal), contact text, `show_title_block`, `show_wordmark` |

## PDP (`templates/product.json`, section `main-product` + extras)

| Concept element | Shopify | Notes |
|---|---|---|
| Breadcrumb (mono) | snippet in `main-product` or `custom-liquid` | |
| Gallery: desktop 2-col grid with Fig. labels, first image with callouts; mobile scroll-snap + counter + dots | `main-product` media gallery | Layout "stacked"; add counter/dots + `Fig. NN` captions in `product-media-gallery.liquid`. First-image callouts = block setting on `main-product` (`callout` x/y/label) |
| Colour switch swaps gallery, URL `?color=` | Variant picker (`variant-radios`) | Dawn already updates `?variant=`; add `?color=` alias + media filtering by colour |
| Title, price placeholder, tax line | `title`, `price` blocks | Price note via `text` block |
| Quantity stepper + Add to cart → drawer | `quantity_selector`, `buy_buttons` blocks | Cart type setting = **Drawer** |
| Express checkout "Shop Pay / PayPal" | `buy_buttons` → **dynamic checkout buttons** (`show_dynamic_checkout`) | Placeholders here; Shopify renders the real buttons (brand colours are controlled by Shopify) |
| USP icon row | `icon-with-text` block (Dawn) | Replace icons with custom SVG snippet `icon-lab-*.liquid` (flip, grip, magnet, box, material) |
| Accordions: Description, Material & dimensions, Care, Shipping & returns | `description` + `collapsible_tab` blocks | Content from metafields (`custom.material`, `custom.dimensions`, `custom.care`) and shop policies pages |
| Sticky add-to-cart (mobile) | **custom** snippet `sticky-atc.liquid` + JS (IntersectionObserver) | Not in Dawn |
| "Up close" detail plates (grip, opening, magnet, rack, seam per colour, incline) | `lab-feature-grid` (variant: plates) | Seam image per colour via variant metafield `custom.detail_image` |
| Technical drawing + spec table | `lab-spec-drawing` | Same section as homepage |
| What's in the box (+ box drawing) | **custom** `lab-box-contents` | `custom.box_image` (variant), `custom.box_contents` list |
| Reviews placeholder | **App block** (Judge.me / Shopify Product Reviews / Okendo) inside `apps` section | Placeholder cards until the app is installed |
| Complete the set: other colour + Duo bundle | `related-products` or custom `lab-cross-sell` | Other colour = link to same product `?variant=`; Duo = product picker setting |
| Cart drawer | `cart-drawer` (Dawn) | Restyle: mono line items, square qty stepper, hairlines. Checkout button is real in Shopify |

## Custom code vs. theme editor

- **Theme editor only (restyle via CSS):** announcement bar, header, featured product base, image-with-text base, collapsible content, newsletter, footer, cart drawer, main-product blocks.
- **Custom sections / snippets to build:** `lab-hero` (with SVG overlay snippet), `lab-feature-grid`, `lab-spec-drawing` (+ `svg-towel-plan`, `svg-towel-section`, `svg-box`), `lab-numbered-diagram`, `lab-packaging`, `lab-box-contents`, `sticky-atc`, callout + dimension-line snippets (`callout.liquid` with x/y/side params), `icon-lab-*` icons.
- **CSS:** port `styles.css` as `assets/lab.css`; tokens map 1:1 to CSS variables output from settings in `theme.liquid`.
- **JS:** Dawn handles cart drawer, variant change and quantity. Keep from `script.js` only: gallery counter/dots, `?color=` sync, sticky ATC, callout ink swap (`data-ink` per variant), newsletter UX is replaced by Shopify's customer form.
- Callout coordinates are tied to specific images (percent positions). If an image is replaced, the callout block settings (x/y) need updating in the editor.
