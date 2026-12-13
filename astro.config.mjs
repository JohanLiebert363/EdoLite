// @ts-check
import { defineConfig } from 'astro/config';

/**
 * Public URL of the site, used for canonical URLs, Open Graph tags, the sitemap and robots.txt.
 *
 * Resolution order:
 *  1. SITE_URL: set this in Vercel (Project → Settings → Environment Variables) once you
 *     connect a custom domain, e.g. https://edolite.com
 *  2. VERCEL_PROJECT_PRODUCTION_URL: provided automatically by Vercel at build time
 *     (your production domain, or <project>.vercel.app)
 *  3. localhost, for local builds
 */
const site =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
  'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  build: {
    inlineStylesheets: 'always',
  },
});
