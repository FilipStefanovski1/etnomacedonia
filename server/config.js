import path from 'node:path';
import crypto from 'node:crypto';

const root = path.resolve(import.meta.dirname, '..');
const env = process.env;

export const config = {
  root,
  port: Number(env.API_PORT || env.PORT) || 3000,
  isProd: env.NODE_ENV === 'production',
  /** Public URL of the site, used in email links. No trailing slash. */
  siteUrl: (
    env.SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    'http://localhost:5173'
  ).replace(/\/$/, ''),
  // Vercel functions can only write to /tmp, which is wiped whenever the function restarts.
  dataDir: path.resolve(root, env.DATA_DIR || (env.VERCEL ? '/tmp/etno-data' : 'data')),
  distDir: path.join(root, 'dist'),

  adminPassword: env.ADMIN_PASSWORD || '',
  /** Signs the admin session cookie. Falls back to a random value, which logs you out on every restart. */
  sessionSecret: env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),

  mail: {
    host: env.SMTP_HOST || '',
    port: Number(env.SMTP_PORT) || 465,
    user: env.SMTP_USER || '',
    pass: env.SMTP_PASS || '',
    from: env.MAIL_FROM || env.SMTP_USER || '',
    /** Where notifications about new messages, events and reports go. */
    notify: env.NOTIFY_EMAIL || '',
  },
};

if (!config.adminPassword) {
  console.warn('[config] ADMIN_PASSWORD is not set: the admin panel is disabled.');
}
