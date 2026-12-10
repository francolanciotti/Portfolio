// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const env = /** @type {{ env?: Record<string, string | undefined> } | undefined} */ (
  /** @type {Record<string, unknown>} */ (globalThis).process
)?.env;
const vercelHost = env?.VERCEL_PROJECT_PRODUCTION_URL || env?.VERCEL_URL;
const siteUrl =
  env?.SITE_URL ||
  env?.PUBLIC_SITE_URL ||
  (vercelHost
    ? `https://${vercelHost.replace(/^https?:\/\//, '')}`
    : 'https://portfolio-franco-lanciotti.vercel.app');

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
