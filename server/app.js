import { Hono } from 'hono';
import { compress } from 'hono/compress';
import { secureHeaders } from 'hono/secure-headers';
import { logger } from 'hono/logger';
import { api } from './routes/api.js';
import { admin } from './routes/admin.js';
import { share } from './routes/share.js';

/** API and admin routes. Shared by the Node server (server/index.js) and the Vercel function (api/index.js). */
export const app = new Hono();

app.use('*', logger());
app.use('*', secureHeaders({ contentSecurityPolicy: undefined, crossOriginEmbedderPolicy: false }));
app.use('*', compress());

app.route('/api', api);
app.route('/admin', admin);
app.route('/s', share);
