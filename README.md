# elektro krone

astro + typescript, ohne css-framework. node >= 22.12.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build
npm start       # startet dist/server/entry.mjs (PORT, HOST setzen)
npm run check   # typprüfung
```

## struktur

- `src/pages/` – seiten (`.astro` je route), `sitemap.xml.ts`, `robots.txt.ts`
- `src/layouts/Base.astro` – grundgerüst, metadaten im `<head>`, strukturierte daten
- `src/data/` – alle texte und daten (kontakt, leistungen, bewertungen, zeitstrahl)
- `src/components/` – wiederverwendbare bausteine, kleine skripte direkt im `<script>` der komponente
- `src/actions/index.ts` – kontaktformular (astro action)
- `src/styles/global.css` – alle styles
- `src/lib/assets.ts` – findet bilder anhand des dateinamens

## bilder einfügen

Bilder liegen unter `src/assets/images/`. Die komponenten finden sie automatisch über den ordner und den dateinamen. Keine code-änderung nötig.

| ordner | datei | wofür |
| --- | --- | --- |
| `images/brand/` | `logo.webp` | logo in kopf- und fußzeile |
| `images/team/` | `firmenauto.webp` | foto auf „über uns“ |
| `images/team/` | `constantin-serper.webp` | portrait auf „über uns“ |
| `images/partner/` | `<partner-slug>.svg` | partnerlogos, slug siehe `site.ts` |
| `images/galerie/` | `beschreibung.webp` | galerie, zusätzlich in `src/data/gallery.ts` eintragen |
| `images/leistungen/<slug>/` | `01-beschreibung.webp` | bilder je leistung (erstes bild = vorschau) |

Erlaubte formate: `.webp`, `.avif`, `.jpg`, `.jpeg`, `.png`, `.svg`. Fehlt ein bild, zeigt die seite einen platzhalter.

Empfehlung: bilder vorher auf etwa 1600 px Breite verkleinern. Astro erzeugt beim build die passenden größen selbst. Nach einem neuen bild neu bauen.

## leistungen

Neue leistung in `src/data/services.ts` eintragen. Die detailseite `/dienstleistungen/<slug>` entsteht automatisch, ebenso der sitemap-eintrag und die JSON-LD-daten. Der ordner `images/leistungen/<slug>/` muss zum `slug` passen.

## bewertungen

Bewertungen stehen in `src/data/reviews.json`. Die sterne-zahl und die anzahl in `reviewStats` müssen zu den sichtbaren bewertungen passen. Die anzahl fließt in die strukturierten daten (`aggregateRating`) ein.

## seo

- Titel, beschreibung und kanonische url gibt jede seite an `<Base title description path>` weiter.
- strukturierte daten: `WebSite` und `Electrician` in `Base.astro`, `Service`, `FAQPage` und `BreadcrumbList` auf den leistungsseiten. Keine `aggregateRating` für eigene bewertungen.
- `site.url` in `site.ts` muss die echte domain sein, sonst stimmen kanonische links und sitemap nicht.
- google-unternehmensprofil: `googleProfileUrl` in `site.ts` setzen, dann erscheint ein link zu allen bewertungen.

## umgebungsvariablen

Vorlage: `.env.example`, als `.env.local` kopieren.

- `PUBLIC_GSC_VERIFICATION` – code aus der google search console, wird beim build eingesetzt. danach in der search console die sitemap `/sitemap.xml` einreichen.
- `INQUIRY_WEBHOOK_URL` – optional, als umgebungsvariable auf dem server. ohne eintrag geht das formular per formsubmit.co an info@elektro-krone.de (einmalig per e-mail aktivieren).

## bewertungen

`src/data/reviews.json`. Nur einträge mit `"stars": 5` werden angezeigt. Die startseite wählt bei jedem aufruf eine andere bewertung für den hero.

## rechtliches

`/datenschutz` ist ein entwurf. Vor dem livegang hosting-anbieter ergänzen und rechtlich prüfen lassen.

## deployment

Fast alle seiten werden beim build als html erzeugt (`dist/client`). Startseite und kontaktseite sowie das formular laufen über den node-server: `npm start` auf einem node-host, davor ein reverse proxy mit https. Weitere domains für das formular in `security.allowedDomains` in `astro.config.mjs` eintragen.

Rein statisches hosting ginge auch: dann in `src/pages/index.astro` und `kontakt.astro` `prerender = false` entfernen und das formular direkt an formsubmit.co schicken.
