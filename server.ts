import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createArchiveRouter } from './server/routes.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === 'production';
const isVercel = process.env.VERCEL === '1';

// Build the Express app synchronously so it can be default-exported for
// Vercel's serverless runtime (which imports the module per cold start
// and expects a ready request handler). Local dev additionally mounts
// Vite middleware below — that step is async and dev-only.
const app = express();
app.use(express.json({ limit: '64kb' }));

// Mount archive API routes
app.use('/api', createArchiveRouter());

// In production (including Vercel), serve the built SPA from dist/.
// On Vercel, static assets are served by the platform CDN; this block
// is a fallback for self-hosted `npm start` and local `NODE_ENV=production`.
if (isProduction) {
  const distDir = path.resolve(__dirname, 'dist');
  app.use(express.static(distDir));

  app.get('*', (_req, res) => {
    const indexFile = path.join(distDir, 'index.html');
    if (fs.existsSync(indexFile)) {
      res.sendFile(indexFile);
    } else {
      res.status(404).send('Build output not found. Run npm run build first.');
    }
  });
}

// Local dev only: mount Vite middleware in non-production, non-Vercel runs.
// Skipped on Vercel (VERCEL=1) and in production builds so the serverless
// bundle never tries to `import('vite')` at cold start.
async function attachDevMiddleware() {
  if (isProduction || isVercel) {
    return;
  }
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
}

// Export the Express app for Vercel serverless (@vercel/node) and tests.
export default app;

// Only start a long-lived listener when run directly.
// Vercel invokes the exported handler per request instead.
if (!isVercel) {
  attachDevMiddleware()
    .then(() => {
      app.listen(PORT, '0.0.0.0', () => {
        console.log(`tetteh-apotey-archive-2026 running on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Failed to start server:', err);
      process.exit(1);
    });
}