"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

const nav = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/categories", label: "Categories" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/quotes", label: "Quotes & Enquiries" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== "ADMIN")) router.replace("/");
  }, [loading, user, router]);

  if (loading || !user || user.role !== "ADMIN") {
    return <div className="flex h-screen items-center justify-center text-slate-500">Checking access…</div>;
  }

  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <div className="min-h-screen bg-slate-50 lg:flex">
      <aside className="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:w-60 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-4 lg:block">
          <Link href="/admin" aria-label="Admin home">
            <Image src="/brand/logo.png" alt="M. Oswal Marketing" width={577} height={190} className="h-10 w-auto" />
          </Link>
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400 lg:mt-3 lg:block">Admin</span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:overflow-visible">
          {nav.map((n) => (
            <Link key={n.href} href={n.href}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active(n.href) ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"}`}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden px-5 py-4 text-sm lg:absolute lg:bottom-0 lg:block lg:w-full lg:border-t lg:border-slate-100">
          <p className="truncate font-medium text-slate-700">{user.name}</p>
          <div className="mt-2 flex gap-4 text-slate-500">
            <Link href="/" className="hover:text-blue-600">View site</Link>
            <button onClick={() => { logout(); router.push("/"); }} className="hover:text-blue-600">Log out</button>
          </div>
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:ml-60">{children}</main>
    </div>
  );
}
