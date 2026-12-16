import { parse, type DefaultTreeAdapterMap } from 'parse5';
import robotsParser from 'robots-parser';
import type { Page } from './public-page';

export interface Check {
  label: string;
  status: 'ok' | 'attention' | 'unknown';
  detail: string;
}

export interface ScanResult {
  site: string;
  checks: Check[];
  reading?: string;
}

type Node = DefaultTreeAdapterMap['node'];
function textOf(element: Node) {
  const parts: string[] = [];
  const nodes = [element];
  while (nodes.length) {
    const node = nodes.pop()!;
    if (node.nodeName === '#text' && 'value' in node) parts.push(node.value);
    else if (
      'childNodes' in node &&
      !['style', 'script', 'noscript', 'template', 'svg'].includes(node.nodeName)
    ) {
      for (let i = node.childNodes.length - 1; i >= 0; i--) nodes.push(node.childNodes[i]);
    }
  }
  return parts.join(' ').replace(/\s+/g, ' ').trim();
}

function readTypes(raw: string, types: Set<string>) {
  const entries = [JSON.parse(raw)];
  while (entries.length) {
    const item = entries.pop();
    if (Array.isArray(item)) {
      for (let i = item.length - 1; i >= 0; i--) entries.push(item[i]);
    } else if (item && typeof item === 'object') {
      if (item['@graph']) entries.push(item['@graph']);
      for (const type of [item['@type']].flat()) {
        if (typeof type === 'string' && type.trim()) types.add(type.slice(0, 60));
      }
    }
  }
}

function searchRules(headers: string[]) {
  const rules: string[] = [];
  for (const header of headers) {
    let applies = true;
    for (const part of header.toLowerCase().split(',')) {
      const prefix = part.trim().match(/^([a-z_-]+)\s*:/);
      if (
        prefix &&
        !['max-snippet', 'max-video-preview', 'max-image-preview', 'unavailable_after'].includes(
          prefix[1],
        )
      ) {
        applies = prefix[1] === 'googlebot';
      }
      if (applies) rules.push(part);
    }
  }
  return rules.join(' ');
}

function access(url: URL, robots?: Page): Check[] {
  const absent = robots?.status === 404 || robots?.status === 410;
  const usable =
    robots?.status === 200 &&
    robots.contentType.startsWith('text/plain') &&
    !/^\s*</.test(robots.body);
  const policy = usable ? robotsParser(new URL('/robots.txt', url).href, robots!.body) : undefined;
  return [
    ['ChatGPT', 'OAI-SearchBot'],
    ['Google', 'Googlebot'],
    ['Perplexity', 'PerplexityBot'],
  ].map(([name, bot]) => {
    const label = 'Toegang voor ' + name;
    if (absent)
      return {
        label,
        status: 'ok',
        detail: 'Geen robots.txt gevonden. Dit bestand legt dus geen beperking op aan ' + bot + '.',
      };
    const allowed = policy?.isAllowed(url.href, bot);
    if (allowed === undefined)
      return {
        label,
        status: 'unknown',
        detail:
          'De scan kon robots.txt niet betrouwbaar lezen. Controleer het bestand handmatig voor ' +
          bot +
          '.',
      };
    return allowed
      ? {
          label,
          status: 'ok',
          detail:
            'Robots.txt staat ' +
            bot +
            ' toe om de homepage op te halen. Een firewall kan dit nog beperken.',
        }
      : {
          label,
          status: 'attention',
          detail:
            'Robots.txt blokkeert ' +
            bot +
            ' op de homepage. Controleer de regels voor deze zoekrobot en de algemene regels als je hier zichtbaar wilt zijn.',
        };
  });
}

export function analyze(page: Page, robots?: Page) {
  const nodes: Node[] = [parse(page.body)];
  const types = new Set<string>();
  let heading = '';
  const excerpts: string[] = [];
  let title = '',
    description = '',
    invalidLd = false;
  let rules = searchRules(page.directives);
  while (nodes.length) {
    const node = nodes.pop()!;
    if ('attrs' in node) {
      const attr = (name: string) => node.attrs.find((a) => a.name === name)?.value.trim() || '';
      const name = attr('name').toLowerCase();
      if (node.tagName === 'meta') {
        if (name === 'robots' || name === 'googlebot') rules += ' ' + attr('content').toLowerCase();
        if (name === 'description') description ||= attr('content');
      }
      if (node.tagName === 'title' && node.namespaceURI.endsWith('xhtml')) title ||= textOf(node);
      if (node.tagName === 'h1') heading ||= textOf(node);
      if (['p', 'h2'].includes(node.tagName) && excerpts.length < 12)
        excerpts.push(textOf(node).slice(0, 350));
      if (node.tagName === 'script' && attr('type').toLowerCase() === 'application/ld+json') {
        try {
          readTypes(node.childNodes.map((n) => ('value' in n ? n.value : '')).join(''), types);
        } catch {
          invalidLd = true;
        }
      }
    }
    if ('childNodes' in node)
      for (let i = node.childNodes.length - 1; i >= 0; i--) nodes.push(node.childNodes[i]);
  }
  const checks = access(page.url, robots);
  const blocked = rules.match(/\b(noindex|none|nosnippet|max-snippet\s*:\s*0)\b/)?.[0];
  checks.push({
    label: 'Indexering en tekstfragmenten',
    status: blocked ? 'attention' : 'ok',
    detail: blocked
      ? 'De instructie ‘' +
        blocked +
        '’ beperkt indexering of tekstfragmenten in Google. Controleer de metatags en de X-Robots-Tag van je server.'
      : 'Geen noindex- of snippetblokkade voor Google gevonden. Controleer in Search Console of de pagina daadwerkelijk is geïndexeerd.',
  });
  checks.push(
    {
      label: 'Paginatitel',
      status: title ? 'ok' : 'attention',
      detail: title
        ? 'De paginatitel is “' +
          title.slice(0, 180) +
          '”. Controleer of die je aanbod en bedrijfsnaam beschrijft.'
        : 'Een paginatitel ontbreekt in de HTML. Voeg een title toe met je aanbod en bedrijfsnaam.',
    },
    {
      label: 'Hoofdkop',
      status: heading ? 'ok' : 'attention',
      detail: heading
        ? 'De eerste ingevulde H1 is “' +
          heading.slice(0, 180) +
          '”. Maakt die duidelijk wie je helpt en waarmee?'
        : 'Geen ingevulde H1 gevonden in de HTML. Zet je belangrijkste aanbod in een herkenbare hoofdkop.',
    },
    {
      label: 'Gestructureerde gegevens',
      status: invalidLd || !types.size ? 'attention' : 'ok',
      detail: invalidLd
        ? 'Een JSON-LD-blok bevat ongeldige JSON. Controleer de syntaxis en test de pagina na herstel.'
        : types.size
          ? 'Je pagina bevat JSON-LD van het type ' +
            [...types].slice(0, 6).join(', ') +
            '. Controleer of de gegevens overeenkomen met de zichtbare inhoud.'
          : 'Geen herkenbaar type in JSON-LD gevonden. Overweeg bedrijfsgegevens zoals naam en website op te nemen als Organization. Dit is optioneel.',
    },
  );
  return {
    checks,
    excerpt: [title, heading, description, ...excerpts].filter(Boolean).join('\n').slice(0, 2400),
  };
}
