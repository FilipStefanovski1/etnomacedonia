/** Small helpers shared by the API routes. */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (v) => typeof v === 'string' && v.length <= 190 && EMAIL_RE.test(v);

/** Trims a form value and caps its length. Returns '' for anything that is not a string. */
export const field = (v, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export const langOf = (v) => (v === 'en' ? 'en' : 'mk');

export const ok = (c, extra = {}) => c.json({ ok: true, ...extra });
export const fail = (c, error, status = 400) => c.json({ ok: false, error }, status);

export const clientIp = (c) =>
  c.req.header('x-forwarded-for')?.split(',')[0].trim() ||
  c.env?.incoming?.socket?.remoteAddress ||
  'unknown';

/**
 * In-memory fixed-window rate limiter. Good enough for a single Node process;
 * the counters reset when the app restarts.
 */
export function rateLimit({ windowMs, max }) {
  const hits = new Map();
  setInterval(() => {
    const now = Date.now();
    for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  }, windowMs).unref();

  return async (c, next) => {
    const key = clientIp(c) + c.req.path;
    const now = Date.now();
    let h = hits.get(key);
    if (!h || h.reset < now) hits.set(key, (h = { n: 0, reset: now + windowMs }));
    if (++h.n > max) return fail(c, 'too_many_requests', 429);
    await next();
  };
}

/** Form posts carry a hidden "hp" field. People leave it empty; bots fill it in. */
export const isBot = (body) => field(body.hp) !== '';

export const escapeHtml = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
  );
