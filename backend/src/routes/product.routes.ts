import { Router } from 'express';
import { getProducts, getProductBySlug } from '../controllers/product.controller.js';

const router = Router();

// Public Routes (Quote Cart Compatible)
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);

// Product management lives in /api/v1/admin/products (admin.routes.ts)

// Note: Future routes for import architecture (Excel/CSV and Cloudinary manual upload)
// router.post('/import', requireAuth, requireRoles(['ADMIN']), uploadMiddleware, importProducts);

export default router;
