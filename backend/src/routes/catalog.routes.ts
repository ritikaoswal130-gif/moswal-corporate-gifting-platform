import { Router } from "express";
import prisma from "../config/prisma.js";

const router = Router();

/**
 * Lean list of every active product for the storefront (menus, listings, search, price pages).
 * Long descriptions, specifications and extra photos come from GET /products/:slug.
 */
router.get("/", async (_req, res) => {
  try {
    const rows = await prisma.product.findMany({
      where: { active: true, category: { active: true } },
      orderBy: [{ featured: "desc" }, { name: "asc" }],
      select: {
        id: true, name: true, slug: true, short_description: true, moq: true,
        price_min: true, price_max: true, price_unit: true, avg_rating: true, review_count: true,
        featured: true, best_seller: true, new_arrival: true, eco_friendly: true,
        material: true, color: true, capacity: true, dimensions: true, customization_options: true, group_name: true, price_range: true,
        category: { select: { name: true, slug: true } },
        brand: { select: { name: true } },
        images: { where: { is_primary: true }, take: 1, select: { url: true } },
      },
    });
    res.set("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
    res.json({
      data: rows.map(({ images, brand, price_min, price_max, customization_options, ...p }) => ({
        ...p,
        brand: brand?.name ?? null,
        image_url: images[0]?.url ?? null,
        price_min: price_min === null ? null : Number(price_min),
        price_max: price_max === null ? null : Number(price_max),
        customization_options: Array.isArray(customization_options) ? customization_options : [],
      })),
    });
  } catch (e) {
    console.error("catalog error:", e);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
