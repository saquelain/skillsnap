import Link from 'next/link';

interface Sibling {
  slug: string;
  title: string;
}

interface ResourcePageSidebarProps {
  siblings: Sibling[];
  currentSlug: string;
}

export default function ResourcePageSidebar({
  siblings,
  currentSlug,
}: ResourcePageSidebarProps) {
  if (siblings.length === 0) return null;

  return (
    <aside className="w-full lg:w-[260px] shrink-0">
      <div className="sticky top-6 bg-white rounded-2xl border border-slate-200 p-5">
        <h3 className="text-sm font-semibold text-[#042F87] uppercase tracking-wide mb-4">
          Related Posts
        </h3>
        <ul className="space-y-0">
            {siblings.map((sibling, index) => {
                const isActive = sibling.slug === currentSlug;
                return (
                <li key={sibling.slug}>
                    {index > 0 && <div className="h-px bg-slate-100 mx-3" />}
                    <Link
                    href={`/${sibling.slug}`}
                    className={`block text-sm px-3 py-2 rounded-lg transition-colors leading-snug ${
                        isActive
                        ? 'bg-[#042F87] text-white font-medium'
                        : 'text-[#474967] hover:bg-slate-100 hover:text-[#042F87]'
                    }`}
                    >
                    {sibling.title}
                    </Link>
                </li>
                );
            })}
        </ul>
      </div>
    </aside>
  );
}