"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { adminApi, RFQ_STATUSES } from "@/lib/admin-api";
import { Badge, btn, input, Modal, Notice, PageHeader, Pagination, when } from "@/components/admin/ui";

const label = (s: string) => s.replace(/_/g, " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase());
const tone = (s: string) => (s === "SUBMITTED" ? "blue" : s === "WON" ? "green" : s === "LOST" ? "red" : s === "DRAFT" ? "slate" : "amber") as "blue" | "green" | "red" | "slate" | "amber";

function Inner() {
  const sp = useSearchParams();
  const [tab, setTab] = useState<"quotes" | "enquiries">(sp.get("tab") === "enquiries" ? "enquiries" : "quotes");
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<any>(null);
  const [open, setOpen] = useState<any>(null);
  const [newStatus, setNewStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [msg, setMsg] = useState<{ kind: "error" | "success"; text: string } | null>(null);

  useEffect(() => { const t = setTimeout(() => { setQuery(search); setPage(1); }, 400); return () => clearTimeout(t); }, [search]);

  const load = useCallback(() => {
    setData(null);
    (tab === "quotes" ? adminApi.rfqs({ status, q: query, page, limit: 20 }) : adminApi.enquiries(page))
      .then(setData).catch((e) => setMsg({ kind: "error", text: e.message }));
  }, [tab, status, query, page]);
  useEffect(load, [load]);

  async function openQuote(id: string) {
    try { const r = await adminApi.rfq(id); setOpen(r); setNewStatus(r.status); setNotes(""); }
    catch (e: any) { setMsg({ kind: "error", text: e.message }); }
  }
  async function saveStatus() {
    try {
      const r = await adminApi.setRfqStatus(open.id, newStatus, notes);
      setOpen({ ...open, ...r.data, status: newStatus }); setNotes(""); setMsg({ kind: "success", text: "Status updated" });
      const fresh = await adminApi.rfq(open.id); setOpen(fresh); load();
    } catch (e: any) { setMsg({ kind: "error", text: e.message }); }
  }

  const tabBtn = (v: "quotes" | "enquiries", text: string) => (
    <button onClick={() => { setTab(v); setPage(1); }} className={`border-b-2 px-4 py-2 text-sm font-medium ${tab === v ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>{text}</button>
  );

  return (
    <>
      <PageHeader title="Quotes & Enquiries" subtitle="Requests from customers. You also get each one by email." />
      <div className="mb-4 flex border-b border-slate-200">{tabBtn("quotes", "Quote requests")}{tabBtn("enquiries", "Website enquiries")}</div>
      {msg && <div className="mb-4"><Notice kind={msg.kind}>{msg.text}</Notice></div>}

      {tab === "quotes" && (
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search number, company, email…" className={`${input} max-w-xs`} aria-label="Search quotes" />
          <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} className={`${input} max-w-[14rem]`} aria-label="Filter by status">
            <option value="">All statuses</option>
            {RFQ_STATUSES.map((s) => <option key={s} value={s}>{label(s)}{data?.counts?.[s] ? ` (${data.counts[s]})` : ""}</option>)}
          </select>
        </div>
      )}

      {!data && <p className="text-slate-500">Loading…</p>}
      {data && data.items.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-400">Nothing here yet.</p>}

      {data && tab === "quotes" && data.items.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr><th className="px-4 py-3">Number</th><th className="px-3 py-3">Customer</th><th className="px-3 py-3">Items</th><th className="px-3 py-3">Received</th><th className="px-3 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.items.map((r: any) => (
                <tr key={r.id} onClick={() => openQuote(r.id)} className="cursor-pointer hover:bg-slate-50/60">
                  <td className="px-4 py-3 font-medium text-blue-700">{r.rfq_number}</td>
                  <td className="px-3 py-3">{r.guest_company || r.user?.name || "—"}<span className="block text-xs text-slate-400">{r.guest_email || r.user?.email}</span></td>
                  <td className="px-3 py-3 text-slate-600">{r.items.length}</td>
                  <td className="px-3 py-3 whitespace-nowrap text-slate-600">{when(r.created_at)}</td>
                  <td className="px-3 py-3"><Badge tone={tone(r.status)}>{label(r.status)}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {data && tab === "enquiries" && (
        <div className="space-y-3">
          {data.items.map((c: any) => (
            <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-medium text-slate-900">{c.name}{c.company_name ? ` · ${c.company_name}` : ""}</p>
                <p className="text-xs text-slate-400">{when(c.created_at)} · prefers {c.preferred_contact}</p>
              </div>
              <p className="mt-1 text-sm"><a className="text-blue-600 hover:underline" href={`mailto:${c.email}`}>{c.email}</a> · <a className="text-blue-600 hover:underline" href={`tel:${c.phone}`}>{c.phone}</a></p>
              <p className="mt-3 whitespace-pre-wrap text-sm text-slate-600">{c.message}</p>
            </div>
          ))}
        </div>
      )}

      {data && <Pagination page={page} total={data.total} limit={data.limit} onPage={setPage} />}

      {open && (
        <Modal title={`Quote ${open.rfq_number}`} onClose={() => setOpen(null)}>
          <div className="space-y-5 text-sm">
            <div className="grid gap-3 sm:grid-cols-2">
              <div><p className="text-xs text-slate-400">Company</p><p className="font-medium">{open.guest_company || open.user?.company_name || "—"}</p></div>
              <div><p className="text-xs text-slate-400">Received</p><p className="font-medium">{when(open.created_at)}</p></div>
              <div><p className="text-xs text-slate-400">Email</p><a className="font-medium text-blue-600 hover:underline" href={`mailto:${open.guest_email || open.user?.email}`}>{open.guest_email || open.user?.email}</a></div>
              <div><p className="text-xs text-slate-400">Phone</p><a className="font-medium text-blue-600 hover:underline" href={`tel:${open.guest_phone || open.user?.phone}`}>{open.guest_phone || open.user?.phone || "—"}</a></div>
            </div>
            <div>
              <p className="mb-1 text-xs text-slate-400">Products requested</p>
              <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
                {open.items.map((i: any) => <li key={i.id} className="flex justify-between px-3 py-2"><span>{i.product_name}</span><b>× {i.quantity}</b></li>)}
              </ul>
            </div>
            <div className="rounded-xl bg-slate-50 p-4">
              <p className="mb-2 font-medium">Update status</p>
              <div className="flex flex-wrap gap-2">
                <select className={`${input} max-w-[14rem]`} value={newStatus} onChange={(e) => setNewStatus(e.target.value)} aria-label="New status">
                  {RFQ_STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
                </select>
                <input className={`${input} flex-1 min-w-[10rem]`} placeholder="Note (optional)" value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={1000} />
                <button className={btn.primary} disabled={newStatus === open.status && !notes} onClick={saveStatus}>Save</button>
              </div>
            </div>
            {open.history?.length > 0 && (
              <div>
                <p className="mb-1 text-xs text-slate-400">History</p>
                <ul className="space-y-1">
                  {open.history.map((h: any) => <li key={h.id} className="text-slate-600"><Badge tone={tone(h.status)}>{label(h.status)}</Badge> <span className="text-xs text-slate-400">{when(h.created_at)}</span>{h.notes && <span> — {h.notes}</span>}</li>)}
                </ul>
              </div>
            )}
          </div>
        </Modal>
      )}
    </>
  );
}

export default function QuotesPage() {
  return <Suspense fallback={<p className="text-slate-500">Loading…</p>}><Inner /></Suspense>;
}
