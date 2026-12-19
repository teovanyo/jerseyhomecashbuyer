import type { Metadata } from "next";
import credits from "@/data/photo_credits.json";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Photo Credits",
  description: "Attribution and licenses for the photographs used on Jersey Home Cash Buyer.",
  alternates: { canonical: "/photo-credits/" },
};

type Credit = { file: string; title: string; artist: string; license: string; licenseUrl: string; source: string };

export default function PhotoCreditsPage() {
  const list = credits as Credit[];
  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Photo Credits" }]} />
          <h1 className="display mt-6 text-4xl text-ink sm:text-5xl">Photo Credits</h1>
          <p className="mt-3 max-w-2xl text-[16px] leading-7 text-muted">
            The photographs on this site come from Wikimedia Commons contributors and are used under the licenses listed below.
            We are grateful to the photographers who share their work.
          </p>
        </div>
      </section>
      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap grid gap-5 sm:grid-cols-2">
          {list.map((c) => (
            <figure key={c.file} className="card overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/${c.file}`} alt={c.title.replace("File:", "")} className="aspect-[16/9] w-full object-cover" loading="lazy" />
              <figcaption className="p-5 text-sm leading-6 text-muted">
                <p className="font-bold text-ink">{c.title.replace("File:", "").replace(/\.[a-z]+$/i, "")}</p>
                <p className="mt-1">By {c.artist.replace(/&amp;/g, "&")}</p>
                <p className="mt-1 text-xs">
                  License:{" "}
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">{c.license}</a>
                  ) : (
                    c.license
                  )}
                  {" · "}
                  <a href={c.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline underline-offset-2">Source file</a>
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
