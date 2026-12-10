import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/ui/ContactForm";
import { business, fullAddress, mapsUrl, whatsappUrl } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact Us - Shivajinagar, Pune",
  description:
    "Contact M Oswal Marketing, Shivajinagar, Pune for bulk corporate gifts and customised promotional products. Call, WhatsApp, email or visit our shop.",
  alternates: { canonical: "/contact" },
};

const link = "text-blue-600 hover:text-blue-700 hover:underline";

export default function ContactPage() {
  return (
    <section className="pt-36 pb-24 bg-white">
      <Container>
        <h1 className="text-4xl lg:text-5xl font-semibold text-slate-900">Contact us</h1>
        <p className="mt-4 text-slate-600 max-w-2xl">
          Tell us what you need and our team will respond with a quotation. Prefer to talk? Call or message us directly.
        </p>

        <div className="mt-12 grid lg:grid-cols-[1fr_1.2fr] gap-12">
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">Phone</h2>
              <ul className="mt-3 space-y-1">
                {business.phones.map((p) => (
                  <li key={p.tel}><a href={`tel:${p.tel}`} className={link}>{p.display}</a></li>
                ))}
                <li>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={link}>Chat on WhatsApp</a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">Email</h2>
              <p className="mt-3"><a href={`mailto:${business.email}`} className={link}>{business.email}</a></p>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-900">Visit our shop</h2>
              <address className="mt-3 not-italic text-slate-600 leading-relaxed">
                {business.legalName}<br />
                {business.address.street}<br />
                {business.address.locality} - {business.address.postalCode}<br />
                {business.address.region}, {business.address.countryName}
              </address>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block ${link}`}>
                Open in Google Maps →
              </a>
            </div>
            <p className="sr-only">{fullAddress}</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
