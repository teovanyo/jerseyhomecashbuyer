import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms for using the Jersey Home Cash Buyer website and requesting a cash offer for a New Jersey property.",
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms of Use" }]} />
          <h1 className="display mt-6 text-4xl text-ink sm:text-5xl">Terms of Use</h1>
          <p className="mt-3 text-sm text-muted">Effective date: December 19, 2026</p>
        </div>
      </section>
      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap prose-j max-w-3xl">
          <p>
            By using jerseyhomecashbuyer.com, you agree to these Terms of Use. If you do not agree, do not use the site.
          </p>
          <h2>No offer, appraisal, or contract</h2>
          <p>
            Content on this site is for general information. Market values, property tax figures, housing statistics, and timeline
            examples are estimates for context and are not an appraisal, a guaranteed offer, or a commitment to buy any property.
            Any purchase is subject to our review of the property, title, liens, occupancy, condition, and closing requirements, and
            only becomes binding when both sides sign a written purchase agreement.
          </p>
          <h2>Not legal, tax, or financial advice</h2>
          <p>
            Jersey Home Cash Buyer is a direct cash buyer. We are not a law firm, tax advisor, financial advisor, credit counselor,
            or licensed real estate brokerage. Articles, FAQs, and location pages are general education, not advice about your
            specific situation. Talk with a New Jersey attorney, CPA, lender, or HUD-approved housing counselor before making legal,
            tax, or financial decisions.
          </p>
          <h2>Use of the site</h2>
          <p>
            You may use the site to learn about selling a property and to submit a genuine inquiry. You may not scrape, copy, or
            republish substantial portions of the content, submit false information, attempt to interfere with the site, or use it
            for unlawful purposes.
          </p>
          <h2>Third-party links and sources</h2>
          <p>
            We link to public data sources and official New Jersey pages for reference. We do not control those sites and are not
            responsible for their content or availability. Data citations describe our sources but do not imply endorsement.
          </p>
          <h2>Limitation of liability</h2>
          <p>
            The site is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, to the extent permitted by law. To
            the fullest extent permitted by law, Jersey Home Cash Buyer is not liable for indirect, incidental, or consequential
            damages arising from use of the site or reliance on its content.
          </p>
          <h2>Contact</h2>
          <p>Questions about these terms can be sent through our contact page.</p>
        </div>
      </section>
    </>
  );
}
