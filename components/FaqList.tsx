export type Faq = { q: string; a: string };

export function FaqList({ faqs, className = "" }: { faqs: Faq[]; className?: string }) {
  return (
    <div className={`faq-list ${className}`}>
      {faqs.map((f, i) => (
        <details key={`${f.q}-${i}`} className="faq-item" open={i === 0}>
          <summary>{f.q}</summary>
          <div className="faq-a">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
