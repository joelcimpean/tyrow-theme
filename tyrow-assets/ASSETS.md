# TYROW Aesthetics – Bild-Assets

Alle Bilder wurden in FLORA generiert, im Projekt **„TYROW Aesthetics“** (Workspace „Amos Cimpean's Workspace“):
https://app.flora.ai/projects/ns7ek5yzjwf7n9wqbgdjmq6nr18kvt03
Auf der Canvas liegen auch die vollständigen Prompts und alle Referenzbilder.

**Produktbasis:** `../PRODUCT.md`. Das ist deine Produktbeschreibung:
- doppellagig wie ein Kissenbezug, Öffnung an einer kurzen Seite
- liegt **flach** auf der Bank, wird nicht über das Polster gezogen
- Silikonnoppen außen und innen auf der oberen Lage
- eingenähte Magnete
- Maße 45 × 110 cm

**Kosten:** 4,65 $ für 65 Generierungen (Budget: 6 $).
- Durchgang 1: 44 Bilder, 3,04 $
- Durchgang 2 (Korrektur Maße und Bank-Darstellung): 21 Bilder, 1,62 $

**Modelle**

| Kürzel | Modell | Preis pro Bild | Wofür |
|---|---|---|---|
| NB3 | Gemini Nano Banana 3, images-to-image, 2K, Thinking „High“ | 0,077 $ | Alles, wo Logo oder Wortmarke zu sehen ist. Hält die Schrift sehr zuverlässig. |
| SD | Seedream 5.5, images-to-image, 2K | 0,03–0,035 $ | Makros ohne Schrift |

**Referenzen**

| Kürzel | Was | Wofür |
|---|---|---|
| R1 | Deine Handtuch-Referenzen | Druck und Logo |
| R4 | Produktkonzept | Look der Grip-Dots innen/außen und der Magnete. **Nicht** für die Hüllen-Darstellung. |
| R5 | Box-Mockup | Nur die Boxform, **nicht** das Flügel-T |
| PS | Eigene, freigegebene Packshots | Damit Logo und Druck in allen Motiven gleich bleiben |
| FIX | Lokal auf **45 × 110 cm** korrigierte Packshots | Grundlage für alle Bilder aus Durchgang 2, siehe unten |

**Maßkorrektur in Durchgang 2**
- Deine Referenzbilder zeigen das Tuch zu schmal, ca. 34 × 110 statt 45 × 110.
- Ich habe den Packshot lokal in der Breite auf 45/110 gestreckt. Das Logo habe ich dabei proportional neu eingesetzt (ca. 16 × 5 cm), die Wortmarke liegt bei ca. 24 × 90 cm.
- Danach wurde das Bild mit NB3 sauber neu gerendert.
- **Nachgemessen:** alle neuen Packshots liegen bei einem Seitenverhältnis von 0,409–0,411 (Soll 0,409). Die Tücher im Duo-Banner liegen bei 0,413 und 0,416.

**Formate**
- Jedes Motiv liegt als hochaufgelöstes `.jpg` vor: lange Kante ≥ 2048 px (4:5 = 1817 × 2272, 16:9 = 2720 × 1530, 21:9 = 3061 × 1312).
- Dazu jeweils ein komprimiertes `.webp`: lange Kante 1600 px, Lifestyle- und Banner-Querformate 2400 px.
- 1:1-Versionen der Packshots: Hintergrund seitlich gespiegelt verlängert, lokal und ohne KI.
- Freisteller gibt es als transparentes `.png` und auf Reinweiß (`_white.jpg`).

**Qualitätskontrolle**
- Jedes Bild habe ich in der Vergrößerung geprüft: Schreibweise „TYROW“, geteiltes T, „AESTHETICS“, Hände, Anatomie, Hantelscheiben.
- Bei allen Tüchern, die flach liegen, habe ich zusätzlich die Proportion nachgemessen.

## Finale Bilder

| Datei | Motiv | Format | Modell / Refs | Prompt (gekürzt) | Verwendung |
|---|---|---|---|---|---|
| packshots/packshot_black_flat_4x5 | Schwarz, flach von oben, hellgrauer Seamless, 45×110 | 4:5 | NB3 / FIX | „Re-photograph … keep EXACTLY the same outline proportions (45 x 110 cm, 1 : 2.44) … identical print … flat lay … light grey (#d6d6d6) paper backdrop … two layers at the edges …“ | PDP-Galerie Black (Bild 1), Collection-Kachel |
| packshots/packshot_black_flat_1x1 | wie oben, 1:1 erweitert | 1:1 | – | – | Shopify-Produktbild, Featured Product |
| packshots/packshot_white_flat_4x5 | Weiß, flach von oben, dunkelgrauer Seamless, 45×110 | 4:5 | NB3 / FIX | wie oben, „… white towel … dark charcoal (#2b2b2b) backdrop …“ | PDP-Galerie White (Bild 1) |
| packshots/packshot_white_flat_1x1 | wie oben, 1:1 erweitert | 1:1 | – | – | Shopify-Produktbild |
| packshots/packshot_black_flip_open_4x5 / _1x1 | **Umklappfunktion:** obere Lage an der Öffnung ca. 25 cm umgeschlagen, Innenseite mit Noppen sichtbar | 4:5 / 1:1 | NB3 / FIX + R4 | „… double-layer towel joined like a pillow cover, opening at the TOP short end … upper layer folded back … light grey inner fabric … small flat darker grey silicone grip dots …“ | PDP-Galerie, Feature „Flip it“ |
| packshots/packshot_white_flip_open_4x5 / _1x1 | wie oben in Weiß | 4:5 / 1:1 | NB3 / FIX + R4 | wie oben | PDP-Galerie White |
| packshots/packshot_black_underside_dots_4x5 / _1x1 | **Unterseite** (Außenseite der unteren Lage), unbedruckt, flache Silikonnoppen | 4:5 / 1:1 | NB3 / FIX + R4 | „… UNDERSIDE … plain black matte suede, no print … small FLAT printed silicone grip dots, matte, low-profile, ~4 mm … dense even staggered grid … not like droplets …“ | PDP-Galerie, Feature „Grip“ |
| packshots/packshot_white_underside_dots_4x5 / _1x1 | Unterseite Weiß | 4:5 / 1:1 | NB3 / FIX + R4 | wie oben, hellgraue Noppen | PDP-Galerie White |
| packshots/packshot_duo_flat_4x5 / _1x1 | Duo nebeneinander, mittelgrau, beide 45×110 | 4:5 / 1:1 | NB3 / FIX (beide) | „… black towel and white towel lie flat side by side … 6 cm gap … mid grey (#8a8a8a) …“ | Hero-Packshot, Cross-Sell „Duo“ |
| packshots/packshot_black_folded_1x1 / _4x5 | Schwarz gefaltet, schräg | 1:1 / 4:5 | NB3 / PS + Box | „… folded into a neat compact flat rectangle … three-quarter elevated side angle …“ | PDP-Galerie, Cross-Sell |
| packshots/packshot_white_folded_1x1 / _4x5 | Weiß gefaltet, schräg | 1:1 / 4:5 | NB3 / PS + Box | wie oben | PDP-Galerie, Cross-Sell |
| packshots/packshot_black_cutout_1x1 (.png / _white.jpg) | Freisteller Schwarz, 45×110 | 1:1 | lokal aus packshot_black_flat | – | V2-Packshots, Swatches, Shopify |
| packshots/packshot_white_cutout_1x1 (.png / _white.jpg) | Freisteller Weiß, 45×110 | 1:1 | lokal aus packshot_white_flat | – | wie oben |
| details/detail_grip_dots_exterior_1x1 | Makro Grip-Dots außen | 1:1 | SD / R4 | „Macro … black matte microfiber suede … regular grid of small round black silicone grip dots … grazing angle …“ | Feature „Grip“ |
| details/detail_opening_grip_interior_3x4 | Öffnung an der kurzen Seite, Innenseite mit Noppen | 3:4 | SD / R4 | „… open short end … light grey interior lining … darker grey silicone grip dots …“ | Feature „Flip it“, PDP |
| details/detail_seam_black_1x1 | Naht/Kante Schwarz, Suede-Textur | 1:1 | SD / PS | „Extreme macro … double-stitched hem … velvety peach-skin suede …“ | Feature „Material“ |
| details/detail_seam_white_1x1 | Naht/Kante Weiß | 1:1 | SD / PS | wie oben | Feature „Material“ |
| details/detail_magnet_concealed_1x1 | Eingenähter Magnet (Saum aufgeklappt, nur zur Illustration) | 1:1 | SD / R4 | „… fold … pulled back at the seam to show a small round neodymium disc magnet stitched into a hidden pocket …“ | Feature „Magnets“ |
| packaging/packaging_box_closed_front_1x1 | Box geschlossen, von oben | 1:1 | NB3 / R5 + PS | „Top-down … closed rigid gift box, matte black … slim split 'T' … NOT the winged T … 'TYROW' spaced … 'AESTHETICS' …“ | Packaging, „What's in the box“ |
| packaging/packaging_box_closed_34_4x5 | Box geschlossen, 3/4 | 4:5 | NB3 / Box-Bild | „… exact closed black gift box from the reference … identical lid print …“ | Gift, V2-Hero |
| packaging/packaging_box_open_white_34_4x5 | Box offen, weißes Tuch | 4:5 | NB3 / R5 + PS | „Luxury unboxing … open rigid black gift box … WHITE towel … corner folded back …“ | Gift, PDP |
| packaging/packaging_box_open_black_34_4x5 | Box offen, schwarzes Tuch | 4:5 | NB3 / R5 + PS | wie oben | Gift, PDP |
| packaging/packaging_box_open_white_top_1x1 | Box offen von oben, Weiß | 1:1 | NB3 / R5 + PS | „Top-down … open gift box … lid opened flat behind it …“ | „What's in the box“ |
| packaging/packaging_box_open_black_top_1x1 | Box offen von oben, Schwarz | 1:1 | NB3 / R5 + PS | wie oben | „What's in the box“ |
| packaging/packaging_unboxing_hands_4x5 | Unboxing mit Händen, ohne Gesicht | 4:5 | NB3 / R5 + PS | „… two hands lifting the folded WHITE towel out of an open black gift box …“ | Gift, Social |
| lifestyle/lifestyle_bench_dark_16x9 | Tuch **liegt flach** auf der Hantelbank, dunkles Gym | 16:9 | NB3 / FIX | „… towel LIES FLAT on top of the bench pad … NOT wrapped … slightly wider than the 28 cm pad, long edges drape a few cm over both sides …“ | V1-Hero, Image-with-Text |
| lifestyle/lifestyle_bench_dark_4x5 | wie oben, vom Fußende | 4:5 | NB3 / FIX | wie oben, vertikal | Mobile-Hero V1/V3, Social |
| lifestyle/lifestyle_bench_light_16x9 | Weißes Tuch flach auf der Bank, helles Beton-Studio | 16:9 | NB3 / FIX | „Bright minimal studio … white towel LIES FLAT … NOT wrapped …“ | V2-Lifestyle |
| lifestyle/lifestyle_bench_light_4x5 | wie oben, vertikal | 4:5 | NB3 / FIX | wie oben | Mobile-Hero V2 |
| lifestyle/lifestyle_benchpress_16x9 | Bankdrücken, Gesicht verdeckt, Tuch flach unter dem Athleten | 16:9 | NB3 / FIX | „… head out of frame or turned away … towel laid FLAT lengthwise on the pad like a mat …“ | Kampagne, V1/V3 |
| lifestyle/lifestyle_benchpress_4x5 | Bankdrücken vom Fußende, Gesicht verdeckt | 4:5 | NB3 / FIX | „… low angle at the foot end … head hidden behind raised chest … body anatomically complete …“ | Social, Mobile |
| lifestyle/lifestyle_cable_bench_16x9 | Tuch flach auf der Schrägbank im Kabelzug | 16:9 | NB3 / FIX | „… incline bench inside a cable crossover … towel LIES FLAT on the inclined back pad …“ | Image-with-Text |
| lifestyle/lifestyle_rack_magnet_4x5 | **Neu:** Tuch hängt zwischen den Sätzen per Magnet am Stahlrahmen des Racks | 4:5 | NB3 / FIX | „… hangs from the steel upright of a power rack … held only by magnets concealed inside its top hem – no hooks, no clips …“ | Feature „Magnets“, Social |
| lifestyle/lifestyle_towel_shoulder_4x5 | Tuch über der Schulter, Rückansicht | 4:5 | NB3 / PS | „… from behind … towel draped over his right shoulder … head cropped …“ | Social, Image-with-Text |
| lifestyle/lifestyle_gymbag_4x5 | Gefaltetes Tuch in der Gym-Bag | 4:5 | NB3 / PS | „… open black gym duffel bag … WHITE towel neatly folded …“ | Social, „Pack it“ |
| banners/banner_hero_dark_textleft_21x9 | Hero dunkel, Bank mit flachem Tuch rechts, Freiraum links | 21:9 | NB3 / FIX | „Ultra-wide hero … bench in the right third … towel LIES FLAT … left 55 % almost black negative space …“ | Desktop-Hero V1, V4 |
| banners/banner_hero_light_textright_21x9 | Hero hell, Bank links/mittig, Freiraum rechts | 21:9 | NB3 / FIX | „… light grey concrete studio … right 55 % clean wall reserved for headline …“ | Desktop-Hero V2 |
| banners/banner_duo_concrete_textleft_16x9 | Duo flach auf Beton, quer, Freiraum links | 16:9 | NB3 / FIX (beide) | „… top-down flat lay on raw light grey concrete … both rotated 90° … left 45 % empty …“ | Banner, Newsletter, V3 |

## Marken-Dateien (`brand/`)

| Datei | Inhalt |
|---|---|
| tyrow-wordmark-outline.svg | Outline-Wortmarke „TYROW“, waagerecht. Mit potrace vektorisiert, Farbe über `currentColor`. |
| tyrow-logo-t-aesthetics.svg | Geteiltes T mit „AESTHETICS“ |
| tyrow-t-mark.svg | Nur das geteilte T |

> Achtung: Diese Logos sind **nachgezeichnet**, keine Original-Vektordateien. Für den echten Shop bitte durch deine Originaldateien (SVG/AI) ersetzen.

## `_alternatives/`

Jeweils die zweitbeste Variante pro Motiv:
- Gefaltete Packshots (Seedream)
- Details: Grip-Dots außen (a), Öffnung (b), Magnet (a)
- Box frontal mit Outline-Logo (`box_closed_front_a`). Das echte Logo ist gefüllt, deshalb nicht final.
- Box 3/4 dunkel
- Unboxing in Schwarz

## `_rejected/`

Der Dateiname beginnt mit dem Grund:

| Präfix | Grund |
|---|---|
| `huelle-statt-flach__` | Tuch ist wie eine Hülle über das Polster gezogen. Laut Produktbeschreibung liegt es **flach** auf der Bank. Betrifft alle Bank-, Bankdrück- und Hero-Motive aus Durchgang 1. |
| `proportion-34x110__` | Tuch zu schmal (ca. 34 × 110 statt 45 × 110), übernommen aus den Referenzbildern. Betrifft alte Flat-Packshots, Duo und Freisteller. |
| `noppen-wirken-wie-tropfen__` | Die Noppen auf der Unterseite sehen glänzend und unregelmäßig aus wie Wassertropfen. Ersetzt durch matte, flache Noppen. |
| `kopf-fehlt__` | Anatomie-Fehler: Der Athlet hat keinen Kopf. |
| `t-asymmetrisch__` | T-Logo auf dem Box-Deckel verformt, die Hälften sind nicht spiegelgleich. |

## Was du noch prüfen solltest

- **Noppen-Anordnung:** Die Bilder zeigen ein gleichmäßiges Raster. Laut deiner Beschreibung wird die Anordnung erst am Muster festgelegt, deshalb sind die Bilder nur Illustrationen.
  - Farbe außen: in den Packshots graphit (Schwarz) bzw. hellgrau (Weiß), im Makro Ton in Ton schwarz.
  - Innen: hellgraues Futter mit dunkleren grauen Noppen, wie im Produktkonzept.
- **Unterseite:** Ich habe angenommen, dass sie unbedruckt ist.
- **Box-Deckel** (geteiltes T, „TYROW“ gesperrt, „AESTHETICS“): Das ist meine Annahme. Das alte Mockup hatte das Flügel-T.
- **Gefaltete Packshots und Box-Motive** stammen aus Durchgang 1. Gefaltet lässt sich die Proportion nicht erkennen, deshalb habe ich sie behalten.
- **Magnet-Detail:** Es ist eine Illustration, wie der Magnet im Saum sitzt. Im fertigen Produkt ist er nicht sichtbar.
