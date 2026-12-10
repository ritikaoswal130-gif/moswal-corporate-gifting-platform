import { z } from "zod";

export const submitReviewSchema = z.object({
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().max(100).optional(),
  comment: z.string().trim().max(2000).optional(),
});

export const moderateReviewSchema = z.object({
  status: z.enum(["APPROVED", "REJECTED", "PENDING"]),
});

export const pageSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const adminReviewQuerySchema = pageSchema.extend({
  status: z.enum(["PENDING", "APPROVED", "REJECTED"]).default("PENDING"),
});
