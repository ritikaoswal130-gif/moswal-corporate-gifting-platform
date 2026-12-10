import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { AuthProvider } from "@/contexts/AuthContext";
import { CatalogProvider } from "@/contexts/CatalogContext";
import SmoothScroll from "@/components/providers/SmoothScroll";
import PageLoader from "@/components/ui/PageLoader";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "M OSWAL MARKETING | Premium Corporate Gifting Solutions Since 1989",
  description:
    "Bulk corporate gifts, customized merchandise, employee gifting, event kits and promotional products delivered across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <CatalogProvider>
            <SmoothScroll>
              <PageLoader>
                <Navbar />
                <main className="flex-1">{children}</main>
                <Footer />
              </PageLoader>
            </SmoothScroll>
          </CatalogProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
