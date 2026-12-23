'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineCodeBracket,
  HiOutlineWrenchScrewdriver,
  HiOutlineShieldCheck,
  HiOutlinePencilSquare,
  HiOutlineSwatch,
  HiOutlineArrowRight,
  HiOutlineVideoCamera,
} from "react-icons/hi2";

export default function ServicesSection({
  standalone = false,
  showComingSoon = standalone,
}) {
  return (
    <section
      id="services"
      className={
        standalone
          ? "relative z-10 max-w-4xl mx-auto pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8"
          : "relative z-10 scroll-mt-16 pt-14 pb-10 sm:pt-20 sm:pb-14 border-t border-black/8"
      }
    >
      <div className="space-y-8">
        {/* Section Header */}
        <div className="space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/8 shadow-xs text-xs font-mono font-medium text-black/70">
            <span className="h-2 w-2 rounded-full bg-[#12A36B]" />
            <span>Services · Fixed Scope &amp; Retainers</span>
          </div>
          <h2 className="font-bricolage text-[clamp(1.85rem,4.5vw,3.1rem)] font-extrabold tracking-[-0.035em] text-[#1a1a1a] leading-[1.12]">
            How I Can Help <span className="text-[#12A36B]">Your Business.</span>
          </h2>
        </div>

        {/* Live Services (Featured Build + Fix & Optimize + Care Plans) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* 1. Build (Large Featured Card) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-2 rounded-3xl border border-[#1FB57A]/35 bg-gradient-to-br from-white via-white to-[#1FB57A]/[0.07] p-6 sm:p-8 shadow-lg shadow-black/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"
          >
            <div className="space-y-3 max-w-xl">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#12A36B]/12 text-[#12A36B]">
                  <HiOutlineCodeBracket className="text-xl" />
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#1a1a1a] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  BUILD
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#12A36B]/10 text-[#0F8A5A] text-[11px] font-mono font-bold">
                  Featured · From $149
                </span>
              </div>

              <h3 className="font-bricolage text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] tracking-tight">
                Websites, E-Commerce Stores &amp; Web Apps
              </h3>
              <p className="text-sm sm:text-base text-black/65 leading-relaxed">
                Websites, online stores, redesigns &amp; migrations to modern stacks — built for founders and growing businesses, fixed scope, fixed price.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href="/web-dev-services"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-5 py-3 text-xs sm:text-sm font-extrabold text-white shadow-md shadow-[#12A36B]/20 transition-all hover:scale-[1.02] active:scale-[0.98] whitespace-nowrap"
              >
                <span>See Build packages</span>
                <HiOutlineArrowRight className="text-sm" />
              </Link>
            </div>
          </motion.div>

          {/* 2. Fix & Optimize */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="rounded-3xl border border-black/10 bg-white p-6 shadow-md shadow-black/5 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/5 text-[#1a1a1a]">
                    <HiOutlineWrenchScrewdriver className="text-xl" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-black/5 text-[#1a1a1a] text-[10px] font-mono font-bold uppercase tracking-wider">
                    FIX &amp; OPTIMIZE
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#12A36B]">
                  From $69 · Health Check $129
                </span>
              </div>

              <h3 className="font-bricolage text-xl font-extrabold text-[#1a1a1a] tracking-tight">
                Speed Tuning, Bug Fixes &amp; Stripe Repair
              </h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                Slow site? Checkout failing? AI-built app breaking in production? I find the cause and fix it.
              </p>
            </div>

            <div>
              <Link
                href="/fix-maintain"
                className="inline-flex items-center gap-2 rounded-xl border border-black/12 bg-black/[0.03] hover:bg-[#1a1a1a] hover:text-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1a1a1a] transition-all whitespace-nowrap"
              >
                <span>See Fix services</span>
                <HiOutlineArrowRight className="text-sm" />
              </Link>
            </div>
          </motion.div>

          {/* 3. Care Plans */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-3xl border border-black/10 bg-white p-6 shadow-md shadow-black/5 flex flex-col justify-between gap-5"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black/5 text-[#1a1a1a]">
                    <HiOutlineShieldCheck className="text-xl" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-black/5 text-[#1a1a1a] text-[10px] font-mono font-bold uppercase tracking-wider">
                    CARE PLANS
                  </span>
                </div>
                <span className="font-mono text-xs font-bold text-[#12A36B]">
                  From $49/mo
                </span>
              </div>

              <h3 className="font-bricolage text-xl font-extrabold text-[#1a1a1a] tracking-tight">
                Monthly Uptime, Updates &amp; Priority Fixes
              </h3>
              <p className="text-xs sm:text-sm text-black/65 leading-relaxed">
                Monitoring, updates and fixes every month, so your product stays fast and reliable.
              </p>
            </div>

            <div>
              <Link
                href="/scale-maintain"
                className="inline-flex items-center gap-2 rounded-xl border border-black/12 bg-black/[0.03] hover:bg-[#1a1a1a] hover:text-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1a1a1a] transition-all whitespace-nowrap"
              >
                <span>See Care plans</span>
                <HiOutlineArrowRight className="text-sm" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Free 15-Min Video Audit Banner (Web Dev Lead Magnet) */}
        <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#12A36B]/10 text-[#12A36B]">
              <HiOutlineVideoCamera className="text-xl" />
            </span>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bricolage text-base sm:text-lg font-extrabold text-[#1a1a1a]">
                  Not sure what&apos;s slowing your site down?
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-[#12A36B]/10 text-[#0F8A5A] text-[10px] font-mono font-bold">
                  Free · 48h delivery
                </span>
              </div>
              <p className="text-xs sm:text-sm text-black/60 leading-relaxed">
                Send your URL and get a free 15-minute video audit covering mobile speed, UX friction, and top 3 priority fixes.
              </p>
            </div>
          </div>

          <Link
            href="/free-audit"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1a1a1a] hover:bg-black px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition whitespace-nowrap"
          >
            <span>Get a Free Audit</span>
            <HiOutlineArrowRight className="text-sm" />
          </Link>
        </div>

        {/* Coming Soon / Waitlist Cards (Shown on /service only, keeping Home 100% Web Dev) */}
        {showComingSoon && (
        <div className="space-y-3 pt-2">
          <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-black/45">
            Coming Soon · Join Waitlist
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* 4. LinkedIn Ghostwriting */}
            <div className="rounded-2xl border border-black/8 bg-white/80 p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/5 text-black/70">
                      <HiOutlinePencilSquare className="text-base" />
                    </span>
                    <h4 className="font-bricolage text-base font-extrabold text-[#1a1a1a]">
                      LinkedIn Ghostwriting
                    </h4>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-black/5 text-black/55 text-[10px] font-mono font-bold whitespace-nowrap">
                    Coming soon
                  </span>
                </div>
                <p className="text-xs text-black/60 leading-relaxed">
                  Posts written in your voice for founders and growing businesses, built to start client conversations.
                </p>
              </div>

              <div>
                <Link
                  href="/ghost-writting-service"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#12A36B] hover:text-[#0F8A5A] hover:underline underline-offset-4"
                >
                  <span>Join the waitlist</span>
                  <HiOutlineArrowRight className="text-xs" />
                </Link>
              </div>
            </div>

            {/* 5. Canva Design */}
            <div className="rounded-2xl border border-black/8 bg-white/80 p-4 sm:p-5 flex flex-col justify-between gap-4 shadow-xs">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/5 text-black/70">
                      <HiOutlineSwatch className="text-base" />
                    </span>
                    <h4 className="font-bricolage text-base font-extrabold text-[#1a1a1a]">
                      Canva Design
                    </h4>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-black/5 text-black/55 text-[10px] font-mono font-bold whitespace-nowrap">
                    Coming soon
                  </span>
                </div>
                <p className="text-xs text-black/60 leading-relaxed">
                  Carousels, post visuals and banners for founder and business brands, designed by someone with 4 years of Canva experience.
                </p>
              </div>

              <div>
                <Link
                  href="/canva-design-service"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#12A36B] hover:text-[#0F8A5A] hover:underline underline-offset-4"
                >
                  <span>Join the waitlist</span>
                  <HiOutlineArrowRight className="text-xs" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}
