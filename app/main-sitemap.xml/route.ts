export const revalidate = 86400;

function buildUrl(loc: string, lastmod: string) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
}

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';
  const now = new Date().toISOString();

  const staticPages = [
    '/','/admission','/webinar','/blog','/students','/parents',
    '/about','/contact','/courses/coding','/courses/life-skills',
    '/whyskillsnap','/faqs','/careers','/privacy-policy',
    '/terms-of-use','/child-safety',
  ];

  const classPages = ['6', '7', '8', '9', '10'].map(
    (n) => `/classes/class-${n}-cbse-online-tuition`
  );

  const allPages = [...staticPages, ...classPages];

  const urls = allPages
    .map((p) => buildUrl(`${base}${p}`, now))
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=86400',
    },
  });
}