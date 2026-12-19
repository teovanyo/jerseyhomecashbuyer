import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Jersey Home Cash Buyer collects, uses, and protects the information you submit through this website.",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="wrap py-8 sm:py-10">
          <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Privacy Policy" }]} />
          <h1 className="display mt-6 text-4xl text-ink sm:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-muted">Effective date: December 19, 2026</p>
        </div>
      </section>
      <section className="bg-paper py-12 sm:py-16">
        <div className="wrap prose-j max-w-3xl">
          <p>
            Jersey Home Cash Buyer (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates jerseyhomecashbuyer.com. This policy explains what
            information we collect when you use the site or submit a property inquiry, how we use it, and the choices you have.
          </p>
          <h2>Information we collect</h2>
          <p>
            When you submit an offer request or contact form, we collect the information you provide: your name, phone number,
            email address if you give one, property address, city or township, property type, condition, timeline, price you have
            in mind, message, and your consent to be contacted. We also record the page you submitted from and the time of the submission.
          </p>
          <p>
            Like most websites, our hosting provider may log standard technical information such as IP address, browser type,
            pages requested, and timestamps for security and performance. If we use analytics in the future, we will update this policy.
          </p>
          <h2>How we use information</h2>
          <ul>
            <li>To evaluate your property and respond to your inquiry, including by phone, text, or email.</li>
            <li>To prepare a cash offer, coordinate title and closing, and communicate about the transaction.</li>
            <li>To protect the site against spam, fraud, and abuse.</li>
            <li>To comply with legal obligations and enforce our terms.</li>
          </ul>
          <h2>Sharing</h2>
          <p>
            We do not sell your personal information. We may share it with service providers who help us operate the site and
            process inquiries, such as our email delivery provider, hosting provider, title companies, attorneys, and closing
            partners, but only as needed to respond to you or complete a transaction. We may disclose information if required by law
            or to protect rights, safety, and property.
          </p>
          <h2>Text messages and calls</h2>
          <p>
            By submitting a form and checking the consent box, you agree that we may call, text, and email you about your property
            at the contact information you provided, including through automated means. Consent is not a condition of any purchase.
            Message and data rates may apply. You can opt out of texts by replying STOP and opt out of emails using the unsubscribe
            link in any email, or by telling us directly.
          </p>
          <h2>Data retention and security</h2>
          <p>
            We keep inquiry records for as long as needed to respond, manage our business relationship, and meet legal, tax, and
            recordkeeping requirements. We use reasonable safeguards, but no website or internet transmission is completely secure.
          </p>
          <h2>Your choices</h2>
          <p>
            You may ask us to correct or delete the personal information you submitted, or ask what we have, by contacting us through
            the <Link href="/contact/">contact form</Link>. Some records may need to be kept for legal or transaction reasons. New Jersey
            residents may have additional rights under applicable state law; we will honor requests as required by law.
          </p>
          <h2>Children</h2>
          <p>This site is not directed to children under 13, and we do not knowingly collect personal information from children.</p>
          <h2>Changes</h2>
          <p>We may update this policy from time to time. The effective date at the top will show when it was last revised.</p>
        </div>
      </section>
    </>
  );
}
