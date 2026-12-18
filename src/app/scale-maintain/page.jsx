import Link from "next/link";
import Navbar from "@/components/Navbar";
import { CARE_PLANS, CARE_TERMS } from "@/data/pricing";
import { HiOutlineArrowRight, HiOutlineCheck, HiOutlineShieldCheck } from "react-icons/hi2";

export const metadata = {
  title: "Care Plans & Monthly Maintenance — Zabed Mahmud",
  description:
    "Monthly website and web app care plans ($49/mo, $149/mo, $249/mo): uptime monitoring, updates, backups, performance checks, and priority fixes.",
};

export default function ScaleMaintainPage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 md:pl-24">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Header */}
          <div className="space-y-4 border-b border-black/8 pb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/8 shadow-xs text-xs font-mono font-bold text-[#12A36B] uppercase tracking-wider">
              <HiOutlineShieldCheck className="text-sm" />
              <span>Scale &amp; Maintain · Monthly Care Plans</span>
            </div>
            <h1 className="font-bricolage text-[clamp(2rem,4.5vw,3.4rem)] font-extrabold tracking-tight text-[#1a1a1a] leading-[1.1]">
              Keep your product fast, updated, <span className="text-[#12A36B]">and reliable.</span>
            </h1>
            <p className="text-sm sm:text-base text-black/65 max-w-2xl leading-relaxed">
              Monitoring, dependency updates, backup verification, and dedicated fix hours every month—without hiring a full-time engineer.
            </p>
          </div>

          {/* 3 Care Plans */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CARE_PLANS.map((plan, idx) => {
              const isPopular = idx === 1;
              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl border p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-lg ${
                    isPopular
                      ? "border-[#1FB57A] bg-gradient-to-b from-white to-[#1FB57A]/[0.07] shadow-[#12A36B]/10"
                      : "border-black/10 bg-white shadow-black/5"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h2 className="font-bricolage text-xl font-extrabold text-[#1a1a1a]">
                        {plan.name}
                      </h2>
                      {plan.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#12A36B]/12 text-[#0F8A5A] text-[10px] font-mono font-bold">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <div className="font-bricolage text-4xl font-extrabold text-[#1a1a1a]">
                      {plan.price}
                    </div>

                    <ul className="space-y-2.5 pt-2 border-t border-black/5">
                      {plan.includes.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-black/70">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#12A36B]/15 text-[#12A36B]">
                            <HiOutlineCheck className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/30-min"
                    className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-xs sm:text-sm font-extrabold transition ${
                      isPopular
                        ? "bg-gradient-to-r from-[#1FB57A] to-[#12A36B] text-white shadow-md shadow-[#12A36B]/20 hover:scale-[1.02]"
                        : "bg-[#1a1a1a] hover:bg-black text-white"
                    }`}
                  >
                    <span>Start {plan.name}</span>
                    <HiOutlineArrowRight className="text-sm" />
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Terms */}
          <div className="rounded-3xl border border-black/8 bg-white p-6 sm:p-7 space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-black/45">
              Care Plan Terms
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-black/65">
              {CARE_TERMS.map((term, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#12A36B] font-bold">•</span>
                  <span>{term}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
