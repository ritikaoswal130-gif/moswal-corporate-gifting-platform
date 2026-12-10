import { NextResponse } from "next/server";
import { getPublicProducts } from "@/lib/public-catalog";

export const revalidate = 60;

export async function GET() {
  return NextResponse.json(
    { products: await getPublicProducts() },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } }
  );
}
