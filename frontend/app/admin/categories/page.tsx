"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi, Category } from "@/lib/admin-api";
import { Badge, btn, input, Modal, Notice, PageHeader } from "@/components/admin/ui";

export default function CategoriesPage() {
  const [cats, setCats] = useState<Category[]>([]);
  const [edit, setEdit] = useState<Partial<Category> | null>(null);
  const [msg, setMsg] = useState<{ kind: "error" | "success"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => { adminApi.categories().then(setCats).catch((e) => setMsg({ kind: "error", text: e.message })); }, []);
  useEffect(load, [load]);

  async function save() {
    if (!edit?.name?.trim()) return;
    setBusy(true);
    try {
      const body = { name: edit.name.trim(), description: edit.description || null, sort_order: Number(edit.sort_order ?? 0), active: edit.active ?? true };
      edit.id ? await adminApi.updateCategory(edit.id, body) : await adminApi.createCategory(body);
      setEdit(null); setMsg({ kind: "success", text: "Saved" }); load();
    } catch (e: any) { setMsg({ kind: "error", text: e.message }); }
    setBusy(false);
  }

  async function remove(c: Category) {
    if (!confirm(`Delete category "${c.name}"?`)) return;
    try { await adminApi.deleteCategory(c.id); setMsg({ kind: "success", text: "Category deleted" }); load(); }
    catch (e: any) { setMsg({ kind: "error", text: e.message }); }
  }

  return (
    <>
      <PageHeader title="Categories" subtitle="Group products so customers can find them"
        actions={<button className={btn.primary} onClick={() => setEdit({ active: true, sort_order: 0 })}>+ Add category</button>} />
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr><th className="px-4 py-3">Name</th><th className="px-3 py-3">Products</th><th className="px-3 py-3">Order</th><th className="px-3 py-3">Status</th><th /></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {cats.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3"><span className="font-medium text-slate-900">{c.name}</span><span className="block text-xs text-slate-400">/{c.slug}</span></td>
                <td className="px-3 py-3">{c._count?.products ?? 0}</td>
                <td className="px-3 py-3">{c.sort_order}</td>
                <td className="px-3 py-3">{c.active ? <Badge tone="green">Visible</Badge> : <Badge>Hidden</Badge>}</td>
                <td className="px-3 py-3 text-right whitespace-nowrap">
                  <button className="mr-4 text-blue-600 hover:underline" onClick={() => setEdit(c)}>Edit</button>
                  <button className="text-red-600 hover:underline" onClick={() => remove(c)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {edit && (
        <Modal title={edit.id ? "Edit category" : "New category"} onClose={() => setEdit(null)}>
          <div className="space-y-4">
            <label className="block"><span className="mb-1 block text-sm font-medium">Name</span>
              <input className={input} value={edit.name ?? ""} onChange={(e) => setEdit({ ...edit, name: e.target.value })} autoFocus /></label>
            <label className="block"><span className="mb-1 block text-sm font-medium">Description (optional)</span>
              <textarea className={input} rows={3} value={edit.description ?? ""} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></label>
            <div className="flex items-center gap-6">
              <label className="block"><span className="mb-1 block text-sm font-medium">Display order</span>
                <input type="number" min={0} className={`${input} w-28`} value={edit.sort_order ?? 0} onChange={(e) => setEdit({ ...edit, sort_order: Number(e.target.value) })} /></label>
              <label className="mt-6 flex items-center gap-2 text-sm"><input type="checkbox" checked={edit.active ?? true} onChange={(e) => setEdit({ ...edit, active: e.target.checked })} /> Visible on website</label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button className={btn.secondary} onClick={() => setEdit(null)}>Cancel</button>
              <button className={btn.primary} disabled={busy || !edit.name?.trim()} onClick={save}>{busy ? "Saving…" : "Save"}</button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
