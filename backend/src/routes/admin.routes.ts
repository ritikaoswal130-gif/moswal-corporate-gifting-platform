import { Router } from "express";
import * as c from "../controllers/admin.controller.js";
import { requireAuth, requireRoles } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

// Everything under /api/v1/admin is ADMIN only
router.use(requireAuth, requireRoles(["ADMIN"]));

// Dashboard, quotes and enquiries
router.get("/stats", c.getStats);
router.get("/rfqs", c.listRFQs);
router.get("/rfqs/:id", c.getRFQ);
router.patch("/rfqs/:id/status", c.setRFQStatus);
router.get("/enquiries", c.listEnquiries);

// Products
router.get("/products", c.listProducts);
router.post("/products", c.createProduct);
router.patch("/products/bulk", c.bulkProducts); // before :id
router.get("/products/:id", c.getProduct);
router.patch("/products/:id", c.updateProduct);
router.post("/products/:id/archive", c.archiveProduct);
router.post("/products/:id/restore", c.restoreProduct);
router.delete("/products/:id", c.deleteProductPermanently); // only archived products

// Product images
router.post("/products/:id/images", upload.array("images", 10), c.uploadImages);
router.patch("/products/:id/images/reorder", c.reorderImages); // before :imageId
router.patch("/products/:id/images/:imageId", c.updateImage);
router.delete("/products/:id/images/:imageId", c.deleteImage);

// Categories
router.get("/categories", c.listCategories);
router.post("/categories", c.createCategory);
router.patch("/categories/:id", c.updateCategory);
router.delete("/categories/:id", c.deleteCategory);

export default router;
