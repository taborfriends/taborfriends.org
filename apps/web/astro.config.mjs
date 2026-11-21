// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: process.env.URL ?? 'http://localhost:4321',
  image: {
    domains: ['cdn.sanity.io'],
  },
});
