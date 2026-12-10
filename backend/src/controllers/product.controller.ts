import { Request, Response } from 'express';
import { ProductService } from '../services/product.service.js';
import { createProductSchema, productQuerySchema, updateProductSchema } from '../schemas/product.schema.js';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const filters = productQuerySchema.parse(req.query);
    const result = await ProductService.getProducts(filters);
    
    // Explicitly stripping any pricing data (BR-001 enforces no pricing, but our schema doesn't even have it)
    // The Quote Cart uses product.id anyway.
    res.status(200).json({ message: 'Products retrieved', data: result });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: 'Invalid query parameters', details: error.errors });
    } else {
      console.error('getProducts Error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

export const getProductBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const product = await ProductService.getProductBySlug(String(slug));

    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }

    // Related Products requirement
    const relatedProducts = await ProductService.getRelatedProducts(product.category_id, product.id);

    res.status(200).json({ 
      message: 'Product retrieved', 
      data: { product, relatedProducts } 
    });
  } catch (error) {
    console.error('getProductBySlug Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const data = createProductSchema.parse(req.body);
    const adminId = req.user!.id; // Guaranteed by requireAuth middleware
    
    const product = await ProductService.createProduct(data, adminId);
    
    res.status(201).json({ message: 'Product created', data: product });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: 'Validation failed', details: error.errors });
    } else {
      console.error('createProduct Error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const adminId = req.user!.id;

    await ProductService.softDeleteProduct(String(id), adminId);
    
    res.status(200).json({ message: 'Product successfully archived' });
  } catch (error) {
    console.error('deleteProduct Error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
