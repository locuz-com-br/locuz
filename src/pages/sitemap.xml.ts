// /sitemap.xml (Sprint 1 F6). Static pages + every page in the content collection.
import { getCollection } from 'astro:content';

const SITE = 'https://locuz.com.br';

export async function GET() {
  const pages = await getCollection('pages');
  const paths = ['/', '/agendar/', '/contato/', ...pages.map((p) => `/${p.id}/`)]; // the host 301s to the slash form
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
