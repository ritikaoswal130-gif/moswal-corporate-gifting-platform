"use client";

import { PRICE_RANGES } from "@/lib/price-ranges";
import { SHOW_PRICES } from "@/lib/features";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AdminProduct, adminApi, Category, ProductImage, SpecRow } from "@/lib/admin-api";
import { Badge, btn, Field, input, Notice, PageHeader } from "@/components/admin/ui";
import ImageManager from "@/components/admin/ImageManager";

const UNITS = ["Piece", "Set", "Box", "Pack", "Dozen", "Kg", "Meter"];

interface FormState {
  name: string; category_id: string; short_description: string; description: string;
  price_min: string; price_max: string; price_unit: string; moq: string;
  material: string; color: string; capacity: string; dimensions: string; group_name: string; price_range: string;
  specifications: SpecRow[]; tags: string; customization_options: string;
  featured: boolean; best_seller: boolean; new_arrival: boolean; eco_friendly: boolean;
}

const empty: FormState = {
  name: "", category_id: "", short_description: "", description: "", price_min: "", price_max: "", price_unit: "Piece", moq: "50",
  material: "", color: "", capacity: "", dimensions: "", group_name: "", price_range: "", specifications: [], tags: "", customization_options: "",
  featured: false, best_seller: false, new_arrival: false, eco_friendly: false,
};

const fromProduct = (p: AdminProduct): FormState => ({
  name: p.name, category_id: p.category.id, short_description: p.short_description ?? "", description: p.description ?? "",
  price_min: p.price_min ?? "", price_max: p.price_max ?? "", price_unit: p.price_unit, moq: String(p.moq),
  material: p.material ?? "", color: p.color ?? "", capacity: p.capacity ?? "", dimensions: p.dimensions ?? "", group_name: p.group_name ?? "", price_range: p.price_range ?? "",
  specifications: p.specifications ?? [], tags: (p.tags ?? []).map((t) => t.tag.name).join(", "),
  customization_options: (p.customization_options ?? []).join(", "),
  featured: p.featured, best_seller: p.best_seller, new_arrival: p.new_arrival, eco_friendly: p.eco_friendly,
});

const list = (s: string) => s.split(",").map((x) => x.trim()).filter(Boolean);
const num = (s: string) => (s.trim() === "" ? null : Number(s));

export default function ProductForm({ productId }: { productId?: string }) {
  const router = useRouter();
  const [f, setF] = useState<FormState>(empty);
  const [product, setProduct] = useState<AdminProduct | null>(null);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(!!productId);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [justCreated, setJustCreated] = useState(false);
  useEffect(() => setJustCreated(new URLSearchParams(window.location.search).has("created")), []);

  useEffect(() => { adminApi.categories().then(setCats).catch(() => {}); }, []);
  useEffect(() => {
    if (!productId) return;
    adminApi.product(productId)
      .then((p) => { setProduct(p); setF(fromProduct(p)); setImages(p.images); })
      .catch((e) => setMsg({ kind: "error", text: e.message }))
      .finally(() => setLoading(false));
  }, [productId]);

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setF((s) => ({ ...s, [k]: v }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    const pmin = SHOW_PRICES ? num(f.price_min) : null, pmax = SHOW_PRICES ? num(f.price_max) : null;
    if ((pmin !== null && (isNaN(pmin) || pmin < 0)) || (pmax !== null && (isNaN(pmax) || pmax < 0))) return setMsg({ kind: "error", text: "Prices must be valid numbers." });
    if (pmin !== null && pmax !== null && pmax < pmin) return setMsg({ kind: "error", text: "Maximum price cannot be lower than minimum price." });
    const body = {
      name: f.name.trim(), category_id: f.category_id,
      short_description: f.short_description, description: f.description,
      ...(SHOW_PRICES ? { price_min: pmin, price_max: pmax, price_unit: f.price_unit } : {}), moq: Number(f.moq) || 50,
      material: f.material, color: f.color, capacity: f.capacity, dimensions: f.dimensions, group_name: f.group_name, price_range: f.price_range || null,
      specifications: f.specifications.filter((s) => s.key.trim() && s.value.trim()),
      tags: list(f.tags), customization_options: list(f.customization_options),
      featured: f.featured, best_seller: f.best_seller, new_arrival: f.new_arrival, eco_friendly: f.eco_friendly,
    };
    setSaving(true);
    try {
      if (productId) {
        const p = await adminApi.updateProduct(productId, body);
        setProduct(p); setF(fromProduct(p));
        setMsg({ kind: "success", text: "Saved" });
      } else {
        const p = await adminApi.createProduct(body);
        router.replace(`/admin/products/${p.id}?created=1`);
      }
    } catch (err: any) { setMsg({ kind: "error", text: err.message }); }
    setSaving(false);
  }

  async function lifecycle(kind: "archive" | "restore" | "delete") {
    if (!productId) return;
    if (kind === "archive" && !confirm("Move this product to Inactive? It will disappear from the website.")) return;
    if (kind === "delete" && !confirm("Permanently delete this product and its photos? This cannot be undone.")) return;
    try {
      if (kind === "archive") { await adminApi.archive(productId); setProduct({ ...product!, active: false }); setMsg({ kind: "success", text: "Moved to Inactive" }); }
      if (kind === "restore") { await adminApi.restore(productId); setProduct({ ...product!, active: true }); setMsg({ kind: "success", text: "Product is active again" }); }
      if (kind === "delete") { await adminApi.deleteForever(productId); router.replace("/admin/products?status=inactive"); }
    } catch (err: any) { setMsg({ kind: "error", text: err.message }); }
  }

  if (loading) return <p className="text-slate-500">Loading…</p>;

  const card = "rounded-2xl border border-slate-200 bg-white p-5 sm:p-6";
  const h2 = "mb-4 text-base font-semibold text-slate-900";

  return (
    <form onSubmit={submit} className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        title={productId ? "Edit product" : "Add product"}
        subtitle={product ? `/${product.slug}` : undefined}
        actions={<>
          <Link href="/admin/products" className={btn.secondary}>Back</Link>
          <button type="submit" disabled={saving} className={btn.primary}>{saving ? "Saving…" : productId ? "Save changes" : "Create product"}</button>
        </>} />

      {justCreated && (
        <Notice kind="success">Product created. You can now add photos below.</Notice>
      )}
      {msg && <Notice kind={msg.kind}>{msg.text}</Notice>}
      {product && !product.active && <Notice kind="error">This product is inactive and hidden from the website.</Notice>}

      <section className={card}>
        <h2 className={h2}>Basics</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><Field label="Product name *"><input required minLength={2} className={input} value={f.name} onChange={(e) => set("name", e.target.value)} /></Field></div>
          <Field label="Category *">
            <select required className={input} value={f.category_id} onChange={(e) => set("category_id", e.target.value)}>
              <option value="">Select a category…</option>
              {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label="Shop by price range" hint="Which price tab this product appears under on the website. No price is shown."><select className={input} value={f.price_range} onChange={(e) => set("price_range", e.target.value)}><option value="">Not tagged</option>{PRICE_RANGES.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}</select></Field>
          <Field label="Group" hint="Optional label to group similar products, e.g. “Pen”"><input className={input} value={f.group_name} onChange={(e) => set("group_name", e.target.value)} /></Field>
          <div className="sm:col-span-2"><Field label="Short description" hint="One or two lines shown in listings"><textarea rows={2} maxLength={500} className={input} value={f.short_description} onChange={(e) => set("short_description", e.target.value)} /></Field></div>
          <div className="sm:col-span-2"><Field label="Full description"><textarea rows={6} className={input} value={f.description} onChange={(e) => set("description", e.target.value)} /></Field></div>
        </div>
      </section>

      <section className={card}>
        <h2 className={h2}>{SHOW_PRICES ? "Price & order quantity" : "Order quantity"}</h2>
        <div className="grid gap-4 sm:grid-cols-4">
          {SHOW_PRICES && <>
          <Field label="Price from (₹)"><input type="number" min={0} step="0.01" className={input} value={f.price_min} onChange={(e) => set("price_min", e.target.value)} /></Field>
          <Field label="Price up to (₹)" hint="Leave empty for a single price"><input type="number" min={0} step="0.01" className={input} value={f.price_max} onChange={(e) => set("price_max", e.target.value)} /></Field>
          <Field label="Per">
            <select className={input} value={f.price_unit} onChange={(e) => set("price_unit", e.target.value)}>
              {[...new Set([...UNITS, f.price_unit])].map((u) => <option key={u}>{u}</option>)}
            </select>
          </Field>
          </>}
          <Field label="Minimum order qty"><input type="number" min={1} className={input} value={f.moq} onChange={(e) => set("moq", e.target.value)} /></Field>
        </div>
        {SHOW_PRICES && <p className="mt-3 text-xs text-slate-400">Shown to customers as “From ₹…”. The final price is confirmed by quotation.</p>}
      </section>

      <section className={card}>
        <h2 className={h2}>Photos</h2>
        {productId
          ? <ImageManager productId={productId} images={images} onChange={setImages} />
          : <p className="text-sm text-slate-500">Create the product first, then you can add photos.</p>}
      </section>

      <section className={card}>
        <h2 className={h2}>Details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Material"><input className={input} value={f.material} onChange={(e) => set("material", e.target.value)} /></Field>
          <Field label="Colour"><input className={input} value={f.color} onChange={(e) => set("color", e.target.value)} /></Field>
          <Field label="Capacity"><input className={input} value={f.capacity} onChange={(e) => set("capacity", e.target.value)} /></Field>
          <Field label="Dimensions"><input className={input} value={f.dimensions} onChange={(e) => set("dimensions", e.target.value)} /></Field>
          <Field label="Customisation options" hint="Comma separated, e.g. Screen Printing, Embroidery"><input className={input} value={f.customization_options} onChange={(e) => set("customization_options", e.target.value)} /></Field>
          <Field label="Search tags" hint="Comma separated"><input className={input} value={f.tags} onChange={(e) => set("tags", e.target.value)} /></Field>
        </div>

        <div className="mt-6">
          <p className="mb-2 text-sm font-medium text-slate-700">Specifications</p>
          <div className="space-y-2">
            {f.specifications.map((s, i) => (
              <div key={i} className="flex gap-2">
                <input aria-label="Specification name" placeholder="e.g. Wall thickness" className={input} value={s.key}
                  onChange={(e) => set("specifications", f.specifications.map((x, n) => (n === i ? { ...x, key: e.target.value } : x)))} />
                <input aria-label="Specification value" placeholder="e.g. 0.5 mm" className={input} value={s.value}
                  onChange={(e) => set("specifications", f.specifications.map((x, n) => (n === i ? { ...x, value: e.target.value } : x)))} />
                <button type="button" className={btn.secondary} aria-label="Remove row" onClick={() => set("specifications", f.specifications.filter((_, n) => n !== i))}>×</button>
              </div>
            ))}
          </div>
          <button type="button" className={`${btn.secondary} mt-2`} onClick={() => set("specifications", [...f.specifications, { key: "", value: "" }])}>+ Add specification</button>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {([["featured", "Featured"], ["best_seller", "Best seller"], ["new_arrival", "New arrival"], ["eco_friendly", "Eco friendly"]] as const).map(([k, label]) => (
            <label key={k} className="flex items-center gap-2"><input type="checkbox" checked={f[k]} onChange={(e) => set(k, e.target.checked)} /> {label}</label>
          ))}
        </div>
      </section>

      {product && (
        <section className={card}>
          <h2 className={h2}>Status {product.active ? <Badge tone="green">Active</Badge> : <Badge tone="amber">Inactive</Badge>}</h2>
          <div className="flex flex-wrap gap-3">
            {product.active
              ? <button type="button" className={btn.secondary} onClick={() => lifecycle("archive")}>Move to Inactive</button>
              : <>
                  <button type="button" className={btn.secondary} onClick={() => lifecycle("restore")}>Make active again</button>
                  <button type="button" className={btn.danger} onClick={() => lifecycle("delete")}>Delete permanently</button>
                </>}
          </div>
          {product.active && <p className="mt-2 text-xs text-slate-400">To delete a product for good, first move it to Inactive.</p>}
        </section>
      )}

      <div className="flex justify-end pb-8">
        <button type="submit" disabled={saving} className={btn.primary}>{saving ? "Saving…" : productId ? "Save changes" : "Create product"}</button>
      </div>
    </form>
  );
}
