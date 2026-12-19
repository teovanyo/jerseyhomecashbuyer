import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { getBlogs, getCounties, getAllMunicipalities, getServices, STATE_STATS } from "@/lib/data";
import { number } from "@/lib/format";

export const metadata: Metadata = {
  title: "Data & Sources",
  description: "Where the New Jersey housing, demographic, and property tax data on Jersey Home Cash Buyer comes from, and how to read it.",
  alternates: { canonical: "/data-sources/" },
};

export default function DataSourcesPage() {
  const munis = getAllMunicipalities();
  const counties = getCounties();
  const services = getServices();
  const blogs = getBlogs();
  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Data & Sources" }]} />
          <h1 className="display mt-6 text-4xl text-ink sm:text-5xl">Data & Sources</h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-muted">
            Every location page on this site uses real public data so New Jersey homeowners can see how their town compares.
            This page explains where the numbers come from, what they mean, and what they do not mean.
          </p>
        </div>
      </section>
      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="card h-fit p-6">
            <p className="eyebrow text-gold">Coverage at a glance</p>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["Counties", number(counties.length)],
                ["Municipalities", number(munis.length)],
                ["Service pages", number(services.length)],
                ["Seller guides", number(blogs.length)],
                ["State population (ACS)", number(STATE_STATS.population)],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between border-b border-line pb-2 last:border-0">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-extrabold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <Link href="/new-jersey/" className="btn btn-gold mt-5 w-full !py-2.5 !text-sm">Explore New Jersey coverage</Link>
          </aside>
          <div className="prose-j max-w-3xl">
            <h2>Demographics and housing: U.S. Census Bureau</h2>
            <p>
              Population, housing units, owner and renter occupancy, median home value, median household income, median gross rent,
              median real estate taxes, median year built, units in structure, educational attainment, and household characteristics
              come from the <strong>American Community Survey (ACS) 2020-2024 5-Year Estimates</strong>, Table-Based Summary File,
              for New Jersey county subdivisions (the Census geography that matches New Jersey&apos;s 564 municipalities).
            </p>
            <ul>
              <li>Source: U.S. Census Bureau, American Community Survey 5-Year Estimates, 2020-2024.</li>
              <li>Geography: county subdivisions in New Jersey (state FIPS 34). The Census file lists 564 incorporated municipalities; unincorporated county-subdivision remainders are excluded.</li>
              <li>These are survey estimates with margins of error, not a count of every home. Small towns can have wide margins.</li>
            </ul>
            <h2>Home values and trends: Zillow Research</h2>
            <p>
              The &quot;typical home value,&quot; one-year change, and five-year change come from the <strong>Zillow Home Value Index (ZHVI)</strong>
              for November 2026, using the smoothed, seasonally adjusted, all-homes middle-tier series (single-family and condo, 33rd to 67th percentile).
              Most municipalities match a Zillow city directly. Where Zillow does not publish a city series, we use a ZIP-code ZHVI weighted by
              land-area overlap with the municipality and label it &quot;ZIP-area average.&quot; County and state figures come from the Zillow county
              and state series.
            </p>
            <ul>
              <li>ZHVI is a typical value index for the area, not an appraisal of a specific property and not an offer.</li>
              <li>ZIP-area averages can cross municipal boundaries, so read them as a local approximation.</li>
              <li>Statewide typical value used on the site: {number(STATE_STATS.zhvi)} dollars, Zillow ZHVI, November 2026.</li>
            </ul>
            <h2>Property taxes</h2>
            <p>
              Median real estate taxes paid come from ACS table B25103. We calculate an &quot;effective rate&quot; by dividing the ACS median
              tax bill by the ACS median home value for the same place. That is a rough ratio, not your actual tax rate: New Jersey
              assessments, equalization ratios, exemptions, and municipal budgets determine the real bill. At closing, taxes are prorated
              and open municipal liens are handled through title.
            </p>
            <h2>Local historical context: Wikipedia</h2>
            <p>
              Founding dates, incorporation notes, place-name history, and geographic context draw on each municipality&apos;s Wikipedia
              introduction, which in turn cites local histories and state sources. We use those facts to write original local context and
              ask our writers to avoid unsupported claims. Wikipedia is a secondary source; if you spot a local fact that needs correction,
              please tell us through the <Link href="/contact/">contact page</Link>.
            </p>
            <h2>Keyword and search data</h2>
            <p>
              Search demand for core terms was pulled through our SEO data tools from Google keyword databases (Serpstat via treg) in
              December 2026. Local keyword patterns like &quot;sell my house fast [town] NJ&quot; are constructed from how people search for
              local home sales; many have no reported volume in third-party tools because they are low-volume, high-intent queries. We still
              build a page for every municipality so the page exists when someone searches.
            </p>
            <h2>Official New Jersey references used in our guides</h2>
            <ul>
              <li><a href="https://www.njcourts.gov/self-help/foreclosure" target="_blank" rel="noopener noreferrer">NJ Courts: Foreclosure self-help</a></li>
              <li><a href="https://www.njcourts.gov/self-help/legal-reference-materials/foreclosure-faqs" target="_blank" rel="noopener noreferrer">NJ Courts: Foreclosure FAQs</a></li>
              <li><a href="https://www.nj.gov/treasury/taxation/realty.shtml" target="_blank" rel="noopener noreferrer">NJ Division of Taxation: Realty Transfer Fee</a></li>
              <li><a href="https://www.nj.gov/treasury/taxation/inheritance-estate/inheritance.shtml" target="_blank" rel="noopener noreferrer">NJ Division of Taxation: Inheritance and Estate Tax</a></li>
              <li><a href="https://www.nj.gov/treasury/taxation/lpt/lpt-appeal.shtml" target="_blank" rel="noopener noreferrer">NJ Division of Taxation: Property tax appeals</a></li>
              <li><a href="https://www.njcourts.gov/self-help/landlord-tenant" target="_blank" rel="noopener noreferrer">NJ Courts: Landlord/Tenant</a></li>
            </ul>
            <h2>What the data is not</h2>
            <p>
              Nothing on this site is an appraisal, a broker price opinion, a guaranteed offer, or legal, tax, or financial advice.
              Market data changes monthly. If a number matters to a decision you are about to make, confirm it with the official source or a
              licensed professional.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
