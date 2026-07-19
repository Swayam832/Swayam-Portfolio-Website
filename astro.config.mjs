import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is used for canonical URLs, Open Graph tags, and the generated
// sitemap (submit sitemap-index.xml to Google Search Console & Bing).
// Default is your free GitHub Pages URL — repo must be named
// "Swayam832.github.io". Change this to your custom domain when you buy one.
export default defineConfig({
  site: 'https://swayam832.github.io',
  compressHTML: true,
  integrations: [sitemap()],
});
