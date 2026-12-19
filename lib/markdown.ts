import { marked } from "marked";

export type Heading = { id: string; text: string; depth: number };

export function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function renderMarkdown(md: string) {
  const raw = marked.parse(md, { gfm: true, breaks: false, async: false }) as string;
  let html = raw.replace(/<h([23])>(.*?)<\/h\1>/g, (_m, level, inner) => {
    const text = String(inner).replace(/<[^>]+>/g, "");
    return `<h${level} id="${headingId(text)}">${inner}</h${level}>`;
  });
  // Open external links in a new tab; keep internal links in the same tab.
  html = html.replace(/<a href="(https?:\/\/(?!jerseyhomecashbuyer\.com)[^"]+)"([^>]*)>/g, '<a href="$1" target="_blank" rel="noopener noreferrer"$2>');
  return html;
}

export function extractHeadings(md: string): Heading[] {
  const out: Heading[] = [];
  const lines = md.split("\n");
  let inCode = false;
  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;
    const m = /^(##|###)\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim();
    out.push({ id: headingId(text), text, depth: m[1].length });
  }
  return out;
}

export const CATEGORY_IMAGES: Record<string, { src: string; alt: string; credit: string }> = {
  "selling-basics": { src: "/images/home-suburban.webp", alt: "A suburban New Jersey home with a landscaped front lawn", credit: "Photo: JERRYE & ROY KLOTZ MD, CC BY-SA 4.0, via Wikimedia Commons" },
  "inherited-estate": { src: "/images/home-crosswicks.webp", alt: "A historic home on a quiet street in Crosswicks, New Jersey", credit: "Photo: Zeete, CC BY-SA 4.0, via Wikimedia Commons" },
  "foreclosure-distress": { src: "/images/home-arboretum.webp", alt: "A house and lawn at the Frelinghuysen Arboretum in New Jersey", credit: "Photo: Tomwsulcer, CC0, via Wikimedia Commons" },
  "life-events": { src: "/images/home-hillsdale.webp", alt: "A house in Hillsdale, New Jersey", credit: "Photo: Paulthelawyer, CC BY-SA 4.0, via Wikimedia Commons" },
  "rentals-multifamily": { src: "/images/home-neighborhood.webp", alt: "Houses along a street in Teterboro, New Jersey", credit: "Photo: Mr. Matté, CC BY-SA 4.0, via Wikimedia Commons" },
  "nj-market-guides": { src: "/images/home-shore.webp", alt: "A small house at Long Beach Island, New Jersey", credit: "Photo: Acabashi, CC BY-SA 4.0, via Wikimedia Commons" },
};
