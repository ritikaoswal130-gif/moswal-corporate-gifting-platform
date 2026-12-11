export interface CatalogProduct {
  id?: string;
  name: string;
  slug: string;
  category: string;
  brand: string;
  short_description: string;
  description: string;
  image_path: string;
  moq: number;
  material: string;
  color: string;
  capacity: string;
  dimensions: string;
  featured: boolean;
  best_seller: boolean;
  new_arrival: boolean;
  eco_friendly: boolean;
  customization_options: string;
  source_folder: string;
  source_file: string;
  review_status: string;
  /** indicative "from" price in INR per unit; null = price on request */
  price_min?: number | null;
  price_max?: number | null;
  price_unit?: string;
  avg_rating?: number;
  review_count?: number;
  group_name?: string | null;
  /** "Shop by price" tag slug, e.g. "201-500" (set in /admin; no actual price is stored) */
  price_range?: string | null;
}

export interface ProductDetail extends CatalogProduct {
  images: { id: string; url: string; alt_text: string | null; is_primary: boolean }[];
  specifications: { key: string; value: string }[];
  tags: string[];
}
