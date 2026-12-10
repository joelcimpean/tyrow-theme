# TYROW Studio White – Shopify Theme

Shopify Online Store 2.0 theme for **TYROW Aesthetics** (black/white gym towel), based on
[Dawn](https://github.com/Shopify/dawn) 16.2.0. It implements the approved concept
**V2 "Studio White"**: off-white surfaces, black type, one warm grey, black pill buttons,
Instrument Sans with an Instrument Serif italic accent.

Setup for the store (in German): **[SETUP.md](SETUP.md)**.

## What changed compared to Dawn

| Area | Files |
|---|---|
| Design tokens, typography, buttons, header, cart, accordions, PDP | `assets/tyrow-base.css` |
| Styles of the custom sections | `assets/tyrow-sections.css` |
| Self-hosted fonts (GDPR, no font CDN) + OFL notice | `assets/tyrow-instrument-*.woff2`, `snippets/tyrow-fonts.liquid`, setting *Theme settings → TYROW* |
| Colour schemes (Light, Paper, Mist, Dark card, Stone) with extra roles *secondary text / fill / hairline* | `config/settings_schema.json`, `config/settings_data.json`, `layout/theme.liquid` |
| Custom sections (all editable in the theme editor) | `sections/tyrow-*.liquid` |
| Brand SVGs (inline, `currentColor`) and line icons | `snippets/tyrow-wordmark.liquid`, `tyrow-logo-t-aesthetics.liquid`, `tyrow-t-mark.liquid`, `tyrow-icon.liquid` |
| Bundled fallback images (used when no image is picked in the editor) | `assets/tyrow-*.webp`, `snippets/tyrow-image.liquid` |
| Product page blocks (title, note, colour hint, USP icons, metafield tabs, breadcrumb) | `sections/main-product.liquid`, `snippets/tyrow-product-tab.liquid`, `snippets/tyrow-color-hints.liquid` |
| Variant media per colour | `snippets/product-media-gallery.liquid` (+ `product-media`, `product-media-modal`, `product-thumbnail`), `snippets/tyrow-media-color.liquid`, `assets/tyrow.js` |
| Restyled Dawn sections | `header`, `footer` (outline wordmark), `collapsible-content` (FAQ split layout), `newsletter` (black card, T-mark), cart drawer (gift note) |
| Templates | `templates/index.json`, `templates/product.json`, `sections/header-group.json`, `sections/footer-group.json` |
| Merchant setup | `SETUP.md`, `setup/products.csv` |

Custom sections: `tyrow-hero`, `tyrow-statement`, `tyrow-featured-product`, `tyrow-flip-steps`,
`tyrow-detail-cards`, `tyrow-image-text`, `tyrow-unbox`, `tyrow-social-grid`, `tyrow-feature-grid`,
`tyrow-box-contents`, `tyrow-reviews-placeholder`, `tyrow-complete-the-set`, `tyrow-sticky-atc`
(mobile add-to-cart bar, `assets/tyrow-sticky-atc.js`).

## Variant media convention

Product media are assigned to a colour through their **alt text**:

- alt text contains `#black` → shown only when the colour *Black* is selected
- alt text contains `#white` → shown only for *White*
- no tag → shown for every colour

The tag is the handle of the option value (lower case, spaces become `-`). The colour option
must be named `Color`, `Colour` or `Farbe`. The tag is removed from the alt text that is rendered
on the storefront. Liquid hides the other colour's media on first render; `assets/tyrow.js`
re-applies the filter after Dawn's `variantChange` event (main image, thumbnails, slider counter,
zoom modal) and switches colour-dependent content in other sections (featured product stage,
colour hints, "What's in the box" image, "Complete the set").

## Metafields used (namespace `custom`)

`dimensions`, `material`, `care`, `box_contents`, `shipping_returns`. Every one has a fallback, so
the theme also works before the metafields are filled. Types and values: see SETUP.md.

## Concepts and images

The static concepts (four directions, V2 is the approved one), the product facts (`PRODUCT.md`)
and the full image set (`tyrow-assets/`) live in the **`concepts` branch** of this repository.

## Development

```bash
shopify theme check          # 0 errors expected; warnings are the ones Dawn itself has
shopify theme dev --store <store>.myshopify.com
```

`.theme-check.yml` ignores `MatchingTranslations` only for Dawn's partially translated locale
files (these errors exist in unmodified Dawn as well).

## License

Dawn is © Shopify, MIT licence (`LICENSE.md`). Instrument Sans and Instrument Serif are licensed
under the SIL Open Font License 1.1 (notice in `snippets/tyrow-fonts.liquid`). Brand assets
© TYROW Aesthetics.
