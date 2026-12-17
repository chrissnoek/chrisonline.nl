export type AppLocale = 'nl' | 'en';

export const APP_LANGUAGE_PAGES = [
  { nl: '/tools/kortingsmarge/', en: '/en/tools/discount-margin/' },
  { nl: '/shopify-apps/', en: '/en/shopify-apps/' },
  { nl: '/werk/specfinch/', en: '/en/shopify-apps/specfinch/' },
  { nl: '/werk/promofinch/', en: '/en/shopify-apps/promofinch/' },
  { nl: '/werk/delivery-promise-nl/', en: '/en/shopify-apps/delivery-promise-nl/' },
  {
    nl: '/kennis/verwachte-bezorgdatum-shopify/',
    en: '/en/guides/show-estimated-delivery-date-shopify/',
  },
  { nl: '/kennis/korting-brutomarge-shopify/', en: '/en/guides/check-shopify-discount-margins/' },
] as const;

export function appLanguageAlternates(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  const pair = APP_LANGUAGE_PAGES.find((page) =>
    Object.values(page).some((href) => href.replace(/\/$/, '') === path),
  );
  return pair
    ? [
        { lang: 'nl' as const, href: pair.nl },
        { lang: 'en' as const, href: pair.en },
      ]
    : [];
}

export const EN_APP_NAV = [
  { label: 'Shopify Apps', href: '/en/shopify-apps/' },
  { label: 'SpecFinch', href: '/en/shopify-apps/specfinch/' },
  { label: 'PromoFinch', href: '/en/shopify-apps/promofinch/' },
  { label: 'Delivery Promise NL', href: '/en/shopify-apps/delivery-promise-nl/' },
  { label: 'Guides', href: '/en/guides/' },
] as const;
