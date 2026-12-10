import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { AuthProvider } from "@/contexts/AuthContext";
import { CatalogProvider } from "@/contexts/CatalogContext";
import SmoothScroll from "@/components/providers/SmoothScroll";
import PageLoader from "@/components/ui/PageLoader";
import HideOnAdmin from "@/components/layout/HideOnAdmin";
import { business, SITE_URL } from "@/lib/business";
import { getPublicProducts } from "@/lib/public-catalog";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "M Oswal Marketing | Corporate Gifts & Promotional Products in Pune",
    template: "%s | M Oswal Marketing",
  },
  description:
    "Bulk corporate gifts, customised merchandise, employee gifting, event kits and promotional products from Pune, delivered across India. Trusted since 1989.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "M Oswal Marketing",
    locale: "en_IN",
    url: SITE_URL,
    title: "M Oswal Marketing | Corporate Gifts & Promotional Products in Pune",
    description:
      "Bulk corporate gifts, customised merchandise and promotional products delivered across India. Trusted since 1989.",
    images: [{ url: "/brand/logo.png", width: 577, height: 190, alt: "M. Oswal Marketing" }],
  },
  twitter: { card: "summary_large_image" },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": `${SITE_URL}/#business`,
  name: business.name,
  legalName: business.legalName,
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  image: `${SITE_URL}/brand/logo.png`,
  description:
    "Corporate gifting and promotional merchandise supplier in Pune: bulk orders, custom branding and pan-India delivery since 1989.",
  foundingDate: String(business.foundingYear),
  email: business.email,
  telephone: business.phones.map((p) => p.tel),
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: business.address.country,
  },
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: business.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Marathi"],
  })),
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const products = await getPublicProducts();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c") }}
        />
        <AuthProvider>
          <CatalogProvider products={products}>
            <SmoothScroll>
              <PageLoader>
                <Navbar />
                <main className="flex-1">{children}</main>
                <HideOnAdmin>
                  <Footer />
                </HideOnAdmin>
              </PageLoader>
            </SmoothScroll>
          </CatalogProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
