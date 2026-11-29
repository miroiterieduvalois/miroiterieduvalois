import { defineConfig } from 'astro/config';
import { SITE_URL } from './src/config/url';

// Sortie 100 % statique, aucun JavaScript client par défaut.
export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Feuilles de style en fichiers externes : compatible avec une CSP stricte.
    inlineStylesheets: 'never',
  },
});
