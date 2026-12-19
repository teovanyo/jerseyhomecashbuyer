import Link from "next/link";
import { ArrowRight, Compass, Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <div aria-hidden className="hero-grain absolute inset-0" />
      <div aria-hidden className="dot-grid-light absolute inset-0 opacity-30" />
      <div className="wrap relative text-center">
        <p className="eyebrow justify-center text-gold-2"><Compass className="h-4 w-4" aria-hidden /> 404</p>
        <h1 className="display mx-auto mt-4 max-w-2xl text-4xl text-white sm:text-6xl">That page moved off the lot.</h1>
        <p className="mx-auto mt-5 max-w-xl text-[16.5px] leading-7 text-paper/70">
          The address you tried is not here. Start from the New Jersey hub, browse all 21 counties, or tell us about the property you are trying to sell.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-gold"><Home className="h-4 w-4" aria-hidden /> Home</Link>
          <Link href="/new-jersey/" className="btn btn-ghost-light">New Jersey coverage <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          <Link href="/contact/#offer" className="btn btn-ghost-light">Get a cash offer</Link>
        </div>
      </div>
    </section>
  );
}
