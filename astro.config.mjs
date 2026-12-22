import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Staging builds: SITE_URL=https://melodious-nasturtium-2bbfcf.netlify.app npm run build
  site: process.env.SITE_URL || 'https://www.metrofacility.in',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
