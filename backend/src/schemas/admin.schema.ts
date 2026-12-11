import { z } from "zod";
import { PRICE_RANGE_SLUGS } from "../utils/price-ranges.js";

const money = z.number().min(0).max(10_000_000);
const optText = (max: number) => z.string().trim().max(max).nullish().transform((v) => (v ? v : null));
const strList = z.array(z.string().trim().min(1).max(60)).max(30);

const productFields = {
  name: z.string().trim().min(2).max(200),
  slug: z.string().trim().min(2).max(220).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase letters, numbers and dashes only").optional(),
  description: optText(10000),
  short_description: optText(500),
  category_id: z.string().uuid(),
  moq: z.number().int().min(1).max(1_000_000).default(50),
  price_min: money.nullish(),
  price_max: money.nullish(),
  price_unit: z.string().trim().min(1).max(30).default("Piece"),
  specifications: z
    .array(z.object({ key: z.string().trim().min(1).max(60), value: z.string().trim().min(1).max(200) }))
    .max(50)
    .optional(),
  group_name: optText(80),
  price_range: z.enum(PRICE_RANGE_SLUGS).nullish(),
  material: optText(100),
  color: optText(100),
  capacity: optText(100),
  dimensions: optText(100),
  featured: z.boolean().default(false),
  best_seller: z.boolean().default(false),
  new_arrival: z.boolean().default(false),
  eco_friendly: z.boolean().default(false),
  active: z.boolean().default(true),
  customization_options: strList.optional(),
  tags: strList.optional(),
  occasions: strList.optional(),
};

const priceOrder = (d: { price_min?: number | null; price_max?: number | null }) =>
  d.price_min == null || d.price_max == null || d.price_max >= d.price_min;
const priceMsg = { message: "price_max must be greater than or equal to price_min", path: ["price_max"] };

export const adminCreateProductSchema = z.object(productFields).refine(priceOrder, priceMsg);
export const adminUpdateProductSchema = z
  .object(productFields)
  .partial()
  .refine((d) => Object.keys(d).length > 0, { message: "No fields to update" })
  .refine(priceOrder, priceMsg);

export const adminProductListSchema = z.object({
  status: z.enum(["active", "inactive", "all"]).default("active"),
  q: z.string().trim().max(100).optional(),
  category_id: z.string().uuid().optional(),
  missing: z.enum(["price", "image", "description"]).optional(),
  price_range: z.union([z.enum(PRICE_RANGE_SLUGS), z.literal("none")]).optional(),
  sort: z.enum(["modified", "created", "name", "price_asc", "price_desc"]).default("modified"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const bulkProductSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("activate"), ids: z.array(z.string().uuid()).min(1).max(200) }),
  z.object({ action: z.literal("deactivate"), ids: z.array(z.string().uuid()).min(1).max(200) }),
  z.object({ action: z.literal("set_price_range"), ids: z.array(z.string().uuid()).min(1).max(200), price_range: z.enum(PRICE_RANGE_SLUGS).nullable() }),
  z.object({ action: z.literal("set_category"), ids: z.array(z.string().uuid()).min(1).max(200), category_id: z.string().uuid() }),
]);

export const reorderImagesSchema = z.object({ order: z.array(z.string().uuid()).min(1).max(50) });
export const updateImageSchema = z.object({
  alt_text: z.string().trim().max(200).nullish(),
  is_primary: z.literal(true).optional(),
});

export const categorySchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.string().trim().min(2).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  description: optText(500),
  sort_order: z.number().int().min(0).max(10000).default(0),
  active: z.boolean().default(true),
});
export const categoryUpdateSchema = categorySchema.partial().refine((d) => Object.keys(d).length > 0, { message: "No fields to update" });
