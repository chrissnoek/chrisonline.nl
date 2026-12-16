import { lookup } from 'node:dns/promises';
import { get } from 'node:https';
import { isIP } from 'node:net';
import { createBrotliDecompress, createGunzip, createInflate } from 'node:zlib';
import ipaddr from 'ipaddr.js';

export class ScanError extends Error {}

const invalid = 'Vul een openbare domeinnaam in, bijvoorbeeld voorbeeld.nl.';
const reserved = /\.(localhost|local|internal|test|invalid|example|home|lan|arpa|onion)$/i;

function validate(url: URL) {
  const host = url.hostname;
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.port ||
    url.href.length > 2048 ||
    isIP(host) ||
    host.length > 253 ||
    reserved.test(host) ||
    !/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]+$/i.test(host)
  ) {
    throw new ScanError(invalid);
  }
  return url;
}

/** Only the homepage is user-selectable. Never send pasted paths, queries or credentials. */
export function homepage(input: string) {
  const value = input.trim();
  if (!value || value.length > 2048 || /[\s\\]/.test(value)) throw new ScanError(invalid);
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    if (url.protocol === 'http:') url.protocol = 'https:';
    validate(url);
    return new URL('/', url);
  } catch {
    throw new ScanError(invalid);
  }
}

export function publicAddress(address: string) {
  const ip = ipaddr.parse(address);
  return ip.range() === 'unicast' && (ip.kind() === 'ipv4' || ip.match(ipaddr.parse('2000::'), 3));
}

export interface Page {
  url: URL;
  status: number;
  contentType: string;
  directives: string[];
  body: string;
}

async function requestPage(url: URL, maxBytes: number, signal: AbortSignal) {
  validate(url);
  const addresses = await lookup(url.hostname, { all: true, verbatim: false });
  if (!addresses.length || !addresses.every(({ address }) => publicAddress(address)))
    throw new ScanError(invalid);
  const { address, family } = addresses.find((a) => a.family === 4) ?? addresses[0];
  signal.throwIfAborted();

  // Pin the verified address on each hop, keeping the original host for TLS and SNI.
  return new Promise<Page | URL>((resolve, reject) => {
    const request = get(
      url,
      {
        signal,
        agent: false,
        family,
        lookup: (_host, _options, callback) => callback(null, address, family),
        headers: {
          'user-agent': 'ChrisOnlineScan/1.0 (+https://www.chrisonline.nl/gratis-ai-scan/)',
          'accept-encoding': 'gzip, br, deflate',
          accept: 'text/html, application/xhtml+xml, text/plain;q=0.9',
        },
      },
      async (response) => {
        const { headers, statusCode: status = 0 } = response;
        try {
          if ([301, 302, 303, 307, 308].includes(status) && headers.location) {
            const next = new URL(headers.location, url);
            next.hash = '';
            resolve(validate(next));
            return;
          }
          const contentType = headers['content-type']?.toLowerCase() ?? '';
          const page = {
            url,
            status,
            contentType,
            directives: response.headersDistinct['x-robots-tag'] ?? [],
            body: '',
          };
          if (
            status !== 200 ||
            !/^(text\/(plain|html)|application\/xhtml\+xml)\b/.test(contentType)
          ) {
            resolve(page);
            return;
          }
          const encoding = headers['content-encoding'];
          const decoder =
            encoding === 'gzip'
              ? createGunzip()
              : encoding === 'br'
                ? createBrotliDecompress()
                : encoding === 'deflate'
                  ? createInflate()
                  : null;
          if (decoder) response.on('error', (err) => decoder.destroy(err));
          const source = decoder ? response.pipe(decoder) : response;
          const chunks: Buffer[] = [];
          let size = 0;
          for await (const chunk of source) {
            size += chunk.length;
            if (size > maxBytes)
              throw new ScanError(
                'De pagina is te groot voor de gratis scan. Neem contact op voor een handmatige controle.',
              );
            chunks.push(chunk);
          }
          page.body = Buffer.concat(chunks).toString('utf8');
          resolve(page);
        } catch (error) {
          reject(error);
        } finally {
          response.destroy();
        }
      },
    );
    request.on('error', reject);
  });
}

export async function fetchPage(start: URL, maxBytes: number, timeout: number) {
  const signal = AbortSignal.timeout(timeout);
  const deadline = new Promise<never>((_, reject) => {
    signal.addEventListener(
      'abort',
      () => reject(new ScanError('De website reageert te langzaam. Probeer het later nog eens.')),
      { once: true },
    );
  });
  let url = start;
  for (let hop = 0; hop <= 4; hop++) {
    const result = await Promise.race([requestPage(url, maxBytes, signal), deadline]);
    if (!(result instanceof URL)) return result;
    url = result;
  }
  throw new ScanError('Te veel doorverwijzingen. Vul het uiteindelijke domein van je website in.');
}
