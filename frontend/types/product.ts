export interface CatalogProduct {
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
}