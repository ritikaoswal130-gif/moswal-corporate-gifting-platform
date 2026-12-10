import { Router } from "express";

import {
  submitRFQ,
  fetchRFQs,
  fetchRFQ,
} from "../controllers/rfq.controller.js";

import { requireAuth } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/", requireAuth, submitRFQ);

router.get("/", requireAuth, fetchRFQs);

router.get("/:id", requireAuth, fetchRFQ);

export default router;