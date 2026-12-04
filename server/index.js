import fs from 'node:fs';
import path from 'node:path';
import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { compress } from 'hono/compress';
import { secureHeaders } from 'hono/secure-headers';
import { logger } from 'hono/logger';
import { config } from './config.js';
import { api } from './routes/api.js';
import { admin } from './routes/admin.js';

const app = new Hono();

app.use('*', logger());
app.use('*', secureHeaders({ contentSecurityPolicy: undefined, crossOriginEmbedderPolicy: false }));
app.use('*', compress());

app.route('/api', api);
app.route('/admin', admin);

// The built frontend (npm run build -> dist/). In dev, Vite serves it instead.
const distRel = path.relative(process.cwd(), config.distDir) || '.';
if (fs.existsSync(config.distDir)) {
  // Hashed bundles never change, so they can be cached for a year.
  app.use('/static/*', async (c, next) => {
    await next();
    c.header('Cache-Control', 'public, max-age=31536000, immutable');
  });
  app.use('*', serveStatic({ root: distRel }));
  // Single-page app: unknown paths get index.html.
  const index = fs.readFileSync(path.join(config.distDir, 'index.html'), 'utf8');
  app.get('*', (c) => c.html(index));
} else {
  app.get('/', (c) =>
    c.text('Frontend not built yet. Run "npm run build", or use "npm run dev" for development.'),
  );
}

serve({ fetch: app.fetch, port: config.port }, (info) => {
  console.log(`Etno Macedonia running on http://localhost:${info.port}`);
});
