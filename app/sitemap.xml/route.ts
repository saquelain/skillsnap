export const revalidate = 300;

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';

  const sitemaps = [
    `${base}/main-sitemap.xml`,
    `${base}/blog.xml`,
    `${base}/ncert-solutions.xml`,
    `${base}/cbse-board.xml`,
    `${base}/mcqs.xml`,
    `${base}/worksheet.xml`,
    `${base}/question-answer.xml`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps.map((loc) => `  <sitemap>\n    <loc>${loc}</loc>\n  </sitemap>`).join('\n')}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
      'X-Robots-Tag': 'noindex',
    },
  });
}