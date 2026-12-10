import { Router } from "express";
import {
  getProductReviews, postReview, getMyReviews, removeMyReview,
  adminListReviews, adminModerateReview,
} from "../controllers/review.controller.js";
import { requireAuth, requireRoles } from "../middlewares/auth.middleware.js";

const router = Router();

// Public: approved reviews for a product
router.get("/product/:productId", getProductReviews);

// Logged-in customers
router.post("/product/:productId", requireAuth, postReview);
router.get("/mine", requireAuth, getMyReviews);
router.delete("/mine/:id", requireAuth, removeMyReview);

// Admin / staff moderation
router.get("/admin", requireAuth, requireRoles(["ADMIN", "STAFF"]), adminListReviews);
router.patch("/admin/:id", requireAuth, requireRoles(["ADMIN", "STAFF"]), adminModerateReview);

export default router;
