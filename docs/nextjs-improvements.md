# Next.js Codebase Improvements

A review of the `ss3` codebase against current Next.js (App Router) best practices.
The stack is modern and healthy — this doc focuses on the gaps worth closing, ordered
by impact.

## Current stack (for context)

| Item | Version / State |
|------|-----------------|
| Next.js | `16.1.1` (App Router) |
| React | `19.2.3` |
| TypeScript | `^5`, `strict: true` ✅ |
| Styling | Tailwind CSS v4 + `@tailwindcss/typography` |
| Linting | ESLint 9 flat config (`eslint.config.mjs`) ✅ |
| Data fetching | Native `fetch` via `lib/api.js`; no Server Actions |
| SEO | `generateMetadata` used in 24 files ✅ |

Good things already in place: TS strict mode, centralized-ish API layer, per-request
caching policies, metadata coverage, image `remotePatterns` configured, redirects.

---

## High priority

### 1. Add route-segment `error`, `loading`, and `not-found` files
**Finding:** There are **zero** `error.tsx`, `loading.tsx`, or `not-found.tsx` files in
the entire `app/` tree. Server Components (e.g. `app/blog/[slug]/page.tsx`,
`app/courses/[slug]/page.tsx`) fetch from the backend with no error boundary and no
streaming fallback. If the API is slow the user stares at a blank page; if it throws,
they get an unhandled crash.

**Why it matters:** These are first-class Next.js App Router primitives. They give you
error boundaries, instant loading skeletons (via Suspense streaming), and a branded 404
for free.

**What to add:**
- `app/error.tsx` (global) + per-segment `error.tsx` for risky data routes.
- `app/loading.tsx` and segment-level `loading.tsx` (e.g. `app/blog/[slug]/loading.tsx`)
  with skeletons.
- `app/not-found.tsx` and call `notFound()` from `lib/api.js` callers when a slug
  returns nothing (e.g. blog/course detail pages).

### 2. Convert the data layer to TypeScript and define API response types
**Finding:** The single most important file — `lib/api.js` — is plain JavaScript with no
types, as is `lib/batchTimer.js`. Across the app, `any` appears ~46 times, largely
because API responses are untyped. The careers components are still `.jsx`
(`components/careers/*.jsx`, 5 files).

**Why it matters:** `strict: true` is undermined when the data entering the app is `any`.
Typed responses catch breaking backend changes at compile time and give autocomplete to
every page/component that consumes them.

**What to do:**
- Rename `lib/api.js` → `lib/api.ts`; `lib/batchTimer.js` → `.ts`; careers `.jsx` → `.tsx`.
- Add a `types/` directory (e.g. `types/blog.ts`, `types/course.ts`, `types/qa.ts`) and
  type each exported function's return value (`Promise<Blog>`, `Promise<Blog[]>`, etc.).
- Replace ad-hoc `any` with these types.

### 3. Audit and reduce `"use client"` usage
**Finding:** **92** files contain `"use client"` (out of ~165 component/page files). That
is a very high ratio and a classic App Router anti-pattern — Server Components should be
the default, with client boundaries pushed to the leaves (forms, interactive widgets).

**Why it matters:** Every client component ships JS to the browser and opts out of
server rendering benefits. `framer-motion` (a heavy dep) is pulled into many client
components. Trimming this shrinks the bundle and improves TTI/LCP.

**What to do:**
- Audit which components actually need state/effects/handlers/browser APIs. Keep
  `"use client"` only on those.
- Push interactivity to small leaf components; keep layout/content as Server Components.
- For animations, prefer wrapping only the animated leaf in a client component instead
  of marking whole pages/sections `"use client"`.

---

## Medium priority

### 4. Enforce a single, typed data-access layer
**Finding:** `lib/api.js` is meant to be the single source of truth, but several places
bypass it with inline `fetch(`${process.env.NEXT_PUBLIC_API_URL}/...`)`:
- `app/page.tsx` (contact form)
- `app/admission/page.tsx`, `app/admission/success/page.tsx`
- `components/home/HomeInfoSection.tsx`
- `components/blog/BlogCategoryFilter.tsx`
- Each `app/*.xml/route.ts` sitemap handler re-declares `const API_URL = ...`.

**Why it matters:** Scattered fetches duplicate base-URL handling, error handling, and
caching decisions, and make backend changes a find-and-replace exercise.

**What to do:** Move every backend call into `lib/api.ts` (add `submitAdmission`,
`verifyPayment`, `getHomeInfo`, etc.). Sitemap route handlers should import shared
helpers too.

### 5. Validate and centralize environment variables
**Finding:** `process.env.NEXT_PUBLIC_API_URL` is read directly in ~13 files with no
validation or fallback. If it's unset, requests silently hit `undefined/blogs`.

**Why it matters:** A missing/typo'd env var should fail fast at startup with a clear
message, not produce confusing runtime 404s.

**What to do:**
- Add a single typed env module (e.g. `lib/env.ts`) that reads and validates env vars
  once (a small zod schema or a manual guard), and import `env.API_URL` everywhere.
- Commit a `.env.example` documenting required vars (`NEXT_PUBLIC_API_URL`, payment keys,
  etc.) — currently only `.env.local` exists locally.
- Note: `NEXT_PUBLIC_*` is exposed to the browser. That's fine for a public API base URL,
  but confirm no secret (payment/admin keys) is ever given the `NEXT_PUBLIC_` prefix.

### 6. Clean up error handling in the API layer
**Finding:** Inconsistent patterns in `lib/api.js` — e.g. `submitContactForm` wraps in
`try/catch` only to re-`throw error` (a no-op), while other functions have no try/catch
at all. Error shapes returned to callers vary.

**Why it matters:** Consistent, typed errors let pages render meaningful states (and pair
with the `error.tsx` boundaries from item #1).

**What to do:** Introduce one typed `fetchJson<T>()` wrapper that handles base URL,
headers, `response.ok` checks, JSON parsing, and a normalized error. Have every API
function call it. Remove pointless try/catch-rethrow blocks.

### 7. Replace remaining raw `<img>` with `next/image`
**Finding:** 18 files use `next/image`, but 10 still use raw `<img>` tags.

**Why it matters:** `next/image` gives automatic resizing, modern formats (AVIF/WebP),
lazy loading, and CLS protection. Mixed usage means inconsistent performance.

**What to do:** Migrate raw `<img>` to `next/image` where the source is known/remote
(remote host is already allow-listed in `next.config.ts`). Exception: content rendered
via `dangerouslySetInnerHTML` (blog HTML) can't use `next/image` — see item #9.

### 8. Use built-in metadata/sitemap conventions instead of manual XML route handlers
**Finding:** Sitemaps are hand-built as route handlers: `app/blog.xml/route.ts`,
`app/question-answer.xml/route.ts`, `app/ncert-solutions.xml/route.ts`, etc.

**Why it matters:** Next.js has first-class `app/sitemap.ts` (and `sitemap/[id].ts` for
splitting) plus `robots.ts`, `opengraph-image`, and `icon` file conventions that are less
boilerplate and stay in sync with routing.

**What to do (optional):** Migrate the `.xml` handlers to `app/sitemap.ts`. Consider
`generateStaticParams` for `blog/[slug]` and course routes to pre-render popular pages
(SSG) instead of always SSR.

---

## Lower priority / longer term

### 9. Sanitize HTML rendered via `dangerouslySetInnerHTML`
**Finding:** Blog content is injected as raw HTML in
`components/blog/BlogPostContent.tsx`. If the backend doesn't guarantee sanitized output,
this is an XSS vector.

**What to do:** Confirm the backend sanitizes, or sanitize on render (e.g. a
sanitizer like `isomorphic-dompurify`) before injecting.

### 10. Introduce automated tests
**Finding:** No test files and no test runner configured.

**What to do:** Add Vitest + React Testing Library for `lib/` utilities and key
components, and consider Playwright for a few critical-path E2E flows (blog detail,
admission, quiz submission). Start small — `lib/toc.ts` and `lib/api.ts` are easy wins.

### 11. Revisit caching strategy holistically
**Finding:** Caching is decided per-call (`no-store` vs `revalidate: 60/300/3600`), which
is reasonable but ad-hoc. Some list endpoints use `no-store` purely so filtering stays
fresh.

**What to do:** Consider cache **tags** + `revalidateTag()` so you can keep data cached
and invalidate precisely on backend changes, instead of disabling caching entirely.

### 12. Consider Server Actions for mutations
**Finding:** All mutations (contact, admission, quiz submit) are client-side `fetch`
POSTs. There are no Server Actions.

**What to do (optional):** For form submissions, Server Actions reduce client JS, give
progressive enhancement, and integrate with `useActionState`. Evaluate for the contact
and admission forms.

---

## Suggested sequencing

1. **Quick, high-value:** add `error.tsx` / `loading.tsx` / `not-found.tsx` (#1).
2. **Foundational:** `lib/api.js → api.ts` with response types + `fetchJson` wrapper + env
   module (#2, #5, #6) — do these together.
3. **Consolidate:** move inline fetches into the typed API layer (#4).
4. **Perf pass:** audit `"use client"` (#3) and migrate `<img>` (#7).
5. **Polish/longer term:** sitemap conventions, sanitization, tests, caching tags (#8–#12).

---

*Generated as a review of the codebase as of this branch. No code changed by this doc —
each item above is actionable independently.*
