export function currency(n?: number | null, opts: { compact?: boolean } = {}) {
  if (n === null || n === undefined || Number.isNaN(n)) return "Data not available";
  if (opts.compact && Math.abs(n) >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  const rounded = Math.round(n);
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function number(n?: number | null) {
  if (n === null || n === undefined || Number.isNaN(n)) return "N/A";
  return new Intl.NumberFormat("en-US").format(Math.round(n));
}

export function pct(n?: number | null, digits = 1) {
  if (n === null || n === undefined || Number.isNaN(n)) return "N/A";
  return `${n.toFixed(digits)}%`;
}

export function signedPct(n?: number | null) {
  if (n === null || n === undefined || Number.isNaN(n)) return "N/A";
  const sign = n > 0 ? "+" : "";
  return `${sign}${n.toFixed(1)}%`;
}

export function year(n?: number | null) {
  if (!n) return "N/A";
  return String(Math.round(n));
}

export function miles(a: { lat?: number | null; lon?: number | null }, b: { lat?: number | null; lon?: number | null }) {
  if (!a.lat || !a.lon || !b.lat || !b.lon) return null;
  const R = 3958.8;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

export function formatDate(iso: string) {
  const d = new Date(iso + (iso.length === 10 ? "T12:00:00Z" : ""));
  return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }).format(d);
}

export function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const last = cut.lastIndexOf(" ");
  return (last > max * 0.6 ? cut.slice(0, last) : cut).replace(/[,.;:\s]+$/, "") + "…";
}

export function homeValueNote(source: string) {
  if (source === "city") return "Zillow ZHVI, city, Nov 2026";
  if (source === "zip") return "Zillow ZHVI, ZIP-area average, Nov 2026";
  return "Zillow county ZHVI, Nov 2026";
}
