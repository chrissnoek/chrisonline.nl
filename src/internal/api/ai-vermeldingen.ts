import type { APIRoute } from 'astro';
import { createHmac } from 'node:crypto';
import { Redis } from '@upstash/redis';
import { parseMentionInput } from '../../lib/scan/mentions';
import { pollMentions, startMentions } from '../../lib/scan/apify';
import { scanInput } from '../../lib/scan/request';

export const prerender = false;
const token = process.env.APIFY_TOKEN || import.meta.env.APIFY_TOKEN;
const redisUrl = process.env.UPSTASH_REDIS_REST_URL || import.meta.env.UPSTASH_REDIS_REST_URL;
const redisKey = process.env.UPSTASH_REDIS_REST_TOKEN || import.meta.env.UPSTASH_REDIS_REST_TOKEN;
const limit = Number(process.env.AI_SCAN_DAILY_LIMIT ?? import.meta.env.AI_SCAN_DAILY_LIMIT ?? 10);
const enabled = Boolean(
  token &&
  ((redisUrl && redisKey) || import.meta.env.DEV) &&
  Number.isSafeInteger(limit) &&
  limit > 0,
);
const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { 'cache-control': 'no-store' } });

// Only local development can fall back to a per-process budget.
const local = new Map<string, number>();
let localDay = '';
async function reserve(ip: string) {
  const day = new Date().toISOString().slice(0, 10);
  const key = 'ai:mentions:' + day;
  const visitor =
    key +
    ':' +
    createHmac('sha256', token)
      .update(day + ip)
      .digest('hex');
  if (redisUrl && redisKey) {
    const redis = new Redis({ url: redisUrl, token: redisKey, retry: false });
    // Reserve all three lookups atomically, before starting any billable work.
    const allocated = await redis.eval(
      "if tonumber(redis.call('get', KEYS[1]) or 0) >= tonumber(ARGV[1]) or tonumber(redis.call('get', KEYS[2]) or 0) >= 2 then return 0 end\n" +
        "for i=1,2 do redis.call('incr', KEYS[i]); redis.call('expire', KEYS[i], 90000) end\nreturn 1",
      [key, visitor],
      [limit],
    );
    return allocated === 1;
  }
  if (!import.meta.env.DEV) return false;
  if (localDay !== day) {
    local.clear();
    localDay = day;
  }
  if ((local.get(key) ?? 0) >= limit || (local.get(visitor) ?? 0) >= 2) return false;
  local.set(key, (local.get(key) ?? 0) + 1);
  local.set(visitor, (local.get(visitor) ?? 0) + 1);
  return true;
}

export const GET: APIRoute = () => json({ enabled });

export const POST: APIRoute = async (context) => {
  const { request } = context;
  if (!enabled) return json({ error: 'Automatisch ophalen is niet beschikbaar.' }, 503);
  if (
    request.headers.get('content-type')?.split(';')[0] !== 'application/json' ||
    request.headers.get('sec-fetch-site') === 'cross-site'
  )
    return json({ error: 'Ongeldig verzoek.' }, 400);
  const body = await scanInput(request).catch(() => null);
  let input;
  try {
    input = parseMentionInput(body);
  } catch {
    return json({ error: 'Controleer je bedrijfsnaam, website en klantvraag.' }, 400);
  }
  if ('ticket' in body) {
    if (typeof body.ticket !== 'string') return json({ error: 'Ongeldige scan.' }, 400);
    try {
      return json(await pollMentions(token, input, body.ticket));
    } catch {
      return json({ error: 'De automatische controle is verlopen.' }, 400);
    }
  }
  try {
    if (!(await reserve(context.clientAddress)))
      return json({ error: 'De daglimiet voor automatisch ophalen is bereikt.' }, 429);
    return json(await startMentions(token, input));
  } catch {
    return json({ error: 'Automatisch ophalen is tijdelijk niet beschikbaar.' }, 503);
  }
};
