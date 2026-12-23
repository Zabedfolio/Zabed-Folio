"use client";

import { useEffect, useState } from "react";
import {
  HiOutlineCheck,
  HiOutlineExternalLink,
  HiOutlineMail,
  HiOutlineRefresh,
  HiOutlineSearchCircle,
  HiOutlineTrash,
} from "react-icons/hi";

export default function AdminFreeAuditPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/free-audit");
      const data = await res.json();
      if (Array.isArray(data)) {
        setItems(data);
      }
    } catch (err) {
      console.error("Failed loading free audits:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const toggleStatus = async (item) => {
    const nextStatus = item.status === "sent" ? "new" : "sent";
    try {
      const res = await fetch(`/api/admin/free-audit/${item._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((it) =>
            it._id === item._id ? { ...it, status: nextStatus } : it
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this free audit request?")) return;
    try {
      const res = await fetch(`/api/admin/free-audit/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setItems((prev) => prev.filter((it) => it._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = items.filter((item) => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const newCount = items.filter((i) => i.status === "new").length;
  const sentCount = items.filter((i) => i.status === "sent").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
              Free Audit Requests
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#12A36B]/10 px-2.5 py-0.5 text-xs font-mono font-bold text-[#12A36B]">
              {items.length} Total
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm font-medium text-black/50">
            Submissions from /free-audit ({newCount} new · {sentCount} sent)
          </p>
        </div>

        <button
          onClick={fetchItems}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 bg-white hover:bg-black/5 text-xs font-bold text-[#1a1a1a] transition self-start sm:self-auto"
        >
          <HiOutlineRefresh className={`text-sm ${loading ? "animate-spin" : ""}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white border border-black/8 shadow-sm w-fit">
        {[
          { key: "all", label: `All (${items.length})` },
          { key: "new", label: `New (${newCount})` },
          { key: "sent", label: `Sent (${sentCount})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              filter === tab.key
                ? "bg-[#12A36B] text-white shadow-sm"
                : "text-black/60 hover:text-[#1a1a1a] hover:bg-black/5"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-black/40">
          Loading free audit requests...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-black/8 bg-white p-12 text-center space-y-2 shadow-sm">
          <HiOutlineSearchCircle className="mx-auto text-3xl text-black/25" />
          <p className="text-sm font-semibold text-black/60">
            No free audit requests found for this filter.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-black/8 bg-white p-5 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#12A36B]/10 text-[#0F8A5A] text-[11px] font-mono font-bold">
                    {item.biggestIssue}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                      item.status === "sent"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {item.status || "new"}
                  </span>
                  <span className="text-[11px] text-black/40 font-mono">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : ""}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <h3 className="text-base font-bold text-[#1a1a1a]">
                    {item.name}
                  </h3>
                  <a
                    href={`mailto:${item.email}`}
                    className="inline-flex items-center gap-1 text-xs text-[#12A36B] hover:underline font-mono font-semibold"
                  >
                    <HiOutlineMail />
                    <span>{item.email}</span>
                  </a>
                  <a
                    href={item.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-sky-600 hover:underline font-mono font-semibold"
                  >
                    <span>{item.websiteUrl}</span>
                    <HiOutlineExternalLink />
                  </a>
                </div>

                {item.notes && (
                  <p className="text-xs sm:text-sm text-black/70 leading-relaxed bg-black/[0.03] border border-black/5 rounded-xl p-3">
                    {item.notes}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleStatus(item)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    item.status === "sent"
                      ? "bg-black/5 text-black/70 hover:bg-black/10"
                      : "bg-[#12A36B]/10 text-[#0F8A5A] border border-[#12A36B]/25 hover:bg-[#12A36B]/20"
                  }`}
                >
                  <HiOutlineCheck />
                  <span>
                    {item.status === "sent" ? "Mark New" : "Mark Sent"}
                  </span>
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="inline-flex items-center justify-center rounded-xl border border-red-200 bg-red-50 p-2 text-red-600 hover:bg-red-100 transition"
                  title="Delete entry"
                >
                  <HiOutlineTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
