"use client";

import { PRICE_RANGES, getPriceRange } from "@/lib/price-ranges";
import { SHOW_PRICES } from "@/lib/features";
import Link from "next/link";
import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { adminApi, AdminProduct, Category, inr, thumb } from "@/lib/admin-api";
import { Badge, btn, input, Notice, PageHeader, Pagination } from "@/components/admin/ui";

type Counts = { active: number; inactive: number; no_price: number; no_image: number };

function ProductsInner() {
  const router = useRouter();
  const sp = useSearchParams();
  const status = sp.get("status") === "inactive" ? "inactive" : "active";
  const missing = sp.get("missing") ?? "";
  const category_id = sp.get("category_id") ?? "";
  const price_range = sp.get("price_range") ?? "";
  const sort = sp.get("sort") ?? "modified";
  const page = Number(sp.get("page") ?? 1);

  const [search, setSearch] = useState(sp.get("q") ?? "");
  const [data, setData] = useState<{ items: AdminProduct[]; total: number; limit: number; counts: Counts } | null>(null);
  const [cats, setCats] = useState<Category[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [bulkCat, setBulkCat] = useState("");
  const [bulkRange, setBulkRange] = useState("");
  const [msg, setMsg] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const q = sp.get("q") ?? "";

  const setParam = useCallback((patch: Record<string, string>) => {
    const n = new URLSearchParams(sp.toString());
    Object.entries(patch).forEach(([k, v]) => (v ? n.set(k, v) : n.delete(k)));
    if (!("page" in patch)) n.delete("page");
    router.replace(`/admin/products?${n.toString()}`);
  }, [sp, router]);

  const load = useCallback(() => {
    setLoading(true);
    adminApi.products({ status, q, category_id, price_range, missing, sort, page, limit: 20 })
      .then((d) => { setData(d); setSelected(new Set()); })
      .catch((e) => setMsg({ kind: "error", text: e.message }))
      .finally(() => setLoading(false));
  }, [status, q, category_id, price_range, missing, sort, page]);

  useEffect(load, [load]);
  useEffect(() => { adminApi.categories().then(setCats).catch(() => {}); }, []);
  useEffect(() => { const t = setTimeout(() => search !== q && setParam({ q: search }), 400); return () => clearTimeout(t); }, [search, q, setParam]);

  async function bulk(body: Record<string, unknown>, done: string) {
    try {
      await adminApi.bulk({ ...body, ids: [...selected] });
      setMsg({ kind: "success", text: done });
      load();
    } catch (e: any) { setMsg({ kind: "error", text: e.message }); }
  }

  const tab = (label: string, value: string, count?: number) => (
    <button onClick={() => setParam({ status: value === "active" ? "" : value, missing: "" })}
      className={`border-b-2 px-4 py-2 text-sm font-medium ${status === value && !missing ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
      {label}{count !== undefined && ` (${count})`}
    </button>
  );
  const chip = (label: string, value: string, count?: number) => (
    <button onClick={() => setParam({ missing: missing === value ? "" : value })}
      className={`rounded-full border px-3 py-1 text-xs font-medium ${missing === value ? "border-blue-600 bg-blue-50 text-blue-700" : "border-slate-300 text-slate-600 hover:bg-slate-50"}`}>
      {label}{count !== undefined && ` (${count})`}
    </button>
  );

  const items = data?.items ?? [];
  const allOn = items.length > 0 && items.every((i) => selected.has(i.id));

  return (
    <>
      <PageHeader title="Products" subtitle="Add, edit and organise your catalogue"
        actions={<Link href="/admin/products/new" className={btn.primary}>+ Add product</Link>} />

      <div className="mb-4 flex border-b border-slate-200">
        {tab("Active", "active", data?.counts.active)}
        {tab("Inactive", "inactive", data?.counts.inactive)}
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, slug or group…" className={`${input} max-w-xs`} aria-label="Search products" />
        <select value={category_id} onChange={(e) => setParam({ category_id: e.target.value })} className={`${input} max-w-[14rem]`} aria-label="Filter by category">
          <option value="">All categories</option>
          {cats.map((c) => <option key={c.id} value={c.id}>{c.name} ({c._count?.products ?? 0})</option>)}
        </select>
        <select value={price_range} onChange={(e) => setParam({ price_range: e.target.value })} className={`${input} max-w-[12rem]`} aria-label="Filter by price range">
          <option value="">All price ranges</option>
          {PRICE_RANGES.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}
          <option value="none">Not tagged</option>
        </select>
        <select value={sort} onChange={(e) => setParam({ sort: e.target.value })} className={`${input} max-w-[12rem]`} aria-label="Sort">
          <option value="modified">Recently modified</option>
          <option value="created">Newest first</option>
          <option value="name">Name A–Z</option>
          {SHOW_PRICES && <><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option></>}
        </select>
        <div className="flex gap-2">
          {SHOW_PRICES && chip("No price", "price", data?.counts.no_price)}
          {chip("No image", "image", data?.counts.no_image)}
          {chip("No description", "description")}
        </div>
      </div>

      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}

      {selected.size > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm">
          <b>{selected.size} selected</b>
          <select value={bulkCat} onChange={(e) => setBulkCat(e.target.value)} className={`${input} max-w-[14rem]`} aria-label="Move to category">
            <option value="">Move to category…</option>
            {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button className={btn.secondary} disabled={!bulkCat} onClick={() => bulk({ action: "set_category", category_id: bulkCat }, "Category updated")}>Move</button>
          <select value={bulkRange} onChange={(e) => setBulkRange(e.target.value)} className={`${input} max-w-[12rem]`} aria-label="Set price range">
            <option value="">Set price range…</option>
            {PRICE_RANGES.map((r) => <option key={r.slug} value={r.slug}>{r.label}</option>)}
            <option value="__clear">Remove price range</option>
          </select>
          <button className={btn.secondary} disabled={!bulkRange} onClick={() => bulk({ action: "set_price_range", price_range: bulkRange === "__clear" ? null : bulkRange }, "Price range updated")}>Apply</button>
          {status === "active"
            ? <button className={btn.danger} onClick={() => bulk({ action: "deactivate" }, "Products moved to Inactive")}>Deactivate</button>
            : <button className={btn.secondary} onClick={() => bulk({ action: "activate" }, "Products activated")}>Activate</button>}
        </div>
      )}

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="w-10 px-4 py-3"><input type="checkbox" aria-label="Select all" checked={allOn} onChange={() => setSelected(allOn ? new Set() : new Set(items.map((i) => i.id)))} /></th>
              <th className="px-2 py-3">Product</th>
              <th className="px-3 py-3">Category</th>
              <th className="px-3 py-3">Price range</th>
              {SHOW_PRICES && <th className="px-3 py-3">Price</th>}
              <th className="px-3 py-3">Rating</th>
              <th className="px-3 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading && <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-400">Loading…</td></tr>}
            {!loading && items.length === 0 && <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-400">No products match.</td></tr>}
            {!loading && items.map((p) => {
              const img = p.images[0]?.url;
              return (
                <tr key={p.id} className="hover:bg-slate-50/60">
                  <td className="px-4 py-3"><input type="checkbox" aria-label={`Select ${p.name}`} checked={selected.has(p.id)} onChange={() => { const n = new Set(selected); n.has(p.id) ? n.delete(p.id) : n.add(p.id); setSelected(n); }} /></td>
                  <td className="px-2 py-3">
                    <Link href={`/admin/products/${p.id}`} className="flex items-center gap-3">
                      {img ? <img src={thumb(img, 96)} alt="" className="h-12 w-12 rounded-lg border border-slate-200 object-cover" />
                           : <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-dashed border-slate-300 text-[10px] text-slate-400">No image</div>}
                      <span>
                        <span className="block font-medium text-slate-900 hover:text-blue-600">{p.name}</span>
                        <span className="block text-xs text-slate-400">{p._count?.images ?? 0} photo(s){p.group_name ? ` · ${p.group_name}` : ""}</span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-3 text-slate-600">{p.category.name}</td>
                  <td className="px-3 py-3 whitespace-nowrap text-slate-600">{getPriceRange(p.price_range ?? "")?.label ?? <span className="text-slate-400">—</span>}</td>
                  {SHOW_PRICES && <td className="px-3 py-3 whitespace-nowrap">
                    {p.price_min ? <>{inr(p.price_min)}{p.price_max && p.price_max !== p.price_min ? ` – ${inr(p.price_max)}` : ""}<span className="text-xs text-slate-400"> /{p.price_unit}</span></> : <Badge tone="amber">No price</Badge>}
                  </td>}
                  <td className="px-3 py-3 text-slate-600">{p.review_count ? `★ ${p.avg_rating} (${p.review_count})` : "—"}</td>
                  <td className="px-3 py-3 text-right"><Link href={`/admin/products/${p.id}`} className="text-blue-600 hover:underline">Edit</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {data && <Pagination page={page} total={data.total} limit={data.limit} onPage={(n) => setParam({ page: String(n) })} />}
    </>
  );
}

export default function ProductsPage() {
  return <Suspense fallback={<p className="text-slate-500">Loading…</p>}><ProductsInner /></Suspense>;
}
