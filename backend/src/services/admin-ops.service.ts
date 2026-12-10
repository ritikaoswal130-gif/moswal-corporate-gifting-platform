import { Prisma } from "@prisma/client";
import prisma from "../config/prisma.js";

export const RFQ_STATUSES = ["SUBMITTED", "UNDER_REVIEW", "CONTACTED", "QUOTATION_SENT", "WON", "LOST"] as const;
export type RFQStatus = (typeof RFQ_STATUSES)[number];

export async function listRFQs(q: { status?: string; q?: string; page: number; limit: number }) {
  const where: Prisma.RFQWhereInput = { status: q.status ? q.status : { not: "DRAFT" } };
  if (q.q) {
    where.OR = [
      { rfq_number: { contains: q.q, mode: "insensitive" } },
      { guest_company: { contains: q.q, mode: "insensitive" } },
      { guest_email: { contains: q.q, mode: "insensitive" } },
      { user: { name: { contains: q.q, mode: "insensitive" } } },
    ];
  }
  const [items, total, grouped] = await Promise.all([
    prisma.rFQ.findMany({
      where, orderBy: { created_at: "desc" }, skip: (q.page - 1) * q.limit, take: q.limit,
      include: { items: true, user: { select: { id: true, name: true, email: true, phone: true } } },
    }),
    prisma.rFQ.count({ where }),
    prisma.rFQ.groupBy({ by: ["status"], _count: { _all: true }, where: { status: { not: "DRAFT" } } }),
  ]);
  return { items, total, page: q.page, limit: q.limit, counts: Object.fromEntries(grouped.map((g) => [g.status, g._count._all])) };
}

export const getRFQ = (id: string) =>
  prisma.rFQ.findUnique({
    where: { id },
    include: {
      items: true,
      user: { select: { id: true, name: true, email: true, phone: true, company_name: true } },
      history: { orderBy: { created_at: "desc" } },
    },
  });

export async function setRFQStatus(id: string, status: RFQStatus, notes: string | undefined, adminId: string) {
  const rfq = await prisma.rFQ.findUnique({ where: { id }, select: { id: true } });
  if (!rfq) return null;
  return prisma.$transaction(async (tx) => {
    await tx.rFQStatusHistory.create({ data: { rfq_id: id, status, notes: notes || null, changed_by: adminId } });
    await tx.auditLog.create({ data: { user_id: adminId, action: "UPDATE_RFQ_STATUS", entity: "RFQ", entity_id: id, details: { status } } });
    return tx.rFQ.update({ where: { id }, data: { status }, include: { items: true, history: { orderBy: { created_at: "desc" } } } });
  });
}

export async function listEnquiries(page: number, limit: number) {
  const [items, total] = await Promise.all([
    prisma.contactSubmission.findMany({ orderBy: { created_at: "desc" }, skip: (page - 1) * limit, take: limit }),
    prisma.contactSubmission.count(),
  ]);
  return { items, total, page, limit };
}

export async function stats() {
  const [active, inactive, noPrice, noImage, categories, pendingReviews, newQuotes, openQuotes, enquiries, customers] = await Promise.all([
    prisma.product.count({ where: { active: true } }),
    prisma.product.count({ where: { active: false } }),
    prisma.product.count({ where: { active: true, price_min: null } }),
    prisma.product.count({ where: { active: true, images: { none: {} } } }),
    prisma.category.count(),
    prisma.review.count({ where: { status: "PENDING" } }),
    prisma.rFQ.count({ where: { status: "SUBMITTED" } }),
    prisma.rFQ.count({ where: { status: { in: ["SUBMITTED", "UNDER_REVIEW", "CONTACTED", "QUOTATION_SENT"] } } }),
    prisma.contactSubmission.count(),
    prisma.user.count({ where: { role: { name: "CUSTOMER" } } }),
  ]);
  return { products: { active, inactive, no_price: noPrice, no_image: noImage }, categories, pending_reviews: pendingReviews, new_quotes: newQuotes, open_quotes: openQuotes, enquiries, customers };
}
