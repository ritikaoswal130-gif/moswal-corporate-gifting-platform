import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes.js";
import rfqRoutes from "./routes/rfq.routes.js";
import productRoutes from "./routes/product.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import meRoutes from "./routes/me.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import catalogRoutes from "./routes/catalog.routes.js";
import { hidePrices } from "./middlewares/hide-prices.middleware.js";

import { env } from "./config/env.js";

const app = express();

// Behind Render/Railway proxies: use the real client IP for rate limiting
app.set("trust proxy", 1);
app.use(helmet());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many attempts. Please try again later." },
});

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 120,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json({ limit: "100kb" }));
app.use("/api", apiLimiter);

app.use("/api/v1/auth/login", authLimiter);
app.use("/api/v1/auth/register", authLimiter);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/rfq", rfqRoutes);
app.use("/api/v1/products", hidePrices, productRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/me", hidePrices, meRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/catalog", hidePrices, catalogRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use("/api/v1/contact", authLimiter, contactRoutes);

app.get("/health", (_req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// Global error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  // upload problems (file too big, wrong type, too many files) are the client's fault
  if (err?.name === "MulterError" || /^Only JPEG/.test(err?.message ?? "")) {
    res.status(400).json({ error: err.message });
    return;
  }
  console.error(err);
  res.status(err.status || 500).json({ error: "Internal server error" });
});

export default app;