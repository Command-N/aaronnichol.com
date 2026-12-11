import { getCollection } from 'astro:content';
import { entryPath } from '../lib/seo.js';
import { newestFirst, publishedAt } from '../lib/order.js';

// A list of every public page, so search engines and AI crawlers can find all
// posts without following links. Rebuilt on every deploy.
export async function GET(context) {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  const links = await getCollection('links', ({ data }) => !data.draft);
  const entries = [...posts, ...links].sort(newestFirst);

  const lastmod = (entry) => (entry.data.updated ?? publishedAt(entry)).toISOString();
  const newest = entries.length > 0 ? entries.map(lastmod).sort().at(-1) : undefined;

  const pages = [
    { path: '/', lastmod: newest },
    { path: '/archive/', lastmod: newest },
    { path: '/about/' },
    ...entries.map((entry) => ({ path: entryPath(entry), lastmod: lastmod(entry) })),
  ];

  const escapeXml = (str) => str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const urls = pages.map(({ path, lastmod }) => {
    const loc = escapeXml(new URL(path, context.site).toString());
    return lastmod
      ? `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
      : `  <url>\n    <loc>${loc}</loc>\n  </url>`;
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
