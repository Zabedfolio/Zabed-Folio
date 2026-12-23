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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2.5">
            <HiOutlineSearchCircle className="text-emerald-400" />
            <span>Free Audit Requests</span>
          </h1>
          <p className="text-xs text-white/50 mt-1">
            Submissions from /free-audit ({items.length} total · {newCount} new ·{" "}
            {sentCount} sent)
          </p>
        </div>

        <button
          onClick={fetchItems}
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/80 hover:bg-white/10 transition self-start sm:self-auto"
        >
          <HiOutlineRefresh className={loading ? "animate-spin" : ""} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: "all", label: `All (${items.length})` },
          { key: "new", label: `New (${newCount})` },
          { key: "sent", label: `Sent (${sentCount})` },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
              filter === tab.key
                ? "bg-emerald-500 text-white"
                : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-white/50">
          Loading free audit requests...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-sm text-white/50">
          No free audit requests found for this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-white/10 bg-[#121215] p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                      item.status === "sent"
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
                        : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                    }`}
                  >
                    {item.status || "new"}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white/80 text-[11px] font-mono">
                    {item.biggestIssue}
                  </span>
                  <span className="text-[11px] text-white/40 font-mono">
                    {item.createdAt
                      ? new Date(item.createdAt).toLocaleString()
                      : ""}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <h3 className="text-base font-bold text-white">
                    {item.name}
                  </h3>
                  <a
                    href={`mailto:${item.email}`}
                    className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:underline font-mono"
                  >
                    <HiOutlineMail />
                    <span>{item.email}</span>
                  </a>
                  <a
                    href={item.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-sky-400 hover:underline font-mono"
                  >
                    <span>{item.websiteUrl}</span>
                    <HiOutlineExternalLink />
                  </a>
                </div>

                {item.notes && (
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed bg-white/[0.03] border border-white/5 rounded-xl p-3">
                    {item.notes}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => toggleStatus(item)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    item.status === "sent"
                      ? "bg-white/5 text-white/70 hover:bg-white/10"
                      : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30"
                  }`}
                >
                  <HiOutlineCheck />
                  <span>
                    {item.status === "sent" ? "Mark New" : "Mark Sent"}
                  </span>
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="inline-flex items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20 transition"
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
