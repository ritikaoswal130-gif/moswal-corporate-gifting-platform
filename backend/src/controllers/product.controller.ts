import { Request, Response } from 'express';
import { ProductService } from '../services/product.service.js';
import { productQuerySchema } from '../schemas/product.schema.js';

export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const filters = productQuerySchema.parse(req.query);
    const result = await ProductService.getProducts(filters);
    
    // Prices are indicative "starting from" figures (price_min/price_max/price_unit); final pricing is by quotation.
    res.status(200).json({ message: 'Products retrieved', data: result });
  } catch (error: any) {
    if (error.name === 'ZodError') {
      res.status(400).json({ error: 'Invalid query parameters', details: error.issues });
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
