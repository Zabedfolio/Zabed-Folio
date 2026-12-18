'use client';

import { useState } from "react";
import { HiOutlineCheckCircle, HiOutlineArrowRight } from "react-icons/hi2";

export default function WaitlistForm({ service }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessType: "",
    needMost: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/public/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          ...formData,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit waitlist request.");
        return;
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", businessType: "", needMost: "" });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#1FB57A]/30 bg-[#EAF6F0] p-8 text-center space-y-3">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#12A36B] text-white">
          <HiOutlineCheckCircle className="text-2xl" />
        </div>
        <h3 className="font-bricolage text-xl font-extrabold text-[#0B3B2B]">
          You&apos;re on the {service} waitlist!
        </h3>
        <p className="text-sm text-[#0B3B2B]/75 max-w-md mx-auto">
          Thanks for sharing what you need. I&apos;ll reach out personally as soon as spots open.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-mono font-bold text-[#12A36B] underline underline-offset-4 pt-2 cursor-pointer"
        >
          Submit another response
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-xl shadow-black/5 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="font-bricolage text-xl font-extrabold text-[#1a1a1a]">
          Join the Waitlist
        </h3>
        <p className="text-xs sm:text-sm text-black/55">
          Tell me a bit about your business and what you need most so I can shape this service around real founder needs.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold text-black/70">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#12A36B] focus:outline-none transition"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-mono font-bold text-black/70">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#12A36B] focus:outline-none transition"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-mono font-bold text-black/70">
          Business Type <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="businessType"
          required
          value={formData.businessType}
          onChange={handleChange}
          placeholder="e.g. Founder, SaaS, E-commerce Store, Agency"
          className="w-full rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-sm focus:bg-white focus:border-[#12A36B] focus:outline-none transition"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-mono font-bold text-black/70">
          What do you need most? <span className="text-red-500">*</span>
        </label>
        <textarea
          name="needMost"
          rows={3}
          required
          value={formData.needMost}
          onChange={handleChange}
          placeholder="Share what kind of content, visuals, or outcome would help your business most right now..."
          className="w-full rounded-xl border border-black/12 bg-black/[0.02] px-3.5 py-2.5 text-sm leading-relaxed focus:bg-white focus:border-[#12A36B] focus:outline-none transition"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#12A36B]/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 cursor-pointer"
      >
        <span>{submitting ? "Joining waitlist..." : "Join Waitlist"}</span>
        <HiOutlineArrowRight className="text-base" />
      </button>
    </form>
  );
}
