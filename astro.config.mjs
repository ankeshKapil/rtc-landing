import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Replace with your actual domain when you have one
  site: 'https://roop-trading.vercel.app',
  redirects: { '/offers': '/products' }, // there are no offers to show
  integrations: [sitemap({ filter: (page) => !page.includes('/offers'), i18n: { defaultLocale: 'en', locales: { en: 'en-IN', hi: 'hi-IN' } } })],
});
