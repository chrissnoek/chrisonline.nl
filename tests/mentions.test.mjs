import { test } from 'node:test';
import assert from 'node:assert/strict';
const { Response } = globalThis;
import { parseMentionInput, inspectAnswer } from '../src/lib/scan/mentions.ts';
import { startMentions, pollMentions } from '../src/lib/scan/apify.ts';

const question = 'Welke bureaus helpen webshops met AI-vindbaarheid?';
const input = parseMentionInput({
  brand: 'Chris Online',
  domain: 'https://www.chrisonline.nl/pagina?privé=1',
  question,
});

test('one neutral question, without brand, website, or a second prompt', () => {
  assert.equal(input.domain, 'chrisonline.nl');
  for (const q of [
    'Wie is CHRIS-Online?',
    'Is www.chrisonline.nl goed?',
    'Eerste vraag?\nTweede vraag?',
    'kort',
    'a'.repeat(241),
  ]) {
    assert.throws(() => parseMentionInput({ ...input, question: q }));
  }
  for (const domain of [
    'https://naam:ww@voorbeeld.nl',
    'ftp://voorbeeld.nl',
    'iets zonder domein',
  ]) {
    assert.throws(() => parseMentionInput({ ...input, domain }));
  }
  assert.equal(
    parseMentionInput({ brand: 'HEMA', question: 'Welke thema’s spelen nu?' }).domain,
    '',
  );
});

test('matches whole names, including Unicode, punctuation and visible link text', () => {
  const match = (brand, answer) => inspectAnswer({ ...input, brand }, answer)?.mentioned;
  assert.equal(match('Chris Online', 'Wij kennen **CHRIS**\nOnline.'), true);
  assert.equal(match('Chris Online', 'Bekijk [Chris Online](https://buro.nl/) voor hulp.'), true);
  assert.equal(match('Chris Online', 'Meer over Chris Onlinebureau.'), false);
  assert.equal(match('HEMA', 'Dit thema is relevant.'), false);
  assert.equal(match('HEMA', 'Bekijk hema.nl of https://www.hema.nl/.'), false);
  assert.equal(match('Café Co', 'Probeer het Cafe\u0301-Co eens.'), true);
  assert.equal(match('C++', 'Kies voor C++!'), true);
  assert.equal(match('A.B', 'Een AxB noemen we dat.'), false);
  assert.equal(match('Chris Online', 'Andere bureaus.\n## Bronnen\nChris Online'), false);
});

test('distinguishes a citation, link, similar domains and unmeasurable answers', () => {
  const source = 'https://blog.chrisonline.nl/artikel';
  const hit = inspectAnswer(input, 'Bekijk ook andere bureaus.', [source]);
  assert.equal(hit.mentioned, false);
  assert.equal(hit.source, source);
  const inline = inspectAnswer(input, 'Lees [de uitleg](https://chrisonline.nl/handleiding) eens.');
  assert.equal(inline.mentioned, false);
  assert.equal(inline.link, 'https://chrisonline.nl/handleiding');
  assert.equal(inline.source, undefined);
  assert.equal(
    inspectAnswer(input, 'Andere opties.', [
      'https://nepchrisonline.nl',
      'https://chrisonline.nl.anders.nl/',
      'https://anders.nl/chrisonline.nl',
      'javascript:alert(1)',
      'https://ander.nl@chrisonline.nl',
    ]).source,
    undefined,
  );
  for (const answer of [
    '',
    question,
    'Geen antwoord beschikbaar.',
    'No results found',
    'https://chrisonline.nl/',
  ]) {
    assert.equal(inspectAnswer(input, answer), null);
  }
  assert.match(
    inspectAnswer(input, 'Andere bureaus. '.repeat(100) + 'Chris Online is een optie.').excerpt,
    /Chris Online/,
  );
});

test('three bounded NL searches, signed follow-up and independent results', async (t) => {
  const requests = [];
  let googleReady = false;
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    requests.push(url);
    assert.equal(options.headers.Authorization, 'Bearer test-key');
    if (options.method === 'POST') {
      assert.deepEqual(JSON.parse(options.body), { queries: question, countryCode: 'nl' });
      assert.match(url, /maxItems=1&maxTotalChargeUsd=0\.05/);
      const id = url.match(/apify~(chatgpt|perplexity|google)-/)[1];
      return Response.json({ data: { id } });
    }
    if (url.includes('/actor-runs/')) {
      const id = url.split('/').pop();
      const status =
        id === 'perplexity' ? 'FAILED' : id === 'google' && !googleReady ? 'RUNNING' : 'SUCCEEDED';
      return Response.json({ data: { status, defaultDatasetId: id } });
    }
    if (url.includes('/datasets/google/'))
      return Response.json([
        {
          query: question,
          text: 'Een ander bureau.',
          sources: [{ url: 'https://chrisonline.nl/', section: 'citations' }],
        },
      ]);
    return Response.json([
      {
        query: question,
        text: 'Een optie is Chris Online.',
        sources: [{ url: 'https://chrisonline.nl/', section: 'more' }],
      },
    ]);
  });
  const start = await startMentions('test-key', input);
  assert.equal(requests.length, 3);
  assert.equal(new Set(requests).size, 3);
  await assert.rejects(pollMentions('test-key', input, start.ticket + 'x'));
  await assert.rejects(pollMentions('test-key', { ...input, brand: 'Anders' }, start.ticket));
  assert.equal(requests.length, 3);
  const partial = await pollMentions('test-key', input, start.ticket);
  assert.equal(partial.results.perplexity, null);
  assert.equal(partial.results.chatgpt.mentioned, true);
  assert.equal(partial.results.chatgpt.source, undefined);
  assert.equal(partial.results.google, undefined);
  googleReady = true;
  const last = await pollMentions('test-key', input, partial.ticket);
  assert.equal(last.results.google.mentioned, false);
  assert.equal(last.results.google.source, 'https://chrisonline.nl/');
  assert.equal(last.ticket, undefined);
  assert.equal(requests.filter((url) => url.includes('/actor-runs/chatgpt')).length, 1);
});

test('empty dataset, mismatched question and upstream errors never become negative results', async (t) => {
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (options.method === 'POST') {
      if (url.includes('perplexity')) throw new Error('timeout');
      return Response.json({ data: { id: url.includes('google') ? 'google' : 'chatgpt' } });
    }
    if (url.includes('/actor-runs/'))
      return Response.json({
        data: { status: 'SUCCEEDED', defaultDatasetId: url.split('/').pop() },
      });
    return Response.json(
      url.includes('/google/') ? [] : [{ query: 'Something else?', text: 'Andere bureaus.' }],
    );
  });
  const start = await startMentions('test-key', input);
  const end = await pollMentions('test-key', input, start.ticket);
  assert.deepEqual(
    { ...start.results, ...end.results },
    { chatgpt: null, google: null, perplexity: null },
  );
});

test('Perplexity citations and expired follow-up tickets', async (t) => {
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls++;
    if (options.method === 'POST') {
      if (!url.includes('perplexity')) return Response.json({}, { status: 503 });
      return Response.json({ data: { id: 'perplexity' } });
    }
    if (url.includes('/actor-runs/'))
      return Response.json({ data: { status: 'SUCCEEDED', defaultDatasetId: 'dataset' } });
    return Response.json([
      {
        query: question,
        text: 'Een lokaal bureau kan je helpen.',
        citationUrls: ['https://www.chrisonline.nl/'],
      },
    ]);
  });
  const start = await startMentions('test-key', input);
  const completed = await pollMentions('test-key', input, start.ticket);
  assert.equal(completed.results.perplexity.source, 'https://www.chrisonline.nl/');
  assert.equal(completed.results.perplexity.mentioned, false);
  const now = Date.now();
  t.mock.method(Date, 'now', () => now + 220_000);
  await assert.rejects(pollMentions('test-key', input, start.ticket));
  assert.equal(calls, 5);
});
