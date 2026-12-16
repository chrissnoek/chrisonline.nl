import {
  inspectAnswer,
  parseMentionInput,
  platforms,
  type Finding,
  type MentionInput,
  type Platform,
  type Progress,
} from './mentions';

const endpoint = '/api/ai-vermeldingen';
const searchUrls = {
  chatgpt: 'https://chatgpt.com/?hints=search&q=',
  google: 'https://www.google.com/search?udm=50&hl=nl&gl=nl&q=',
  perplexity: 'https://www.perplexity.ai/search?q=',
};
const engines = Object.keys(platforms) as Platform[];

async function measure(input: MentionInput, ticket?: string): Promise<Progress> {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...input, ticket }),
    signal: AbortSignal.timeout(16000),
  });
  const reply = await response.json();
  if (!response.ok || !reply.results) throw new Error(reply.error || 'Ophalen is niet gelukt.');
  return reply;
}

export function initMentions() {
  const form = document.querySelector<HTMLFormElement>('#mention-form');
  if (!form || form.dataset.ready) return;
  form.dataset.ready = 'true';
  const brand = form.querySelector<HTMLInputElement>('#mention-brand')!;
  const domain = form.querySelector<HTMLInputElement>('#mention-domain')!;
  const question = form.querySelector<HTMLTextAreaElement>('#mention-question')!;
  const error = document.getElementById('mention-error')!;
  const actions = document.getElementById('mention-actions')!;
  const auto = form.querySelector<HTMLButtonElement>('#mention-auto')!;
  const manual = form.querySelector<HTMLButtonElement>('#mention-manual')!;
  const results = document.getElementById('mention-results')!;
  const info = document.getElementById('mention-info')!;
  const summary = document.getElementById('mention-summary')!;
  const help = document.getElementById('manual-help')!;
  const copy = document.getElementById('copy-question')!;
  const discuss = results.querySelector<HTMLAnchorElement>('.btn')!;
  const rows = engines.map((id) => {
    const row = results.querySelector<HTMLDetailsElement>('[data-engine="' + id + '"]')!;
    return {
      id,
      row,
      paste: row.querySelector<HTMLElement>('.paste')!,
      link: row.querySelector<HTMLAnchorElement>('.paste a')!,
      answer: row.querySelector('textarea')!,
      observation: row.querySelector<HTMLElement>('.observation')!,
      verdict: row.querySelector<HTMLElement>('.verdict')!,
      quote: row.querySelector('blockquote')!,
      source: row.querySelector<HTMLAnchorElement>('.source')!,
      time: row.querySelector<HTMLElement>('.timestamp')!,
    };
  });

  // Availability is decided at runtime. Looking it up never starts a paid search.
  void fetch(endpoint, { signal: AbortSignal.timeout(5000) })
    .then((r) => r.json())
    .then((data) => {
      if (!data.enabled || !form.isConnected) return;
      auto.hidden = false;
      manual.className = 'text-link';
      manual.textContent = 'Zelf antwoorden invullen';
      document.getElementById('mention-method')!.textContent =
        'Via Apify sturen we alleen je vraag naar de drie zoekdiensten, met Nederland als zoeklocatie. Dit kan enkele minuten duren.';
    })
    .catch(() => {
      /* Manual mode works independently of the server. */
    });

  let input: MentionInput | undefined;
  let findings: Progress['results'] = {};
  const reset = () => {
    input = undefined;
    findings = {};
    error.textContent = '';
    info.textContent = '';
    copy.textContent = 'Kopieer vraag';
    results.hidden = true;
    actions.hidden = false;
    for (const { row, answer } of rows) {
      row.open = false;
      answer.value = '';
    }
  };

  function show(row: (typeof rows)[number], finding: Finding | null | undefined, pasted: boolean) {
    row.paste.hidden = !pasted;
    row.row.dataset.found = String(!!finding?.mentioned);
    row.verdict.textContent = finding
      ? finding.mentioned
        ? 'Genoemd'
        : 'Niet genoemd'
      : !pasted
        ? 'Bezig…'
        : finding === null
          ? 'Niet gemeten'
          : 'Nog geen antwoord';
    if (finding?.source) row.verdict.textContent += ' · Bron';
    else if (finding?.link) row.verdict.textContent += ' · Link';
    row.quote.textContent = finding ? '“' + finding.excerpt + '”' : '';
    row.time.textContent = finding
      ? (pasted ? 'Zelf ingevuld' : 'Via Apify') +
        ' · ' +
        new Date(finding.checkedAt).toLocaleString('nl-NL', {
          dateStyle: 'medium',
          timeStyle: 'short',
        })
      : '';
    row.observation.textContent = '';
    const url = finding?.source || finding?.link;
    row.source.hidden = !url;
    row.source.removeAttribute('href');
    if (url) {
      row.source.href = url;
      row.source.textContent =
        (finding?.source ? 'Bron op ' : 'Link naar ') + new URL(url).hostname + ' ↗';
    } else if (finding && input?.domain) {
      row.observation.textContent = pasted
        ? 'Geen volledige link naar je site gevonden in de geplakte tekst.'
        : 'Geen verwijzing naar je domein gevonden in de ontvangen tekst en bronnen.';
    } else if (finding === null) {
      row.observation.textContent = row.answer.value.trim()
        ? 'Plak het volledige antwoord zonder de vraag.'
        : 'Geen bruikbaar antwoord ontvangen. Je kunt het hier zelf invullen.';
    }
  }

  function summarize() {
    const measured = Object.values(findings).filter(Boolean);
    const hits = measured.filter((x) => x?.mentioned).length;
    const pending = rows.filter((r) => r.paste.hidden && !findings[r.id]).length;
    help.hidden = rows.every((r) => r.paste.hidden);
    summary.textContent = measured.length
      ? 'Je bedrijfsnaam staat in ' +
        hits +
        ' van ' +
        measured.length +
        (measured.length === 1 ? ' antwoord.' : ' antwoorden.')
      : pending
        ? 'De zoekdiensten beantwoorden je vraag…'
        : 'Controleer je antwoorden';
    if (measured.length && pending)
      summary.textContent +=
        ' Nog bezig bij ' + pending + (pending === 1 ? ' dienst.' : ' diensten.');
    if (measured.length && !pending && measured.length < rows.length)
      summary.textContent += ' ' + (rows.length - measured.length) + ' niet gemeten.';
  }

  for (const row of rows) {
    row.answer.addEventListener('input', () => {
      if (!input) return;
      const text = row.answer.value.trim();
      const result = text ? inspectAnswer(input, text) : undefined;
      findings[row.id] = result;
      show(row, result, true);
      summarize();
    });
  }
  copy.addEventListener('click', async () => {
    if (!input) return;
    try {
      await navigator.clipboard.writeText(input.question);
      copy.textContent = 'Vraag gekopieerd';
    } catch {
      question.select();
      copy.textContent = 'Kopieer de geselecteerde vraag';
    }
  });
  form.addEventListener('input', reset);
  document.getElementById('mention-reset')!.addEventListener('click', () => {
    reset();
    question.select();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (input) return;
    let current: MentionInput;
    try {
      current = parseMentionInput({
        brand: brand.value,
        domain: domain.value,
        question: question.value,
      });
    } catch (e) {
      error.textContent = (e as Error).message;
      return;
    }
    const automatic = event.submitter === auto && !auto.hidden;
    input = current;
    domain.value = input.domain;
    actions.hidden = true;
    results.hidden = false;
    discuss.href =
      '/contact?dienst=geo&vraag=scan' +
      (input.domain ? '#' + encodeURIComponent(input.domain) : '');
    for (const row of rows) {
      row.link.href = searchUrls[row.id] + encodeURIComponent(input.question);
      show(row, undefined, !automatic);
    }
    if (!automatic) rows[0].row.open = true;
    summarize();
    summary.focus({ preventScroll: true });
    if (summary.getBoundingClientRect().top > window.innerHeight * 0.55)
      summary.scrollIntoView({ block: 'start' });
    if (!automatic) return;
    let ticket: string | undefined;
    const active = () => input === current && results.isConnected;
    try {
      do {
        if (ticket) await new Promise((resolve) => setTimeout(resolve, 5000));
        if (!active()) return;
        const progress = await measure(current, ticket);
        if (!active()) return;
        ticket = progress.ticket;
        for (const row of rows) {
          const value = progress.results[row.id];
          if (value === undefined) continue;
          findings[row.id] = value;
          show(row, value, value === null);
        }
        summarize();
      } while (ticket);
    } catch (e) {
      if (!active()) return;
      info.textContent =
        e instanceof Error && e.message.startsWith('De daglimiet')
          ? e.message
          : 'Een of meer zoekdiensten gaven geen antwoord. Vul de ontbrekende antwoorden zelf in.';
      for (const row of rows) {
        if (findings[row.id] === undefined) {
          findings[row.id] = null;
          show(row, null, true);
        }
      }
      summarize();
    }
    if (!rows.some((r) => r.row.open)) {
      const first =
        rows.find((r) => findings[r.id]?.mentioned) || rows.find((r) => findings[r.id]) || rows[0];
      first.row.open = true;
    }
  });
}
