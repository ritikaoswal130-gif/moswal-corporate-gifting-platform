import prisma from "../config/prisma.js";

const productCard = {
  id: true, name: true, slug: true, short_description: true,
  price_min: true, price_max: true, avg_rating: true, review_count: true,
  category: { select: { name: true, slug: true } },
  images: { where: { is_primary: true }, take: 1, select: { url: true, alt_text: true } },
} as const;

const MAX_VIEWS = 30;

/** Record that a user looked at a product (upsert refreshes the timestamp). */
export async function recordView(userId: string, productId: string) {
  const product = await prisma.product.findFirst({ where: { id: productId, active: true }, select: { id: true } });
  if (!product) return false;

  await prisma.productView.upsert({
    where: { user_id_product_id: { user_id: userId, product_id: productId } },
    create: { user_id: userId, product_id: productId },
    update: { viewed_at: new Date() },
  });

  // keep only the most recent MAX_VIEWS per user
  const stale = await prisma.productView.findMany({
    where: { user_id: userId },
    orderBy: { viewed_at: "desc" },
    skip: MAX_VIEWS,
    select: { product_id: true },
  });
  if (stale.length) {
    await prisma.productView.deleteMany({
      where: { user_id: userId, product_id: { in: stale.map((s) => s.product_id) } },
    });
  }
  return true;
}

export function listViews(userId: string, limit = 20) {
  return prisma.productView.findMany({
    where: { user_id: userId, product: { active: true } },
    orderBy: { viewed_at: "desc" },
    take: limit,
    select: { viewed_at: true, product: { select: productCard } },
  });
}

export function clearViews(userId: string) {
  return prisma.productView.deleteMany({ where: { user_id: userId } });
}

export function listFavorites(userId: string) {
  return prisma.favorite.findMany({
    where: { user_id: userId, product: { active: true } },
    orderBy: { created_at: "desc" },
    select: { created_at: true, product: { select: productCard } },
  });
}

export async function addFavorite(userId: string, productId: string) {
  const product = await prisma.product.findFirst({ where: { id: productId, active: true }, select: { id: true } });
  if (!product) return false;
  await prisma.favorite.upsert({
    where: { user_id_product_id: { user_id: userId, product_id: productId } },
    create: { user_id: userId, product_id: productId },
    update: {},
  });
  return true;
}

export async function removeFavorite(userId: string, productId: string) {
  await prisma.favorite.deleteMany({ where: { user_id: userId, product_id: productId } });
}
