// Sign-in and request handling for the SEO tracker.
// There is one password, in SEO_TRACKER_PASSWORD. Without it the tracker stays closed.

import { createHash, createHmac, scryptSync, timingSafeEqual } from 'node:crypto';
import { BadRequest } from './store';

const COOKIE = 'vp_seo_tracker';
const SESSION_DAYS = 30;
const MIN_PASSWORD = 12;
const MAX_TRIES = 5;
const TRY_WINDOW = 15 * 60 * 1000;

const password = () => process.env.SEO_TRACKER_PASSWORD || '';

const sameText = (a, b) => {
  const hash = (text) => createHash('sha256').update(text).digest();
  return timingSafeEqual(hash(a), hash(b));
};

// The cookie is signed with a key made from the password, so a new password signs everyone out.
let key = { from: null, value: null };
function sign(expires) {
  if (key.from !== password()) key = { from: password(), value: scryptSync(password(), 'vp-seo-tracker', 32) };
  return createHmac('sha256', key.value).update(String(expires)).digest('base64url');
}

const cookie = (value, maxAge) => [
  `${COOKIE}=${value}`, 'Path=/api/seo-tracker', `Max-Age=${maxAge}`, 'HttpOnly', 'SameSite=Strict',
  ...(process.env.NODE_ENV === 'production' ? ['Secure'] : []),
].join('; ');

function isSignedIn(request) {
  const found = (request.headers.get('cookie') || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  const [expires, signature] = (found || '').slice(COOKIE.length + 1).split('.');
  return Boolean(signature) && Number(expires) > Date.now() && sameText(signature, sign(expires));
}

// ---------- sign in and out ----------

const tries = new Map(); // address -> { count, until }

export async function signIn(request) {
  const body = await readJson(request, 2000);
  const now = Date.now();
  for (const [address, entry] of tries) if (entry.until < now) tries.delete(address);

  // The proxy adds the visitor's real address at the end of this header.
  const address = (request.headers.get('x-forwarded-for') || 'unknown').split(',').pop().trim();
  const entry = tries.get(address) || { count: 0, until: now + TRY_WINDOW };
  if (entry.count >= MAX_TRIES) throw new BadRequest('Too many wrong tries. Wait 15 minutes and try again.', 429);

  if (typeof body.password !== 'string' || !sameText(body.password, password())) {
    entry.count += 1;
    tries.set(address, entry);
    throw new BadRequest('That password is not right.', 401);
  }
  tries.delete(address);
  const expires = now + SESSION_DAYS * 86400 * 1000;
  return Response.json({ ok: true }, { headers: { 'Set-Cookie': cookie(`${expires}.${sign(expires)}`, SESSION_DAYS * 86400) } });
}

export const signOut = () => Response.json({ ok: true }, { headers: { 'Set-Cookie': cookie('', 0) } });

// ---------- requests ----------

export async function readJson(request, limit = 100_000) {
  // Asking for JSON also stops other websites from sending changes from your browser.
  if (!/^application\/json\b/.test(request.headers.get('content-type') || '')) throw new BadRequest('Send JSON.');
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body || []) {
    size += chunk.length;
    if (size > limit) throw new BadRequest('That is too much text.', 413);
    chunks.push(chunk);
  }
  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new BadRequest('That is not valid JSON.');
  }
  if (!body || typeof body !== 'object') throw new BadRequest('That is not valid JSON.');
  return body;
}

// Wraps a route: checks the sign-in, and turns results and errors into JSON answers.
export function route(work, { open = false } = {}) {
  return async (request, context) => {
    let response;
    try {
      if (password().length < MIN_PASSWORD) {
        throw new BadRequest(`The tracker is not set up yet. Set SEO_TRACKER_PASSWORD (${MIN_PASSWORD} characters or more) on the server.`, 503);
      }
      if (!open && !isSignedIn(request)) throw new BadRequest('Please sign in.', 401);
      const result = await work(request, context);
      response = result instanceof Response ? result : Response.json(result);
    } catch (err) {
      const known = err instanceof BadRequest;
      if (!known) console.error('SEO tracker:', err);
      response = Response.json(
        { error: known ? err.message : 'The data file could not be read or saved. See the server log.' },
        { status: known ? err.status : 500 },
      );
    }
    response.headers.set('Cache-Control', 'no-store');
    return response;
  };
}
