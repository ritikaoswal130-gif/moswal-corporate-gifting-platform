import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(3),
  slug: z.string().min(3),
  description: z.string().optional(),
  short_description: z.string().optional(),
  category_id: z.string().uuid(),
  moq: z.number().int().min(1).default(50),
  featured: z.boolean().default(false),
  active: z.boolean().default(true),
  customization_options: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(), // Tag names
  occasions: z.array(z.string()).optional(), // Occasion names
  images: z.array(z.object({
    url: z.string().url(),
    alt_text: z.string().optional(),
    is_primary: z.boolean().default(false)
  })).optional(),
});

export const updateProductSchema = createProductSchema.partial();

export const productQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  search: z.string().optional(),
  category: z.string().optional(), // slug
  tags: z.string().optional(), // comma separated
  occasions: z.string().optional(), // comma separated
  featured: z.string().optional(), // 'true' or 'false'
  minMoq: z.string().optional(),
  minPrice: z.string().optional(), // INR, filters on the product's starting price
  maxPrice: z.string().optional(),
  minRating: z.string().optional(),
  sort: z.enum(['newest', 'popular', 'alphabetical', 'featured', 'price_asc', 'price_desc', 'rating']).optional(),
});
