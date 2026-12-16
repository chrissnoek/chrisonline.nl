export const platforms = {
  chatgpt: 'ChatGPT Search',
  google: 'Google AI-modus',
  perplexity: 'Perplexity',
} as const;

export type Platform = keyof typeof platforms;
export interface MentionInput {
  brand: string;
  domain: string;
  question: string;
}

export interface Finding {
  mentioned: boolean;
  excerpt: string;
  // A URL in the text is not necessarily a citation.
  source?: string;
  link?: string;
  checkedAt: string;
}

export interface Progress {
  results: Partial<Record<Platform, Finding | null>>;
  ticket?: string;
}

function host(value: string) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    if (url.username || url.password || url.port || /[\s\\]/.test(value)) return '';
    return url.hostname.replace(/^www\./, '').replace(/\.$/, '');
  } catch {
    return '';
  }
}

const normalize = (s: string) => s.normalize('NFKC').replace(/\s+/g, ' ').trim();

function namePattern(name: string) {
  const literal = normalize(name)
    .replace(/[.*+?^$()|[\]{}\\]/g, '\\$&')
    .replace(/[ ‐‑–—-]+/g, '[ ‐‑–—-]+');
  return new RegExp('(?<![\\p{L}\\p{M}\\p{N}])' + literal + '(?![\\p{L}\\p{M}\\p{N}])', 'iu');
}

export function parseMentionInput(raw: unknown): MentionInput {
  const data = raw as Partial<MentionInput> | null;
  const brand = typeof data?.brand === 'string' ? data.brand.trim() : '';
  const website = typeof data?.domain === 'string' ? data.domain.trim() : '';
  const question = typeof data?.question === 'string' ? data.question.trim() : '';
  if (brand.length < 2 || brand.length > 80 || !/[\p{L}\p{N}]/u.test(brand))
    throw new Error('Vul de bedrijfsnaam in zoals klanten die kennen.');
  const domain = host(website);
  if (website && (website.length > 2048 || !/^(?:[a-z0-9-]+\.)+[a-z][a-z0-9-]+$/i.test(domain)))
    throw new Error('Vul een domeinnaam in, bijvoorbeeld voorbeeld.nl.');
  if (question.length < 8 || question.length > 240 || /[\p{Cc}\p{Zl}\p{Zp}]/u.test(question))
    throw new Error('Gebruik één klantvraag van 8 tot 240 tekens op één regel.');
  if (
    namePattern(brand).test(normalize(question)) ||
    (domain && question.toLowerCase().includes(domain))
  )
    throw new Error(
      'Haal je bedrijfsnaam en website uit de vraag. Zo test je of je spontaan wordt genoemd.',
    );
  return { brand, domain, question };
}

function ownLink(domain: string, links: string[]) {
  if (!domain) return;
  return links.find((link) => {
    if (!/^https?:\/\//i.test(link) || link.length > 2048) return false;
    const site = host(link);
    return site === domain || site.endsWith('.' + domain);
  });
}

/** Use the same literal, whole-name check in the browser and on the server. */
export function inspectAnswer(
  input: MentionInput,
  answer: string,
  citations: string[] = [],
): Finding | null {
  if (!answer.trim() || answer.length > 100_000) return null;
  const urls = answer.match(/https?:\/\/[^\s<>"\])]+/gi) ?? [];
  const text = answer
    .split(
      /^[ \t]*(?:#{1,6}[ \t]*)?(?:\*\*)?(?:bronnen|sources|citations|references):?(?:\*\*)?[ \t]*$/im,
      1,
    )[0]
    .replace(/\[([^\]\n]{1,500})\]\(https?:\/\/[^)\n]*\)/gi, '$1')
    .replace(/https?:\/\/\S+|\bwww\.\S+/gi, ' ')
    .replace(/\b(?:[\w-]{1,63}\.){1,32}[a-z]{2,24}\b/gi, (name) =>
      name.toLowerCase() === input.brand.toLowerCase() ? name : ' ',
    )
    .replace(/(?:\*\*|__|\[\d+\])/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!/[\p{L}\p{N}]/u.test(text) || normalize(text) === normalize(input.question)) return null;
  if (
    /^(?:geen (?:antwoord|resultaten)(?: beschikbaar| gevonden)?|no (?:answer|results)(?: found| available)?|something went wrong|error)[.!]?$/i.test(
      text,
    )
  )
    return null;
  const cleaned = normalize(text);
  const match = namePattern(input.brand).exec(cleaned);
  const start = match ? Math.max(0, match.index - 65) : 0;
  const end = start + 210;
  return {
    mentioned: !!match,
    excerpt: (start ? '…' : '') + cleaned.slice(start, end) + (end < cleaned.length ? '…' : ''),
    source: ownLink(input.domain, citations),
    link: ownLink(input.domain, urls),
    checkedAt: new Date().toISOString(),
  };
}
