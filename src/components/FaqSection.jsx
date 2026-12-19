"use client";

import { useState } from "react";
import { HiOutlinePlus, HiOutlineMinus } from "react-icons/hi2";

const faqs = [
  {
    q: "Can you fix an existing AI-built, Next.js, or React app without rebuilding from scratch?",
    a: "Yes. Most Fix & Optimize projects start with an existing codebase—whether it was built with AI tools, an agency, or an in-house MVP. I run a Production Health Check first, pinpoint what is breaking (checkout, performance, auth, or API bugs), and fix it cleanly in place.",
  },
  {
    q: "How do fixed-scope payments and milestones work?",
    a: "Every Build package has a clear scope, timeline, and fixed price upfront. Typically we split payments 50% to kick off and 50% on final delivery after you review the live staging build—no surprise hourly bills.",
  },
  {
    q: "Do I own 100% of the code, GitHub repository, and domain?",
    a: "Yes, 100%. All work is pushed to your GitHub repository, deployed to your own Vercel/hosting account, and connected to your domain. There is zero vendor lock-in.",
  },
  {
    q: "How long does a typical build or fix take?",
    a: "Small bug fixes and Production Health Checks take 2–4 days. Starter sites ship in 5–7 days, Business sites in 10–14 days, and full E-Commerce or SaaS builds in 20–30 days.",
  },
  {
    q: "What happens after launch if something breaks?",
    a: "Every Build includes post-launch bug-fix support (14 to 60 days depending on the package) for delivered work. If you want ongoing updates, monitoring, and monthly improvements, you can switch onto a Care Plan anytime.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="pt-16 sm:pt-20 scroll-mt-20">
      <div className="space-y-3 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-3.5 py-1.5 text-xs font-mono font-semibold text-black/60 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#12A36B]" />
          <span>Questions</span>
        </div>
        <h2 className="font-bricolage text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#1a1a1a]">
          Common <span className="text-[#12A36B]">Questions.</span>
        </h2>
      </div>

      <div className="space-y-3">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`rounded-2xl border bg-white transition-all duration-200 ${
                isOpen
                  ? "border-[#1FB57A]/40 shadow-sm"
                  : "border-black/10 hover:border-black/20"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
              >
                <span className="text-sm sm:text-base font-bold text-[#1a1a1a]">
                  {item.q}
                </span>
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-[#12A36B]/30 bg-[#12A36B]/10 text-[#12A36B]"
                      : "border-black/10 bg-[#f4f4f4] text-black/60"
                  }`}
                >
                  {isOpen ? (
                    <HiOutlineMinus className="h-4 w-4" />
                  ) : (
                    <HiOutlinePlus className="h-4 w-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0">
                  <p className="text-sm leading-relaxed text-black/65">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
