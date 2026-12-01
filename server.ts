import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ALL_SEO_ROUTES,
  buildStructuredDataJson,
  resolveSeoRoute,
} from './src/data/seoRoutes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const distIndexPath = path.resolve(__dirname, 'dist', 'index.html');
const isProduction =
  process.env.NODE_ENV === 'production' ||
  (process.env.NODE_ENV !== 'development' && fs.existsSync(distIndexPath));

// Simple in-memory IP rate limiter for public form submissions
interface RateLimitBucket {
  count: number;
  resetAt: number;
}
const submissionBuckets = new Map<string, RateLimitBucket>();
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_SUBMISSIONS_PER_WINDOW = 15;

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function escapeHtmlAttr(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getBaseUrl(req: express.Request): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl.replace(/\/+$/, '');
  }
  const proto =
    (typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : req.protocol) || 'https';
  const host =
    (typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : req.headers.host) || 'aiservicesnearme.com';
  return `${proto}://${host}`;
}

function injectRouteSeoHtml(template: string, pathname: string, baseUrl: string): string {
  const meta = resolveSeoRoute(pathname);
  const canonicalUrl = `${baseUrl}${meta.path === '/' ? '' : meta.path}`;
  const robots = meta.robots || 'index, follow';
  const jsonLdArray = buildStructuredDataJson(meta, baseUrl);
  const jsonLdScripts = jsonLdArray
    .map(
      (schema) =>
        `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`
    )
    .join('\n    ');

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtmlAttr(meta.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/>/,
    `<meta name="robots" content="${escapeHtmlAttr(robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace('<!--SEO_JSONLD_PLACEHOLDER-->', jsonLdScripts);
  return html;
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.use(express.json({ limit: '64kb' }));

  // Health check
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'ai-services-near-me' });
  });

  // Server-side rate limit + honeypot spam protection for public lead/video/waitlist forms
  app.post('/api/public/submission-guard', (req, res) => {
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const honeypot = typeof body.websiteHoneypot === 'string' ? body.websiteHoneypot.trim() : '';
    const formDurationMs = typeof body.formDurationMs === 'number' ? body.formDurationMs : 2000;

    if (honeypot.length > 0) {
      res.status(400).json({ allowed: false, reason: 'Spam verification failed.' });
      return;
    }

    if (formDurationMs < 500) {
      res.status(400).json({ allowed: false, reason: 'Submission occurred too quickly. Please try again.' });
      return;
    }

    const ip = getClientIp(req);
    const now = Date.now();
    const bucket = submissionBuckets.get(ip);

    if (!bucket || now > bucket.resetAt) {
      submissionBuckets.set(ip, { count: 1, resetAt: now + WINDOW_MS });
      res.json({ allowed: true });
      return;
    }

    if (bucket.count >= MAX_SUBMISSIONS_PER_WINDOW) {
      res.status(429).json({
        allowed: false,
        reason: 'Too many submissions from this network. Please wait a few minutes or call 215-801-4924.',
      });
      return;
    }

    bucket.count += 1;
    res.json({ allowed: true });
  });

  // Optional server-side admin email/webhook notifier (inactive until env var configured)
  app.post('/api/public/notify-admin', async (req, res) => {
    const webhookUrl = process.env.ADMIN_NOTIFICATION_WEBHOOK_URL?.trim();
    if (!webhookUrl || !isSafeWebhookUrl(webhookUrl)) {
      res.json({ notified: false, mode: 'not_configured' });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? req.body : {};
    const eventType = typeof body.eventType === 'string' ? body.eventType.slice(0, 40) : 'lead';
    const referenceCode = typeof body.referenceCode === 'string' ? body.referenceCode.slice(0, 40) : '';
    const summary = typeof body.summary === 'string' ? body.summary.slice(0, 300) : '';

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5000);
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'AIServicesNearMe.com',
          eventType,
          referenceCode,
          summary,
          timestamp: new Date().toISOString(),
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      res.json({ notified: true });
    } catch {
      res.json({ notified: false, mode: 'delivery_deferred' });
    }
  });

  // SEO: robots.txt (explicitly blocks /admin from indexing)
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const robotsTxt = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /admin',
      'Disallow: /api/',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain').send(robotsTxt);
  });

  // SEO: Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const today = new Date().toISOString().split('T')[0];
    const urls = ALL_SEO_ROUTES.filter((r) => r.includeInSitemap)
      .map((route) => {
        const loc = `${baseUrl}${route.path === '/' ? '' : route.path}`;
        return [
          '  <url>',
          `    <loc>${escapeHtmlAttr(loc)}</loc>`,
          `    <lastmod>${today}</lastmod>`,
          `    <priority>${route.priority || '0.7'}</priority>`,
          '  </url>',
        ].join('\n');
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const pathname = url.split('?')[0];
        let template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const html = injectRouteSeoHtml(template, pathname, getBaseUrl(req));
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const cachedTemplate = fs.readFileSync(distIndexPath, 'utf-8');

    app.use(
      '/assets',
      express.static(path.resolve(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1h',
      })
    );

    app.get('*', (req, res) => {
      const pathname = req.path || '/';
      const html = injectRouteSeoHtml(cachedTemplate, pathname, getBaseUrl(req));
      res
        .status(200)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-cache',
        })
        .end(html);
    });
  }

  const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(
      `AI Services Near Me server running (${isProduction ? 'production' : 'development'}) on http://0.0.0.0:${PORT}`
    );
  });

  const shutdown = () => {
    server.close(() => {
      process.exit(0);
    });
  };
  process.on('SIGTERM', shutdown);
  process.on('SIGINT', shutdown);
}

void startServer();
