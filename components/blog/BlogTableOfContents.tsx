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
    <aside
      className="hidden 2xl:block flex-shrink-0 sticky self-start overflow-y-auto"
      style={{
        width: 168,
        top: "6rem",
        maxHeight: "calc(100vh - 8rem)",
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <p
        className="uppercase tracking-widest mb-3 font-semibold"
        style={{ fontSize: 10, color: "#9CA3AF" }}
      >
        Table of Contents
      </p>
      <nav className="flex flex-col gap-0.5">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="leading-snug py-1 border-l-2 transition-colors duration-150"
              style={{
                fontSize: 11.5,
                paddingLeft: item.level === 3 ? 14 : 8,
                borderLeftColor: isActive ? "#FF6B2C" : "transparent",
                color: isActive ? "#FF6B2C" : "#6B7280",
                fontWeight: isActive ? 600 : 400,
                textDecoration: "none",
              }}
            >
              {item.text}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}