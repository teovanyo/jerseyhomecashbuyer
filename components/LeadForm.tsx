"use client";

import { useId, useState } from "react";
import { usePathname } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";

type Variant = "hero" | "full" | "inline";

const PROPERTY_TYPES = [
  "Single-family house",
  "Condo or townhome",
  "Multi-family (2-4 units)",
  "Apartment building (5+ units)",
  "Mobile or manufactured home",
  "Vacant land",
  "Other",
];

const TIMELINES = ["As soon as possible", "Within 30 days", "30-60 days", "60-90 days", "Just exploring options"];

const CONDITIONS = ["Move-in ready", "Needs light repairs", "Needs major repairs", "Major damage or hoarder condition", "Tenant-occupied", "Vacant", "Not sure"];

export function LeadForm({
  variant = "full",
  defaultCity = "",
  defaultCounty = "",
  title,
  subtitle,
  compact = false,
}: {
  variant?: Variant;
  defaultCity?: string;
  defaultCounty?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
}) {
  const uid = useId();
  const pathname = usePathname();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [submittedName, setSubmittedName] = useState("");

  const heading = title || (variant === "hero" ? "Get your no-obligation cash offer" : "See what your New Jersey property is worth");
  const sub = subtitle || "Tell us a little about the property. There is no fee, no obligation, and no pressure to accept.";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    setSubmittedName(name.split(" ")[0] || "there");
    if (fd.get("website")) {
      setStatus("success");
      return;
    }
    setStatus("submitting");
    setError("");
    const payload: Record<string, string> = {
      name,
      phone: String(fd.get("phone") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      address: String(fd.get("address") || "").trim(),
      city: String(fd.get("city") || "").trim(),
      state: "NJ",
      propertyType: String(fd.get("propertyType") || ""),
      timeline: String(fd.get("timeline") || ""),
      condition: String(fd.get("condition") || ""),
      askingPrice: String(fd.get("askingPrice") || "").trim(),
      message: String(fd.get("message") || "").trim(),
      consent: fd.get("consent") ? "yes" : "no",
      source: pathname || "/",
      variant,
    };
    try {
      const res = await fetch("/api/lead/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "We could not send your request. Please try again.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "We could not send your request. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="card p-6 sm:p-7">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sage-soft text-sage">
          <CheckCircle2 className="h-6 w-6" aria-hidden />
        </div>
        <h3 className="display mt-4 text-[1.7rem] text-ink">Request received, {submittedName}.</h3>
        <p className="mt-2 text-[15px] leading-6 text-muted">
          We will review the property details and reach out using the contact information you provided. If you need to add
          photos, documents, or details, just reply to our message.
        </p>
        <ul className="mt-5 space-y-2.5 text-sm text-ink">
          {["We confirm the property details and ownership", "We review condition, title, and local market data", "You receive a no-obligation offer to review"].map((x) => (
            <li key={x} className="flex gap-2.5">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden />
              <span>{x}</span>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-6 w-full !py-2.5 !text-sm">
          Submit another property
        </button>
      </div>
    );
  }

  const inputId = (name: string) => `${uid}-${name}`;
  const isHero = variant === "hero";

  return (
    <div className={`card overflow-hidden ${isHero ? "p-5 sm:p-6" : "p-6 sm:p-8"}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="eyebrow text-gold">No obligation · No fees</p>
          <h3 className={`display mt-2 text-ink ${isHero ? "text-[1.65rem]" : "text-[2rem]"}`}>{heading}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{sub}</p>
        </div>
        <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold-soft text-gold sm:flex">
          <ShieldCheck className="h-5 w-5" aria-hidden />
        </div>
      </div>

      <form onSubmit={onSubmit} className="mt-5 space-y-3.5" noValidate={false}>
        <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
          <label htmlFor={inputId("website")}>Website</label>
          <input id={inputId("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className={compact ? "" : "grid gap-3.5 sm:grid-cols-2"}>
          <div>
            <label htmlFor={inputId("address")} className="label">
              Property address <span className="text-brick">*</span>
            </label>
            <input id={inputId("address")} name="address" type="text" required autoComplete="street-address" className="input" placeholder="123 Main St" />
          </div>
          <div className={compact ? "mt-3.5" : ""}>
            <label htmlFor={inputId("city")} className="label">
              City or township <span className="text-brick">*</span>
            </label>
            <input id={inputId("city")} name="city" type="text" required defaultValue={defaultCity} autoComplete="address-level2" className="input" placeholder="e.g. Beverly" />
          </div>
        </div>

        {defaultCounty ? <input type="hidden" name="county" value={defaultCounty} /> : null}

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={inputId("name")} className="label">
              Full name <span className="text-brick">*</span>
            </label>
            <input id={inputId("name")} name="name" type="text" required autoComplete="name" className="input" placeholder="First and last name" />
          </div>
          <div>
            <label htmlFor={inputId("phone")} className="label">
              Phone <span className="text-brick">*</span>
            </label>
            <input id={inputId("phone")} name="phone" type="tel" required inputMode="tel" autoComplete="tel" className="input" placeholder="(609) 555-0123" />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={inputId("email")} className="label">
              Email <span className="text-soft">(optional)</span>
            </label>
            <input id={inputId("email")} name="email" type="email" autoComplete="email" className="input" placeholder="you@example.com" />
          </div>
          <div>
            <label htmlFor={inputId("propertyType")} className="label">
              Property type
            </label>
            <select id={inputId("propertyType")} name="propertyType" className="select" defaultValue="Single-family house">
              {PROPERTY_TYPES.map((x) => (
                <option key={x} value={x}>{x}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={inputId("timeline")} className="label">
              How soon do you want to sell?
            </label>
            <select id={inputId("timeline")} name="timeline" className="select" defaultValue="Within 30 days">
              {TIMELINES.map((x) => (
                <option key={x} value={x}>{x}</option>
              ))}
            </select>
          </div>
          {variant === "full" ? (
            <div>
              <label htmlFor={inputId("condition")} className="label">
                Property condition
              </label>
              <select id={inputId("condition")} name="condition" className="select" defaultValue="Not sure">
                {CONDITIONS.map((x) => (
                  <option key={x} value={x}>{x}</option>
                ))}
              </select>
            </div>
          ) : null}
        </div>

        {variant === "full" ? (
          <>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <div>
                <label htmlFor={inputId("askingPrice")} className="label">
                  Price you have in mind <span className="text-soft">(optional)</span>
                </label>
                <input id={inputId("askingPrice")} name="askingPrice" type="text" inputMode="numeric" className="input" placeholder="$" />
              </div>
              <div>
                <label htmlFor={inputId("message")} className="label">
                  Anything else we should know? <span className="text-soft">(optional)</span>
                </label>
                <textarea id={inputId("message")} name="message" className="textarea !min-h-[2.75rem] !py-2.5" placeholder="Inherited home, tenants, repairs, timeline…" />
              </div>
            </div>
          </>
        ) : null}

        <div className="flex items-start gap-2.5 rounded-xl bg-paper p-3">
          <input id={inputId("consent")} name="consent" type="checkbox" required className="mt-0.5 h-4 w-4 shrink-0 accent-[#c28f2c]" />
          <label htmlFor={inputId("consent")} className="text-[11.5px] leading-[1.55] text-muted">
            I agree that Jersey Home Cash Buyer may call, text, or email me about this property at the number and address I provided,
            including by automated means. Consent is not a condition of any purchase. Message and data rates may apply. Reply STOP to opt out.
          </label>
        </div>

        {status === "error" ? (
          <div role="alert" className="flex items-start gap-2 rounded-xl border border-brick/25 bg-brick-soft p-3 text-sm text-brick">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>{error}</span>
          </div>
        ) : null}

        <button type="submit" disabled={status === "submitting"} className="btn btn-gold w-full !py-3.5 disabled:cursor-wait disabled:opacity-70">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending your request…
            </>
          ) : (
            <>
              Get My No-Obligation Offer <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-soft">
          <LockKeyhole className="h-3.5 w-3.5" aria-hidden />
          Your information is used only to evaluate your property and respond. No spam.
        </p>
      </form>
    </div>
  );
}
