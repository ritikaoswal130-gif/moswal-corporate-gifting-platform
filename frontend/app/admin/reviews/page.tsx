"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { adminApi } from "@/lib/admin-api";
import { Badge, btn, Notice, PageHeader, Pagination, when } from "@/components/admin/ui";

const TABS = [["PENDING", "Waiting for approval"], ["APPROVED", "Approved"], ["REJECTED", "Rejected"]] as const;

export default function ReviewsPage() {
  const [status, setStatus] = useState<string>("PENDING");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ items: any[]; total: number; limit: number } | null>(null);
  const [msg, setMsg] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  const load = useCallback(() => {
    adminApi.reviews(status, page).then(setData).catch((e) => setMsg({ kind: "error", text: e.message }));
  }, [status, page]);
  useEffect(load, [load]);

  async function moderate(id: string, to: string) {
    try { await adminApi.moderate(id, to); setMsg({ kind: "success", text: to === "APPROVED" ? "Review approved and now visible" : "Review rejected" }); load(); }
    catch (e: any) { setMsg({ kind: "error", text: e.message }); }
  }

  return (
    <>
      <PageHeader title="Reviews" subtitle="Customers rate products after logging in. Only approved reviews appear on the website." />
      <div className="mb-4 flex border-b border-slate-200">
        {TABS.map(([v, label]) => (
          <button key={v} onClick={() => { setStatus(v); setPage(1); setData(null); }}
            className={`border-b-2 px-4 py-2 text-sm font-medium ${status === v ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>{label}</button>
        ))}
      </div>
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}
      {!data && <p className="text-slate-500">Loading…</p>}
      {data && data.items.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-400">Nothing here.</p>}
      <div className="space-y-3">
        {data?.items.map((r) => (
          <div key={r.id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-amber-500" aria-label={`${r.rating} out of 5 stars`}>{"★".repeat(r.rating)}<span className="text-slate-300">{"★".repeat(5 - r.rating)}</span></p>
                <Link href={`/admin/products/${r.product.id}`} className="font-medium text-slate-900 hover:text-blue-600">{r.product.name}</Link>
                <p className="text-xs text-slate-400">{r.user.name}{r.user.company_name ? ` · ${r.user.company_name}` : ""} · {r.user.email} · {when(r.created_at)}</p>
              </div>
              <div className="flex gap-2">
                {r.status !== "APPROVED" && <button className={btn.primary} onClick={() => moderate(r.id, "APPROVED")}>Approve</button>}
                {r.status !== "REJECTED" && <button className={btn.danger} onClick={() => moderate(r.id, "REJECTED")}>Reject</button>}
              </div>
            </div>
            {r.title && <p className="mt-3 font-medium text-slate-800">{r.title}</p>}
            {r.comment && <p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{r.comment}</p>}
            {!r.title && !r.comment && <p className="mt-3 text-sm italic text-slate-400"><Badge>Rating only</Badge></p>}
          </div>
        ))}
      </div>
      {data && <Pagination page={page} total={data.total} limit={data.limit} onPage={setPage} />}
    </>
  );
}
