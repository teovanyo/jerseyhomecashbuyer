import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
export const metadata: Metadata = {
  title: "FAQ | Selling Your New Jersey House for Cash",
  description:
    "Straight answers about cash offers, fees, repairs, closing costs, timelines, inherited homes, tenants, and more for New Jersey homeowners selling as-is.",
  alternates: { canonical: "/faq/" },
};

const GROUPS: { title: string; intro: string; faqs: { q: string; a: string }[] }[] = [
  {
    title: "Offers and pricing",
    intro: "How we price a New Jersey property and what a cash offer really means.",
    faqs: [
      { q: "How do you calculate a cash offer?", a: "We start with what the property would be worth after any needed repairs, then subtract the repair cost, our closing and holding costs, and a reasonable margin for the risk we are taking. We also look at recent comparable sales, current demand in that town, title, occupancy, and property taxes. You are welcome to ask how we got to any number." },
      { q: "Will you pay full market value?", a: "Usually not. A direct cash offer is typically below full retail value because we are buying as-is, paying in cash, and taking on the repair and resale risk. If your home is in great shape and you have time, listing with an agent may net you more. We would rather tell you that than pretend otherwise." },
      { q: "Is the offer negotiable?", a: "Yes. The first number is an offer, not a final verdict. If you have information we do not, like a recent appraisal, a higher comparable sale, or a repair already completed, tell us and we will revisit it. You can also say no." },
      { q: "Is there any cost to get an offer?", a: "No. There is no application fee, valuation fee, or listing fee. We do not ask you to sign a contract until you decide to accept an offer, and you are free to have an attorney review it first." },
    ],
  },
  {
    title: "Fees, costs, and proceeds",
    intro: "What you pay in a direct cash sale in New Jersey.",
    faqs: [
      { q: "Do I pay agent commissions?", a: "No. There is no listing agent commission and no buyer agent commission because there is no listing. That usually saves 5% to 6% of the sale price compared with a traditional sale." },
      { q: "What closing costs do I still pay?", a: "Normal seller-side costs can include the New Jersey realty transfer fee, title and attorney charges, prorated property taxes, and payoffs for mortgages, liens, or municipal balances. We identify the expected costs early so the closing statement is not a surprise." },
      { q: "What is the New Jersey realty transfer fee and mansion tax?", a: "The realty transfer fee is a New Jersey fee generally paid by the seller when real estate changes hands. There is also a supplemental fee often called the mansion tax on sales above $1 million, which was changed by 2025 legislation and scales with price. Your attorney or title company will calculate the exact figure for your sale." },
      { q: "How do I get my money at closing?", a: "The title company pays off any mortgages, liens, and closing costs from the sale proceeds, then sends your remaining funds by wire or check at closing. You do not wait for a buyer's loan to fund." },
    ],
  },
  {
    title: "Repairs, condition, and access",
    intro: "What you can leave behind and what you do not need to fix.",
    faqs: [
      { q: "Do I need to repair or clean the house?", a: "No. We buy as-is. You do not need to repair, paint, stage, or clean out the property. Take what you want and leave the rest, including furniture, junk, or a garage full of belongings." },
      { q: "Do I need to clean out the house?", a: "No. Cleanout is part of our project. This is especially helpful for estates, hoarder situations, and out-of-state owners who cannot manage the property from a distance." },
      { q: "Do you need to come inside?", a: "We may need access for a walkthrough, a title or insurance requirement, or a final verification before closing. We work around your schedule and can often coordinate through a local contact or the estate's representative if you live out of state." },
      { q: "Do you buy houses with tenants?", a: "Yes. We buy tenant-occupied rentals. We review the lease, rent roll, and security deposit records. In many cases the lease transfers with the property; in others the tenant may be moving out. We handle the details with the title company." },
    ],
  },
  {
    title: "Timeline and closing",
    intro: "How fast a New Jersey cash closing can move.",
    faqs: [
      { q: "How fast can we close?", a: "If title is clear and there is no probate or lien issue, a cash closing can often be scheduled in a few weeks, and sometimes sooner. The actual timeline depends on title, mortgage payoff, municipal lien searches, and closing company availability. You choose the closing date that works for you." },
      { q: "Can I stay in the house after closing?", a: "Sometimes. If you need a few days or weeks after closing to move, ask us. A post-closing occupancy arrangement may be possible depending on the property and your timeline, and it must be documented in the purchase agreement." },
      { q: "Can I sell if I live out of state?", a: "Yes. Many of our sellers live outside New Jersey, especially heirs and owners of vacant or rented property. Closing documents can be signed remotely with a notary or mobile closing agent, and proceeds can be wired to you." },
      { q: "Do I need an attorney in New Jersey?", a: "You are not required to hire an attorney in every New Jersey residential sale, but most sellers do, and you are welcome to have one review the purchase agreement. We close at a New Jersey title company or attorney office." },
    ],
  },
  {
    title: "Inherited, foreclosure, and other situations",
    intro: "Special situations we see every week.",
    faqs: [
      { q: "Can you buy a house in probate?", a: "Yes. If probate is open, the executor or administrator appointed by the county Surrogate generally has authority to sell with attorney guidance. We can coordinate around the probate timeline and work with your attorney. Contested estates may need court approval before closing." },
      { q: "Can you help if I am behind on my mortgage?", a: "We can make an offer and, if it makes sense, close before a sheriff sale. A sale is not guaranteed to stop a foreclosure, and you should talk with your lender, a foreclosure attorney, or a HUD-approved housing counselor about all of your options, including loan modification, forbearance, or bankruptcy. We will not tell you to ignore the court." },
      { q: "Do you buy fire, flood, or hoarder houses?", a: "Yes. We buy properties with fire, water, mold, hoarder, or deferred maintenance issues as-is. We will need to understand the damage and insurance status so we can price it properly. You do not need to clean or repair anything first." },
      { q: "Do you buy condos and apartment buildings?", a: "Yes. We buy condos, townhomes, duplexes, 2-4 unit homes, and apartment buildings. For condos we review HOA dues, assessments, and building documents. For rented properties we review leases and rent rolls so the transfer is handled correctly." },
      { q: "What if I owe more than the house is worth?", a: "Tell us the mortgage payoff and any other liens when you reach out. If the debt is more than a reasonable offer, a short sale with your lender's approval may be an option. We will be upfront if a direct sale cannot work and point you toward the questions to ask your lender or attorney." },
    ],
  },
];

export default function FaqPage() {
  const all = GROUPS.flatMap((g) => g.faqs);
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <JsonLd data={faqLd} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "FAQ" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><HelpCircle className="h-4 w-4" aria-hidden /> Frequently asked questions</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            Straight answers for New Jersey home sellers.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            Offers, fees, repairs, closing costs, probate, tenants, foreclosure, and timing. If your question is not here,
            ask it in the form and we will answer it directly.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {GROUPS.map((g, i) => (
              <a key={g.title} href={`#group-${i + 1}`} className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-bold text-paper/85 transition hover:border-gold/50 hover:text-gold-2">
                {g.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-20">
        <div className="wrap space-y-14">
          {GROUPS.map((g, i) => (
            <div key={g.title} id={`group-${i + 1}`} className="scroll-mt-28 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
              <div>
                <p className="eyebrow text-gold">Section {String(i + 1).padStart(2, "0")}</p>
                <h2 className="display mt-2 text-3xl text-ink sm:text-4xl">{g.title}</h2>
                <p className="mt-3 text-[15px] leading-7 text-muted">{g.intro}</p>
              </div>
              <FaqList faqs={g.faqs} />
            </div>
          ))}
          <div className="rounded-2xl border border-line bg-card p-6 text-sm leading-6 text-muted">
            <strong className="text-ink">Not legal or tax advice.</strong> The answers above are general information about how our
            process works and how New Jersey sales commonly operate. Rules and local programs change. For advice about your
            specific situation, talk with a New Jersey real estate attorney, CPA, lender, or HUD-approved housing counselor.
            <Link href="/data-sources/" className="ml-1 font-bold text-ink underline underline-offset-2">See our sources</Link>.
          </div>
        </div>
      </section>

      <CTASection
        title="Still have a question about your property?"
        text="Tell us what is going on. We will give you a direct answer, a no-obligation cash offer if it fits, and an honest recommendation if it does not."
        points={["No agent commissions or listing fees", "No repairs, cleaning, or showings", "No financing contingency", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
