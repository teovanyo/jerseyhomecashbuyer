import rawMunis from "@/data/municipalities.json";
import rawCounties from "@/data/counties.json";
import rawLocalCopy from "@/data/local_copy.json";
import rawCountyCopy from "@/data/county_copy.json";
import rawServices from "@/data/services.json";
import rawBlogs from "@/data/blogs.json";
import { miles } from "@/lib/format";

export interface LocalCopy {
  localIntro: string;
  housingNote: string;
  sellerAngle: string;
  highlights: string[];
}

export interface Municipality {
  geoid: string;
  slug: string;
  name: string;
  displayName: string;
  plainName: string;
  type: string;
  county: string;
  countySlug: string;
  countyFips: string;
  censusFullName: string;
  wikiTitle: string | null;
  wikiDisplay: string | null;
  incorporatedYear: number | null;
  government: string | null;
  landAreaSqMi: number | null;
  density2020: number | null;
  pop2020: number | null;
  pop2010: number | null;
  population: number | null;
  housingUnits: number | null;
  occupiedUnits: number | null;
  vacantUnits: number | null;
  ownerOccupiedPct: number | null;
  renterOccupiedPct: number | null;
  vacancyPct: number | null;
  medianHomeValueAcs: number | null;
  medianHouseholdIncome: number | null;
  medianRealEstateTaxes: number | null;
  effectiveTaxRatePct: number | null;
  medianGrossRent: number | null;
  medianYearBuilt: number | null;
  medianAge: number | null;
  avgHouseholdSize: number | null;
  detachedSharePct: number | null;
  attachedSharePct: number | null;
  smallMultifamilySharePct: number | null;
  midMultifamilySharePct: number | null;
  largeMultifamilySharePct: number | null;
  multifamilySharePct: number | null;
  mobileHomeSharePct: number | null;
  bachelorsPlusPct: number | null;
  noVehicleHouseholdPct: number | null;
  zipCodes: string[];
  primaryZip: string | null;
  zipZhvi: number | null;
  zhvi: number | null;
  zhviSource: string;
  zhviRegionName: string | null;
  zhviChange1yPct: number | null;
  zhviChange5yPct: number | null;
  zhviAsOf: string;
  zhviRegionId: string | null;
  countyZhvi: number | null;
  countyZhviChange1yPct: number | null;
  lat: number | null;
  lon: number | null;
  sources: { demographics: string; homeValues: string };
  local: LocalCopy;
}

export interface County {
  fips: string;
  name: string;
  slug: string;
  displayName: string;
  municipalityCount: number;
  population: number;
  housingUnits: number;
  ownerOccupiedPct: number | null;
  medianHomeValueAcs: number | null;
  medianHouseholdIncome: number | null;
  medianRealEstateTaxes: number | null;
  medianYearBuilt: number | null;
  medianGrossRent: number | null;
  detachedSharePct: number | null;
  multifamilySharePct: number | null;
  bachelorsPlusPct: number | null;
  zhvi: number | null;
  zhviChange1yPct: number | null;
  zhviChange5yPct: number | null;
  municipalities: string[];
  copy: {
    slug: string;
    intro: string[];
    marketNote: string;
    sellerNote: string;
    highlights: string[];
    countySeat?: string | null;
  };
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceSection {
  heading: string;
  body: string;
  bullets: string[];
}

export interface Service {
  slug: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  introParagraphs: string[];
  sections: ServiceSection[];
  faqs: ServiceFaq[];
}

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  keywords: string[];
  bodyMarkdown: string;
  faqs: BlogFaq[];
  categorySlug: string;
  primaryKeyword: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  readingMinutes: number;
  author: string;
}

export interface BlogCategory {
  slug: string;
  name: string;
  description: string;
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  { slug: "selling-basics", name: "Selling Basics", description: "How selling fast, as-is, and for cash works in New Jersey, from offers and fees to closing." },
  { slug: "inherited-estate", name: "Inherited & Estate", description: "Practical guides for executors, heirs, and families selling an inherited New Jersey home." },
  { slug: "foreclosure-distress", name: "Foreclosure & Distress", description: "Options and timelines for foreclosure, fire, flood, hoarder, and vacant homes in NJ." },
  { slug: "life-events", name: "Life Events", description: "Selling a New Jersey home during divorce, downsizing, relocation, and other transitions." },
  { slug: "rentals-multifamily", name: "Rentals & Multi-Family", description: "Selling tenant-occupied rentals, duplexes, apartment buildings, and mobile homes in NJ." },
  { slug: "nj-market-guides", name: "NJ Market Guides", description: "New Jersey housing market data, property taxes, timing, and regional guides." },
];

export const SERVICE_ORDER = [
  "sell-my-house-fast-nj",
  "we-buy-houses-nj",
  "cash-home-buyers-nj",
  "sell-house-as-is-nj",
  "sell-house-for-cash-nj",
  "sell-inherited-house-nj",
  "stop-foreclosure-nj",
  "sell-condo-nj",
  "sell-apartment-building-nj",
  "sell-rental-property-nj",
  "sell-hoarder-house-nj",
  "sell-fire-damaged-house-nj",
  "sell-vacant-house-nj",
  "sell-house-during-divorce-nj",
  "sell-house-without-realtor-nj",
  "sell-vacant-land-nj",
  "sell-mobile-home-nj",
  "sell-flood-damaged-house-nj",
];

export const STATE_STATS = {
  counties: 21,
  municipalities: 564,
  population: 9343809,
  zhvi: 568950,
  zhviAsOf: "November 2026",
  ownerOccupiedPct: 64,
  medianYearBuilt: 1969,
  medianTaxes: 8637,
  medianIncome: 101050,
};

const clean = (s: string) => (s || "").replace(/\u2014/g, ", ").replace(/\u2013/g, "-").replace(/\s+/g, " ").trim();

const localCopy = rawLocalCopy as Record<string, LocalCopy>;
const countyCopy = rawCountyCopy as Record<string, County["copy"]>;

const munis: Municipality[] = (rawMunis as unknown as Omit<Municipality, "local">[]).map((m) => {
  const lc = localCopy[m.slug] || {
    localIntro: `${m.displayName} is a ${m.type.toLowerCase()} in ${m.county} County, New Jersey.`,
    housingNote: `${m.ownerOccupiedPct ?? 0}% of occupied homes are owner-occupied, and the typical home was built around ${m.medianYearBuilt ?? 1970}.`,
    sellerAngle: "Homeowners who want to skip repairs and showings can request a no-obligation as-is cash offer.",
    highlights: [],
  };
  return {
    ...m,
    local: {
      localIntro: clean(lc.localIntro),
      housingNote: clean(lc.housingNote),
      sellerAngle: clean(lc.sellerAngle),
      highlights: (lc.highlights || []).map(clean),
    },
  };
});

const muniBySlug = new Map(munis.map((m) => [m.slug, m]));

const counties: County[] = (rawCounties as unknown as Omit<County, "copy">[]).map((c) => ({
  ...c,
  copy: {
    intro: (countyCopy[c.slug]?.intro || []).map(clean),
    marketNote: clean(countyCopy[c.slug]?.marketNote || ""),
    sellerNote: clean(countyCopy[c.slug]?.sellerNote || ""),
    highlights: (countyCopy[c.slug]?.highlights || []).map(clean),
    countySeat: countyCopy[c.slug]?.countySeat || null,
    slug: c.slug,
  },
}));
const countyBySlug = new Map(counties.map((c) => [c.slug, c]));

const services: Service[] = SERVICE_ORDER.map((slug) => (rawServices as unknown as Record<string, Service>)[slug]).filter(Boolean);
const serviceBySlug = new Map(services.map((s) => [s.slug, s]));

const blogs: BlogPost[] = [...(rawBlogs as unknown as BlogPost[])].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
const blogBySlug = new Map(blogs.map((b) => [b.slug, b]));

const munisByCounty = new Map<string, Municipality[]>();
for (const m of munis) {
  const arr = munisByCounty.get(m.county) || [];
  arr.push(m);
  munisByCounty.set(m.county, arr);
}
for (const arr of munisByCounty.values()) arr.sort((a, b) => (b.population || 0) - (a.population || 0));

export function getAllMunicipalities() {
  return munis;
}
export function getMunicipality(slug: string) {
  return muniBySlug.get(slug) || null;
}
export function getCounties() {
  return counties;
}
export function getCounty(slug: string) {
  return countyBySlug.get(slug) || null;
}
export function getCountyBySlugOrName(value: string) {
  const s = value.toLowerCase().replace(/\s+/g, "-");
  return countyBySlug.get(s) || countyBySlug.get(s + "-county-nj") || null;
}
export function getMunisByCounty(countyName: string) {
  return munisByCounty.get(countyName) || [];
}
export function getServices() {
  return services;
}
export function getService(slug: string) {
  return serviceBySlug.get(slug) || null;
}
export function getBlogs() {
  return blogs;
}
export function getBlog(slug: string) {
  return blogBySlug.get(slug) || null;
}
export function getCategory(slug: string) {
  return BLOG_CATEGORIES.find((c) => c.slug === slug) || null;
}
export function getPostsByCategory(slug: string) {
  return blogs.filter((b) => b.categorySlug === slug);
}
export function getCategoryCounts() {
  const out: Record<string, number> = {};
  for (const b of blogs) out[b.categorySlug] = (out[b.categorySlug] || 0) + 1;
  return out;
}

export function getNearbyMunicipalities(m: Municipality, limit = 8) {
  const withDist = munis
    .filter((x) => x.slug !== m.slug)
    .map((x) => ({ m: x, d: miles(m, x) ?? 9999 }))
    .sort((a, b) => a.d - b.d);
  const near = withDist.slice(0, limit);
  return near.map(({ m: x, d }) => ({ municipality: x, distance: d < 9000 ? Math.max(1, Math.round(d)) : null }));
}

export function getRelatedPosts(post: BlogPost, limit = 3) {
  const same = blogs.filter((b) => b.slug !== post.slug && b.categorySlug === post.categorySlug);
  const rest = blogs.filter((b) => b.slug !== post.slug && b.categorySlug !== post.categorySlug);
  return [...same, ...rest].slice(0, limit);
}

export function getCountiesByPopulation() {
  return [...counties].sort((a, b) => (b.population || 0) - (a.population || 0));
}

export function getTopMunicipalities(limit = 12) {
  return [...munis].sort((a, b) => (b.population || 0) - (a.population || 0)).slice(0, limit);
}

export function getMunicipalitiesBySlugs(slugs: string[]) {
  return slugs.map((s) => muniBySlug.get(s)).filter(Boolean) as Municipality[];
}

export function getServiceBlogLinks(serviceSlug: string, limit = 3) {
  const map: Record<string, string[]> = {
    "sell-my-house-fast-nj": ["how-to-sell-your-house-fast-in-new-jersey", "how-long-does-it-take-to-sell-a-house-in-nj", "cash-buyer-vs-listing-your-house-in-nj"],
    "we-buy-houses-nj": ["how-much-do-cash-home-buyers-pay-in-nj", "cash-buyer-vs-listing-your-house-in-nj", "are-cash-home-buyers-legit-in-nj"],
    "cash-home-buyers-nj": ["are-cash-home-buyers-legit-in-nj", "how-much-do-cash-home-buyers-pay-in-nj", "how-to-sell-your-house-fast-in-new-jersey"],
    "sell-house-as-is-nj": ["selling-a-house-as-is-in-new-jersey", "selling-a-house-without-repairs-in-new-jersey", "how-to-sell-your-house-fast-in-new-jersey"],
    "sell-house-for-cash-nj": ["how-much-do-cash-home-buyers-pay-in-nj", "cash-buyer-vs-listing-your-house-in-nj", "costs-to-sell-a-house-in-new-jersey"],
    "sell-inherited-house-nj": ["selling-an-inherited-house-in-new-jersey", "probate-and-selling-a-house-in-new-jersey", "new-jersey-estate-and-inheritance-tax-when-selling-inherited-house"],
    "stop-foreclosure-nj": ["how-to-stop-foreclosure-in-new-jersey", "foreclosure-timeline-in-new-jersey", "selling-a-house-in-new-jersey-with-liens"],
    "sell-condo-nj": ["selling-a-condo-in-new-jersey", "selling-a-house-as-is-in-new-jersey", "cash-buyer-vs-listing-your-house-in-nj"],
    "sell-apartment-building-nj": ["how-to-sell-an-apartment-building-in-new-jersey", "selling-a-rental-property-with-tenants-in-new-jersey", "selling-a-house-in-north-vs-south-jersey"],
    "sell-rental-property-nj": ["selling-a-rental-property-with-tenants-in-new-jersey", "how-to-sell-an-apartment-building-in-new-jersey", "selling-a-vacant-house-in-new-jersey"],
    "sell-hoarder-house-nj": ["selling-a-hoarder-house-in-new-jersey", "selling-a-vacant-house-in-new-jersey", "selling-a-house-without-repairs-in-new-jersey"],
    "sell-fire-damaged-house-nj": ["selling-a-fire-damaged-house-in-new-jersey", "selling-a-flood-damaged-house-in-new-jersey", "selling-a-house-without-repairs-in-new-jersey"],
    "sell-vacant-house-nj": ["selling-a-vacant-house-in-new-jersey", "selling-a-house-as-is-in-new-jersey", "how-to-sell-a-house-without-a-realtor-in-nj"],
    "sell-house-during-divorce-nj": ["selling-a-house-during-divorce-in-new-jersey", "cash-buyer-vs-listing-your-house-in-nj", "how-to-sell-your-house-fast-in-new-jersey"],
    "sell-house-without-realtor-nj": ["how-to-sell-a-house-without-a-realtor-in-nj", "costs-to-sell-a-house-in-new-jersey", "cash-buyer-vs-listing-your-house-in-nj"],
    "sell-vacant-land-nj": ["how-to-sell-your-house-fast-in-new-jersey", "selling-a-vacant-house-in-new-jersey", "cash-buyer-vs-listing-your-house-in-nj"],
    "sell-mobile-home-nj": ["selling-a-mobile-home-in-new-jersey", "selling-a-house-as-is-in-new-jersey", "how-to-sell-your-house-fast-in-new-jersey"],
    "sell-flood-damaged-house-nj": ["selling-a-flood-damaged-house-in-new-jersey", "selling-a-vacant-house-in-new-jersey", "selling-a-house-without-repairs-in-new-jersey"],
  };
  const slugs = (map[serviceSlug] || []).filter((s) => blogBySlug.has(s)).slice(0, limit);
  const found = slugs.map((s) => blogBySlug.get(s)!).filter(Boolean);
  if (found.length < limit) {
    for (const b of blogs) {
      if (found.length >= limit) break;
      if (!found.find((x) => x.slug === b.slug)) found.push(b);
    }
  }
  return found;
}
