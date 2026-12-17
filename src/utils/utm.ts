/**
 * Standaard UTM-parameters voor uitgaande links vanuit het portfolio,
 * zodat in de analytics van de bestemming zichtbaar is dat het verkeer
 * van chrisonline.nl komt.
 */
const UTM_PARAMS = {
  utm_source: 'Website',
  utm_medium: 'Portfolio',
  utm_campaign: 'ChrisOnline',
} as const;

/**
 * Voegt de standaard UTM-parameters toe aan een externe URL.
 * Bestaande query-parameters blijven behouden.
 */
export function withUtm(url: string, overrides: Record<string, string> = {}): string {
  const u = new URL(url);
  for (const [key, value] of Object.entries({ ...UTM_PARAMS, ...overrides })) {
    u.searchParams.set(key, value);
  }
  return u.toString();
}

export function withAppStoreUtm(url: string, appId: string, placement: string): string {
  return withUtm(url, {
    utm_source: 'chrisonline',
    utm_medium: 'website',
    utm_campaign: `shopify_app_${appId.replaceAll('-', '_')}`,
    utm_content: placement,
  });
}
