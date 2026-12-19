import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[12px] font-semibold ${light ? "text-paper/65" : "text-muted"}`}>
      {items.map((item, i) => (
        <span key={`${item.name}-${i}`} className="inline-flex items-center gap-1.5">
          {i > 0 ? <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden /> : null}
          {item.href && i < items.length - 1 ? (
            <Link href={item.href} className={light ? "transition hover:text-white" : "transition hover:text-ink"}>
              {item.name}
            </Link>
          ) : (
            <span className={light ? "text-paper/90" : "text-ink"} aria-current="page">
              {item.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}
