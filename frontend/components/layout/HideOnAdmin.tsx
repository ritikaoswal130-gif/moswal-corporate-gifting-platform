"use client";

import { usePathname } from "next/navigation";

/** Hides its (server-rendered) children on /admin pages, e.g. the public footer. */
export default function HideOnAdmin({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : <>{children}</>;
}
