import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { songs } from './src/data/songs.js';

// Song pages stay out of the sitemap (and are noindex) until Enzo verifies them.
const draftSongPaths = songs.filter((s) => !s.verified).map((s) => `/first-dance-songs/${s.slug}/`);

export default defineConfig({
  site: 'https://enzoascaridance.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/thank-you/') && !draftSongPaths.some((p) => page.endsWith(p)),
    }),
  ],
});
