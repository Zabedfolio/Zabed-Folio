import Link from "next/link";
import Navbar from "@/components/Navbar";
import ServiceHero from "@/components/ServiceHero";
import FixProofSection from "@/components/FixProofSection";
import ServiceFitFilter from "@/components/ServiceFitFilter";
import AfterYouBookStrip from "@/components/AfterYouBookStrip";
import { FIX_SERVICES } from "@/data/pricing";
import { HiOutlineArrowRight } from "react-icons/hi2";

export const metadata = {
  title: "Fix & Optimize Services — Zabed Mahmud",
  description:
    "Slow site? Checkout failing? AI-built app breaking in production? Paid Production Health Check ($129), bug fixes ($69), Stripe troubleshooting ($199), and Next.js performance tuning.",
};

export default function FixMaintainPage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 md:pl-24">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Reusable Service Hero */}
          <ServiceHero
            badge="Fix · Optimize · Monitor"
            titleBefore="Fix what's broken"
            icon="wrench"
            titleAfter="before it costs you customers"
            subline="Slow pages, failing checkouts, AI-built apps that break in production. I find the cause, fix it, and keep it running."
            ctaLabel="Book a 30-min call →"
            ctaHref="/30-min"
          />

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {FIX_SERVICES.map((svc) => (
              <div
                key={svc.id}
                className="rounded-3xl border border-black/10 bg-white p-6 shadow-md shadow-black/5 flex flex-col justify-between gap-4 hover:border-[#1FB57A]/40 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-bricolage text-lg font-extrabold text-[#1a1a1a] tracking-tight">
                      {svc.name}
                    </h2>
                    {svc.badge && (
                      <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-[#12A36B]/12 text-[#0F8A5A] text-[10px] font-mono font-bold whitespace-nowrap">
                        {svc.badge}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-lg font-extrabold text-[#12A36B]">
                    {svc.price}
                  </div>
                  <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                    {svc.notes}
                  </p>
                </div>

                <div className="pt-2 border-t border-black/5">
                  <Link
                    href="/30-min"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1a1a1a] hover:text-[#12A36B] transition"
                  >
                    <span>Book a 30-min call to start</span>
                    <HiOutlineArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-black/55 leading-relaxed">
            Need a full redesign or migration to a modern stack?{" "}
            <Link
              href="/web-dev-services"
              className="group inline-flex items-center gap-1 font-semibold text-[#02B980] hover:underline underline-offset-2"
            >
              <span>See Build packages</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </p>

          {/* Proven in Production (Animated Reveal + PageSpeed Lightbox) */}
          <FixProofSection />

          {/* Is This For You? Fit Filter */}
          <ServiceFitFilter />

          {/* What Happens After You Book */}
          <AfterYouBookStrip />

          {/* Bottom CTA */}
          <div className="rounded-3xl bg-gradient-to-r from-[#1FB57A] to-[#12A36B] text-white p-6 sm:p-8 shadow-xl shadow-[#12A36B]/25 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div className="space-y-1">
              <h3 className="font-bricolage text-xl sm:text-2xl font-extrabold">
                Need a Production Health Check first?
              </h3>
              <p className="text-xs sm:text-sm text-white/85 max-w-xl">
                Get a written diagnostic report + prioritized fix list ($129), delivered in 3 business days and credited 100% if you hire me.
              </p>
            </div>
            <Link
              href="/30-min"
              className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#0B3B2B] hover:bg-neutral-100 px-6 py-3 text-xs sm:text-sm font-extrabold shadow-md transition hover:scale-105 whitespace-nowrap"
            >
              <span>Book Health Check</span>
              <HiOutlineArrowRight className="text-sm" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
