"use client";

import React from "react";
import Link from "next/link";

/* ── Content Block Types ── */
type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "bullets"; items: string[] }
  | { type: "numbered"; items: string[] }
  | { type: "image"; src: string; alt?: string }
  | { type: "quote"; text: string };

interface BlogPostContentProps {
  title: string;
  blocks: ContentBlock[];
}

function renderBlock(block: ContentBlock, i: number) {
  switch (block.type) {
    case "paragraph":
      return (
        <p key={i} className="text-[#474967] text-base font-normal leading-7">
          {block.text}
        </p>
      );
    case "heading":
      return (
        <h2 key={i} className="text-[#262626] text-2xl sm:text-3xl font-bold leading-snug mt-4">
          {block.text}
        </h2>
      );
    case "bullets":
      return (
        <ul key={i} className="flex flex-col gap-2 pl-2">
          {block.items.map((item, j) => (
            <li key={j} className="text-[#474967] text-base leading-7 flex items-start gap-2">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#474967] shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol key={i} className="flex flex-col gap-3 pl-2 list-none">
          {block.items.map((item, j) => (
            <li key={j} className="text-[#474967] text-base leading-7">
              <span className="font-semibold text-[#262626]">{j + 1}. </span>
              {item}
            </li>
          ))}
        </ol>
      );
    case "image":
      return (
        <img
          key={i}
          src={block.src}
          alt={block.alt ?? ""}
          className="w-full rounded-2xl object-cover"
        />
      );
    case "quote":
      return (
        <blockquote
          key={i}
          className="border-l-4 border-[#FE6006] pl-4 text-[#474967] text-base italic leading-7"
        >
          {block.text}
        </blockquote>
      );
  }
}

export default function BlogPostContent({ title, blocks }: BlogPostContentProps) {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-[#262626] text-2xl sm:text-3xl font-bold leading-snug">
        {title}
      </h1>
      {blocks.map((block, i) => renderBlock(block, i))}
    </div>
  );
}