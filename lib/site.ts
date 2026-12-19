export const SITE = {
  name: "Jersey Home Cash Buyer",
  shortName: "Jersey Home Cash Buyer",
  url: "https://jerseyhomecashbuyer.com",
  domain: "jerseyhomecashbuyer.com",
  tagline: "Sell your New Jersey house as-is, for cash, on your timeline.",
  description:
    "Sell your NJ house as-is for cash. No repairs, no agent fees, no showings. Local buyers covering all 21 counties and 564 towns. Get a no-obligation offer.",
  founded: "2026",
  locale: "en_US",
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  ogImage: "/og-image.jpg",
};

export const NAV = [
  { href: "/how-it-works/", label: "How It Works" },
  { href: "/services/", label: "We Buy Houses" },
  { href: "/counties/", label: "Counties" },
  { href: "/blog/", label: "Blog" },
  { href: "/about/", label: "About" },
];

export const FOOTER_SERVICES = [
  ["Sell your house fast", "/services/sell-my-house-fast-nj/"],
  ["We buy houses in NJ", "/services/we-buy-houses-nj/"],
  ["Cash home buyers", "/services/cash-home-buyers-nj/"],
  ["Sell as-is", "/services/sell-house-as-is-nj/"],
  ["Sell for cash", "/services/sell-house-for-cash-nj/"],
  ["Sell an inherited house", "/services/sell-inherited-house-nj/"],
  ["Stop foreclosure", "/services/stop-foreclosure-nj/"],
  ["Sell a condo", "/services/sell-condo-nj/"],
  ["Sell an apartment building", "/services/sell-apartment-building-nj/"],
  ["Sell a rental with tenants", "/services/sell-rental-property-nj/"],
];

export const FOOTER_COUNTIES = [
  ["Bergen County", "/counties/bergen-county-nj/"],
  ["Burlington County", "/counties/burlington-county-nj/"],
  ["Camden County", "/counties/camden-county-nj/"],
  ["Essex County", "/counties/essex-county-nj/"],
  ["Mercer County", "/counties/mercer-county-nj/"],
  ["Middlesex County", "/counties/middlesex-county-nj/"],
  ["Monmouth County", "/counties/monmouth-county-nj/"],
  ["Morris County", "/counties/morris-county-nj/"],
  ["Ocean County", "/counties/ocean-county-nj/"],
  ["Union County", "/counties/union-county-nj/"],
];

export const FOOTER_RESOURCES = [
  ["New Jersey hub", "/new-jersey/"],
  ["All 21 counties", "/counties/"],
  ["All services", "/services/"],
  ["How it works", "/how-it-works/"],
  ["FAQ", "/faq/"],
  ["Blog", "/blog/"],
  ["About us", "/about/"],
  ["Contact", "/contact/"],
  ["Data & sources", "/data-sources/"],
  ["Photo credits", "/photo-credits/"],
];

export const TRUST_POINTS = [
  "No agent commissions or listing fees",
  "No repairs, cleaning, or staging",
  "No showings or open houses",
  "No financing contingency",
  "Close on your timeline",
  "Local New Jersey buyers",
];
