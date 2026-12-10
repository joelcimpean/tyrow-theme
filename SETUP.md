# TYROW Studio White – Einrichtung im Shopify-Admin

Diese Anleitung führt vom leeren Shop bis zum Livegang mit dem Theme **TYROW Studio White**
(basiert auf Dawn 16.2.0). Alle Texte im Shop sind Englisch, die Admin-Schritte sind hier auf
Deutsch beschrieben. Menüpunkte im Admin heißen je nach Spracheinstellung leicht anders
(z. B. *Onlineshop → Themes*).

Reihenfolge: 1. Theme verbinden → 2. Metafelder anlegen → 3. Produkt importieren →
4. Bilder hochladen → 5. Metafelder befüllen → 6. Menüs und Rechtstexte → 7. Theme prüfen →
8. Platzhalter ersetzen → 9. Veröffentlichen.

---

## 1. Theme mit GitHub verbinden

1. *Onlineshop → Themes*.
2. Unter *Theme-Bibliothek* auf **Theme hinzufügen → Von GitHub verbinden** klicken.
3. GitHub-Konto bzw. Organisation wählen, Repository **`tyrow-theme`**, Branch **`main`**.
4. Das Theme erscheint als unveröffentlichtes Theme in der Bibliothek.

Wichtig: Shopify synchronisiert in beide Richtungen. Änderungen im Theme-Editor (Texte, Bilder,
Einstellungen) werden als Commits in `main` zurückgeschrieben, z. B. in `config/settings_data.json`
und `templates/*.json`. Vor lokalen Änderungen daher immer zuerst `git pull`.

---

## 2. Metafeld-Definitionen anlegen

*Einstellungen → Benutzerdefinierte Daten → Produkte → Definition hinzufügen.*
Namespace und Schlüssel müssen exakt so heißen, sonst findet das Theme die Werte nicht.

| Name (frei wählbar) | Namespace und Schlüssel | Typ | Wird verwendet in |
|---|---|---|---|
| Maße | `custom.dimensions` | Einzeiliger Text | Produktseite: Tab *Material & dimensions* (Zeile *Size*), Startseite: Etikett auf der Produktbühne |
| Material | `custom.material` | Mehrzeiliger Text | Tab *Material & dimensions* (Zeile *Material*) |
| Pflege | `custom.care` | Rich Text | Tab *Care* |
| Lieferumfang | `custom.box_contents` | Mehrzeiliger Text (oder Rich Text) | Sektion *What's in the box* (optional, siehe unten) |
| Versand und Rückgabe | `custom.shipping_returns` | Rich Text | Tab *Shipping & returns* |

Ist ein Metafeld leer, zeigt das Theme automatisch einen Ersatztext (z. B.
„[Care instructions confirmed with final sample]“). Der Shop funktioniert also auch ohne Metafelder.

---

## 3. Produkt anlegen oder importieren

### Variante A: CSV-Import (empfohlen)

1. *Produkte → Importieren*.
2. Datei **`setup/products.csv`** aus diesem Repository hochladen.
3. Import bestätigen.

Die Datei legt an:

- Titel **TYROW Gym Towel**, Handle **`tyrow-gym-towel`** (die Startseite verlinkt genau diesen Handle)
- Option **Color** mit den Werten **Black** und **White**
- Preis **39,90 €** je Variante (Platzhalterpreis, vor dem Launch prüfen)
- Bestand **nicht verfolgt**, Status **Entwurf**, keine Bilder

### Variante B: von Hand

*Produkte → Produkt hinzufügen*: Titel `TYROW Gym Towel`, unter *Suchmaschinen-Eintrag* den
URL-Handle auf `tyrow-gym-towel` setzen, Variante mit Option **Color** = `Black`, `White`
anlegen, Preis eintragen, *Bestand verfolgen* ausschalten.

Wichtig für das Theme: Die Option muss **Color** (oder `Colour` / `Farbe`) heißen und die Werte
**Black** und **White**, denn daraus ergeben sich die Bild-Tags `#black` und `#white`.

---

## 4. Bilder hochladen (mit Farb-Tags im Alt-Text)

Die Bilder liegen im Branch **`concepts`** dieses Repositorys im Ordner **`tyrow-assets/`**
(Unterordner `packshots/`, `packaging/`, `lifestyle/`). Auf GitHub den Branch `concepts` wählen
und die Dateien einzeln herunterladen (oder `git checkout concepts`). Es werden die
**`.webp`-Dateien** verwendet (für die freigestellten Bilder alternativ die `.png`).

### So funktioniert die Zuordnung

Jedes Produktbild bekommt im **Alt-Text** einen Farb-Tag:

- `#black` → Bild erscheint nur, wenn *Black* gewählt ist
- `#white` → Bild erscheint nur bei *White*
- **kein Tag** → Bild erscheint bei beiden Farben

Der Tag wird im Shop automatisch aus dem Alt-Text entfernt, Kunden und Screenreader sehen ihn
nicht. Alt-Text bearbeiten: im Produkt auf das Bild klicken → *Alt-Text hinzufügen*.

### Reihenfolge und Alt-Texte

Bilder in genau dieser Reihenfolge hochladen (erst alle Black, dann alle White) und die
Alt-Texte inklusive Tag eintragen:

| Pos. | Datei | Alt-Text |
|---|---|---|
| 1 | `packshots/packshot_black_cutout_1x1.webp` | `Black TYROW Gym Towel, front view: white outline TYROW wordmark along the long side, T-monogram with AESTHETICS on the short end #black` |
| 2 | `packshots/packshot_black_flat_4x5.webp` | `Black towel lying flat, seen from above on a light grey background #black` |
| 3 | `packshots/packshot_black_flip_open_4x5.webp` | `Black towel with the top layer folded back at the open short end, showing the light grey inside with grip dots #black` |
| 4 | `packshots/packshot_black_underside_dots_4x5.webp` | `Unprinted black underside of the towel covered with a grid of flat silicone grip dots #black` |
| 5 | `packshots/packshot_black_folded_4x5.webp` | `Black towel folded into a compact rectangle with the T-monogram and AESTHETICS on top #black` |
| 6 | `packaging/packaging_box_open_black_34_4x5.webp` | `Open black gift box holding the folded black towel, one corner turned back #black` |
| 7 | `lifestyle/lifestyle_rack_magnet_4x5.webp` | `Black towel hanging from the steel upright of a power rack, held by its concealed magnets #black` |
| 8 | `packshots/packshot_white_cutout_1x1.webp` | `White TYROW Gym Towel, front view: black outline TYROW wordmark along the long side, T-monogram with AESTHETICS on the short end #white` |
| 9 | `packshots/packshot_white_flat_4x5.webp` | `White towel lying flat, seen from above on a dark charcoal background #white` |
| 10 | `packshots/packshot_white_flip_open_4x5.webp` | `White towel with the top layer folded back at the open short end, showing the light grey inside with grip dots #white` |
| 11 | `packshots/packshot_white_underside_dots_4x5.webp` | `Unprinted white underside of the towel covered with a grid of flat light grey silicone grip dots #white` |
| 12 | `packshots/packshot_white_folded_4x5.webp` | `White towel folded into a compact rectangle with the black T-monogram and AESTHETICS on top #white` |
| 13 | `packaging/packaging_box_open_white_34_4x5.webp` | `Open black gift box holding the folded white towel, one corner turned back #white` |
| 14 | `lifestyle/lifestyle_bench_light_4x5.webp` | `White towel lying flat on a black weight bench in a bright concrete studio #white` |

Danach die **Variantenbilder** setzen (*Varianten → Black → Bild*): Black → Bild 1, White → Bild 8.
Dadurch steht beim Farbwechsel das freigestellte Bild vorne, und Warenkorb/Checkout zeigen das
passende Bild.

Weitere Bilder ohne Tag (z. B. Detailaufnahmen) erscheinen bei beiden Farben hinten in der Galerie.

Die freigestellten Bilder 1 und 8 nutzt auch die Startseite: Die Sektion *TYROW featured product*
sucht pro Farbe das erste Bild mit dem passenden Tag und zeigt es auf der hellen Bühne.

---

## 5. Metafelder befüllen

Im Produkt ganz unten unter *Metafelder*:

| Metafeld | Wert |
|---|---|
| Maße (`custom.dimensions`) | `45 × 110 cm` |
| Material (`custom.material`) | `Microfiber suede – soft, matte, suede-look surface` |
| Pflege (`custom.care`) | leer lassen, bis die Pflegehinweise am finalen Muster bestätigt sind (bis dahin erscheint „[Care instructions confirmed with final sample]“) |
| Lieferumfang (`custom.box_contents`) | optional. **Leer lassen** zeigt die gestaltete Liste aus dem Theme-Editor (Handtuch, Geschenkbox, Einlegekarte). Ein Wert hier ersetzt die Liste durch einfachen Text. |
| Versand und Rückgabe (`custom.shipping_returns`) | Versandzeiten, -kosten und Rückgaberegeln, sobald sie feststehen (bis dahin erscheinen Platzhalter) |

Keine Angaben erfinden: keine Grammaturen, Zertifikate, Waschtemperaturen oder Lieferzeiten,
solange sie nicht bestätigt sind.

---

## 6. Menüs und Rechtstexte

### Rechtstexte

*Einstellungen → Richtlinien*: **Impressum**, **Datenschutzerklärung**, **AGB (Nutzungsbedingungen)**,
**Widerrufsbelehrung (Rückerstattungsrichtlinie)** und **Versandrichtlinie** anlegen
(rechtlich geprüfte Texte, z. B. vom Händlerbund oder einer Kanzlei).

### Menüs

*Onlineshop → Navigation*. Der **Handle** des Menüs muss stimmen, die Theme-Vorlagen verweisen darauf.

**Hauptmenü** (Handle `main-menu`, existiert bereits):

| Titel | Link |
|---|---|
| Shop | Produkt *TYROW Gym Towel* |
| About | `/#about` |
| FAQ | `/#faq` |
| Contact | Seite *Kontakt* (`/pages/contact`, unter *Onlineshop → Seiten* mit der Vorlage `contact` anlegen) |

**Footer Shop** (neues Menü, Titel „Footer Shop“ → Handle `footer-shop`):

| Titel | Link |
|---|---|
| Gym Towel | Produkt *TYROW Gym Towel* |
| All products | `/collections/all` |

**Footer Help** (Handle `footer`, existiert bereits als „Footer-Menü“):

| Titel | Link |
|---|---|
| FAQ | `/#faq` |
| Contact | Seite *Kontakt* |
| Shipping | Richtlinie *Versandrichtlinie* |

Die Support-Adresse **support@tyrow-aesthetics.com** erscheint automatisch als letzter Eintrag
dieser Spalte (Footer-Sektion → Block *Help* → Feld „Email address after the menu links“) und als
Link in der FAQ-Einleitung der Startseite. Ändern lässt sie sich an diesen beiden Stellen im Theme-Editor.

**Legal** (neues Menü, Titel „Legal“ → Handle `legal`):

| Titel | Link |
|---|---|
| Impressum | Richtlinie *Impressum* |
| Datenschutz | Richtlinie *Datenschutzerklärung* |
| AGB | Richtlinie *Nutzungsbedingungen* |
| Widerruf | Richtlinie *Rückerstattungsrichtlinie* |

Der Footer zeigt zusätzlich Shopifys eigene Richtlinien-Links (Einstellung *Richtlinien-Links anzeigen*
in der Footer-Sektion). Wenn das doppelt wirkt, dort ausschalten.

### Warenkorb

*Theme anpassen → Theme-Einstellungen → Warenkorb*: Typ **Drawer**, **Warenkorbnotiz** an. Die Notiz
heißt im Shop „Gift note (optional)“; der Platzhaltertext („A few words for the box“) ist dort
einstellbar. Wie Notizen beim Packen beigelegt werden, ist noch offen (siehe Platzhalter).

---

## 7. Theme prüfen (Vorschau)

*Onlineshop → Themes → TYROW Studio White → Anpassen*.

- **Startseite**: Hero, Statement, Produkt mit Farbwechsel, Flip-Schritte, Detailkarten,
  „On the bench“, Unboxing, Social-Raster, FAQ, Newsletter.
- **Produktseite**: Farbwechsel Black/White → Galerie zeigt nur die Bilder der Farbe,
  Farbhinweis wechselt, „What's in the box“-Bild wechselt, „Complete the set“ zeigt die andere Farbe.
- **In den Warenkorb** auf Start- und Produktseite → Drawer öffnet sich, Geschenknotiz sichtbar.
- **Mobil** (Vorschau-Umschalter oben): Galerie wischen, Karten-Reihen wischen. Auf der Produktseite
  erscheint nach dem Scrollen am unteren Rand die Kaufleiste (Bild der gewählten Farbe, Titel, Preis,
  „Add to cart“). Sie legt die im Produktformular gewählte Variante und Menge in den Warenkorb; ist die
  Variante nicht verfügbar, springt sie zurück zur Farbauswahl. Ein- und ausschalten: Sektion
  *TYROW sticky add to cart* in der Produktvorlage.

Bilder in den TYROW-Sektionen: Solange im Editor kein Bild gewählt ist, nutzt das Theme die
mitgelieferten Studio-Bilder. Für beste Ladezeiten die Bilder im Editor einmal auswählen bzw.
hochladen; dann liefert Shopify automatisch passende Größen aus.

Schriften: Instrument Sans und Instrument Serif werden vom eigenen Shop-Server geladen
(*Theme-Einstellungen → TYROW → „Use self-hosted Instrument Sans“* = an). So entstehen keine Anfragen an
Google Fonts (DSGVO, LG München I, Az. 3 O 17493/20). Die Schriftauswahl unter *Typografie*
greift nur, wenn diese Option aus ist.

---

## 8. Offene Platzhalter (vor dem Launch ersetzen)

Alle Platzhalter stehen in eckigen Klammern oder tragen das Etikett „placeholder“. Sie lassen sich
im Theme-Editor ändern.

| Wo | Platzhalter | Ersetzen durch |
|---|---|---|
| Ankündigungsleiste | „[Shipping offer – placeholder]“ | Versandangebot oder entfernen |
| Startseite und Produktseite, Preis | Etikett „Price placeholder“ | Etikett entfernen, wenn der Preis final ist (Startseite: Block *Price* → Feld „Badge next to the price“ leeren; Produktseite: Block *TYROW note* „Price placeholder“ löschen; *Complete the set* → *Price badge*; mobile Kaufleiste *TYROW sticky add to cart* → „Note after the price“ leeren) |
| Startseite und Produktseite | „Incl. VAT / small-business note (§19 UStG) – placeholder“ | Steuerhinweis je nach Status (Kleinunternehmer oder „inkl. MwSt.“, englisch formuliert) |
| Produktseite, Tab *Care*; FAQ „How do I care for it?“ | „[Care instructions confirmed with final sample]“ | Pflegehinweise nach Musterfreigabe (Metafeld `custom.care` bzw. FAQ-Zeile) |
| Produktseite, Tab *Shipping & returns*; FAQ „Shipping“ / „Returns“ | „[Shipping times …]“, „[Return policy – placeholder]“ | echte Angaben (Metafeld `custom.shipping_returns`, FAQ-Zeilen) |
| Newsletter | Einwilligungstext „By subscribing you agree to receive emails from TYROW …“ | rechtlich prüfen lassen; in Shopify Double-Opt-in aktivieren (*Einstellungen → Kundenkonten / Kundenmarketing*); optional Anreiz ergänzen, z. B. Rabatt auf die erste Bestellung, nur wenn es ihn wirklich gibt |
| Unbox-Sektion, Geschenkkarte | „[How gift notes are included – placeholder]“ | wie die Geschenknotiz beigelegt wird |
| What's in the box | „[Insert card / care card – placeholder]“ | tatsächlicher Box-Inhalt |
| Flip-Schritte, Up close, FAQ | Hinweis „final dot layout confirmed with the production sample“ | nach Musterfreigabe anpassen oder entfernen |
| Social-Raster | Etikett „Placeholder“, Handle „@tyrow.aesthetics“ | echte Posts und Links eintragen, *Placeholder* ausschalten – oder Sektion durch ein Instagram-App-Block ersetzen |
| Reviews | graue Balken „Review placeholder“ | Bewertungs-App installieren (z. B. Shopify Product Reviews oder Judge.me) und in der Sektion *TYROW reviews placeholder* den App-Block hinzufügen. Sobald ein App-Block da ist, verschwinden die Platzhalterkarten. Keine erfundenen Sterne oder Bewertungen. |
| Complete the set | nur die andere Farbe | optional ein Duo-Bundle anlegen und unter *Products* auswählen; ohne Preis/Bestand erscheint „Price TBD“ / „Coming soon“ |

---

## 9. Checkliste vor dem Livegang

- [ ] Theme über GitHub verbunden (Branch `main`), Vorschau geprüft
- [ ] Metafeld-Definitionen angelegt (Abschnitt 2) und befüllt (Abschnitt 5)
- [ ] Produkt `tyrow-gym-towel` mit Black/White, Preis geprüft, **Status: Aktiv**, Vertriebskanal *Onlineshop*
- [ ] 14 Bilder in der richtigen Reihenfolge, Alt-Texte mit `#black` / `#white`, Variantenbilder gesetzt
- [ ] Bestand / Verkauf bei Nichtverfügbarkeit bewusst entschieden (Import: nicht verfolgt)
- [ ] Gewicht je Variante eingetragen (für Versandkosten), SKUs optional
- [ ] Versandprofile und Steuern (*Einstellungen → Versand*, *→ Steuern und Abgaben*) eingerichtet
- [ ] Zahlungsanbieter aktiv (Shopify Payments / PayPal) – die Express-Buttons erscheinen erst dann
- [ ] Rechtstexte: Impressum, Datenschutz, AGB, Widerruf, Versand (Abschnitt 6)
- [ ] Menüs `main-menu`, `footer-shop`, `footer`, `legal` angelegt
- [ ] Seite *Kontakt* angelegt
- [ ] Cookie-Banner / Einwilligung (*Einstellungen → Datenschutz des Kunden*) eingerichtet
- [ ] Alle Platzhalter aus Abschnitt 8 ersetzt oder bewusst gelassen
- [ ] Testbestellung (beide Farben, mit Geschenknotiz) durchgeführt und storniert
- [ ] Mobil und Desktop geprüft, Bilder scharf, Farbwechsel korrekt
- [ ] Shop-Passwort entfernt (*Einstellungen → Präferenzen → Passwortschutz*)

### Theme veröffentlichen

*Onlineshop → Themes* → beim Theme **TYROW Studio White** auf **⋯ → Veröffentlichen**.
Das vorherige Theme bleibt als Sicherung in der Bibliothek.
