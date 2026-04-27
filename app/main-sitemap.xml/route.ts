export const revalidate = 86400; // refresh daily, these don't change often

function buildUrl(
  loc: string,
  lastmod: string,
  changefreq: string,
  priority: string
) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';
  const now = new Date().toISOString();

  const staticPages = [
    { path: '',                      changefreq: 'weekly',  priority: '1.0' },
    { path: '/admission',            changefreq: 'weekly',  priority: '0.9' },
    { path: '/webinar',              changefreq: 'weekly',  priority: '0.9' },
    { path: '/blog',                 changefreq: 'daily',   priority: '0.9' },
    { path: '/students',             changefreq: 'monthly', priority: '0.8' },
    { path: '/parents',              changefreq: 'monthly', priority: '0.8' },
    { path: '/about',                changefreq: 'monthly', priority: '0.8' },
    { path: '/contact',              changefreq: 'monthly', priority: '0.7' },
    { path: '/courses/coding',       changefreq: 'monthly', priority: '0.8' },
    { path: '/courses/life-skills',  changefreq: 'monthly', priority: '0.8' },
    { path: '/english',              changefreq: 'monthly', priority: '0.8' },
    { path: '/whyskillsnap',         changefreq: 'monthly', priority: '0.7' },
    { path: '/faqs',                 changefreq: 'monthly', priority: '0.7' },
    { path: '/careers',              changefreq: 'weekly',  priority: '0.7' },
    { path: '/privacy-policy',       changefreq: 'yearly',  priority: '0.3' },
    { path: '/terms-of-use',         changefreq: 'yearly',  priority: '0.3' },
    { path: '/child-safety',         changefreq: 'yearly',  priority: '0.3' },
  ];

  const classPages = ['6', '7', '8', '9', '10'].map((n) => ({
    path: `/classes/class-${n}-cbse-online-tuition`,
    changefreq: 'weekly',
    priority: '0.9',
  }));

  const allPages = [...staticPages, ...classPages];

  const urls = allPages
    .map((p) => buildUrl(`${base}${p.path}`, now, p.changefreq, p.priority))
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