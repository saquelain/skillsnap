export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export function extractToc(html: string): TocItem[] {
  const items: TocItem[] = [];
  const regex = /<h([23])[^>]*>([\s\S]*?)<\/h\1>/gi;
  let match;

  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1]) as 2 | 3;
    const rawText = match[2].replace(/<[^>]+>/g, "").trim();
    const id = slugify(rawText);
    if (id) items.push({ id, text: rawText, level });
  }

  return items;
}

export function injectHeadingIds(html: string): string {
  return html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_, level, attrs, inner) => {
      const rawText = inner.replace(/<[^>]+>/g, "").trim();
      const id = slugify(rawText);
      return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
    }
  );
}