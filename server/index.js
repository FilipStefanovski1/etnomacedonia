import fs from 'node:fs';
import path from 'node:path';
import { serve } from '@hono/node-server';
import { serveStatic } from '@hono/node-server/serve-static';
import { config } from './config.js';
import { app } from './app.js';

// The built frontend (npm run build -> dist/). In dev, Vite serves it instead.
const distRel = path.relative(process.cwd(), config.distDir) || '.';
if (fs.existsSync(config.distDir)) {
  // Hashed bundles never change, so they can be cached for a year.
  app.use('/static/*', async (c, next) => {
    await next();
    c.header('Cache-Control', 'public, max-age=31536000, immutable');
  });
  app.use('*', serveStatic({ root: distRel }));
  // Pages are prebuilt as /ora → ora.html and /en/ora → en/ora.html (as Vercel's cleanUrls does).
  app.get('*', (c, next) => {
    const p = c.req.path.replace(/\/+$/, '');
    if (!/^\/[a-z0-9/-]+$/i.test(p) || p.includes('..')) return next();
    const f = path.join(config.distDir, p + '.html');
    return fs.existsSync(f) ? c.html(fs.readFileSync(f, 'utf8')) : next();
  });
  // Anything else is not a page of the site.
  const notFound = fs.readFileSync(path.join(config.distDir, '404.html'), 'utf8');
  app.get('*', (c) => c.html(notFound, 404));
} else {
  app.get('/', (c) =>
    c.text('Frontend not built yet. Run "npm run build", or use "npm run dev" for development.'),
  );
}

serve({ fetch: app.fetch, port: config.port }, (info) => {
  console.log(`Etno Macedonia running on http://localhost:${info.port}`);
});
