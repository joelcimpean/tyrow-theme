# V1 "BLACKOUT" – Shopify mapping (Online Store 2.0, Dawn-based)

Static concept: `index.html` (home), `product.html` (PDP), `styles.css`, `script.js`.
Target: a Dawn fork (or any OS 2.0 theme) with a few custom sections. Everything below is the plan, not built Liquid.

## Typography

**Anton** (display) + **Inter** (UI/body, 400/500/700).
Anton gives the compressed, poster-like athletic shout of training campaigns: all-caps, condensed and heavy, so headlines can run at 11–20vw without eating the layout. Inter keeps small UI text, prices and legal copy neutral and very legible on black, and its tabular figures keep prices aligned.

Shopify: neither is in Shopify's font library as a pair we can rely on, so self-host both as `.woff2` in `assets/` with `@font-face` in `theme.liquid` (or keep the Google Fonts `<link>`). Expose a `type_header_font` / `type_body_font` fallback in settings only if the merchant should be able to swap them.

## Design tokens → theme settings (`config/settings_schema.json`)

| Token (styles.css `:root`) | Value | Theme setting |
|---|---|---|
| `--c-bg` | `#0a0a0a` | `colors_background_1` (scheme "Blackout") |
| `--c-white` / `--c-fg` | `#fff` | `colors_text` (scheme "Blackout"), `colors_background` (scheme "Inverse") |
| `--grey-900` | `#1a1a1a` | `color_surface` (custom) |
| `--grey-600` | `#3a3a3a` | `color_border` (custom) |
| `--grey-400` | `#9e9e9e` | `color_text_muted` (custom) |
| `--f-display` / `--f-body` | Anton / Inter | self-hosted, see above |
| `--fs-hero`, `--fs-mega`, `--fs-h2` | clamp() scales | `heading_scale` range setting (Dawn has one) multiplies them |
| `--radius` | `0` | Dawn: `buttons_radius`, `inputs_radius`, `card_corner_radius`, `media_radius` = 0 |
| `--hairline` | 1px `--grey-600` | Dawn: `*_border_thickness` = 1, opacity 100 |
| `--marquee-dur` | 48s | `marquee_speed` range setting on the marquee section |
| `--dur`, `--ease` | 0.35s, custom cubic | `animations_hover_elements` (Dawn) + hard-coded CSS |

Two colour schemes are enough: **Blackout** (black bg / white text, default) and **Inverse** (white bg / black text, used by the newsletter and the light marquee). No accent colour exists by design.

## Product setup

- Product: **TYROW Gym Towel**, one option **Color: Black / White** (2 variants). Price €39.90 is a placeholder.
- **Variant media**: assign each colour's media to its variant so Dawn's "hide other variants' media" filters the gallery – Black: `packshot_black_flat_4x5`, `_flip_open_4x5`, `_underside_dots_4x5`, `_folded_4x5`, `packaging_box_open_black_34_4x5`, `lifestyle_bench_dark_4x5`. White: the `white` equivalents + `packaging_box_open_white_34_4x5`, `lifestyle_bench_light_4x5`. Featured image per variant = flat packshot (1x1 version for collection cards).
- **URL `?color=`**: in Shopify use the native `?variant=<id>`; the concept's `?color=black|white` maps 1:1 to the two variant IDs.
- **Metafields (product)**
  - `custom.dimensions` (single line text): `45 × 110 cm`
  - `custom.material` (multi-line text): microfiber suede – soft, matte, suede-look surface; double layer, opening on one short end
  - `custom.box_contents` (list of single line text): towel, rigid gift box with magnetic closure (approx. 30 × 25 × 6 cm, height preliminary), [insert – placeholder]
  - `custom.care` (rich text): `[Care instructions confirmed with final sample]`
  - `custom.features` (list of metaobject references → metaobject `feature`: `title`, `text`, `image`, `note`) – drives the numbered USP blocks and the PDP "In detail" grid
  - `custom.branding` (variant metafield, single line text): "Black with white branding." / "White with black branding."
  - `custom.box_image` (variant metafield, file): `packaging_box_open_<colour>_top_1x1`
- **Duo bundle**: separate product (or Shopify Bundles app) – "Duo bundle – price TBD"; until live, show the card with a disabled button.

## Homepage (`templates/index.json`)

| # | Concept section | Shopify implementation | Schema settings / blocks |
|---|---|---|---|
| 1 | Announcement bar | Dawn `announcement-bar` (header group) | text, link, colour scheme = Inverse |
| 2 | Header + mobile menu | Dawn `header` (header group), restyled: logo left, menu centre, icons right; drawer menu replaced by full-screen Anton list | logo (SVG upload), `menu`, `logo_width`, sticky = always; custom CSS for mobile menu |
| 3 | Hero | **Custom `hero-blackout`** (Dawn `image-banner` can't do art direction + stacked mobile text) | `image_desktop` (21:9), `image_tablet` (16:9), `image_mobile` (4:5), `eyebrow`, `heading` (richtext, line breaks), `text`, `button_label/link`, `secondary_label/link`, `index_items` (blocks: number + label) |
| – | Wordmark marquee (×2) | **Custom `marquee-wordmark`** | `scheme` (Blackout/Inverse), `direction`, `speed`, `repeat_count`; SVG via `{% render 'icon-wordmark' %}` snippet |
| 4 | Featured product | Dawn `featured-product`, extended | `product`, `media_count` (4), `show_specs` + block `spec` (text); colour swatches via Dawn `variant_picker` = "swatch"; ATC posts to `/cart/add.js` then opens cart drawer |
| 5 | USPs (01 Flip + 02–05) | **Custom `feature-numbered`** | heading, lede; block `feature_hero` (image ×2, number, title, text, steps list) + blocks `feature` (image, number, title, text, note); or source from `product.metafields.custom.features` |
| 6 | Image with text "On the bench" | **Custom `statement-steps`** (mega heading + full-bleed image + steps) followed by Dawn `image-with-text` (cable bench / "Stick it to the rack") | statement: `lines` blocks (text, outline toggle), `aside_title/text`, `image`, `image_mobile`; blocks `step` (label, title, text) |
| 7 | Packaging / gift | Dawn `multicolumn` is too soft → **custom `gift-box`** | heading, text, `facts` blocks (label, value), `image_1`, `image_2` |
| 8 | Social grid | Dawn `collage`/custom `social-grid` with uploaded images, or an Instagram app block | handle text, `tiles` blocks (image, link); label "@tyrow.aesthetics – placeholder handle" until real |
| 9 | FAQ | Dawn `collapsible-content`, restyled (Anton questions, sticky aside) | heading, contact text; blocks `row` (heading, rich text or page). Placeholder answers kept in brackets |
| 10 | Newsletter | Dawn `newsletter` (customer form, `contact[tags]=newsletter`), scheme Inverse | heading (3 lines), subtext, legal text. Shopify handles validation + success; the concept's JS validation is a stand-in |
| 11 | Footer | Dawn `footer` (footer group) + custom block for the full-width outline wordmark | menus: Shop, Help, Legal (Impressum, Datenschutz, AGB, Widerruf → policy pages); support email text block |

## PDP (`templates/product.json`, Dawn `main-product` + custom sections)

| Concept element | Shopify implementation |
|---|---|
| Breadcrumb | small custom snippet in `main-product` (or app) |
| Gallery: 2-col grid desktop (first image full width ≤1199px), scroll-snap + counter/dots mobile | Dawn `main-product` media, `gallery_layout` = "stacked"/"thumbnail_slider" restyled; `hide_variants` = true so the colour switch swaps the gallery |
| Title, price placeholder, tax line | blocks `title`, `price` (Dawn prints "Tax included" via `cart.taxes_included`; the §19 UStG small-business note goes in a `text` block) |
| Colour switch (Black/White) | block `variant_picker`, picker type "button" restyled as square swatches; branding line = `variant.metafields.custom.branding` |
| Qty stepper + Add to cart | blocks `quantity_selector`, `buy_buttons` |
| Express checkout (Shop Pay / PayPal placeholders) | `buy_buttons` → `show_dynamic_checkout` = true. Shopify renders real Shop Pay / PayPal buttons (brand colours are Shopify-controlled) |
| USP icon row | custom `icon-row` block (4 blocks: inline SVG choice + title + subtitle) |
| Accordions: Description, Material & dimensions, Care, Shipping & returns | `description` block + 3 `collapsible_tab` blocks fed by `custom.material`/`custom.dimensions`, `custom.care`, shipping page |
| Sticky ATC bar (mobile) | **custom snippet** `sticky-atc` + ~30 lines JS (IntersectionObserver on the main buy buttons), posts to `/cart/add.js` |
| Marquee band | `marquee-wordmark` section (same as home) |
| "In detail" grid | `feature-numbered` section (variant "details", 5 blocks) or metaobject list `custom.features`; seam image swaps per colour via variant metafield |
| What's in the box | **custom `box-contents`**: image = `variant.metafields.custom.box_image`, list = `product.metafields.custom.box_contents` |
| Reviews placeholder | **app block** slot (Judge.me / Shopify Product Reviews / Okendo) – the grey placeholder cards are replaced by the app; no fake reviews |
| Complete the set | Dawn `related-products` (manual: other colour + Duo) or custom `cross-sell` section with `product_list` setting |

## Cart drawer

Dawn `cart-drawer` (Theme settings → Cart → type "Drawer"), restyled: Anton title with count, 4:5 thumbnails, square qty stepper, text "Remove", subtotal in Anton, checkout button (live in Shopify). Dawn already provides focus trap, Esc and `aria-expanded`. The concept's `localStorage` cart (`tyrow_cart_v1-blackout`) is only a stand-in for Shopify's `/cart.js`; nothing of it is reused.

## Custom code vs. theme editor

- **Theme editor only**: colours/schemes, radii/borders, announcement, header menu, featured product, FAQ rows, newsletter texts, footer menus, product media + metafields, reviews app block.
- **Custom code (new sections/snippets)**: `hero-blackout`, `marquee-wordmark`, `feature-numbered`, `statement-steps`, `gift-box`, `social-grid`, `box-contents`, `icon-row` block, `sticky-atc`, SVG snippets (`icon-wordmark`, `icon-t-mark`, logo lockup), CSS overrides (Anton display classes, hairline grids, 0 radius), `prefers-reduced-motion` rules.
- **Replace before launch**: traced logo SVGs → original vector files; all bracketed placeholders (price, shipping, returns, care, box insert, social handle); legal pages.
