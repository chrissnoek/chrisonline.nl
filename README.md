# Chris Online — portfolio

Website over GEO, AI-vindbaarheid en Shopify van **Chris Snoek** ([chrisonline.nl](https://chrisonline.nl)).
Een statische, razendsnelle site gebouwd met Astro, met topscores op het oog: minimale
client-side JavaScript, geoptimaliseerde afbeeldingen, self-hosted fonts en volledige
toegankelijkheid (WCAG 2.2 AA).

## Stack

| Onderdeel       | Keuze                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------ |
| Framework       | [Astro](https://astro.build) (statische output)                                            |
| Taal            | TypeScript (strict)                                                                        |
| Styling         | [Tailwind CSS v4](https://tailwindcss.com) + eigen tokensysteem in `src/styles/global.css` |
| Interactiviteit | Vanilla TypeScript per component; React alleen voor het (niet gemonteerde) chat-eiland     |
| Fonts           | Inter (body/UI) + Instrument Serif (koppen), self-hosted via de Astro Fonts API            |
| Afbeeldingen    | `astro:assets` → AVIF/WebP, responsive, zonder layout shift                                |
| Content         | Astro Content Collections (Markdown/MDX + Zod-validatie)                                   |
| Hosting         | Netlify (statisch) + Netlify Forms voor het contactformulier                               |

## Lokaal draaien

Vereist **Node 20 of 22**.

```bash
npm install        # dependencies installeren
npm run dev        # ontwikkelserver op http://localhost:4321
```

Andere scripts:

```bash
npm run build      # productiebuild naar ./dist
npm run preview    # bekijk de productiebuild lokaal
npm run check      # TypeScript- en Astro-typecheck (moet schoon zijn)
npm run lint       # ESLint + Prettier-check
npm run format     # code automatisch formatteren
```

## Content aanpassen

### Site-brede instellingen

Alle merk-, contact- en SEO-gegevens staan op één plek:

- **`src/config/site.ts`** — naam, merknaam, tagline, e-mail, social links, navigatie en
  SEO-standaarden. Pas hier je gegevens aan en ze werken overal door (inclusief de JSON-LD
  structured data en de footer).
- **`src/config/geo.ts`** — de GEO-diensten, indicatieve prijzen, FAQ’s en teksten voor de homepage en dienstpagina’s.

### Gratis persoonlijke AI-scan

Op de homepage en op /gratis-ai-scan/ staat hetzelfde formulier. De intake vraagt naar het bedrijf, de doelgroep, doelen en contactgegevens. Bij plannen voor een nieuwe website komen er vragen bij over functionaliteit en platform. Zonder JavaScript is het hele formulier zichtbaar. Aanvragen gaan naar Netlify Forms onder de naam ai-scan. De e-mailmelding voor alle formulieren geldt ook voor deze aanvragen. Er zijn geen API-sleutels nodig.

1. Bekijk de aanvraag in Netlify Forms of de melding in je mailbox. Maak twee algemene klantvragen zonder merknaam of persoonlijke gegevens.
2. Start lokaal met `npm run dev` en open `/intern/ai-scan` op het lokale adres. Controleer onder Techniek de opgegeven website en gebruik Vermeldingen voor de twee vragen. De interne pagina en bijbehorende API-routes worden uitsluitend in de ontwikkelserver geregistreerd. De productiebuild bevat geen publieke zoek- of scan-API.
3. Noteer de datum, genoemde aanbieders en bronlinks per dienst. Bij een nieuwe website zonder domein kun je de gewenste inhoud baseren op wat klanten nu te zien krijgen. Mail je bevindingen en drie concrete verbeterpunten binnen twee werkdagen naar de aanvrager.

`npm test` draait de offline controles met Node 22.13 of nieuwer. De persoonlijke aanvraag start geen zoekopdrachten en gebruikt geen Apify, Groq of Upstash.

### Projecten / werk toevoegen of bewerken

Projecten zijn losse bestanden in **`src/content/projects/`**. Voeg een project toe door een nieuw
`.mdx`-bestand aan te maken (kopieer een bestaand bestand als startpunt). De frontmatter wordt
gevalideerd tegen het schema in `src/content.config.ts`:

```yaml
---
title: 'Projecttitel'
client: 'Klantnaam'
summary: 'Korte samenvatting (1–2 zinnen). Wordt ook gebruikt als meta description.'
role: 'Designer & Developer'
skills:
  - Webdesign
  - Webdevelopment
cover: '../../assets/projects/mijn-mockup.png' # afbeelding in src/assets/projects/
coverAlt: 'Beschrijvende alt-tekst voor de afbeelding.'
pubDate: 2026-02-11 # ISO-datum
order: 1 # volgorde in de grid (lager = eerder)
url: 'https://voorbeeld.nl' # optioneel, live-link
placeholder: false # zet op true zolang het placeholder-content is
accent: '#00B0D5' # accentkleur die past bij de mockup-achtergrond
---
## De opdracht

De inhoud van de projectpagina in **Markdown of MDX**…
```

- Leg de coverafbeelding in `src/assets/projects/` — die wordt automatisch geoptimaliseerd
  (AVIF/WebP, juiste afmetingen, geen layout shift).
- De URL van het project wordt afgeleid van de bestandsnaam: `mijn-project.mdx` →
  `/werk/mijn-project`.
- Verwijder de `> _Placeholder-tekst …_`-blokken en zet `placeholder: false` zodra de definitieve
  inhoud erin staat. Projecten met `placeholder: true` tonen een zichtbaar "placeholder"-label.

> **Let op (placeholder-content):** de huidige projectteksten zijn deels placeholder. De drie
> ingevoerde projecten (VI Travel, VoetbalreizenXL, Centrym Fysiotherapie) bevatten realistische
> Nederlandse teksten op basis van de aangeleverde omschrijvingen — vervang of vul ze aan waar
> nodig.

### Shopify Apps

De homepage toont klantprojecten onder `#werk`. Eigen apps zijn bereikbaar via de footer.
De aparte overzichtspagina staat op `/shopify-apps/`. Appdetailpagina's behouden
hun `/werk/<slug>/`-adres. De navigatie naar vorige en volgende projecten blijft
binnen dezelfde categorie.

Gebruik voor een gepubliceerde app `projectType: 'shopify-app'` en voeg
`application` toe met `name`, `tagline`, `audience`, `features` en `languages`.
`pubDate` is de bevestigde publieke lanceringsdatum; de nieuwste app staat bovenaan.
Gebruik echte screenshots uit `src/assets/projects/<slug>/`.

Dezelfde contentbron levert de productinformatie in HTML, SoftwareApplication-data,
`/shopify-apps.md`, `/ai/shopify-apps.md` en `/werk/<slug>.md`. Werk bij een nieuwe
app ook de verwijzingen in `public/llms.txt` en de overzichtsbeschrijving bij.
De sitemap en de bestaande IndexNow-plugin nemen nieuwe HTML-pagina's automatisch mee.
Prijzen en reviews worden niet uit verouderde documentatie overgenomen.

De Engelse producttak staat op `/en/shopify-apps/` met afzonderlijke pagina's
voor SpecFinch en PromoFinch. De Engelse copy staat in `src/content/apps-en/`;
bestandsnamen koppelen aan de oorspronkelijke projecten. Afbeeldingen, datums en
App Store-links komen uit die oorspronkelijke bron. Engelse Markdown-versies
worden uit dezelfde Engelse content opgebouwd. Taalparen en appnavigatie staan
in `src/config/app-locales.ts`; de taalkeuze en wederzijdse `hreflang`-links
worden op beide versies automatisch getoond. Elke taalversie heeft haar eigen canonical.

### Profielfoto

De hero-foto staat in `src/assets/me/chris-snoek.jpg`. Vervang dit bestand (zelfde naam) om de
foto te wijzigen.

### Open Graph / social share-afbeelding

De standaard share-afbeelding staat in `public/og/og-default.png` (1200×630) en wordt gegenereerd
met `npm run og` (zie `scripts/generate-og.mjs`). Per pagina kun je een andere meegeven via de
`image`-prop op `BaseLayout`.

### Designsysteem

Alle kleuren, typografie, knoppen en bouwstenen staan in `src/styles/global.css` (tokens en
componentklassen) en `src/styles/motion.css` (entree- en scrollanimaties). Componenten gebruiken
uitsluitend die tokens, zodat de dag-/avondstand overal doorwerkt. Gedeelde bouwstenen:
`SectionHeading`, `CtaBand`, `Faq`, `Breadcrumbs`, `BrandMark`, `Logo`. De ontwerpkeuzes staan in
`docs/design/brand-2026.md`.

## Toegankelijkheid & performance

- Semantische HTML met landmarks, één `<h1>` per pagina en een logische heading-structuur.
- Skip-to-content-link, zichtbare focus-states en volledige toetsenbordnavigatie.
- Kleurcontrast gecontroleerd tegen WCAG AA (zie de tokens in `src/styles/global.css`).
- Alle animaties (scroll-reveal, hover, page transitions) worden uitgeschakeld bij
  `prefers-reduced-motion`.
- Dag- en avondstand: de site volgt de klok van de bezoeker (ochtend, dag, avond, nacht) en
  schakelt 's avonds naar een donker schema. Bezoekers kunnen de stand in de footer vastzetten
  ("Studiolicht"); de keuze wordt lokaal opgeslagen. Zie `src/components/Daylight.astro` en de
  tokens in `src/styles/global.css`.

## Contactformulier (Netlify Forms)

Het contactformulier draait op **Netlify Forms** en heeft geen API-sleutel of externe service
nodig. Het werkt automatisch zodra de site op Netlify staat:

1. Deploy de site naar Netlify (zie hieronder).
2. Schakel in het Netlify-dashboard onder **Forms** de formulierdetectie in (eenmalig).
3. Inzendingen verschijnen in het Netlify-dashboard; stel daar eventueel e-mailnotificaties in.

Het formulier valt bij succes terug op de bedankpagina (`/bedankt`) en gebruikt een honeypot-veld
tegen spam (geen reCAPTCHA nodig).

## Deployen naar Netlify

De `netlify.toml` is al ingesteld (`build = npm run build`, `publish = dist`, Node 22).

1. Push deze repository naar GitHub/GitLab.
2. Maak in Netlify een nieuwe site aan vanuit de repository — de build-instellingen worden uit
   `netlify.toml` gelezen.
3. Zet je productiedomein. De canonieke URL staat in `astro.config.mjs` (`site:`) en in
   `src/config/site.ts`; pas die aan als het domein wijzigt.

### Zoekmachines en IndexNow

De [regionale zoektermen, webzoektest en meetaanpak](docs/marketing/lokale-vindbaarheid-2026-12-17.md)
koppelen elke zoekvraag aan een pagina. De vestigingsplaats staat in `BUSINESS.address` en het
werkgebied in `SERVICE_CITIES` in `src/config/site.ts`. Gebruik `serviceLd` uit `src/lib/seo.ts`
voor de aanbieder, URL en het werkgebied van nieuwe Nederlandse dienstpagina’s.

De sitemap wordt bij elke build bijgewerkt op `/sitemap-index.xml`. Dien deze URL in
bij Google Search Console en Bing Webmaster Tools. Google gebruikt geen IndexNow;
individuele indexeringsverzoeken blijven beschikbaar via URL-inspectie in Search Console.

De lokale Netlify-plugin in `plugins/indexnow/` meldt na een succesvolle
productiepublicatie de nieuwe, gewijzigde en uit de sitemap verwijderde URL's via
IndexNow. Hij vergelijkt HTML-hashes met de laatste geaccepteerde inzending in de
Netlify-buildcache. De eerste run (of een gewiste cache) meldt alle openbare
sitemap-URL's. Previewbuilds sturen niets. Het live manifest en het publieke
verificatiebestand worden gecontroleerd voordat de melding wordt verstuurd.

De status staat in het Netlify-deploylog onder **IndexNow**. HTTP 200 betekent
ontvangen; bij HTTP 202 moet IndexNow de sleutel nog valideren. Dit garandeert geen
indexering. Een fout markeert de plugin als mislukt, laat de gepubliceerde site
staan en bewaart de vorige inzendstatus voor een volgende productiepublicatie.

Een losse URL opnieuw aanmelden, nadat het verificatiebestand live staat:

```bash
npm run indexnow -- https://www.chrisonline.nl/werk/specfinch/
```

De IndexNow-sleutel is een publiek verificatiebestand, geen toegangstoken voor
Google, Bing of Netlify. Bij een domeinwijziging moet ook de origin in de plugin
worden bijgewerkt. De plugin volgt uitsluitend de openbare HTML-sitemap;
persoonlijke `/voor/`-pagina's en de bedankpagina zijn daarvan uitgesloten.

## Projectstructuur

```
src/
├─ assets/            # afbeeldingen (geoptimaliseerd via astro:assets)
│  ├─ me/             #   profielfoto
│  └─ projects/       #   project-mockups
├─ components/        # herbruikbare componenten
│  ├─ sections/       #   homepage-secties (Hero, About, Services, …)
│  ├─ BaseHead.astro  #   SEO: meta, OG, Twitter, JSON-LD
│  ├─ ContactForm.vue #   contactformulier (Vue-island)
│  └─ …
├─ config/            # site.ts + services.ts — centrale configuratie
├─ content/projects/  # projecten als MDX (content collection)
├─ layouts/           # BaseLayout (head, header, footer, transitions)
├─ pages/             # routes: index, contact, bedankt, werk/[id], robots.txt
└─ styles/            # global.css — design tokens & basisstijlen
```

## Engelse gidsen en app-vindbaarheid

`src/content/guides-en/*.md` levert `/en/guides/<id>/` en de bijbehorende
Markdown-route. Titel, kort antwoord, auteur/datum en praktische inhoud komen
uit dezelfde bron. `englishApps.relatedGuide` moet naar een gids voor diezelfde
app verwijzen; de build controleert de koppeling. De Engelse navigatie en footer
verwijzen naar de gidsenindex. Gidsen met andere inhoud dan Nederlandse artikelen
krijgen geen fictieve vertaalkoppeling via hreflang.

Onderzoek, concurrentiesnapshot, per-app zoekintenties en meetplan staan in
[het SEO/GEO-onderzoek van 13 oktober 2026](docs/marketing/seo-geo-2026-10-13.md).
