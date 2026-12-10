import Container from "../ui/Container";
import Link from "next/link";
import Image from "next/image";
import { getCategories, getCategorySlug } from "@/lib/catalog";
import { getPublicProducts } from "@/lib/public-catalog";
import { business, mapsUrl } from "@/lib/business";

// SVG Icons as components (no extra dependencies)
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const PinterestIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="8" x2="12" y2="21" />
    <path d="M5 12.5C5 12.5 6 8 12 8s7 4.5 7 4.5" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

export default async function Footer() {
  const categories = getCategories(await getPublicProducts()).slice(0, 4);

  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container>
        <div className="py-14 lg:py-16">
          {/* Top section */}
          <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] gap-10 lg:gap-8">
            
            {/* Brand column */}
            <div className="lg:col-span-1">
              <Image src="/brand/logo.png" alt="M. Oswal Marketing" width={577} height={190} className="h-14 w-auto" />
              <p className="mt-3 text-slate-500 text-sm leading-relaxed max-w-xs">
                Premium corporate gifting solutions since 1989. Bulk orders, custom branding, and pan-India delivery.
              </p>

              {/* Contact details */}
              <address className="mt-5 not-italic space-y-1.5 text-sm text-slate-600">
                {business.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="block hover:text-blue-600 transition-colors">{p.display}</a>
                ))}
                <a href={`mailto:${business.email}`} className="block hover:text-blue-600 transition-colors">{business.email}</a>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-blue-600 transition-colors leading-relaxed">
                  {business.address.street}, {business.address.locality} - {business.address.postalCode}, {business.address.region}
                </a>
              </address>

              {/* Social icons */}
              <div className="flex items-center gap-3 mt-5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm transition-all duration-200"
                  aria-label="Instagram"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm transition-all duration-200"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm transition-all duration-200"
                  aria-label="Facebook"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:shadow-sm transition-all duration-200"
                  aria-label="Pinterest"
                >
                  <PinterestIcon />
                </a>
              </div>
            </div>

            {/* Products column */}
            <div>
              <h4 className="font-semibold text-sm text-slate-900 mb-4 uppercase tracking-wider">
                Products
              </h4>
              <ul className="space-y-2.5">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link
                      href={`/products/${getCategorySlug(cat)}`}
                      className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200"
                    >
                      {cat}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/products"
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors duration-200"
                  >
                    View All →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services column */}
            <div>
              <h4 className="font-semibold text-sm text-slate-900 mb-4 uppercase tracking-wider">
                Services
              </h4>
              <ul className="space-y-2.5">
                {["Screen Printing", "Embroidery", "Laser Engraving", "Custom Packaging"].map((s) => (
                  <li key={s}>
                    <span className="text-sm text-slate-500">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company column */}
            <div>
              <h4 className="font-semibold text-sm text-slate-900 mb-4 uppercase tracking-wider">
                Company
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/about" className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/request-quote" className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200">
                    Request Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal column */}
            <div>
              <h4 className="font-semibold text-sm text-slate-900 mb-4 uppercase tracking-wider">
                Legal
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link href="/privacy-policy" className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms-of-service" className="text-sm text-slate-500 hover:text-blue-600 transition-colors duration-200">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} M. Oswal Marketing. All Rights Reserved.
            </p>
            <p className="text-sm text-slate-400">
              Shivajinagar, Pune, Maharashtra • Pan India Delivery
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}