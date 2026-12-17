/**
 * ──────────────────────────────────────────────────────────────────────────
 *  Centrale site-configuratie
 *  Pas hier je naam, merk, social links en SEO-standaarden aan.
 *  Dit is de enige plek waar je deze gegevens hoeft te wijzigen.
 * ──────────────────────────────────────────────────────────────────────────
 */

export const SITE = {
  /** Canonieke productie-URL (zonder trailing slash). Ook ingesteld in astro.config.mjs. */
  url: 'https://www.chrisonline.nl',

  /** Merknaam zoals getoond in de UI en in de browser-titel. */
  brand: 'Chris Online',

  /** Volledige naam (gebruikt in JSON-LD Person en in de footer). */
  author: 'Chris Snoek',

  /** Beroep / functietitel. */
  jobTitle: 'GEO-specialist en developer',

  /** Korte tagline onder de merknaam. */
  tagline: 'AI-vindbaarheid en technische SEO voor bedrijven en webshops.',

  /** Taal van de site (gebruikt in <html lang>). */
  lang: 'nl',

  /** Standaard locale voor Open Graph (og:locale). */
  ogLocale: 'nl_NL',
} as const;

/**
 * SEO-standaarden. Worden per pagina overschreven waar nodig.
 */
export const SEO = {
  defaultTitle: 'GEO-specialist in Volendam voor AI-vindbaarheid | Chris Online',
  titleTemplate: '%s | Chris Online',
  defaultDescription:
    'Chris Snoek helpt bedrijven en webshops vanuit Volendam met technische SEO en vindbaarheid in ChatGPT, Google en Perplexity. Vraag je gratis AI-scan aan.',
  /** Standaard Open Graph-afbeelding (in /public, absoluut gemaakt op basis van SITE.url). */
  defaultOgImage: '/og/og-default.png',
} as const;

/**
 * Contactgegevens.
 */
export const CONTACT = {
  email: 'info@chrisonline.nl',
  /** Wordt gebruikt voor het mailto-fallback onderwerp. */
  emailSubject: 'Aanvraag via chrisonline.nl',
  /** Boekingslink voor een (video)gesprek — zelfde bron als de chat (PUBLIC_BOOKING_URL). */
  bookingUrl: import.meta.env.PUBLIC_BOOKING_URL || 'https://cal.eu/chrissnoek/30min',
} as const;

/**
 * Formele bedrijfsgegevens voor privacytekst en structured data.
 * Houd deze gegevens gelijk aan de inschrijving bij de KvK.
 */
export const BUSINESS = {
  name: 'Chris Online',
  kvkNumber: '80020097',
  address: {
    streetAddress: 'Dirkslandstraat 15',
    postalCode: '1131 CD',
    addressLocality: 'Volendam',
    addressRegion: 'Noord-Holland',
    addressCountry: 'NL',
  },
} as const;

/** Werkgebied voor opdrachten. Alleen BUSINESS.address is een vestigingsadres. */
export const SERVICE_CITIES = [
  BUSINESS.address.addressLocality,
  'Edam',
  'Purmerend',
  'Amsterdam',
  'Hoorn',
  'Medemblik',
  'Zaandam',
  'Alkmaar',
  'Haarlem',
] as const;

/**
 * Social profielen. De `url`-waarden komen ook in JSON-LD `sameAs` terecht,
 * dus houd ze volledig en correct.
 */
export const SOCIALS = [
  {
    name: 'LinkedIn',
    handle: 'chrissnoek',
    url: 'https://www.linkedin.com/in/chrissnoek',
    icon: 'linkedin',
  },
  {
    name: 'E-mail',
    handle: CONTACT.email,
    url: `mailto:${CONTACT.email}`,
    icon: 'mail',
  },
] as const;

/**
 * Hoofdnavigatie. `href` is relatief aan de root; anchor-links (#...) scrollen
 * op de homepage naar de betreffende sectie.
 */
export const NAV = [
  { label: 'AI-vindbaarheid', href: '/ai-vindbaarheid/' },
  { label: 'Diensten', href: '/#diensten' },
  { label: 'Werkwijze', href: '/#werkwijze' },
  { label: 'Ervaring', href: '/#werk' },
  { label: 'Kennisbank', href: '/kennis/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export type Social = (typeof SOCIALS)[number];
export type NavItem = (typeof NAV)[number];
