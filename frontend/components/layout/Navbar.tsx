"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Container from "../ui/Container";
import Button from "../ui/Button";
import LoginModal from "../auth/LoginModal";
import { useAuth } from "@/hooks/useAuth";
import PillNav from "./PillNav";
import SearchModal from "@/components/search/SearchModal";

const navItems = [
  { label: "Products", href: "/products" },
  { label: "Customization", href: "/customization" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [modalOpen, setModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const pathname = usePathname();
  useEffect(() => {
    const open = () => setModalOpen(true);
    window.addEventListener("open-login", open);
    return () => window.removeEventListener("open-login", open);
  }, []);
  if (pathname.startsWith("/admin")) return null;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur-sm">
        <Container>
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link href="/" className="shrink-0" aria-label="M. Oswal Marketing - home">
              <Image
                src="/brand/logo.png"
                alt="M. Oswal Marketing"
                width={577}
                height={190}
                priority
                className="h-12 lg:h-14 w-auto"
              />
            </Link>

            {/* Center: PillNav */}
            <div className="hidden lg:flex flex-1 justify-center">
              <PillNav
                items={navItems}
                activeHref={pathname}
                ease="power2.out"
                baseColor="#f1f5f9"
                pillColor="#2563eb"
                hoveredPillTextColor="#2563eb"
                pillTextColor="#ffffff"
                initialLoadAnimation={true}
              />
            </div>

            {/* Right: Search + Auth */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              {/* Search button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200"
                aria-label="Search products"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>

              {!user ? (
                <>
                  <button
                    onClick={() => setModalOpen(true)}
                    className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    Login
                  </button>
                  <Button>
                    <Link href="/request-quote">Request Quote</Link>
                  </Button>
                </>
              ) : (
                <div className="relative">
                  <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 transition-all duration-200"
                  >
                    <span className="text-base">👤</span>
                    <span className="max-w-[100px] truncate">{user.name}</span>
                  </button>

                  {menuOpen && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setMenuOpen(false)}
                      />
                      <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-100 bg-white shadow-xl shadow-slate-200/50 z-50 overflow-hidden">
                        <Link
                          href="/dashboard"
                          className="block px-5 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                          onClick={() => setMenuOpen(false)}
                        >
                          Dashboard
                        </Link>
                        <Link
                          href="/dashboard/rfqs"
                          className="block px-5 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                          onClick={() => setMenuOpen(false)}
                        >
                          My RFQs
                        </Link>
                        <Link
                          href="/dashboard/profile"
                          className="block px-5 py-3 text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                          onClick={() => setMenuOpen(false)}
                        >
                          Profile
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setMenuOpen(false);
                          }}
                          className="w-full border-t border-slate-100 px-5 py-3 text-left text-sm text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Logout
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Mobile: Search + Auth + Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              {/* Mobile search */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-slate-600"
                aria-label="Search"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              </button>

              {!user ? (
                <button
                  onClick={() => setModalOpen(true)}
                  className="p-2 text-slate-600"
                  aria-label="Login"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </button>
              ) : (
                <Link
                  href="/dashboard"
                  className="p-2 text-slate-600"
                  aria-label="Dashboard"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </Link>
              )}

              {/* Mobile menu button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 rounded-xl bg-blue-600 text-white"
                aria-label="Toggle menu"
              >
                {menuOpen ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </Container>

        {/* Mobile dropdown menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white/95 backdrop-blur-xl">
            <Container>
              <nav className="py-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.href + item.label}
                    href={item.href}
                    className={`block px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      pathname === item.href
                        ? "bg-blue-50 text-blue-700"
                        : "text-slate-600 hover:bg-slate-50"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="pt-3 border-t border-slate-100 mt-3">
                  <Link
                    href="/request-quote"
                    className="block w-full text-center bg-blue-600 text-white px-4 py-3 rounded-xl text-sm font-medium"
                    onClick={() => setMenuOpen(false)}
                  >
                    Request Quote
                  </Link>
                </div>
              </nav>
            </Container>
          </div>
        )}
      </header>

      <LoginModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}