import { test } from 'node:test';
import assert from 'node:assert/strict';
import { URL } from 'node:url';
import { analyze } from '../src/lib/scan/analyze.ts';
import { homepage, publicAddress } from '../src/lib/scan/public-page.ts';

const page = {
  status: 200,
  url: new URL('https://voorbeeld.nl/'),
  contentType: 'text/html',
  directives: [],
  body: '<title>Chris &amp; Co</title><h1>Test <em>je site</em></h1><script type="application/ld+json">{"@graph":[{"@type":"WebSite"},{"@type":["Person"]}]}</script>',
};
const robots = {
  ...page,
  contentType: 'text/plain',
  body: 'User-agent: *\nAllow: /\nUser-agent: OAI-SearchBot\nDisallow: /',
};
const status = (checks, label) => checks.find((c) => c.label === label).status;

test('a pasted link sends only the public HTTPS homepage', () => {
  assert.equal(
    homepage(' http://voorbeeld.nl/privaat?token=abc#deel ').href,
    'https://voorbeeld.nl/',
  );
  assert.equal(homepage('voorbeeld.nl').href, 'https://voorbeeld.nl/');
});
test('rejects private hosts, credentials, explicit ports and non-web URLs', () => {
  for (const host of [
    'localhost',
    'test.local',
    'https://user:pass@voorbeeld.nl',
    'voorbeeld.nl:5000',
    'file:///etc',
    '127.0.0.1',
    '[::1]',
    'https://169.254.169.254',
    'printer.lan',
    '0x7f000001',
    'not a domain',
  ])
    assert.throws(() => homepage(host), host);
});
test('only globally routable network addresses pass', () => {
  for (const ip of [
    '0.0.0.0',
    '127.0.0.1',
    '10.0.0.2',
    '169.254.1.1',
    '192.168.3.4',
    '192.0.2.1',
    '100.64.0.2',
    '::1',
    '::ffff:7f00:1',
    'fe80::1',
    '2001:db8::1',
    'fc00::1',
    '64:ff9b::1',
  ])
    assert.equal(publicAddress(ip), false, ip);
  for (const ip of ['1.1.1.1', '2606:4700:4700::1111']) assert.equal(publicAddress(ip), true);
});
test('uses the specific search agent group and not GPTBot for training', () => {
  const { checks } = analyze(page, robots);
  assert.equal(status(checks, 'Toegang voor ChatGPT'), 'attention');
  assert.equal(status(checks, 'Toegang voor Google'), 'ok');
  assert.equal(status(checks, 'Toegang voor Perplexity'), 'ok');
  const training = analyze(page, { ...robots, body: 'User-agent: GPTBot\nDisallow: /' });
  assert.equal(status(training.checks, 'Toegang voor ChatGPT'), 'ok');
});
test('checks the final path against the most specific rule', () => {
  const { checks } = analyze(
    { ...page, url: new URL('/nl/', page.url) },
    { ...robots, body: 'User-agent: *\nDisallow: /\nAllow: /nl/' },
  );
  assert.equal(status(checks, 'Toegang voor Google'), 'ok');
});
test('distinguishes a missing robots file from an unreadable one', () => {
  for (const unreadable of [
    undefined,
    { ...robots, status: 503 },
    { ...robots, status: 403 },
    page,
  ]) {
    assert.equal(analyze(page, unreadable).checks[0].status, 'unknown');
  }
  assert.equal(analyze(page, { ...robots, status: 404 }).checks[0].status, 'ok');
});
test('extracts actual headings, entities and JSON-LD graphs', () => {
  const { checks } = analyze(page, robots);
  assert.equal(checks.length, 7);
  assert.match(checks[4].detail, /Chris & Co/);
  assert.match(checks[5].detail, /Test je site/);
  assert.match(checks[6].detail, /WebSite, Person/);
});
test('finds Google restrictions in HTTP headers and HTML', () => {
  const label = 'Indexering en tekstfragmenten';
  for (const directives of [['noindex'], ['googlebot: nosnippet'], ['max-snippet: 0']]) {
    assert.equal(status(analyze({ ...page, directives }, robots).checks, label), 'attention');
  }
  assert.equal(
    status(analyze({ ...page, directives: ['otherbot: noindex'] }, robots).checks, label),
    'ok',
  );
  assert.equal(
    status(analyze({ ...page, body: '<meta name="ROBOTS" content="NONE">' }, robots).checks, label),
    'attention',
  );
});
test('malformed structured data and missing title or H1 do not pass', () => {
  const { checks } = analyze(
    {
      ...page,
      body: '<svg><title>Logo</title></svg><h1></h1><script type="application/ld+json">{bad}</script>',
    },
    robots,
  );
  assert.deepEqual(
    checks.slice(4).map((c) => c.status),
    ['attention', 'attention', 'attention'],
  );
});
