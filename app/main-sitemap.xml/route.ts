export const revalidate = 86400;

function buildUrl(loc: string, lastmod: string) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
}

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';

  // lastmod = date when that page was last meaningfully updated
  const staticPages: { path: string; lastmod: string }[] = [
    { path: '/',               lastmod: '2026-04-01' },
    { path: '/admission',      lastmod: '2026-04-01' },
    { path: '/blog',           lastmod: new Date().toISOString() }, // blog index updates daily
    { path: '/students',       lastmod: '2026-04-01' },
    { path: '/parents',        lastmod: '2026-04-01' },
    { path: '/about',          lastmod: '2026-04-01' },
    { path: '/contact',        lastmod: '2026-04-01' },
    { path: '/faqs',           lastmod: '2026-04-01' },
    { path: '/privacy-policy', lastmod: '2026-03-01' },
    { path: '/terms-of-use',   lastmod: '2026-03-01' },
    { path: '/child-safety',   lastmod: '2026-03-01' },
  ];

  const urls = staticPages
    .map((p) => buildUrl(`${base}${p.path}`, p.lastmod))
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=86400',
      'X-Robots-Tag': 'noindex',
    },
  });
}