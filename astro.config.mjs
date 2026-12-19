// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://viswaroop.dev',
  // The old consulting page. Keep any existing links working.
  redirects: { '/services': '/about/' },
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});