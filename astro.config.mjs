import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://datefem.com',
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
