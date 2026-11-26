// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';

// Served from GitHub Pages under /system-design-shown/ (DEC-05).
// The base ends in "/" so links join as `${import.meta.env.BASE_URL}<path>` (DEC-09).
export default defineConfig({
  site: process.env.SITE_URL,
  base: '/system-design-shown/',
  output: 'static',
  integrations: [react(), mdx()],
  // Always emit stylesheets as files, so pages load them from the base path (spec 002 R6).
  build: { inlineStylesheets: 'never' },
});
