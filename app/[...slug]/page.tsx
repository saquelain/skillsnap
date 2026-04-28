import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import ResourcePageContent from '@/components/resource-pages/ResourcePageContent';
import ResourcePageSidebar from '@/components/resource-pages/ResourcePageSidebar';
import ResourcePageStructuredData from '@/components/resource-pages/ResourcePageStructuredData';
import { getResourcePageBySlug } from '@/lib/api.js';
import FAQSection from '@/components/shared/FAQSection';

// Tell Next.js to render this dynamically
// since pages can be created/updated in CMS at any time
export const revalidate = 3600; // ISR — revalidate every 1 hour

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const fullSlug = slug.join('/');

  let result = null;
  try {
    result = await getResourcePageBySlug(fullSlug);
  } catch {
    return {};
  }

  const { page } = result;
  const title = page.metaTitle || `${page.title} | SkillSnap Learning`;
  const description = page.metaDescription || page.title;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.skillsnaplearning.com/${fullSlug}`,
    },
    openGraph: {
      title,
      description,
    },
  };
}

export default async function ResourcePageDetail({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullSlug = slug.join('/');

  let result = null;
  try {
    result = await getResourcePageBySlug(fullSlug);
  } catch {
    notFound();
  }

  const { page, siblings } = result;

  const faqs = (page.faqs ?? []).map((f: any) => ({
    question: f.question,
    answer: f.answer,
  }));
  const faqsTitle = page.faqsTitle || 'Frequently Asked Questions';

  // Breadcrumb — built from slug segments
  const slugParts = fullSlug.split('/');
  const rootSlug = slugParts[0];
  const rootHref = `/${rootSlug}`;
  const rootLabel = page.section === 'mcqs' ? 'MCQs'
    : page.section === 'cbse' ? 'CBSE Board'
    : page.section === 'ncert' ? 'NCERT Solutions'
    : rootSlug.replace(/-/g, ' ');

  return (
    <>
      <Navbar />

      <ResourcePageStructuredData
        title={page.title}
        slug={fullSlug}
        description={page.metaDescription || page.title}
        updatedAt={page.updatedAt}
        section={page.section}
        faqs={faqs}
        faqsTitle={faqsTitle}
      />

      <section className="w-full py-10 sm:py-14 px-4 sm:px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* ── Main Content ── */}
          <div className="flex-1 min-w-0 flex flex-col gap-6">

            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-[#666885] flex-wrap">
              {/* Root section — clickable only if we're on a child page */}
              {slugParts.length > 1 ? (
                <a
                  href={rootHref}
                  className="hover:text-[#042F87] transition-colors capitalize"
                >
                  {rootLabel}
                </a>
              ) : (
                <span className="text-[#262626] capitalize">{rootLabel}</span>
              )}

              {/* Current page title — only shown on child pages, always plain text */}
              {slugParts.length > 1 && (
                <>
                  <span>»</span>
                  <span className="text-[#262626]">{page.title}</span>
                </>
              )}
            </nav>

            {/* Title */}
            <h1 className="text-[#042F87] text-3xl sm:text-4xl font-bold leading-tight">
              {page.title}
            </h1>

            <hr className="border-[#E2E0E5]" />

            {/* Content */}
            <ResourcePageContent content={page.content || ''} />
          </div>

          {/* ── Sidebar ── */}
          <ResourcePageSidebar siblings={siblings} currentSlug={fullSlug} />
        </div>
      </section>

      {faqs.length > 0 && (
        <div id="faq-section">
          <FAQSection hideImage faqs={faqs} title={faqsTitle} />
        </div>
      )}

      <Footer />
    </>
  );
}