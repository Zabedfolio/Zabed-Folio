"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import {
  LuArrowUpRight,
  LuChartBar,
  LuCheck,
  LuMonitor,
  LuServer,
  LuShieldCheck,
  LuSmartphone,
  LuX,
  LuZap,
} from "react-icons/lu";
import { FIX_PROOF_ITEMS, FIX_PROOF_META } from "@/data/fixProof";

const PILL_ICONS = {
  zap: LuZap,
  server: LuServer,
  shield: LuShieldCheck,
};

function ProofScreenshotCard({ src, label, projectName, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/shot w-[230px] sm:w-[260px] shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-white p-2 text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02B980] hover:shadow-md cursor-pointer"
    >
      <div className="mb-1.5 flex items-center justify-between px-1">
        <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#02B980]">
          {label === "Mobile" ? (
            <LuSmartphone className="h-3 w-3" />
          ) : (
            <LuMonitor className="h-3 w-3" />
          )}
          <span>{label}</span>
        </span>
        <span className="font-mono text-[10px] text-black/40 group-hover/shot:text-[#02B980] transition-colors">
          Click to zoom
        </span>
      </div>

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-[#fafafa]">
        <Image
          src={src}
          alt={`${projectName} ${label} Google PageSpeed Insights report`}
          fill
          loading="lazy"
          sizes="(max-width: 640px) 230px, 260px"
          className="object-cover object-top transition-transform duration-300 group-hover/shot:scale-[1.02]"
        />
      </div>
    </button>
  );
}

function SplitProofCard({
  item,
  index,
  isVisible,
  prefersReducedMotion,
  onOpenModal,
}) {
  const Icon = PILL_ICONS[item.iconKey] || LuZap;
  const summaryRight = index % 2 === 1;
  const cardDelay = 0.85 + index * 0.14;

  const checklistRows = [
    ...item.chips,
    `Before: ${item.before}`,
    `After: ${item.after}`,
  ];

  const shots = [
    { label: "Mobile", src: item.mobileProof },
    { label: "Desktop", src: item.desktopProof },
  ];

  return (
    <motion.article
      initial={
        prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
      }
      animate={
        isVisible || prefersReducedMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              duration: 0.45,
              delay: cardDelay,
              ease: [0.22, 1, 0.36, 1],
            }
      }
      className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[24px] border border-black/10 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02B980]"
    >
      {/* Summary Side (Left on 1 & 3, Right on 2; always Top on mobile) */}
      <div
        className={`lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white ${
          summaryRight ? "lg:order-2 lg:border-l lg:border-black/8" : "lg:order-1 lg:border-r lg:border-black/8"
        }`}
      >
        <div className="space-y-4">
          {/* Category Pill */}
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f7f7f8] px-2.5 py-1 text-[11px] font-sans font-semibold text-[#1a1a1a] whitespace-nowrap">
              <Icon className="h-3.5 w-3.5 text-[#02B980] shrink-0" />
              <span>{item.pill}</span>
            </span>
          </div>

          {/* Title + Score + Outcome */}
          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-bricolage text-2xl sm:text-[1.75rem] font-extrabold text-[#1a1a1a] whitespace-nowrap truncate">
                {item.name}
              </h3>
              <span
                aria-label={`Mobile performance score ${item.mobileScore} out of 100`}
                className="font-bricolage text-lg font-extrabold text-[#02B980] tabular-nums shrink-0"
              >
                {item.mobileScore}/100
              </span>
            </div>
            <p className="text-sm font-medium text-black/65 leading-snug">
              {item.outcome}
            </p>
          </div>

          {/* Clean Checkmark Divider List */}
          <ul className="divide-y divide-black/8 border-t border-black/8">
            {checklistRows.map((row) => (
              <li
                key={row}
                className="flex items-start gap-2.5 py-2.5 text-xs sm:text-[13px] text-black/75 leading-relaxed"
              >
                <LuCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#02B980]" />
                <span>{row}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-4">
          <button
            type="button"
            onClick={() => onOpenModal(item, "mobile")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a1a1a] hover:text-[#02B980] transition cursor-pointer"
          >
            <LuChartBar className="h-3.5 w-3.5 text-[#02B980]" />
            <span>View PageSpeed report</span>
          </button>

          {item.actionExternal ? (
            <a
              href={item.actionHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-black/65 hover:text-[#02B980] transition"
            >
              <span>{item.actionLabel}</span>
              <LuArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <Link
              href={item.actionHref}
              className="inline-flex items-center gap-1 text-xs font-semibold text-black/65 hover:text-[#02B980] transition"
            >
              <span>{item.actionLabel}</span>
              <LuArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Marquee Proof Side (Right on 1 & 3, Left on 2) */}
      <div
        className={`lg:col-span-7 group/marquee relative flex items-center overflow-hidden bg-[#f1f6f3] py-6 sm:py-8 ${
          summaryRight ? "lg:order-1" : "lg:order-2"
        }`}
      >
        {/* Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 sm:w-12 bg-gradient-to-r from-[#f1f6f3] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 sm:w-12 bg-gradient-to-l from-[#f1f6f3] to-transparent" />

        <div className="animate-marquee-proof gap-4 group-hover/marquee:[animation-play-state:paused]">
          <div className="flex shrink-0 items-center gap-4 pl-4">
            {shots.map((shot) => (
              <ProofScreenshotCard
                key={`${item.id}-${shot.label}-1`}
                src={shot.src}
                label={shot.label}
                projectName={item.name}
                onClick={() =>
                  onOpenModal(item, shot.label.toLowerCase())
                }
              />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-4" aria-hidden="true">
            {shots.map((shot) => (
              <ProofScreenshotCard
                key={`${item.id}-${shot.label}-2`}
                src={shot.src}
                label={shot.label}
                projectName={item.name}
                onClick={() =>
                  onOpenModal(item, shot.label.toLowerCase())
                }
              />
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function FixProofSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();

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

  const openModal = (item, tab = "mobile") => {
    setViewportTab(tab);
    setActiveProof(item);
  };

  const headingWords = FIX_PROOF_META.heading.split(" ");
  const activeState = isInView || prefersReducedMotion;

  return (
    <section ref={sectionRef} className="space-y-8 pt-4">
      {/* Step 1: Badge + Word-by-word Heading + Scan Line */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-sans font-semibold text-[#1a1a1a] shadow-sm">
          <span
            className="h-2 w-2 rounded-full bg-[#02B980]"
            aria-hidden="true"
          />
          <span>{FIX_PROOF_META.badge}</span>
        </div>

        <h2 className="font-bricolage text-[clamp(1.65rem,3.5vw,2.5rem)] font-extrabold tracking-tight text-[#1a1a1a] leading-[1.15]">
          {headingWords.map((word, idx) => (
            <motion.span
              key={`${word}-${idx}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 10, filter: "blur(4px)" }
              }
              animate={
                activeState
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 10, filter: "blur(4px)" }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.35,
                      delay: idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }
              }
              className="inline-block mr-[0.26em]"
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* Scan Line */}
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-black/10">
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            animate={activeState ? { scaleX: 1 } : { scaleX: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
            }
            style={{ originX: 0 }}
            className="h-full w-full bg-[#02B980]"
          />
        </div>
      </div>

      {/* 3 Separate Alternating Split Cards */}
      <div className="space-y-6">
        {FIX_PROOF_ITEMS.map((item, idx) => (
          <SplitProofCard
            key={item.id}
            item={item}
            index={idx}
            isVisible={activeState}
            prefersReducedMotion={prefersReducedMotion}
            onOpenModal={openModal}
          />
        ))}
      </div>

      {/* Footnote */}
      <p className="text-xs text-black/50 leading-relaxed">
        {FIX_PROOF_META.footnote}
      </p>

      {/* Existing PageSpeed Report Modal (images load only when opened) */}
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
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#02B980]">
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
                          ? "bg-white text-[#02B980] shadow-sm"
                          : "text-black/60 hover:text-[#1a1a1a]"
                      }`}
                    >
                      <LuSmartphone className="h-3.5 w-3.5" />
                      <span>Mobile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewportTab("desktop")}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 transition cursor-pointer ${
                        viewportTab === "desktop"
                          ? "bg-white text-[#02B980] shadow-sm"
                          : "text-black/60 hover:text-[#1a1a1a]"
                      }`}
                    >
                      <LuMonitor className="h-3.5 w-3.5" />
                      <span>Desktop</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProof(null)}
                    aria-label="Close proof modal"
                    className="rounded-full border border-black/10 bg-black/[0.04] p-2 text-[#1a1a1a] hover:bg-black/[0.08] transition cursor-pointer"
                  >
                    <LuX className="h-4 w-4" />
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
