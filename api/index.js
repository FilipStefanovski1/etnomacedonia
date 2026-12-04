// Vercel function: vercel.json rewrites /api/* and /admin/* here; the static site comes from dist/.
import { app } from '../server/app.js';

const handler = (req) => app.fetch(req);

export const GET = handler;
export const POST = handler;
export const HEAD = handler;
