"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlineChartBar,
  HiOutlineComputerDesktop,
  HiOutlineDevicePhoneMobile,
  HiOutlineXMark,
} from "react-icons/hi2";

const proofItems = [
  {
    id: "jerseyx",
    name: "JerseyXSports",
    tag: "Speed & E-Commerce",
    headlineMetric: "100 / 100",
    metricLabel: "Mobile & Desktop Performance · -70% Mobile Load",
    before: "Heavy mobile product payloads & slow checkout transitions.",
    after:
      "Edge-rendered Next.js catalog, WebP/AVIF pipeline & zero-CLS checkout (1.1s LCP, 0 CLS on Slow 4G).",
    actionLabel: "Visit Live Site",
    actionHref: "https://jerseyxsports.com",
    actionExternal: true,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797779262/zabed-folio/pagespeed/jerseyx_mobile.jpg",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797779262/zabed-folio/pagespeed/jerseyx_desktop.jpg",
  },
  {
    id: "hatkhola-bazar",
    name: "Hatkhola Bazar",
    tag: "API & Live Operations",
    headlineMetric: "100 / 100",
    metricLabel: "Mobile & Desktop Performance · 1,000+ Customers",
    before: "Manual courier dispatch & fragmented pre-order tracking.",
    after:
      "Automated Pathao courier API, live parcel tracking & gross-profit engine (1.1s Mobile LCP, 0.3s Desktop LCP).",
    actionLabel: "Visit Live Site",
    actionHref: "https://hatkhola-bazar.zabedmahmud.com",
    actionExternal: true,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778917/zabed-folio/pagespeed/hatkhola_mobile.jpg",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778915/zabed-folio/pagespeed/hatkhola_desktop.jpg",
  },
  {
    id: "neighbornotes",
    name: "NeighborNotes",
    tag: "SaaS & Auth Flows",
    headlineMetric: "98 / 100",
    metricLabel: "Mobile / Desktop Performance · 2-Step Verified",
    before: "Unstructured WhatsApp threads & unverified resident access.",
    after:
      "Role-based access, 2-step resident entry & timestamped notice workflows (0.9s Mobile FCP, 0 CLS).",
    actionLabel: "Read Case Study",
    actionHref: "/case-study/neighbornotes",
    actionExternal: false,
    mobileProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778915/zabed-folio/pagespeed/neighbornotes_mobile.jpg",
    desktopProof:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797778915/zabed-folio/pagespeed/neighbornotes_desktop.jpg",
  },
];

export default function FixProofSection() {
  const [activeProof, setActiveProof] = useState(null);
  const [viewportTab, setViewportTab] = useState("mobile");

  useEffect(() => {
    if (!activeProof) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProof(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProof]);

  const openModal = (item) => {
    setViewportTab("mobile");
    setActiveProof(item);
  };

  return (
    <section className="space-y-8 pt-4">
      {/* Beat 1: Scroll-triggered Statement + Scan Line */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-mono font-bold text-[#12A36B] shadow-xs">
          <span className="h-2 w-2 rounded-full bg-[#12A36B]" />
          <span>Proven in Production</span>
        </div>

        <h2 className="font-bricolage text-[clamp(1.65rem,3.5vw,2.5rem)] font-extrabold tracking-tight text-[#1a1a1a] leading-[1.15]">
          Here is what &ldquo;actually works&rdquo; looks like in production.
        </h2>

        {/* Subtle emerald scan/progress line */}
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-black/8">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="h-full w-full bg-gradient-to-r from-[#1FB57A] via-[#12A36B] to-[#1FB57A]/20"
          />
        </div>
      </motion.div>

      {/* Beat 2: Staggered Before -> After Proof Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {proofItems.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.45,
              delay: 0.25 + idx * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6 shadow-md shadow-black/5 flex flex-col justify-between gap-5 hover:border-[#1FB57A]/40 transition-colors"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bricolage text-lg font-extrabold text-[#1a1a1a]">
                  {item.name}
                </span>
                <span className="rounded-full bg-[#12A36B]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0F8A5A] whitespace-nowrap">
                  {item.tag}
                </span>
              </div>

              <div className="rounded-2xl border border-[#12A36B]/15 bg-[#12A36B]/[0.05] px-4 py-3">
                <div className="font-bricolage text-2xl font-extrabold text-[#12A36B]">
                  {item.headlineMetric}
                </div>
                <div className="font-mono text-[11px] font-semibold text-black/65 mt-0.5">
                  {item.metricLabel}
                </div>
              </div>

              <div className="space-y-2 text-xs leading-relaxed">
                <p className="text-black/55">
                  <span className="font-mono font-bold text-black/70 uppercase text-[10px] mr-1.5">
                    Before:
                  </span>
                  {item.before}
                </p>
                <p className="text-black/75">
                  <span className="font-mono font-bold text-[#12A36B] uppercase text-[10px] mr-1.5">
                    After:
                  </span>
                  {item.after}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.06] pt-4">
              <button
                type="button"
                onClick={() => openModal(item)}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f7f7f8] hover:border-[#1FB57A]/40 hover:text-[#12A36B] px-3 py-1.5 text-[11px] font-bold text-[#1a1a1a] transition cursor-pointer"
              >
                <HiOutlineChartBar className="h-3.5 w-3.5 text-[#12A36B]" />
                <span>View PageSpeed Proof</span>
              </button>

              {item.actionExternal ? (
                <a
                  href={item.actionHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-black/65 hover:text-[#12A36B] transition"
                >
                  <span>{item.actionLabel}</span>
                  <HiOutlineArrowUpRight className="h-3 w-3" />
                </a>
              ) : (
                <Link
                  href={item.actionHref}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-black/65 hover:text-[#12A36B] transition"
                >
                  <span>{item.actionLabel}</span>
                  <HiOutlineArrowUpRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Interactive PageSpeed Proof Lightbox */}
      <AnimatePresence>
        {activeProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProof(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-black/10 bg-white p-5 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#12A36B]">
                    Google PageSpeed Insights
                  </p>
                  <h3 className="font-bricolage text-xl font-extrabold text-[#1a1a1a]">
                    {activeProof.name} — Live Report
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-full border border-black/10 bg-[#f4f4f4] p-1 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setViewportTab("mobile")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition cursor-pointer ${
                        viewportTab === "mobile"
                          ? "bg-white text-[#12A36B] shadow-xs"
                          : "text-black/60 hover:text-[#1a1a1a]"
                      }`}
                    >
                      <HiOutlineDevicePhoneMobile className="h-3.5 w-3.5" />
                      <span>Mobile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewportTab("desktop")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition cursor-pointer ${
                        viewportTab === "desktop"
                          ? "bg-white text-[#12A36B] shadow-xs"
                          : "text-black/60 hover:text-[#1a1a1a]"
                      }`}
                    >
                      <HiOutlineComputerDesktop className="h-3.5 w-3.5" />
                      <span>Desktop</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProof(null)}
                    aria-label="Close proof modal"
                    className="rounded-full border border-black/10 bg-black/4 p-2 text-[#1a1a1a] hover:bg-black/8 transition cursor-pointer"
                  >
                    <HiOutlineXMark className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative w-full overflow-hidden rounded-2xl border border-black/10 bg-[#fafafa]">
                <Image
                  src={
                    viewportTab === "mobile"
                      ? activeProof.mobileProof
                      : activeProof.desktopProof
                  }
                  alt={`${activeProof.name} ${viewportTab} Google PageSpeed Insights report`}
                  width={1400}
                  height={1300}
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
