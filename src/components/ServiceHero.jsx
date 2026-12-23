"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { LuRocket, LuVideo, LuWrench, LuZap, LuServer, LuShieldCheck } from "react-icons/lu";

const HERO_ICONS = {
  wrench: LuWrench,
  rocket: LuRocket,
  video: LuVideo,
  zap: LuZap,
  server: LuServer,
  shield: LuShieldCheck,
};

export default function ServiceHero({
  badge,
  titleBefore,
  icon = "wrench",
  titleAfter,
  subline,
  ctaLabel,
  ctaHref,
}) {
  const prefersReducedMotion = useReducedMotion();
  const IconComponent =
    typeof icon === "string" ? HERO_ICONS[icon] || LuWrench : null;

  const Wrapper = prefersReducedMotion ? "div" : motion.div;
  const wrapperProps = prefersReducedMotion
    ? {}
    : {
        initial: { y: 10 },
        animate: { y: 0 },
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <Wrapper
      {...wrapperProps}
      className="mx-auto max-w-3xl text-center space-y-6 border-b border-black/10 pb-12"
    >
      {/* 1. Badge Pill */}
      <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-sans font-semibold text-[#1a1a1a] shadow-sm">
        <span
          className="h-2.5 w-2.5 rounded-full border-2 border-[#02B980]"
          aria-hidden="true"
        />
        <span>{badge}</span>
      </div>

      {/* 2. Two-line Headline with inline circular icon chip */}
      <h1 className="font-bricolage text-[clamp(2rem,4.6vw,3.35rem)] font-extrabold tracking-tight text-[#1a1a1a] leading-[1.14]">
        <span>{titleBefore}</span>{" "}
        <span
          className="inline-flex items-center justify-center align-middle h-[1.1em] w-[1.1em] rounded-full bg-white border border-black/10 shadow-sm text-[#02B980] mx-1 -translate-y-[0.06em]"
          aria-hidden="true"
        >
          {IconComponent ? (
            <IconComponent className="h-[0.54em] w-[0.54em] stroke-[2.2]" />
          ) : (
            icon
          )}
        </span>{" "}
        <span>{titleAfter}</span>
      </h1>

      {/* 3. Subline (max 2 lines, ~640px) */}
      <p className="mx-auto max-w-[640px] text-sm sm:text-base text-black/60 leading-relaxed">
        {subline}
      </p>

      {/* 4. Single Primary CTA */}
      <div className="pt-1">
        <Link
          href={ctaHref}
          className="inline-flex items-center justify-center rounded-full bg-[#02B980] hover:bg-[#029E6D] px-6 py-3 text-sm font-bold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
        >
          {ctaLabel}
        </Link>
      </div>
    </Wrapper>
  );
}
