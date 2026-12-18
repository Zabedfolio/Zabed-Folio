import Link from "next/link";
import Navbar from "@/components/Navbar";
import PricingSection from "@/components/pricing/PricingSection";
import { FIX_SERVICES, CARE_PLANS } from "@/data/pricing";
import { HiOutlineArrowRight } from "react-icons/hi2";

export const metadata = {
  title: "Service & Packages — Zabed Mahmud",
  description:
    "Web development Build packages, Fix & Optimize services, and monthly Care Plans for founders and businesses.",
};

export default function ServicePage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-6 md:pl-20">
        <PricingSection />

        {/* Fix & Optimize + Care Plans Quick Overview on /service */}
        <section className="section-shell pb-28 space-y-14">
          {/* Fix & Optimize Summary */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-black/8 pb-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#12A36B]">
                  Fix &amp; Optimize
                </span>
                <h3 className="font-bricolage text-2xl font-extrabold text-[#1a1a1a] mt-1">
                  Already have a site or app that needs fixing?
                </h3>
              </div>
              <Link
                href="/fix-maintain"
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#1a1a1a] hover:bg-black px-4 py-2.5 text-xs font-bold text-white transition whitespace-nowrap"
              >
                <span>See all Fix services</span>
                <HiOutlineArrowRight className="text-sm" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FIX_SERVICES.slice(0, 3).map((svc) => (
                <div key={svc.id} className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1a1a1a]">{svc.name}</div>
                  <div className="font-mono text-sm font-extrabold text-[#12A36B]">{svc.price}</div>
                  <p className="text-xs text-black/60 leading-relaxed line-clamp-2">{svc.notes}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Care Plans Summary */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-black/8 pb-5">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#12A36B]">
                  Scale &amp; Maintain
                </span>
                <h3 className="font-bricolage text-2xl font-extrabold text-[#1a1a1a] mt-1">
                  Monthly Care Plans
                </h3>
              </div>
              <Link
                href="/scale-maintain"
                className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#1a1a1a] hover:bg-black px-4 py-2.5 text-xs font-bold text-white transition whitespace-nowrap"
              >
                <span>See Care plans</span>
                <HiOutlineArrowRight className="text-sm" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {CARE_PLANS.map((plan) => (
                <div key={plan.id} className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 space-y-1.5">
                  <div className="text-sm font-bold text-[#1a1a1a]">{plan.name}</div>
                  <div className="font-mono text-base font-extrabold text-[#12A36B]">{plan.price}</div>
                  <p className="text-xs text-black/60 leading-relaxed">{plan.includes.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
