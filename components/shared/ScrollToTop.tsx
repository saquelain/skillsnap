"use client";

import { useEffect } from "react";

/**
 * Resets scroll to the top on mount.
 *
 * Next.js App Router does not reliably reset scroll position when it renders a
 * `not-found` boundary, so navigating to the 404 from a scrolled-down page leaves
 * the viewport stuck at the bottom (the footer). Rendering this in the 404 view
 * forces the page back to the top. Uses `instant` so it doesn't animate against
 * the global `scroll-behavior: smooth`.
 */
export default function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, []);
  return null;
}
