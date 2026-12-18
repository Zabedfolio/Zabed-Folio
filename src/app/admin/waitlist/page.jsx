"use client";

import { useEffect, useState } from "react";
import {
  HiOutlineClipboardList,
  HiOutlineTrash,
  HiOutlineCheck,
  HiOutlineRefresh,
  HiOutlineMail,
} from "react-icons/hi";

export default function AdminWaitlistPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchItems = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/waitlist");
      const data = await res.json();
      if (Array.isArray(data)) {
        setItems(data);
      }
    } catch (err) {
      console.error("Failed loading waitlist:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const toggleStatus = async (item) => {
    const nextStatus = item.status === "contacted" ? "new" : "contacted";
    try {
      const res = await fetch(`/api/admin/waitlist/${item._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        setItems((prev) =>
          prev.map((it) => (it._id === item._id ? { ...it, status: nextStatus } : it))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this waitlist entry?")) return;
    try {
      const res = await fetch(`/api/admin/waitlist/${id}`, { method: "DELETE" });
      if (res.ok) {
        setItems((prev) => prev.filter((it) => it._id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = items.filter((it) =>
    filter === "all" ? true : it.service === filter
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
              Service Waitlist
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#12A36B]/10 px-2.5 py-0.5 text-xs font-mono font-bold text-[#12A36B]">
              {items.length} Total
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm font-medium text-black/50">
            Submissions from LinkedIn Ghostwriting and Canva Design waitlist forms
          </p>
        </div>

        <button
          onClick={fetchItems}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-black/10 bg-white hover:bg-black/5 text-xs font-bold text-[#1a1a1a] transition self-start sm:self-auto"
        >
          <HiOutlineRefresh className="text-sm" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-white border border-black/8 shadow-xs w-fit">
        {[
          { key: "all", label: `All (${items.length})` },
          {
            key: "LinkedIn Ghostwriting",
            label: `LinkedIn Ghostwriting (${items.filter((i) => i.service === "LinkedIn Ghostwriting").length})`,
          },
          {
            key: "Canva Design",
            label: `Canva Design (${items.filter((i) => i.service === "Canva Design").length})`,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition ${
              filter === tab.key
                ? "bg-[#12A36B] text-white shadow-sm"
                : "text-black/60 hover:text-[#1a1a1a] hover:bg-black/4"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <div className="py-16 text-center text-xs font-mono text-black/40">
          Loading waitlist entries...
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-2xl border border-black/8 bg-white p-12 text-center space-y-2">
          <HiOutlineClipboardList className="mx-auto text-3xl text-black/25" />
          <p className="text-sm font-semibold text-black/60">No waitlist submissions yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl border border-black/8 bg-white p-5 shadow-xs flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#12A36B]/10 text-[#0F8A5A] text-[11px] font-mono font-bold">
                    {item.service}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-black/5 text-black/65 text-[11px] font-mono font-semibold">
                    {item.businessType}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                      item.status === "contacted"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-amber-50 text-amber-700 border border-amber-200"
                    }`}
                  >
                    {item.status || "new"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h3 className="text-base font-bold text-[#1a1a1a]">{item.name}</h3>
                  <a
                    href={`mailto:${item.email}`}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#12A36B] hover:underline"
                  >
                    <HiOutlineMail className="text-sm" />
                    <span>{item.email}</span>
                  </a>
                </div>

                <p className="text-xs sm:text-sm text-black/70 leading-relaxed bg-black/[0.02] rounded-xl p-3 border border-black/5">
                  {item.needMost}
                </p>

                {item.createdAt && (
                  <div className="text-[11px] font-mono text-black/40">
                    Submitted: {new Date(item.createdAt).toLocaleString()}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-start">
                <button
                  onClick={() => toggleStatus(item)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-black/10 hover:bg-black/5 text-xs font-semibold text-[#1a1a1a] transition"
                >
                  <HiOutlineCheck className="text-xs text-[#12A36B]" />
                  <span>{item.status === "contacted" ? "Mark New" : "Mark Contacted"}</span>
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="p-2 rounded-xl border border-black/10 hover:bg-red-50 text-red-500 hover:text-red-600 transition"
                  title="Delete entry"
                >
                  <HiOutlineTrash className="text-sm" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
