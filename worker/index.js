// Zaključava cijelu stranicu lozinkom (HTTP Basic Auth).
// Zadana lozinka: u kodu je samo njezin SHA-256 sažetak (DEFAULT_PASSWORD_SHA256), ne sama lozinka.
// Lozinku možeš zamijeniti svojom u Cloudflareu: Settings → Variables and Secrets → SITE_PASSWORD (Secret).
// Stranica je otključana preko "vars": { "SITE_PUBLIC": "true" } u wrangler.jsonc. Za ponovno zaključavanje makni taj redak.

import { EmailMessage } from 'cloudflare:email';
import { handleContact } from './contact.js';

const REALM = 'idassa.digital';
// Datoteke koje telefon treba za instalaciju stranice kao aplikacije (manifest i ikone).
// Chrome i Googleov poslužitelj ih dohvaćaju bez lozinke, pa su izuzete od zaključavanja.
const PUBLIC_PATHS = new Set([
  '/manifest.webmanifest',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
  '/assets/apple-touch-icon.png',
  '/favicon.svg',
]);
const DEFAULT_PASSWORD_SHA256 = '729d868e3527e325418372aa1ccf25065973902dd6f3e782d6d54106454ad9ee';

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function unauthorized(message = 'Potrebna je lozinka.') {
  return new Response(message, {
    status: 401,
    headers: {
      'WWW-Authenticate': `Basic realm="${REALM}", charset="UTF-8"`,
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
      'Cache-Control': 'no-store',
    },
  });
}

function safeEqual(a, b) {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  let diff = x.length ^ y.length;
  for (let i = 0; i < Math.max(x.length, y.length); i++) diff |= (x[i] ?? 0) ^ (y[i] ?? 0);
  return diff === 0;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    // Jedna glavna adresa: www i http trajno (301) preusmjeri na https://idassa.digital
    if (url.hostname === 'www.idassa.digital' || (url.hostname === 'idassa.digital' && url.protocol === 'http:')) {
      return Response.redirect(`https://idassa.digital${url.pathname}${url.search}`, 301);
    }
    // Probne verzije (npr. 1a2b3c4d.idassa.digital, *.workers.dev) ne smiju u Google
    if (url.hostname !== 'idassa.digital' && url.hostname !== 'localhost' && url.hostname !== '127.0.0.1') {
      const res = await handle(request, env);
      const out = new Response(res.body, res);
      out.headers.set('X-Robots-Tag', 'noindex');
      return out;
    }
    return handle(request, env);
  },
};

async function handle(request, env) {
    // /sitemap.xml je uobičajena adresa; Astro generira /sitemap-index.xml.
    if (new URL(request.url).pathname === '/sitemap.xml') {
      return Response.redirect(new URL('/sitemap-index.xml', request.url).toString(), 301);
    }
    if (new URL(request.url).pathname === '/api/kontakt') return handleContact(request, env, EmailMessage);
    if (env.SITE_PUBLIC === 'true') return env.ASSETS.fetch(request);

    if (PUBLIC_PATHS.has(new URL(request.url).pathname)) return env.ASSETS.fetch(request);

    const password = env.SITE_PASSWORD;

    const auth = request.headers.get('Authorization') || '';
    if (!auth.startsWith('Basic ')) return unauthorized();
    let decoded = '';
    try {
      decoded = new TextDecoder().decode(Uint8Array.from(atob(auth.slice(6)), (c) => c.charCodeAt(0)));
    } catch {
      return unauthorized();
    }
    const given = decoded.slice(decoded.indexOf(':') + 1);
    const ok = password
      ? safeEqual(given, password)
      : safeEqual(await sha256Hex(given), DEFAULT_PASSWORD_SHA256);
    if (!ok) return unauthorized('Kriva lozinka.');

    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    out.headers.set('Cache-Control', 'private, no-store');
    return out;
  }
