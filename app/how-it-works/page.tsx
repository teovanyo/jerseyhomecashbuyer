import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, FileCheck2, Handshake, Home, KeyRound, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
export const metadata: Metadata = {
  title: "How It Works | Selling Your NJ House for Cash",
  description:
    "See how selling your New Jersey house to Jersey Home Cash Buyer works, step by step: property details, written cash offer, title, and closing at a NJ title company or attorney office.",
  alternates: { canonical: "/how-it-works/" },
};

const FAQS = [
  {
    q: "Is the cash offer really no obligation?",
    a: "Yes. We review the property and send a written offer. You can accept it, ask questions, negotiate, or walk away. There is no fee to receive an offer and no contract until both sides sign a purchase agreement.",
  },
  {
    q: "What costs do I still pay as the seller?",
    a: "Even in a cash sale, normal seller-side costs can include the New Jersey realty transfer fee, title and attorney charges, prorated property taxes, and payoffs for mortgages, liens, or municipal balances. We identify these early so the offer and the closing statement are not a surprise.",
  },
  {
    q: "Do I need to provide photos or let anyone inside?",
    a: "Photos help us understand the property faster, but they are not required to start. We may need a walkthrough or access for a title or insurance requirement before closing, depending on the property and the closing company. We work around your schedule.",
  },
  {
    q: "Can I have an attorney review the purchase agreement?",
    a: "Yes. New Jersey residential sales commonly involve attorney review. We close at a New Jersey title company or attorney office, and you are welcome to have your own attorney review the contract and explain anything before you sign.",
  },
  {
    q: "What if I have a mortgage, back taxes, or liens?",
    a: "That is common. At closing, the title company pays off the mortgage and any liens or municipal balances from the sale proceeds, and you receive the remaining equity. If the payoff is more than the offer, we will tell you before you commit so you can consider other options.",
  },
  {
    q: "What if the house is in probate or owned by several heirs?",
    a: "We can work through it. If probate is open, the executor or administrator appointed by the county Surrogate generally signs the contract with attorney guidance. With multiple heirs, everyone who needs to sign should agree on the sale before closing.",
  },
];

export default function HowItWorksPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const howToLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to sell your New Jersey house for cash as-is",
    description: "The step-by-step process for selling a New Jersey property to Jersey Home Cash Buyer.",
    step: [
      { "@type": "HowToStep", name: "Share the property details", text: "Submit the address, property type, condition, occupancy, and your timeline." },
      { "@type": "HowToStep", name: "Review your cash offer", text: "We confirm the details, review title and local market data, and send a written no-obligation offer." },
      { "@type": "HowToStep", name: "Sign the purchase agreement", text: "If you accept, both sides sign a purchase agreement. Your attorney may review it." },
      { "@type": "HowToStep", name: "Close at a New Jersey title company", text: "Title is cleared, payoffs and liens are handled, and you receive your proceeds at closing." },
    ],
  };

  return (
    <>
      <JsonLd data={[faqLd, howToLd]} />
      <section className="relative overflow-hidden bg-ink text-paper">
        <div aria-hidden className="hero-grain absolute inset-0" />
        <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
        <div className="wrap relative py-10 sm:py-14">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "How It Works" }]} light />
          <p className="eyebrow mt-8 text-gold-2"><Handshake className="h-4 w-4" aria-hidden /> The process</p>
          <h1 className="display mt-3 max-w-4xl text-4xl text-white sm:text-5xl lg:text-6xl">
            How selling your New Jersey house works.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-7 text-paper/75">
            No listing, no showings, no repair list. Just a straightforward review, a written cash offer, and a closing
            at a New Jersey title company or attorney office.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#offer" className="btn btn-gold">Start with your property <ArrowRight className="h-4 w-4" aria-hidden /></a>
            <Link href="/services/" className="btn btn-ghost-light">See what we buy</Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap">
          <div className="grid gap-6">
            {[
              {
                n: "01",
                icon: Home,
                title: "Tell us about the property",
                text: "Use the offer form on this site. You share the property address, town, property type, condition, occupancy, and your ideal timeline. You do not need to clean, stage, or fix anything first.",
                detail: [
                  "Address and municipality (any of the 564 NJ municipalities)",
                  "Property type: house, condo, townhome, multi-family, mobile home, or land",
                  "Condition and occupancy: owner-occupied, tenant-occupied, vacant, or estate",
                  "Your timeline and any known mortgage balance, liens, or probate status",
                ],
              },
              {
                n: "02",
                icon: FileCheck2,
                title: "We review and send a written cash offer",
                text: "We look at the property details, local market data, condition and repair needs, title, and current demand. If we need to clarify anything, we contact you directly. Then we send a written no-obligation offer and explain how we got to the number.",
                detail: [
                  "No fee and no obligation to accept",
                  "We explain the as-is discount and the costs still paid at closing",
                  "You can ask questions, request changes, or compare other options",
                ],
              },
              {
                n: "03",
                icon: KeyRound,
                title: "You accept and we open title",
                text: "If the offer works for you, both sides sign a purchase agreement. You may have your own New Jersey attorney review it. The title company confirms ownership, searches for liens and judgments, and orders payoff statements.",
                detail: [
                  "Purchase agreement with clear terms and closing date",
                  "Title search and municipal lien search",
                  "Mortgage payoff, lien resolution, and estate or probate coordination if needed",
                ],
              },
              {
                n: "04",
                icon: ShieldCheck,
                title: "Close and get paid",
                text: "At closing, you sign the deed and transfer documents. The title company pays off mortgages, liens, and closing costs, and you receive the remaining proceeds by wire or check. You leave behind anything you do not want.",
                detail: [
                  "Closing at a New Jersey title company or attorney office",
                  "Proceeds wired or paid at closing",
                  "No repairs, cleanout, or staging before the walkthrough",
                ],
              },
            ].map((s) => (
              <div key={s.n} className="card grid gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr_1fr] lg:gap-10">
                <div className="flex items-start gap-4 lg:flex-col">
                  <span className="step-num border-gold/40 bg-gold-soft text-gold">{s.n}</span>
                  <s.icon className="h-7 w-7 text-ink/25" aria-hidden />
                </div>
                <div>
                  <h2 className="display text-3xl text-ink">{s.title}</h2>
                  <p className="mt-3 text-[15.5px] leading-7 text-muted">{s.text}</p>
                </div>
                <ul className="space-y-2.5 rounded-2xl bg-paper p-5">
                  {s.detail.map((d) => (
                    <li key={d} className="flex items-start gap-2.5 text-sm leading-6 text-ink">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-3">
          <div>
            <p className="eyebrow text-gold">What we need from you</p>
            <h2 className="display mt-3 text-3xl text-ink">Keep it simple.</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-ink">
              {["The property address and town", "A short description of the condition", "Whether anyone lives there and whether it is rented", "Your ideal closing timeline", "Any known mortgage, lien, estate, or probate issue"].map((x) => (
                <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">What you do not need</p>
            <h2 className="display mt-3 text-3xl text-ink">No prep work.</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-ink">
              {["No repairs, painting, or staging", "No cleaning out the house", "No open houses or showings", "No agent listing agreement", "No inspection repair negotiations"].map((x) => (
                <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">What we will not do</p>
            <h2 className="display mt-3 text-3xl text-ink">Our commitments.</h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-ink">
              {["Pressure you to accept an offer", "Charge you a fee to receive an offer", "Hide closing costs or net proceeds", "Ask you to sign something you do not understand", "Promise a price or timeline we cannot support"].map((x) => (
                <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden />{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow text-gold">Process FAQ</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Questions about the process.</h2>
            <p className="mt-4 text-[15.5px] leading-7 text-muted">Still unsure? Send the property details and ask. There is no cost to get an answer.</p>
            <a href="#offer" className="btn btn-gold mt-5 !py-3 !text-sm">Ask about your property</a>
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>

      <CTASection
        title="See your number before you decide anything."
        text="No obligation, no fees, no repairs. Tell us about the New Jersey property and we will follow up with a written cash offer."
        points={["No agent commissions or listing fees", "No repairs, cleaning, or showings", "No financing contingency", "Close on your timeline, subject to title"]}
      />
    </>
  );
}
