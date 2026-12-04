import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://abdelrahman-elsayed.com',
  base: process.env.PORTFOLIO_BASE_PATH || '/',
  output: 'static',
  build: {
    // Cached pages must keep their layout when GitHub Pages replaces a deployment.
    inlineStylesheets: 'always',
  },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
