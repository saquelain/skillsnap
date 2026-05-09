const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const revalidate = 300;

function urlEntry(loc: string, lastmod: string) {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
}

export async function GET() {
  const base = 'https://www.skillsnaplearning.com';
  const entries: string[] = [];

  try {
    const res = await fetch(`${API_URL}/qa/questions?isActive=true&limit=5000`, {
      next: { revalidate: 300 }, signal: AbortSignal.timeout(8000)
    });
    const data = await res.json();

    const questions: { slug: string; updatedAt: string }[] = data?.data?.questions ?? [];

    for (const question of questions) {
      const lastmod = question.updatedAt ? new Date(question.updatedAt).toISOString() : new Date().toISOString();
        entries.push(urlEntry(
        `${base}/question-answer/${question.slug}`,
        lastmod,
        ));
    }
  } catch (e) {
    console.error('[question-answer.xml] Failed to fetch questions:', e);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=300, stale-while-revalidate=600',
      'X-Robots-Tag': 'noindex',
    },
  });
}