import { createHmac, timingSafeEqual } from 'node:crypto';
import { inspectAnswer, type MentionInput, type Platform, type Progress } from './mentions.ts';

const actors = {
  chatgpt: 'apify~chatgpt-search-scraper',
  google: 'apify~google-ai-mode-scraper',
  perplexity: 'apify~perplexity-search-scraper',
} satisfies Record<Platform, string>;

type Run = { platform: Platform; id: string };
type Job = { runs: Run[]; expires: number };
const validId = (id: unknown): id is string =>
  typeof id === 'string' && /^[a-zA-Z0-9]{1,64}$/.test(id);

// Only the server can authorize polling specific runs, for this exact input.
// No run IDs from unsigned requests are ever sent to the provider.
function sign(token: string, input: MentionInput, payload: string) {
  return createHmac('sha256', token)
    .update(JSON.stringify([input, payload]))
    .digest('base64url');
}

function ticketFor(token: string, input: MentionInput, job: Job) {
  const payload = Buffer.from(JSON.stringify(job)).toString('base64url');
  return payload + '.' + sign(token, input, payload);
}

function readTicket(token: string, input: MentionInput, ticket: string): Job {
  const [payload, signature, extra] = ticket.split('.');
  const expected = sign(token, input, payload);
  if (
    extra !== undefined ||
    !signature ||
    Buffer.byteLength(signature) !== expected.length ||
    !timingSafeEqual(Buffer.from(signature), Buffer.from(expected))
  )
    throw new Error();
  const job = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as Job;
  if (job.expires <= Date.now()) throw new Error();
  return job;
}

async function apify(token: string, path: string, body?: object) {
  const response = await fetch('https://api.apify.com/v2/' + path, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
    redirect: 'error',
    signal: AbortSignal.timeout(6000),
  });
  if (!response.ok) throw new Error();
  return response.json();
}

export async function startMentions(token: string, input: MentionInput): Promise<Progress> {
  const job: Job = { runs: [], expires: Date.now() + 210_000 };
  const results: Progress['results'] = {};
  await Promise.all(
    (Object.keys(actors) as Platform[]).map(async (platform) => {
      try {
        const path =
          'actors/' + actors[platform] + '/runs?timeout=180&maxItems=1&maxTotalChargeUsd=0.05';
        const { data } = await apify(token, path, { queries: input.question, countryCode: 'nl' });
        if (!validId(data?.id)) throw new Error();
        job.runs.push({ platform, id: data.id });
      } catch {
        results[platform] = null;
      }
    }),
  );
  return { results, ticket: job.runs.length ? ticketFor(token, input, job) : undefined };
}

interface Item {
  query?: string;
  text?: string;
  error?: unknown;
  sources?: { section?: string; url?: string }[];
  citationUrls?: string[];
}

function readAnswer(input: MentionInput, item?: Item) {
  if (
    !item ||
    item.error ||
    typeof item.text !== 'string' ||
    (item.query && item.query.trim() !== input.question)
  )
    return null;
  const citations = [
    ...(item.citationUrls || []),
    ...(item.sources || [])
      .filter((s) => !s.section || s.section === 'citations')
      .map((s) => s.url),
  ].filter((url): url is string => typeof url === 'string');
  return inspectAnswer(input, item.text, citations);
}

export async function pollMentions(
  token: string,
  input: MentionInput,
  ticket: string,
): Promise<Progress> {
  const { runs, expires } = readTicket(token, input, ticket);
  const pending: Run[] = [];
  const results: Progress['results'] = {};
  await Promise.all(
    runs.map(async (run) => {
      try {
        const { data } = await apify(token, 'actor-runs/' + run.id);
        if (['READY', 'RUNNING', 'TIMING-OUT', 'ABORTING'].includes(data.status)) {
          pending.push(run);
          return;
        }
        if (data.status !== 'SUCCEEDED' || !validId(data.defaultDatasetId)) throw new Error();
        const items = await apify(
          token,
          'datasets/' + data.defaultDatasetId + '/items?clean=true&limit=1',
        );
        results[run.platform] = readAnswer(input, items[0]);
      } catch {
        results[run.platform] = null;
      }
    }),
  );
  return {
    results,
    ticket: pending.length ? ticketFor(token, input, { runs: pending, expires }) : undefined,
  };
}
