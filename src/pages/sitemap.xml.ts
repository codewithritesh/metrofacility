import { SITE, SERVICES } from '../data/site';

const pages = ['/', '/about/', '/services/', ...SERVICES.map((s) => `/services/${s.slug}/`), '/clients/', '/careers/', '/contact/', '/privacy-policy/', '/terms/'];

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE.url}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p.startsWith('/services/') ? '0.9' : '0.7'}</priority></url>`).join('\n')}
</urlset>`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
