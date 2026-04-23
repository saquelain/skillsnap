"use client";

import { useEffect, useState } from "react";
import { TocItem } from "@/lib/toc";

export default function BlogTableOfContents({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 }
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <aside className="hidden xl:block w-56 flex-shrink-0 sticky top-24 self-start max-h-[calc(100vh-8rem)] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
      <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
        Table of Content
      </p>
      <nav className="flex flex-col gap-1">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`
              text-sm leading-snug py-1 border-l-2 transition-colors
              ${item.level === 3 ? "pl-4" : "pl-3"}
              ${activeId === item.id
                ? "border-[#FE6006] text-[#FE6006] font-medium"
                : "border-transparent text-[#474967] hover:text-[#042F87] hover:border-[#042F87]"
              }
            `}
          >
            {item.text}
          </a>
        ))}
      </nav>
    </aside>
  );
}