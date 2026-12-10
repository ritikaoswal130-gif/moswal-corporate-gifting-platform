import { Router } from "express";
import prisma from "../config/prisma.js";

const router = Router();

// Public: active categories that have at least one active product
router.get("/", async (_req, res) => {
  try {
    const cats = await prisma.category.findMany({
      where: { active: true, products: { some: { active: true } } },
      orderBy: [{ sort_order: "asc" }, { name: "asc" }],
      select: {
        id: true, name: true, slug: true, description: true, image_url: true,
        _count: { select: { products: { where: { active: true } } } },
      },
    });
    res.json({ data: cats.map(({ _count, ...c }) => ({ ...c, product_count: _count.products })) });
  } catch (e) {
    console.error("categories error:", e);
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
