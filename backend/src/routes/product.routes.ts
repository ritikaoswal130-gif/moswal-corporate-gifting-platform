import { Router } from 'express';
import { getProducts, getProductBySlug, createProduct, deleteProduct } from '../controllers/product.controller.js';
import { requireAuth, requireRoles } from '../middlewares/auth.middleware.js';

const router = Router();

// Public Routes (Quote Cart Compatible)
router.get('/', getProducts);
router.get('/:slug', getProductBySlug);

// Admin Routes
router.post('/', requireAuth, requireRoles(['ADMIN']), createProduct);
router.delete('/:id', requireAuth, requireRoles(['ADMIN']), deleteProduct);

// Note: Future routes for import architecture (Excel/CSV and Cloudinary manual upload)
// router.post('/import', requireAuth, requireRoles(['ADMIN']), uploadMiddleware, importProducts);

export default router;
