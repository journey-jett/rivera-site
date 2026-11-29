import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Replace with your real Vercel URL (or custom domain) after the first deploy.
// It is used for the canonical URL, Open Graph URLs, JSON-LD and the sitemap.
export default defineConfig({
  site: 'https://dr-alex-rivera.vercel.app',
  integrations: [sitemap()],
});
