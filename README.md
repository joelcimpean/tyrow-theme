# TYROW Aesthetics – Shop-Konzepte

Vier statische Shop-Prototypen (Home + Produktseite) für das TYROW Gym-Handtuch, dazu ein KI-generiertes Bild-Set. Die Prototypen sind die Grundlage für das spätere Shopify-Theme.

## Ordner

| Pfad | Inhalt |
|---|---|
| `index.html` | Übersicht der 4 Varianten mit Links |
| `PRODUCT.md` | Deine Produktbeschreibung. Verbindlich für alle Texte und Bilder. |
| `tyrow-assets/` | Bilder (jpg + webp), Marken-SVGs, `ASSETS.md`, Galerie `index.html` |
| `v1-blackout/` | V1 „BLACKOUT“: dunkel, Nike Training |
| `v2-studio-white/` | V2 „STUDIO WHITE“: hell, Apple/Aesop, Box im Fokus |
| `v3-duality/` | V3 „DUALITY“: Schwarz/Weiß im Wechsel, PDP wechselt das Farbschema mit der Variante |
| `v4-training-lab/` | V4 „TRAINING LAB“: Datenblatt, Raster, Maßpfeile |
| `screenshots/` | Playwright-Screenshots aller Seiten (Desktop 1440, Tablet 768, Mobile 375), im Repo als JPG |

Jede Variante enthält:
- `index.html`
- `product.html`
- `styles.css`
- `script.js`
- `SHOPIFY-MAPPING.md`: welche Sektion zu welcher Shopify-Section/-Block wird, Metafelder, Typografie-Begründung

## Lokal ansehen

Die Seiten funktionieren direkt per Doppelklick (`file://`). Besser ist ein kleiner lokaler Server:

```bash
cd tyrow-shop-concepts
```

```bash
python3 -m http.server 8080
```

Dann http://localhost:8080 öffnen.

Die Schriften kommen von Google Fonts, dafür braucht es eine Internetverbindung.

## Schriftpaare

| Variante | Display | Text/UI | Warum |
|---|---|---|---|
| V1 BLACKOUT | Anton | Inter | Anton ist komprimiert und plakativ wie eine Trainingskampagne. Inter hält Preise, UI und Rechtstexte auf Schwarz neutral und gut lesbar. |
| V2 STUDIO WHITE | Instrument Sans | Instrument Serif (Italic-Akzente) | Die Sans hat die neutrale Präzision von Apple-Produktseiten. Die Serif-Italic gibt der Geschenk- und Unboxing-Geschichte einen redaktionellen, Aesop-artigen Ton, ganz ohne Farbe. |
| V3 DUALITY | Archivo Expanded (wdth 125) | Archivo (wdth 100) | Eine einzige Schriftfamilie, aber extrem breit für Headlines und ruhig für Text. Das passt zum Dualitäts-Konzept, und das System bleibt stimmig, während die Farben kippen. |
| V4 TRAINING LAB | Space Grotesk | JetBrains Mono | Space Grotesk wirkt technisch-konstruiert und trotzdem sportlich-modern. Die Mono-Schrift trägt Maße, Labels und Nummerierung im Datenblatt-Stil. |

## Annahmen

**Produkt** (Grundlage ist `PRODUCT.md`)
- Das Tuch liegt **flach** auf der Bank. Es ist doppellagig wie ein Bezug und hat eine Öffnung an einer kurzen Seite zum Umklappen. Es ist **keine** Hülle, die über das Polster gezogen wird.
- Maße 45 × 110 cm.
  - Deine Referenzbilder waren zu schmal (ca. 34 × 110). Alle Bilder sind deshalb auf 45 × 110 korrigiert und nachgemessen.
  - Wortmarke ca. 24 × 90 cm, T-Monogramm mit AESTHETICS ca. 16 × 5 cm.
- **Logo:** Final ist das schlanke, geteilte T vom Handtuch, **nicht** das Flügel-T aus dem alten Box-Mockup.
- **Box-Deckel:** geteiltes T, darunter „TYROW“ gesperrt, darunter „AESTHETICS“. Das ist meine Annahme.
- **Box:** starr, mit Magnetverschluss, ca. 30 × 25 × 6 cm (Höhe vorläufig), gefaltetes Tuch 27,5 × 22,5 cm.
- **Noppen:** außen und innen auf der oberen Lage. Die Bilder zeigen ein gleichmäßiges Raster, die echte Anordnung wird am Muster festgelegt.
  - Innenseite hellgrau, wie im Produktkonzept.
  - Unterseite unbedruckt.

**Shop**
- Sprache ist Englisch, die Copy ist kurz.
- Preis **39,90 € als Platzhalter**. Steuerhinweis „inkl. MwSt. / Kleinunternehmer (§19 UStG)“ als Platzhalter. Duo-Bundle „Preis offen“.
- Farben nur Schwarz, Weiß und eine neutrale Graufamilie, keine Akzentfarbe.
- **Keine erfundenen Fakten:**
  - keine Gramm-Angaben, Zertifikate, Kundenzahlen, Sterne oder Bewertungen
  - keine Pflegehinweise und keine Lieferzeiten
  - Alles, was offen ist, steht sichtbar in [eckigen Klammern] als Platzhalter.
- Reviews sind nur als klar markierte „Review placeholder“ angelegt. Der Instagram-Grid nutzt eigene Lifestyle-Bilder mit Platzhalter-Handle.
- Rechtstexte (Impressum, Datenschutz, AGB, Widerruf) sind nur Platzhalter-Links. Der Support-Kontakt ist support@tyrow-aesthetics.com.
- Warenkorb, Newsletter und Express-Checkout sind Frontend-Attrappen ohne Backend. Der Warenkorb liegt im localStorage.

**Bilder**
- Alle Bilder sind KI-generiert mit FLORA, insgesamt 4,65 $ von 6 $ Budget. Details stehen in `tyrow-assets/ASSETS.md`.
- **Vor dem Launch ersetzen durch echte Fotos vom Muster**, vor allem Noppen, Innenseite und Magnet.
- Die Logo-SVGs in `tyrow-assets/brand/` sind nachgezeichnet. Bitte durch deine Original-Vektordateien ersetzen.

## Offene Fragen an dich

1. Wie sind Noppen-Layout und Farbe nach dem Muster? Ist die Innenseite wirklich hellgrau?
2. Wie sieht der finale Box-Deckel aus?
3. Preis, Duo-Bundle-Preis und Steuerstatus (Kleinunternehmer ja/nein)?
4. Welche Versandzeiten, Versandkosten und Rückgabefrist gelten?
5. Wie lauten die Pflegehinweise (Waschtemperatur, Trockner)?
6. Gibt es echte Social-Handles?

## Nicht Teil dieses Schritts

- Liquid/Shopify-Theme
- echte Rechtstexte
- echte Reviews
- Zahlungsanbindung
