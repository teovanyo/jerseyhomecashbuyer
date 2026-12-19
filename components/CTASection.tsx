import { Check } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";

export function CTASection({
  title = "Ready to sell your New Jersey property as-is?",
  text = "Tell us about the property and your timeline. We will review it, run the numbers, and come back with a no-obligation cash offer. You decide whether it makes sense.",
  city = "",
  county = "",
  points = [
    "No agent commissions, listing fees, or staging costs",
    "No repairs, cleaning, or inspections to worry about",
    "No showings, open houses, or buyer financing fall-throughs",
    "Pick a closing date that fits your move, not ours",
  ],
  variant = "full",
  compact = false,
}: {
  title?: string;
  text?: string;
  city?: string;
  county?: string;
  points?: string[];
  variant?: "hero" | "full" | "inline";
  compact?: boolean;
}) {
  return (
    <section id="offer" className="relative scroll-mt-24 overflow-hidden bg-ink py-16 text-paper sm:py-20">
      <div aria-hidden className="dot-grid-light absolute inset-0 opacity-40" />
      <div aria-hidden className="absolute -right-32 top-0 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl" />
      <div className="wrap relative grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow text-gold-2">Your next step</p>
          <h2 className="display mt-3 max-w-xl text-4xl text-white sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-lg text-[16.5px] leading-7 text-paper/72">{text}</p>
          <ul className="mt-7 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-paper/90">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-2">
                  <Check className="h-3.5 w-3.5" aria-hidden />
                </span>
                {p}
              </li>
            ))}
          </ul>
          <p className="mt-7 max-w-md text-xs leading-5 text-paper/45">
            Jersey Home Cash Buyer is a direct cash buyer, not a law firm, tax advisor, or licensed real estate brokerage.
            Offers are subject to property review, clear title, and closing requirements.
          </p>
        </div>
        <div className="relative">
          <LeadForm variant={variant} defaultCity={city} defaultCounty={county} compact={compact} />
        </div>
      </div>
    </section>
  );
}
