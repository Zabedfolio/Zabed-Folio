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
  LuChevronDown,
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

function ScoreRingGauge({ score, active, delaySec, prefersReducedMotion }) {
  const [displayScore, setDisplayScore] = useState(
    prefersReducedMotion ? score : 0
  );

  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - score / 100);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayScore(score);
      return;
    }
    if (!active) return;

    let rafId = 0;
    const timeoutId = setTimeout(() => {
      const durationMs = 1200;
      const start = performance.now();

      const tick = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayScore(Math.round(eased * score));
        if (progress < 1) {
          rafId = requestAnimationFrame(tick);
        }
      };

      rafId = requestAnimationFrame(tick);
    }, delaySec * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, delaySec, prefersReducedMotion, score]);

  return (
    <div
      className="flex items-center gap-3.5"
      aria-label={`Mobile performance score ${score} out of 100`}
    >
      <div className="relative h-16 w-16 shrink-0 flex items-center justify-center">
        <svg
          className="h-16 w-16 -rotate-90"
          viewBox="0 0 64 64"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="5"
          />
          <motion.circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#02B980"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={
              prefersReducedMotion
                ? { strokeDashoffset: targetOffset }
                : { strokeDashoffset: circumference }
            }
            animate={
              active || prefersReducedMotion
                ? { strokeDashoffset: targetOffset }
                : { strokeDashoffset: circumference }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    duration: 1.2,
                    delay: delaySec,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
          />
        </svg>
        <span
          aria-hidden="true"
          className="absolute font-bricolage text-lg font-extrabold text-[#1a1a1a] tabular-nums w-[3ch] text-center"
        >
          {displayScore}
        </span>
      </div>

      <span className="text-xs font-medium text-black/60 leading-snug">
        Mobile performance
      </span>
    </div>
  );
}

function ProofCard({ item, index, isVisible, prefersReducedMotion, onOpenModal }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = PILL_ICONS[item.iconKey] || LuZap;

  const cardDelay = 0.85 + index * 0.12;
  const countUpDelay = cardDelay + 0.3;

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
      className="h-full rounded-[24px] border border-black/10 bg-white p-5 sm:p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02B980] flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        {/* Top Row: Category Pill (never clipped) */}
        <div className="flex items-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-[#f7f7f8] px-2.5 py-1 text-[11px] font-sans font-semibold text-[#1a1a1a] whitespace-nowrap">
            <Icon className="h-3.5 w-3.5 text-[#02B980] shrink-0" />
            <span>{item.pill}</span>
          </span>
        </div>

        {/* Title on one line */}
        <h3 className="font-bricolage text-xl font-extrabold text-[#1a1a1a] whitespace-nowrap truncate">
          {item.name}
        </h3>

        {/* PageSpeed Ring Gauge + Mobile performance label */}
        <ScoreRingGauge
          score={item.mobileScore}
          active={isVisible}
          delaySec={countUpDelay}
          prefersReducedMotion={prefersReducedMotion}
        />

        {/* Chips Row (mono font only here) */}
        <div className="flex flex-wrap gap-1.5">
          {item.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-md border border-black/10 bg-[#f7f7f8] px-2 py-0.5 font-mono text-[10px] font-medium text-black/70 whitespace-nowrap"
            >
              {chip}
            </span>
          ))}
        </div>

        {/* One outcome line */}
        <p className="text-sm font-medium text-[#1a1a1a] leading-snug">
          {item.outcome}
        </p>

        {/* "What changed" collapsible Before/After */}
        <div>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/65 hover:text-[#02B980] transition cursor-pointer"
          >
            <span>What changed</span>
            <LuChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                expanded ? "rotate-180 text-[#02B980]" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, height: "auto" }
                    : { opacity: 0, height: 0 }
                }
                animate={{ opacity: 1, height: "auto" }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0, height: 0 }
                    : { opacity: 0, height: 0 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
                className="overflow-hidden"
              >
                <div className="mt-2.5 rounded-xl border border-black/8 bg-[#f7f7f8] p-3 space-y-1.5 text-xs leading-relaxed">
                  <p className="text-black/60">
                    <span className="font-semibold text-[#1a1a1a] mr-1">
                      Before:
                    </span>
                    {item.before}
                  </p>
                  <p className="text-black/75">
                    <span className="font-semibold text-[#02B980] mr-1">
                      After:
                    </span>
                    {item.after}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Divider + Two Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/8 pt-4">
        <button
          type="button"
          onClick={() => onOpenModal(item)}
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
    </motion.article>
  );
}

export default function FixProofSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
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

  const openModal = (item) => {
    setViewportTab("mobile");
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

      {/* Step 2 & 3: Staggered Equal-Height Proof Cards + Ring Count-Up */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 items-stretch">
        {FIX_PROOF_ITEMS.map((item, idx) => (
          <ProofCard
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
