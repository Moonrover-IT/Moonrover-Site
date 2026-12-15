// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Static output for GitHub Pages. Custom domain is set in repo Pages settings.
export default defineConfig({
  site: 'https://moonrover.it',
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [mdx(), react(), sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
