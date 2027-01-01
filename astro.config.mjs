import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://yusefbach.de',
  output: 'static',
  adapter: vercel(),
  i18n: { locales: ['de', 'en', 'ar'], defaultLocale: 'de' },
  markdown: { syntaxHighlight: false }, // sonst entstehen Inline-Styles, die die CSP blockiert
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "media-src 'self'",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'none'",
        "form-action 'self'",
        "object-src 'none'",
      ],
    },
  },
  devToolbar: { enabled: false },
});
