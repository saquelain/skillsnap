import { NextRequest } from "next/server";

// Same-origin download proxy for blog PDFs.
//
// Blog PDFs are hosted cross-origin on Cloudflare R2, which blocks both the HTML
// `download` attribute and client-side `fetch` (no CORS). To offer a real
// "Download" (not just "open in tab"), we stream the file through this route and
// set `Content-Disposition: attachment`, which the browser honours same-origin.
//
// Scoped to the blog-pdfs path on *.r2.dev to avoid being a general open proxy.
const isAllowed = (u: URL): boolean =>
  u.protocol === "https:" &&
  u.hostname.endsWith(".r2.dev") &&
  u.pathname.startsWith("/blog-pdfs/");

const sanitizeName = (raw: string): string => {
  const cleaned = raw.replace(/[^\w.\-]+/g, "_").slice(0, 120) || "document";
  return cleaned.toLowerCase().endsWith(".pdf") ? cleaned : `${cleaned}.pdf`;
};

export async function GET(req: NextRequest) {
  const urlParam = req.nextUrl.searchParams.get("url");
  const nameParam = req.nextUrl.searchParams.get("name") || "document.pdf";

  if (!urlParam) return new Response("Missing url", { status: 400 });

  let target: URL;
  try {
    target = new URL(urlParam);
  } catch {
    return new Response("Invalid url", { status: 400 });
  }

  if (!isAllowed(target)) return new Response("Forbidden host", { status: 403 });

  let upstream: Response;
  try {
    upstream = await fetch(target.toString(), { next: { revalidate: 3600 } });
  } catch {
    return new Response("Upstream fetch failed", { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    return new Response("Upstream error", { status: 502 });
  }

  return new Response(upstream.body, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${sanitizeName(nameParam)}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
