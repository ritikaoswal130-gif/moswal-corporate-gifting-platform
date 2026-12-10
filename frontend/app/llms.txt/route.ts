import { business, fullAddress, SITE_URL } from "@/lib/business";
import { getPublicProducts } from "@/lib/public-catalog";
import { getCategories, getCategorySlug } from "@/lib/catalog";

export const revalidate = 3600;

/** Plain-text summary for AI assistants (llms.txt convention). */
export async function GET() {
  const products = await getPublicProducts();
  const cats = getCategories(products);
  const body = `# ${business.name}

> ${business.tagline}. Pune-based supplier of bulk corporate gifts, customised promotional merchandise, employee and client gifting, and event kits, with pan-India delivery.

## Business facts
- Name: ${business.legalName}
- Established: ${business.foundingYear}
- Location: ${fullAddress}
- Phone: ${business.phones.map((p) => p.display).join(", ")}
- Email: ${business.email}
- Website: ${SITE_URL}
- Serves: businesses across India (bulk and custom-branded orders; quotation on request)

## Product categories
${cats.map((c) => `- [${c}](${SITE_URL}/products/${getCategorySlug(c)})`).join("\n")}

## Key pages
- [All products](${SITE_URL}/products)
- [Customisation and branding](${SITE_URL}/customization)
- [About us](${SITE_URL}/about)
- [Request a quote](${SITE_URL}/request-quote)
- [Contact](${SITE_URL}/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
