import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Empty prefix loads both VITE_* (browser-exposed) and plain Vercel names.
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (
    env.VITE_SITE_URL ||
    env.SITE_URL ||
    'https://shamseer.dev'
  ).replace(/\/+$/, '');

  const gaId = env.VITE_GA_ID || env.GA_ID || '';
  const clarityId = env.VITE_CLARITY_ID || env.CLARITY_ID || '';

  let outDir = 'dist';

  return {
    define: {
      __APP_GA_ID__: JSON.stringify(gaId),
      __APP_CLARITY_ID__: JSON.stringify(clarityId),
    },
    plugins: [
      react(),
      {
        name: 'portfolio-seo-config',
        configResolved(config) {
          outDir = config.build.outDir;
        },
        transformIndexHtml(html) {
          return html.replaceAll('__SITE_URL__', siteUrl);
        },
        // Vite copies public/ into dist; rewrite the two SEO files afterwards
        // so canonical URLs come from the configured SITE_URL.
        closeBundle() {
          const output = resolve(process.cwd(), outDir);
          writeFileSync(
            resolve(output, 'robots.txt'),
            `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
          );
          writeFileSync(
            resolve(output, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>2026-11-27</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${siteUrl}/studio</loc>
    <lastmod>2026-11-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>
`
          );
        },
      },
    ],
    server: {
      watch: {
        usePolling: true,
        interval: 1000,
        ignored: ['**/public/**', '**/.git/**'],
      },
    },
  };
});
