"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { NAV, SITE } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/90">
      <div className="bg-ink text-paper">
        <div className="wrap flex h-8 items-center justify-between gap-4 text-[11px] font-semibold">
          <p className="flex items-center gap-1.5 truncate">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-gold-2" aria-hidden />
            <span className="truncate">Local NJ cash buyers · all 21 counties · 564 towns</span>
          </p>
          <p className="hidden items-center gap-4 text-paper/70 sm:flex">
            <span>No fees</span>
            <span className="h-1 w-1 rounded-full bg-gold-2" />
            <span>No repairs</span>
            <span className="h-1 w-1 rounded-full bg-gold-2" />
            <span>No showings</span>
          </p>
        </div>
      </div>
      <div className="wrap flex h-[68px] items-center justify-between gap-5">
        <Logo compact />
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href.replace(/\/$/, "")));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  active ? "bg-ink text-paper" : "text-ink/75 hover:bg-ink/5 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          {SITE.phone ? (
            <a href={`tel:${SITE.phone.replace(/[^\d+]/g, "")}`} className="hidden items-center gap-2 rounded-full border border-line-2 px-4 py-2 text-sm font-bold text-ink sm:inline-flex">
              <Phone className="h-4 w-4 text-gold" aria-hidden />
              {SITE.phone}
            </a>
          ) : null}
          <a href="#offer" className="btn btn-gold hidden !px-5 !py-2.5 !text-sm sm:inline-flex">
            Get My Cash Offer
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line-2 bg-card text-ink lg:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-menu" className="border-t border-line bg-card lg:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col py-3">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-paper">
                {item.label}
              </Link>
            ))}
            <Link href="/new-jersey/" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-paper">
              New Jersey Coverage
            </Link>
            <Link href="/faq/" onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-[15px] font-semibold text-ink hover:bg-paper">
              FAQ
            </Link>
            <a href="#offer" onClick={() => setOpen(false)} className="btn btn-gold mt-3 w-full">
              Get My Cash Offer
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
