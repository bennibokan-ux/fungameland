// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fungameland.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
