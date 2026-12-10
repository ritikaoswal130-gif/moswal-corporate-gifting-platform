import type { Request, Response } from "express";
import * as s from "../schemas/admin.schema.js";
import * as svc from "../services/admin-product.service.js";
import { isCloudinaryConfigured } from "../services/cloudinary.service.js";

type H = (req: Request, res: Response) => Promise<void>;

/** Wraps a handler: validation -> 400, unique clash -> 409, bad reference -> 400, else 500. */
const wrap =
  (label: string, fn: H) =>
  async (req: Request, res: Response) => {
    try {
      await fn(req, res);
    } catch (e: any) {
      if (e?.name === "ZodError") {
        res.status(400).json({ error: "Validation failed", details: e.issues });
      } else if (e?.code === "P2002") {
        res.status(409).json({ error: "A record with this name or slug already exists", fields: e.meta?.target });
      } else if (e?.code === "P2003") {
        res.status(400).json({ error: "Referenced record does not exist" });
      } else {
        console.error(`${label}:`, e);
        res.status(500).json({ error: "Internal server error" });
      }
    }
  };

const id = (req: Request, name = "id") => String(req.params[name]);
const notFound = (res: Response, what = "Product") => void res.status(404).json({ error: `${what} not found` });

// ---- products ----
export const listProducts = wrap("listProducts", async (req, res) => {
  res.json({ data: await svc.listProducts(s.adminProductListSchema.parse(req.query)) });
});
export const getProduct = wrap("getProduct", async (req, res) => {
  const p = await svc.getProduct(id(req));
  p ? res.json({ data: p }) : notFound(res);
});
export const createProduct = wrap("createProduct", async (req, res) => {
  const p = await svc.createProduct(s.adminCreateProductSchema.parse(req.body), req.user!.id);
  res.status(201).json({ data: p });
});
export const updateProduct = wrap("updateProduct", async (req, res) => {
  const p = await svc.updateProduct(id(req), s.adminUpdateProductSchema.parse(req.body), req.user!.id);
  p ? res.json({ data: p }) : notFound(res);
});
export const archiveProduct = wrap("archiveProduct", async (req, res) => {
  const p = await svc.setProductActive(id(req), false, req.user!.id);
  p ? res.json({ data: p }) : notFound(res);
});
export const restoreProduct = wrap("restoreProduct", async (req, res) => {
  const p = await svc.setProductActive(id(req), true, req.user!.id);
  p ? res.json({ data: p }) : notFound(res);
});
export const deleteProductPermanently = wrap("deleteProductPermanently", async (req, res) => {
  const r = await svc.deleteProductPermanently(id(req), req.user!.id);
  if (r === "not_found") return notFound(res);
  if (r === "not_archived") { res.status(409).json({ error: "Archive the product before deleting it permanently" }); return; }
  res.status(204).end();
});
export const bulkProducts = wrap("bulkProducts", async (req, res) => {
  const r = await svc.bulkUpdate(s.bulkProductSchema.parse(req.body), req.user!.id);
  r ? res.json({ data: r }) : void res.status(400).json({ error: "Category does not exist" });
});

// ---- images ----
export const uploadImages = wrap("uploadImages", async (req, res) => {
  if (!isCloudinaryConfigured) { res.status(503).json({ error: "Image hosting is not configured" }); return; }
  const files = (req.files as Express.Multer.File[] | undefined) ?? [];
  if (!files.length) { res.status(400).json({ error: "No images received (field name: images)" }); return; }
  const created = await svc.addImages(id(req), files, req.user!.id);
  created ? res.status(201).json({ data: created }) : notFound(res);
});
export const reorderImages = wrap("reorderImages", async (req, res) => {
  const { order } = s.reorderImagesSchema.parse(req.body);
  const r = await svc.reorderImages(id(req), order);
  r ? res.json({ data: r }) : void res.status(400).json({ error: "order must list every image of this product exactly once" });
});
export const updateImage = wrap("updateImage", async (req, res) => {
  const r = await svc.updateImage(id(req), id(req, "imageId"), s.updateImageSchema.parse(req.body));
  r ? res.json({ data: r }) : notFound(res, "Image");
});
export const deleteImage = wrap("deleteImage", async (req, res) => {
  (await svc.removeImage(id(req), id(req, "imageId"), req.user!.id)) ? void res.status(204).end() : notFound(res, "Image");
});

// ---- categories ----
export const listCategories = wrap("listCategories", async (_req, res) => {
  res.json({ data: await svc.listCategories() });
});
export const createCategory = wrap("createCategory", async (req, res) => {
  res.status(201).json({ data: await svc.createCategory(s.categorySchema.parse(req.body), req.user!.id) });
});
export const updateCategory = wrap("updateCategory", async (req, res) => {
  const c = await svc.updateCategory(id(req), s.categoryUpdateSchema.parse(req.body), req.user!.id);
  c ? res.json({ data: c }) : notFound(res, "Category");
});
export const deleteCategory = wrap("deleteCategory", async (req, res) => {
  const r = await svc.deleteCategory(id(req), req.user!.id);
  if (r === "not_found") return notFound(res, "Category");
  if (r === "has_products") { res.status(409).json({ error: "Move or archive this category's products first" }); return; }
  res.status(204).end();
});
