import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luciacalmon.com',
  base: '/health',
  output: 'static',
  build: {
    assets: '_assets',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  compressHTML: true,
});
