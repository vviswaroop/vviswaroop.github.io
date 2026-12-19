// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://viswaroop.dev',
  // Pages that were removed. Keep any existing links working.
  redirects: {
    '/services': '/about/',
    '/blog/2025-12-21-welcome-to-my-blog': '/blog/',
  },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});