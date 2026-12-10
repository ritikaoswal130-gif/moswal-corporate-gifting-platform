import prisma from "../config/prisma.js";

export type ReviewStatus = "PENDING" | "APPROVED" | "REJECTED";

/** Recalculate the cached rating on a product from its APPROVED reviews. */
async function refreshProductRating(productId: string, tx = prisma) {
  const agg = await tx.review.aggregate({
    where: { product_id: productId, status: "APPROVED" },
    _avg: { rating: true },
    _count: { _all: true },
  });
  await tx.product.update({
    where: { id: productId },
    data: {
      avg_rating: agg._avg.rating ? Math.round(agg._avg.rating * 10) / 10 : 0,
      review_count: agg._count._all,
    },
  });
}

/** Create or update the user's review. Any edit goes back to PENDING for approval. */
export async function submitReview(
  userId: string,
  productId: string,
  data: { rating: number; title?: string; comment?: string }
) {
  const product = await prisma.product.findFirst({ where: { id: productId, active: true }, select: { id: true } });
  if (!product) return null;

  return prisma.$transaction(async (tx) => {
    const review = await tx.review.upsert({
      where: { product_id_user_id: { product_id: productId, user_id: userId } },
      create: { product_id: productId, user_id: userId, ...data },
      update: { ...data, status: "PENDING", reviewed_by: null, reviewed_at: null },
    });
    // an edited review that was approved no longer counts until re-approved
    await refreshProductRating(productId, tx as typeof prisma);
    return review;
  });
}

export async function listApprovedReviews(productId: string, page: number, limit: number) {
  const where = { product_id: productId, status: "APPROVED" };
  const [items, total] = await Promise.all([
    prisma.review.findMany({
      where,
      orderBy: { created_at: "desc" },
      skip: (page - 1) * limit,
      take: limit,
      select: {
        id: true, rating: true, title: true, comment: true, created_at: true,
        user: { select: { name: true, company_name: true } },
      },
    }),
    prisma.review.count({ where }),
  ]);
  return { items, total, page, limit };
}

export function listMyReviews(userId: string) {
  return prisma.review.findMany({
    where: { user_id: userId },
    orderBy: { created_at: "desc" },
    include: { product: { select: { id: true, name: true, slug: true } } },
  });
}

export async function deleteOwnReview(userId: string, reviewId: string) {
  const review = await prisma.review.findFirst({ where: { id: reviewId, user_id: userId } });
  if (!review) return false;
  await prisma.$transaction(async (tx) => {
    await tx.review.delete({ where: { id: reviewId } });
    await refreshProductRating(review.product_id, tx as typeof prisma);
  });
  return true;
}

// ---- admin ----

export async function listReviewsForAdmin(status: ReviewStatus, page: number, limit: number) {
  const where = { status };
  const [items, total] = await Promise.all([
    prisma.review.findMany({
      where,
      orderBy: { created_at: "asc" },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        product: { select: { id: true, name: true, slug: true } },
        user: { select: { id: true, name: true, email: true, company_name: true } },
      },
    }),
    prisma.review.count({ where }),
  ]);
  return { items, total, page, limit };
}

export async function moderateReview(reviewId: string, status: ReviewStatus, adminId: string) {
  const existing = await prisma.review.findUnique({ where: { id: reviewId } });
  if (!existing) return null;

  return prisma.$transaction(async (tx) => {
    const review = await tx.review.update({
      where: { id: reviewId },
      data: { status, reviewed_by: adminId, reviewed_at: new Date() },
    });
    await refreshProductRating(review.product_id, tx as typeof prisma);
    await tx.auditLog.create({
      data: {
        user_id: adminId,
        action: `REVIEW_${status}`,
        entity: "REVIEW",
        entity_id: reviewId,
        details: { product_id: review.product_id, previous_status: existing.status },
      },
    });
    return review;
  });
}
