import { apiFetch } from "@/lib/api";

export interface Category { id: string; name: string; slug: string; description: string | null; sort_order: number; active: boolean; _count?: { products: number } }
export interface ProductImage { id: string; url: string; public_id: string | null; alt_text: string | null; is_primary: boolean; display_order: number }
export interface SpecRow { key: string; value: string }
export interface AdminProduct {
  id: string; name: string; slug: string; description: string | null; short_description: string | null;
  active: boolean; featured: boolean; best_seller: boolean; new_arrival: boolean; eco_friendly: boolean;
  moq: number; price_min: string | null; price_max: string | null; price_unit: string; avg_rating: number; review_count: number;
  price_range?: string | null;
  group_name: string | null; material: string | null; color: string | null; capacity: string | null; dimensions: string | null;
  specifications: SpecRow[] | null; customization_options: string[] | null; updated_at: string;
  category: { id: string; name: string; slug: string };
  images: ProductImage[];
  tags?: { tag: { name: string } }[];
  _count?: { images: number };
}
export interface Paged<T> { items: T[]; total: number; page: number; limit: number }

const q = (params: Record<string, string | number | undefined | null>) => {
  const sp = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => v !== undefined && v !== null && v !== "" && sp.set(k, String(v)));
  const s = sp.toString();
  return s ? `?${s}` : "";
};
const json = (method: string, body?: unknown) => ({ method, body: body === undefined ? undefined : JSON.stringify(body) });

export const adminApi = {
  stats: () => apiFetch("/admin/stats").then((r) => r.data),
  products: (p: Record<string, string | number | undefined>) =>
    apiFetch(`/admin/products${q(p)}`).then((r) => r.data as Paged<AdminProduct> & { counts: { active: number; inactive: number; no_price: number; no_image: number } }),
  product: (id: string) => apiFetch(`/admin/products/${id}`).then((r) => r.data as AdminProduct),
  createProduct: (b: unknown) => apiFetch("/admin/products", json("POST", b)).then((r) => r.data as AdminProduct),
  updateProduct: (id: string, b: unknown) => apiFetch(`/admin/products/${id}`, json("PATCH", b)).then((r) => r.data as AdminProduct),
  archive: (id: string) => apiFetch(`/admin/products/${id}/archive`, json("POST")),
  restore: (id: string) => apiFetch(`/admin/products/${id}/restore`, json("POST")),
  deleteForever: (id: string) => apiFetch(`/admin/products/${id}`, json("DELETE")),
  bulk: (b: unknown) => apiFetch("/admin/products/bulk", json("PATCH", b)),
  uploadImages: (id: string, files: File[]) => {
    const f = new FormData();
    files.forEach((file) => f.append("images", file));
    return apiFetch(`/admin/products/${id}/images`, { method: "POST", body: f }).then((r) => r.data as ProductImage[]);
  },
  reorderImages: (id: string, order: string[]) => apiFetch(`/admin/products/${id}/images/reorder`, json("PATCH", { order })),
  updateImage: (id: string, imageId: string, b: unknown) => apiFetch(`/admin/products/${id}/images/${imageId}`, json("PATCH", b)),
  deleteImage: (id: string, imageId: string) => apiFetch(`/admin/products/${id}/images/${imageId}`, json("DELETE")),
  categories: () => apiFetch("/admin/categories").then((r) => r.data as Category[]),
  createCategory: (b: unknown) => apiFetch("/admin/categories", json("POST", b)),
  updateCategory: (id: string, b: unknown) => apiFetch(`/admin/categories/${id}`, json("PATCH", b)),
  deleteCategory: (id: string) => apiFetch(`/admin/categories/${id}`, json("DELETE")),
  reviews: (status: string, page = 1) => apiFetch(`/reviews/admin${q({ status, page, limit: 20 })}`).then((r) => r.data as Paged<any>),
  moderate: (id: string, status: string) => apiFetch(`/reviews/admin/${id}`, json("PATCH", { status })),
  rfqs: (p: Record<string, string | number | undefined>) => apiFetch(`/admin/rfqs${q(p)}`).then((r) => r.data as Paged<any> & { counts: Record<string, number> }),
  rfq: (id: string) => apiFetch(`/admin/rfqs/${id}`).then((r) => r.data),
  setRfqStatus: (id: string, status: string, notes?: string) => apiFetch(`/admin/rfqs/${id}/status`, json("PATCH", { status, notes })),
  enquiries: (page = 1) => apiFetch(`/admin/enquiries${q({ page })}`).then((r) => r.data as Paged<any>),
};

/** Cloudinary thumbnail (auto format/quality, fixed width). Other URLs pass through. */
export function thumb(url: string | undefined | null, w = 160): string {
  if (!url) return "";
  return url.includes("res.cloudinary.com") ? url.replace("/upload/", `/upload/f_auto,q_auto,w_${w}/`) : url;
}

export const inr = (v: string | number | null | undefined) => (v === null || v === undefined || v === "" ? "—" : `₹${Number(v).toLocaleString("en-IN")}`);
export const RFQ_STATUSES = ["SUBMITTED", "UNDER_REVIEW", "CONTACTED", "QUOTATION_SENT", "WON", "LOST"] as const;
