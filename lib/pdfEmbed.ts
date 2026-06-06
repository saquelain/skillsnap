// Transforms the raw <iframe data-pdf> markup produced by the admin TipTap editor
// into a styled, collapsible PDF block (open by default). Pure string transform so it
// runs identically on the server and client (no hydration mismatch).
//
// The CSS is shipped inline as a scoped <style> block rather than via globals.css:
// the blog body is rendered with dangerouslySetInnerHTML inside a `.prose` wrapper, so
// co-locating the styles guarantees they apply and override the typography plugin.

const PDF_IFRAME_RE = /<iframe\b[^>]*\bdata-pdf\b[^>]*>\s*<\/iframe>/gi;

const getAttr = (tag: string, name: string): string => {
  const match = tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"));
  return match ? match[1] : "";
};

// Append PDF viewer params so the browser's native toolbar/sidebar are hidden,
// leaving only our own header bar as the chrome around the document.
const withViewerParams = (src: string): string =>
  src.includes("#") ? src : `${src}#toolbar=0&navpanes=0&view=FitH`;

const chevron = `<svg class="pdf-embed__chevron" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

const fileIcon = `<svg class="pdf-embed__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 2h7l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#E5252A"></path><path d="M13 2l5 5h-5V2z" fill="#B71C1C"></path><text x="11.5" y="17" font-size="6" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial, Helvetica, sans-serif">PDF</text></svg>`;

const openIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M8 7h9v9"></path></svg>`;

const downloadIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path></svg>`;

const STYLE = `<style>
.pdf-embed{display:block;max-width:100%;margin:1.5rem 0;border:1px solid #e5e7eb;border-radius:14px;overflow:hidden;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.04);box-sizing:border-box}
.pdf-embed *{box-sizing:border-box}
.pdf-embed>summary.pdf-embed__bar{display:flex;align-items:center;justify-content:space-between;gap:.5rem;max-width:100%;margin:0;padding:.5rem .625rem .5rem .75rem;background:#fafafa;cursor:pointer;user-select:none;list-style:none;overflow:hidden;transition:background .15s ease}
.pdf-embed>summary.pdf-embed__bar:hover{background:#f5f5f5}
.pdf-embed>summary.pdf-embed__bar::-webkit-details-marker{display:none}
.pdf-embed>summary.pdf-embed__bar::marker{content:""}
.pdf-embed .pdf-embed__name{display:flex;align-items:center;gap:.45rem;flex:1 1 auto;min-width:0;overflow:hidden;font-weight:600;color:#262626}
.pdf-embed .pdf-embed__icon{flex:0 0 auto}
.pdf-embed .pdf-embed__title{flex:0 1 auto;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:.8125rem;font-weight:500;color:#3f3f46}
.pdf-embed .pdf-embed__actions{display:flex;align-items:center;gap:.25rem;flex:0 0 auto}
.pdf-embed .pdf-embed__action{display:inline-flex;align-items:center;gap:.3rem;height:28px;padding:0 .55rem;border-radius:6px;font-size:.75rem;font-weight:500;line-height:1;text-decoration:none;color:#52525b;background:transparent;border:0;white-space:nowrap;transition:background .15s ease,color .15s ease}
.pdf-embed .pdf-embed__action:hover{background:#efefef;color:#27272a}
.pdf-embed .pdf-embed__action--primary{color:#fe6006}
.pdf-embed .pdf-embed__action--primary:hover{background:#fff1e8;color:#e2540a}
.pdf-embed .pdf-embed__divider{flex:0 0 auto;width:1px;height:18px;background:#e4e4e7;margin:0 .15rem}
.pdf-embed .pdf-embed__toggle{display:inline-flex;align-items:center;gap:.25rem;flex:0 0 auto;height:28px;padding:0 .35rem 0 .5rem;font-size:.75rem;font-weight:500;color:#71717a;cursor:pointer;border-radius:6px;transition:background .15s ease}
.pdf-embed>summary:hover .pdf-embed__toggle{color:#3f3f46}
.pdf-embed .pdf-embed__chevron{flex:0 0 auto;transition:transform .2s ease}
.pdf-embed[open] .pdf-embed__chevron{transform:rotate(180deg)}
.pdf-embed .pdf-embed__label--closed{display:none}
.pdf-embed:not([open]) .pdf-embed__label--open{display:none}
.pdf-embed:not([open]) .pdf-embed__label--closed{display:inline}
.pdf-embed .pdf-embed__body{max-width:100%;border-top:1px solid #eef0f2;background:#f7f8fa;overflow:hidden}
.pdf-embed .pdf-embed__frame{display:block;width:100%;max-width:100%;height:640px;margin:0;border:0;border-radius:0}
/* On phones, drop the action labels (icon-only) to save space, and give the
   inline viewer a tall, comfortable reading height. */
@media (max-width:560px){
  .pdf-embed .pdf-embed__action-label{display:none}
  .pdf-embed .pdf-embed__action{padding:0 .4rem}
  .pdf-embed .pdf-embed__frame{height:78vh}
}
</style>`;

export function enhancePdfEmbeds(html: string): string {
  let found = false;

  const out = html.replace(PDF_IFRAME_RE, (tag) => {
    const src = getAttr(tag, "src");
    if (!src) return tag;
    found = true;
    const title = getAttr(tag, "title") || "PDF Document";
    // Force a real download via the same-origin proxy (R2 blocks the native
    // download attribute / CORS). See app/api/blog-pdf/route.ts.
    const downloadHref =
      `/api/blog-pdf?url=${encodeURIComponent(src)}&name=${encodeURIComponent(title)}`;

    return `<details class="pdf-embed not-prose" open>` +
      `<summary class="pdf-embed__bar">` +
        `<span class="pdf-embed__name">${fileIcon}<span class="pdf-embed__title">${title}</span></span>` +
        `<span class="pdf-embed__actions">` +
          `<a class="pdf-embed__action pdf-embed__action--primary pdf-embed__noToggle" href="${downloadHref}" download="${title}" title="Download PDF" aria-label="Download PDF">` +
            downloadIcon + `<span class="pdf-embed__action-label">Download</span>` +
          `</a>` +
          `<a class="pdf-embed__action pdf-embed__noToggle" href="${src}" target="_blank" rel="noopener noreferrer" title="Open in new tab" aria-label="Open PDF in new tab">` +
            openIcon + `<span class="pdf-embed__action-label">Open</span>` +
          `</a>` +
          `<span class="pdf-embed__divider" aria-hidden="true"></span>` +
          `<span class="pdf-embed__toggle">` +
            `<span class="pdf-embed__label pdf-embed__label--open">Hide</span>` +
            `<span class="pdf-embed__label pdf-embed__label--closed">Show</span>` +
            chevron +
          `</span>` +
        `</span>` +
      `</summary>` +
      `<div class="pdf-embed__body">` +
        `<iframe src="${withViewerParams(src)}" title="${title}" loading="lazy" class="pdf-embed__frame"></iframe>` +
      `</div>` +
    `</details>`;
  });

  // Inject the scoped styles once, only when at least one embed was rendered.
  return found ? STYLE + out : out;
}
