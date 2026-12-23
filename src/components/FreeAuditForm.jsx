"use client";

import { useState } from "react";
import { LuArrowRight, LuCircleCheck } from "react-icons/lu";

const ISSUE_OPTIONS = [
  "Slow mobile load",
  "Checkout / Stripe issues",
  "Mobile UI / layout bugs",
  "AI-built app breaking in production",
  "Not sure — check everything",
];

export default function FreeAuditForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [biggestIssue, setBiggestIssue] = useState(ISSUE_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !websiteUrl.trim()) {
      setError("Please fill in your name, email, and website URL.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch("/api/public/free-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          websiteUrl: websiteUrl.trim(),
          biggestIssue,
          notes: notes.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit your request.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-[#02B980]/30 bg-white p-7 sm:p-9 shadow-sm text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#02B980]/12 text-[#02B980]">
          <LuCircleCheck className="h-6 w-6" />
        </div>
        <h3 className="font-bricolage text-2xl font-extrabold text-[#1a1a1a]">
          Audit request received!
        </h3>
        <p className="text-sm text-black/65 leading-relaxed max-w-md mx-auto">
          I&apos;ll review{" "}
          <span className="font-semibold text-[#1a1a1a]">{websiteUrl}</span> and
          send your 15-minute video audit to{" "}
          <span className="font-semibold text-[#1a1a1a]">{email}</span> within
          48 hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setWebsiteUrl("");
            setNotes("");
          }}
          className="text-xs font-semibold text-[#02B980] hover:underline cursor-pointer"
        >
          Submit another site
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm space-y-4"
    >
      <div className="space-y-1 pb-2 border-b border-black/[0.06]">
        <h2 className="font-bricolage text-xl font-extrabold text-[#1a1a1a]">
          Request your free 15-min audit
        </h2>
        <p className="text-xs text-black/55">
          Delivered via private video link within 48 hours. No sales call required.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="space-y-1.5">
          <label
            htmlFor="audit-name"
            className="block text-xs font-semibold text-[#1a1a1a]"
          >
            Your Name *
          </label>
          <input
            id="audit-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full rounded-xl border border-black/12 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#1a1a1a] placeholder:text-black/35 focus:border-[#02B980] focus:bg-white transition"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="audit-email"
            className="block text-xs font-semibold text-[#1a1a1a]"
          >
            Email (where to send video) *
          </label>
          <input
            id="audit-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="w-full rounded-xl border border-black/12 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#1a1a1a] placeholder:text-black/35 focus:border-[#02B980] focus:bg-white transition"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="audit-url"
          className="block text-xs font-semibold text-[#1a1a1a]"
        >
          Website / App URL *
        </label>
        <input
          id="audit-url"
          type="text"
          required
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
          placeholder="https://yoursite.com"
          className="w-full rounded-xl border border-black/12 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#1a1a1a] placeholder:text-black/35 focus:border-[#02B980] focus:bg-white transition"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="audit-issue"
          className="block text-xs font-semibold text-[#1a1a1a]"
        >
          Biggest issue right now *
        </label>
        <select
          id="audit-issue"
          value={biggestIssue}
          onChange={(e) => setBiggestIssue(e.target.value)}
          className="w-full rounded-xl border border-black/12 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#1a1a1a] focus:border-[#02B980] focus:bg-white transition"
        >
          {ISSUE_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="audit-notes"
          className="block text-xs font-semibold text-[#1a1a1a]"
        >
          Anything specific to check?{" "}
          <span className="font-normal text-black/45">(optional)</span>
        </label>
        <textarea
          id="audit-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. Mobile checkout feels slow, or homepage hero shifts on load..."
          className="w-full rounded-xl border border-black/12 bg-[#fafafa] px-3.5 py-2.5 text-sm text-[#1a1a1a] placeholder:text-black/35 focus:border-[#02B980] focus:bg-white transition resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#02B980] hover:bg-[#029E6D] disabled:opacity-60 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all cursor-pointer"
      >
        <span>{submitting ? "Sending request..." : "Request Free Video Audit"}</span>
        <LuArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
