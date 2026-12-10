"use client";

import { useRef, useState } from "react";
import { adminApi, ProductImage, thumb } from "@/lib/admin-api";
import { btn, Notice } from "@/components/admin/ui";

export default function ImageManager({ productId, images, onChange }: { productId: string; images: ProductImage[]; onChange: (imgs: ProductImage[]) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [drag, setDrag] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const sorted = [...images].sort((a, b) => a.display_order - b.display_order);

  async function run(fn: () => Promise<void>) {
    setBusy(true); setError("");
    try { await fn(); } catch (e: any) { setError(e.message); }
    setBusy(false);
  }

  const upload = (files: FileList | File[]) =>
    run(async () => {
      const list = [...files].filter((f) => /^image\/(jpeg|png|webp)$/.test(f.type));
      if (!list.length) throw new Error("Choose JPEG, PNG or WebP images (max 8 MB each).");
      const created = await adminApi.uploadImages(productId, list);
      onChange([...images, ...created]);
    });

  const move = (i: number, dir: -1 | 1) =>
    run(async () => {
      const order = sorted.map((x) => x.id);
      const j = i + dir;
      if (j < 0 || j >= order.length) return;
      [order[i], order[j]] = [order[j], order[i]];
      await adminApi.reorderImages(productId, order);
      onChange(order.map((id, n) => ({ ...sorted.find((x) => x.id === id)!, display_order: n })));
    });

  const makeMain = (id: string) =>
    run(async () => {
      await adminApi.updateImage(productId, id, { is_primary: true });
      onChange(images.map((x) => ({ ...x, is_primary: x.id === id })));
    });

  const remove = (id: string) => {
    if (!confirm("Delete this photo?")) return;
    return run(async () => {
      await adminApi.deleteImage(productId, id);
      const rest = images.filter((x) => x.id !== id);
      const hadMain = images.find((x) => x.id === id)?.is_primary;
      if (hadMain && rest.length) {
        const first = [...rest].sort((a, b) => a.display_order - b.display_order)[0];
        rest.forEach((x) => (x.is_primary = x.id === first.id));
      }
      onChange(rest);
    });
  };

  const editAlt = (img: ProductImage) => {
    const alt = prompt("Describe this photo (helps Google and screen readers):", img.alt_text ?? "");
    if (alt === null) return;
    return run(async () => {
      await adminApi.updateImage(productId, img.id, { alt_text: alt });
      onChange(images.map((x) => (x.id === img.id ? { ...x, alt_text: alt } : x)));
    });
  };

  return (
    <div>
      {error && <div className="mb-3"><Notice kind="error">{error}</Notice></div>}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {sorted.map((img, i) => (
          <div key={img.id} className={`rounded-xl border p-2 ${img.is_primary ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200"}`}>
            <div className="relative">
              <img src={thumb(img.url, 320)} alt={img.alt_text ?? ""} className="aspect-square w-full rounded-lg bg-slate-100 object-cover" />
              {img.is_primary && <span className="absolute left-1 top-1 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">MAIN</span>}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-1 text-xs">
              <button type="button" disabled={busy || i === 0} onClick={() => move(i, -1)} aria-label="Move earlier" className="rounded border border-slate-200 px-2 py-1 hover:bg-slate-50 disabled:opacity-40">←</button>
              <button type="button" disabled={busy || i === sorted.length - 1} onClick={() => move(i, 1)} aria-label="Move later" className="rounded border border-slate-200 px-2 py-1 hover:bg-slate-50 disabled:opacity-40">→</button>
              {!img.is_primary && <button type="button" disabled={busy} onClick={() => makeMain(img.id)} className="rounded border border-slate-200 px-2 py-1 hover:bg-slate-50">Make main</button>}
              <button type="button" disabled={busy} onClick={() => editAlt(img)} className="rounded border border-slate-200 px-2 py-1 hover:bg-slate-50">Alt text</button>
              <button type="button" disabled={busy} onClick={() => remove(img.id)} className="rounded border border-red-200 px-2 py-1 text-red-600 hover:bg-red-50">Delete</button>
            </div>
          </div>
        ))}

        <button type="button" disabled={busy} onClick={() => fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); upload(e.dataTransfer.files); }}
          className={`flex aspect-square min-h-[9rem] flex-col items-center justify-center rounded-xl border-2 border-dashed text-sm transition-colors ${drag ? "border-blue-500 bg-blue-50" : "border-slate-300 text-slate-500 hover:border-blue-400 hover:text-blue-600"}`}>
          <span className="text-2xl">＋</span>
          <span>{busy ? "Working…" : "Add photos"}</span>
          <span className="mt-1 text-xs text-slate-400">click or drop files</span>
        </button>
      </div>
      <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden
        onChange={(e) => { if (e.target.files?.length) upload(e.target.files); e.target.value = ""; }} />
      <p className="mt-2 text-xs text-slate-400">The first photo marked MAIN is shown in listings. Photos are stored on Cloudinary and optimised automatically.</p>
    </div>
  );
}
