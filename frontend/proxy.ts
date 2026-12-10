import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { AI_BOTS } from "@/lib/ai-bots";

const botPattern = new RegExp(AI_BOTS.map((b) => b.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "i");

// Enforced block: robots.txt is only a request, so refuse known AI crawlers outright.
export function proxy(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  if (botPattern.test(ua)) {
    return new NextResponse("AI crawlers are not permitted on this site.", {
      status: 403,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  // everything except Next.js internals
  matcher: ["/((?!_next/static|_next/image).*)"],
};
