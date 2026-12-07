import { defineConfig } from 'astro/config';

export default defineConfig({
  // The site is served from the root of zums-stuff.github.io
  // (repo: zums-stuff/zums-stuff.github.io, branch: gh-pages)
  site: 'https://zums-stuff.github.io',
  base: '/',
});
