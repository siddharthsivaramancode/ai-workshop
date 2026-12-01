import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://siddharthsivaramancode.github.io',
  base: '/ai-workshop',
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
