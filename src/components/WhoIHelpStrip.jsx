'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineRocketLaunch,
  HiOutlineWrenchScrewdriver,
  HiOutlineVideoCamera,
  HiOutlineArrowRight,
} from "react-icons/hi2";

const AUDIENCE_PATHS = [
  {
    id: "launch",
    icon: HiOutlineRocketLaunch,
    title: "I need to launch a new site, store, or MVP",
    description:
      "Starting from scratch or outgrowing a slow template? Get a fast, custom build with clean Stripe & auth.",
    cta: "See Build packages",
    href: "/web-dev-services",
  },
  {
    id: "fix",
    icon: HiOutlineWrenchScrewdriver,
    title: "My site is slow, checkout is failing, or AI code broke",
    description:
      "Losing mobile buyers or stuck on v0/Lovable/Cursor bugs? I diagnose the root cause and fix it fast.",
    cta: "See Fix & Optimize",
    href: "/fix-maintain",
  },
  {
    id: "audit",
    icon: HiOutlineVideoCamera,
    title: "I know something's wrong, I just don't know what",
    description:
      "Not ready for a full build or call yet? Send your URL for a free 15-min video teardown.",
    cta: "Get a Free Audit",
    href: "/free-audit",
  },
];

export default function WhoIHelpStrip() {
  return (
    <section
      aria-label="Which one sounds like you?"
      className="relative z-10 pt-6 sm:pt-10"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#12A36B]">
            Start Where You Are
          </p>
          <p className="text-xs text-black/55 font-medium">
            Pick the path that matches your situation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AUDIENCE_PATHS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group rounded-2xl border border-black/10 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02B980] hover:shadow-md flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#02B980]/10 text-[#02B980]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h3 className="font-bricolage text-base font-extrabold tracking-tight text-[#1a1a1a] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-black/65 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0F8A5A] group-hover:text-[#02B980] transition-colors"
                >
                  <span>{item.cta}</span>
                  <HiOutlineArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
