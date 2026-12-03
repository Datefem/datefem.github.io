import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://datefem.github.io',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
