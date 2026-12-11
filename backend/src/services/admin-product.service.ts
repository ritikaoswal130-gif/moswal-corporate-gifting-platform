import { Prisma } from "@prisma/client";
import prisma from "../config/prisma.js";
import { slugify } from "../utils/slug.js";
import { deleteImage, uploadImage } from "./cloudinary.service.js";

type Json = Prisma.InputJsonValue;

const listSelect = {
  id: true, name: true, slug: true, short_description: true, active: true, featured: true,
  moq: true, price_min: true, price_max: true, price_unit: true, avg_rating: true, review_count: true,
  group_name: true, price_range: true, created_at: true, updated_at: true,
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: [{ is_primary: "desc" }, { display_order: "asc" }], take: 4, select: { id: true, url: true, is_primary: true } },
  _count: { select: { images: true } },
} satisfies Prisma.ProductSelect;

const fullInclude = {
  category: { select: { id: true, name: true, slug: true } },
  images: { orderBy: [{ display_order: "asc" }] },
  tags: { include: { tag: true } },
  occasions: { include: { occasion: true } },
} satisfies Prisma.ProductInclude;

async function uniqueSlug(base: string, ignoreId?: string): Promise<string> {
  const root = slugify(base) || "product";
  for (let i = 0; i < 100; i++) {
    const candidate = i === 0 ? root : `${root}-${i + 1}`;
    const hit = await prisma.product.findUnique({ where: { slug: candidate }, select: { id: true } });
    if (!hit || hit.id === ignoreId) return candidate;
  }
  return `${root}-${Date.now()}`;
}

const audit = (adminId: string, action: string, entity: string, entityId: string, details?: Json) =>
  prisma.auditLog.create({ data: { user_id: adminId, action, entity, entity_id: entityId, details } });

// ---------- products ----------

export async function listProducts(q: {
  status: "active" | "inactive" | "all"; q?: string; category_id?: string;
  missing?: "price" | "image" | "description"; price_range?: string; sort: string; page: number; limit: number;
}) {
  const where: Prisma.ProductWhereInput = {};
  if (q.status !== "all") where.active = q.status === "active";
  if (q.category_id) where.category_id = q.category_id;
  if (q.q) {
    where.OR = [
      { name: { contains: q.q, mode: "insensitive" } },
      { slug: { contains: q.q, mode: "insensitive" } },
      { group_name: { contains: q.q, mode: "insensitive" } },
    ];
  }
  if (q.price_range) where.price_range = q.price_range === "none" ? null : q.price_range;
  if (q.missing === "price") where.price_min = null;
  if (q.missing === "image") where.images = { none: {} };
  if (q.missing === "description") where.OR = [...(where.OR ?? []), { description: null }];

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    q.sort === "name" ? { name: "asc" }
    : q.sort === "created" ? { created_at: "desc" }
    : q.sort === "price_asc" ? { price_min: { sort: "asc", nulls: "last" } }
    : q.sort === "price_desc" ? { price_min: { sort: "desc", nulls: "last" } }
    : { updated_at: "desc" };

  const [items, total, active, inactive, noPrice, noImage] = await Promise.all([
    prisma.product.findMany({ where, orderBy, skip: (q.page - 1) * q.limit, take: q.limit, select: listSelect }),
    prisma.product.count({ where }),
    prisma.product.count({ where: { active: true } }),
    prisma.product.count({ where: { active: false } }),
    prisma.product.count({ where: { active: true, price_min: null } }),
    prisma.product.count({ where: { active: true, images: { none: {} } } }),
  ]);
  return { items, total, page: q.page, limit: q.limit, counts: { active, inactive, no_price: noPrice, no_image: noImage } };
}

export const getProduct = (id: string) => prisma.product.findUnique({ where: { id }, include: fullInclude });

function tagWrites(names?: string[]) {
  return names?.map((name) => ({ tag: { connectOrCreate: { where: { name }, create: { name } } } }));
}
function occasionWrites(names?: string[]) {
  return names?.map((name) => ({ occasion: { connectOrCreate: { where: { name }, create: { name } } } }));
}

export async function createProduct(data: any, adminId: string) {
  const { tags, occasions, specifications, customization_options, slug, ...rest } = data;
  const product = await prisma.product.create({
    data: {
      ...rest,
      slug: slug ? await uniqueSlug(slug) : await uniqueSlug(rest.name),
      specifications: specifications as Json | undefined,
      customization_options: customization_options as Json | undefined,
      tags: tags ? { create: tagWrites(tags) } : undefined,
      occasions: occasions ? { create: occasionWrites(occasions) } : undefined,
    },
    include: fullInclude,
  });
  await audit(adminId, "CREATE_PRODUCT", "PRODUCT", product.id);
  return product;
}

export async function updateProduct(id: string, data: any, adminId: string) {
  const existing = await prisma.product.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return null;
  const { tags, occasions, specifications, customization_options, slug, ...rest } = data;

  const product = await prisma.$transaction(async (tx) => {
    if (tags) await tx.productTag.deleteMany({ where: { product_id: id } });
    if (occasions) await tx.productOccasion.deleteMany({ where: { product_id: id } });
    return tx.product.update({
      where: { id },
      data: {
        ...rest,
        ...(slug ? { slug: await uniqueSlug(slug, id) } : {}),
        ...(specifications !== undefined ? { specifications: specifications as Json } : {}),
        ...(customization_options !== undefined ? { customization_options: customization_options as Json } : {}),
        ...(tags ? { tags: { create: tagWrites(tags) } } : {}),
        ...(occasions ? { occasions: { create: occasionWrites(occasions) } } : {}),
      },
      include: fullInclude,
    });
  });
  await audit(adminId, "UPDATE_PRODUCT", "PRODUCT", id, { fields: Object.keys(data) });
  return product;
}

export async function setProductActive(id: string, active: boolean, adminId: string) {
  const existing = await prisma.product.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return null;
  const p = await prisma.product.update({ where: { id }, data: { active }, select: { id: true, active: true } });
  await audit(adminId, active ? "RESTORE_PRODUCT" : "ARCHIVE_PRODUCT", "PRODUCT", id);
  return p;
}

/** Permanently removes an ARCHIVED product and its Cloudinary images. */
export async function deleteProductPermanently(id: string, adminId: string): Promise<"ok" | "not_found" | "not_archived"> {
  const p = await prisma.product.findUnique({ where: { id }, include: { images: true } });
  if (!p) return "not_found";
  if (p.active) return "not_archived";
  for (const img of p.images) {
    if (img.public_id) await deleteImage(img.public_id).catch((e) => console.error("cloudinary delete failed:", e));
  }
  await prisma.product.delete({ where: { id } });
  await audit(adminId, "DELETE_PRODUCT", "PRODUCT", id, { name: p.name });
  return "ok";
}

export async function bulkUpdate(
  input: { action: "activate" | "deactivate" | "set_category" | "set_price_range"; ids: string[]; category_id?: string; price_range?: string | null },
  adminId: string
) {
  let data: Prisma.ProductUpdateManyMutationInput & { category_id?: string };
  if (input.action === "set_category") {
    const cat = await prisma.category.findUnique({ where: { id: input.category_id! }, select: { id: true } });
    if (!cat) return null;
    data = { category_id: input.category_id };
  } else if (input.action === "set_price_range") {
    data = { price_range: input.price_range ?? null };
  } else {
    data = { active: input.action === "activate" };
  }
  const r = await prisma.product.updateMany({ where: { id: { in: input.ids } }, data });
  await audit(adminId, `BULK_${input.action.toUpperCase()}`, "PRODUCT", input.ids[0], { ids: input.ids, category_id: input.category_id });
  return { updated: r.count };
}

// ---------- images ----------

export async function addImages(productId: string, files: Express.Multer.File[], adminId: string) {
  const product = await prisma.product.findUnique({ where: { id: productId }, select: { id: true, name: true } });
  if (!product) return null;
  const agg = await prisma.productImage.aggregate({ where: { product_id: productId }, _max: { display_order: true }, _count: { _all: true } });
  let order = (agg._max.display_order ?? -1) + 1;
  let hasPrimary = (await prisma.productImage.count({ where: { product_id: productId, is_primary: true } })) > 0;

  const created = [];
  for (const f of files) {
    const up = await uploadImage(f.buffer, "products");
    const img = await prisma.productImage.create({
      data: { product_id: productId, url: up.url, public_id: up.public_id, alt_text: product.name, display_order: order++, is_primary: !hasPrimary },
    });
    hasPrimary = true;
    created.push(img);
  }
  await audit(adminId, "ADD_PRODUCT_IMAGES", "PRODUCT", productId, { count: created.length });
  return created;
}

export async function reorderImages(productId: string, order: string[]) {
  const imgs = await prisma.productImage.findMany({ where: { product_id: productId }, select: { id: true } });
  const ids = new Set(imgs.map((i) => i.id));
  if (order.length !== ids.size || !order.every((id) => ids.has(id))) return null;
  await prisma.$transaction(order.map((id, i) => prisma.productImage.update({ where: { id }, data: { display_order: i } })));
  return prisma.productImage.findMany({ where: { product_id: productId }, orderBy: { display_order: "asc" } });
}

export async function updateImage(productId: string, imageId: string, d: { alt_text?: string | null; is_primary?: true }) {
  const img = await prisma.productImage.findFirst({ where: { id: imageId, product_id: productId } });
  if (!img) return null;
  return prisma.$transaction(async (tx) => {
    if (d.is_primary) await tx.productImage.updateMany({ where: { product_id: productId }, data: { is_primary: false } });
    return tx.productImage.update({
      where: { id: imageId },
      data: { ...(d.alt_text !== undefined ? { alt_text: d.alt_text } : {}), ...(d.is_primary ? { is_primary: true } : {}) },
    });
  });
}

export async function removeImage(productId: string, imageId: string, adminId: string) {
  const img = await prisma.productImage.findFirst({ where: { id: imageId, product_id: productId } });
  if (!img) return false;
  if (img.public_id) await deleteImage(img.public_id).catch((e) => console.error("cloudinary delete failed:", e));
  await prisma.productImage.delete({ where: { id: imageId } });
  if (img.is_primary) {
    const next = await prisma.productImage.findFirst({ where: { product_id: productId }, orderBy: { display_order: "asc" } });
    if (next) await prisma.productImage.update({ where: { id: next.id }, data: { is_primary: true } });
  }
  await audit(adminId, "DELETE_PRODUCT_IMAGE", "PRODUCT", productId, { image_id: imageId });
  return true;
}

// ---------- categories ----------

export const listCategories = () =>
  prisma.category.findMany({ orderBy: [{ sort_order: "asc" }, { name: "asc" }], include: { _count: { select: { products: true } } } });

export async function createCategory(d: any, adminId: string) {
  const slug = d.slug || slugify(d.name);
  const c = await prisma.category.create({ data: { ...d, slug } });
  await audit(adminId, "CREATE_CATEGORY", "CATEGORY", c.id);
  return c;
}

export async function updateCategory(id: string, d: any, adminId: string) {
  const ex = await prisma.category.findUnique({ where: { id }, select: { id: true } });
  if (!ex) return null;
  const c = await prisma.category.update({ where: { id }, data: d });
  await audit(adminId, "UPDATE_CATEGORY", "CATEGORY", id, { fields: Object.keys(d) });
  return c;
}

export async function deleteCategory(id: string, adminId: string): Promise<"ok" | "not_found" | "has_products"> {
  const c = await prisma.category.findUnique({ where: { id }, include: { _count: { select: { products: true } } } });
  if (!c) return "not_found";
  if (c._count.products > 0) return "has_products";
  await prisma.category.delete({ where: { id } });
  await audit(adminId, "DELETE_CATEGORY", "CATEGORY", id, { name: c.name });
  return "ok";
}
