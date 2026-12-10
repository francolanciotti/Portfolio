import type { APIRoute } from 'astro';
import { getHomePath, getProjectPath } from '../data/i18n';
import { PROJECTS } from '../data/projects';

interface SitemapPair {
  es: string;
  en: string;
  priority: string;
  changefreq: string;
}

const escapeXml = (str: string) =>
  str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL('https://portfolio-franco-lanciotti.vercel.app'))
    .toString()
    .replace(/\/$/, '');

  const pairs: SitemapPair[] = [
    {
      es: `${origin}${getHomePath('es')}`,
      en: `${origin}${getHomePath('en')}`,
      priority: '1.0',
      changefreq: 'monthly',
    },
    ...PROJECTS.map((project) => ({
      es: `${origin}${getProjectPath('es', project.slug)}`,
      en: `${origin}${getProjectPath('en', project.slug)}`,
      priority: '0.8',
      changefreq: 'monthly',
    })),
  ];

  const urls = pairs.flatMap((pair) => [pair.es, pair.en].map((loc) => ({ loc, pair })));

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    ({ loc, pair }) => `  <url>
    <loc>${escapeXml(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${escapeXml(pair.es)}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(pair.en)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(pair.es)}" />
    <changefreq>${pair.changefreq}</changefreq>
    <priority>${pair.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
