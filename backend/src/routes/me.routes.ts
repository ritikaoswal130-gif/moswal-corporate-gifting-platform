import { Router } from "express";
import {
  postView, getViews, deleteViews, getFavorites, putFavorite, deleteFavorite,
} from "../controllers/customer.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();
router.use(requireAuth);

// Recently viewed
router.get("/views", getViews);
router.post("/views/:productId", postView);
router.delete("/views", deleteViews);

// Saved products
router.get("/favorites", getFavorites);
router.put("/favorites/:productId", putFavorite);
router.delete("/favorites/:productId", deleteFavorite);

export default router;
