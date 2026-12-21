import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // The address search engines should show. rooptrading.com and the vercel.app address lead to the same pages.
  site: 'https://www.rooptrading.com',
  redirects: { '/offers': '/products' }, // there are no offers to show
  integrations: [sitemap({ filter: (page) => !page.includes('/offers'), i18n: { defaultLocale: 'en', locales: { en: 'en', hi: 'hi' } } })],
});
