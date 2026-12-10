import type { Request, Response } from "express";
import {
  submitReviewSchema, moderateReviewSchema, pageSchema, adminReviewQuerySchema,
} from "../schemas/review.schema.js";
import * as reviews from "../services/review.service.js";

function fail(res: Response, error: unknown, label: string): void {
  if (error && typeof error === "object" && (error as { name?: string }).name === "ZodError") {
    res.status(400).json({ error: "Validation failed", details: (error as { issues: unknown }).issues });
    return;
  }
  console.error(`${label}:`, error);
  res.status(500).json({ error: "Internal server error" });
}

export const getProductReviews = async (req: Request, res: Response) => {
  try {
    const { page, limit } = pageSchema.parse(req.query);
    res.json({ data: await reviews.listApprovedReviews(String(req.params.productId), page, limit) });
  } catch (e) { fail(res, e, "getProductReviews"); }
};

export const postReview = async (req: Request, res: Response) => {
  try {
    const data = submitReviewSchema.parse(req.body);
    const review = await reviews.submitReview(req.user!.id, String(req.params.productId), data);
    if (!review) { res.status(404).json({ error: "Product not found" }); return; }
    res.status(201).json({
      message: "Thanks! Your review will appear once approved.",
      data: { id: review.id, status: review.status },
    });
  } catch (e) { fail(res, e, "postReview"); }
};

export const getMyReviews = async (req: Request, res: Response) => {
  try { res.json({ data: await reviews.listMyReviews(req.user!.id) }); }
  catch (e) { fail(res, e, "getMyReviews"); }
};

export const removeMyReview = async (req: Request, res: Response) => {
  try {
    const ok = await reviews.deleteOwnReview(req.user!.id, String(req.params.id));
    if (!ok) { res.status(404).json({ error: "Review not found" }); return; }
    res.status(204).end();
  } catch (e) { fail(res, e, "removeMyReview"); }
};

export const adminListReviews = async (req: Request, res: Response) => {
  try {
    const { status, page, limit } = adminReviewQuerySchema.parse(req.query);
    res.json({ data: await reviews.listReviewsForAdmin(status, page, limit) });
  } catch (e) { fail(res, e, "adminListReviews"); }
};

export const adminModerateReview = async (req: Request, res: Response) => {
  try {
    const { status } = moderateReviewSchema.parse(req.body);
    const review = await reviews.moderateReview(String(req.params.id), status, req.user!.id);
    if (!review) { res.status(404).json({ error: "Review not found" }); return; }
    res.json({ data: { id: review.id, status: review.status } });
  } catch (e) { fail(res, e, "adminModerateReview"); }
};
