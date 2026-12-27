'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  HiOutlineArrowUpRight,
  HiOutlineArrowRight,
  HiOutlineSparkles,
} from "react-icons/hi2";
import { HighlightText } from "@/components/HighlightText";

const FLAGSHIP_PROOF_CARDS = [
  {
    id: "rapidservices",
    title: "RapidService",
    badge: "1.75x faster LCP · 99/100",
    summary:
      "Fixed Better Auth routing, Stripe checks & image bloat — cutting mobile LCP from 3.5s → 2.0s.",
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1798299468/zabed-folio/pagespeed/rapidservices_mobile.png",
    liveUrl: "https://rapidservices.com",
    secondaryLabel: "See Fix proof",
    secondaryHref: "/fix-maintain",
  },
  {
    id: "jerseyx",
    title: "JerseyXSports",
    badge: "100/100 PageSpeed · ~70% faster",
    summary:
      "Eliminated heavy mobile product payloads and layout shifts for instant mobile checkout.",
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797787493/zabed-folio/builds/jerseyx_home.png",
    liveUrl: "https://jerseyxsports.com",
    secondaryLabel: "See Fix proof",
    secondaryHref: "/fix-maintain",
  },
  {
    id: "hatkhola-bazar",
    title: "Hatkhola Bazar",
    badge: "100/100 PageSpeed · Live ERP",
    summary:
      "Automated Pathao courier dispatch, pre-order tracking & gross-profit calculations in production.",
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797787492/zabed-folio/builds/hatkhola_home.png",
    liveUrl: "https://hatkhola-bazar.zabedmahmud.com",
    secondaryLabel: "See Fix proof",
    secondaryHref: "/fix-maintain",
  },
];

export default function ProductionShowcase() {
  return (
    <section
      id="showcase"
      className="relative z-10 scroll-mt-16 pt-14 pb-10 sm:pt-20 sm:pb-14 border-t border-black/8"
    >
      <div className="space-y-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/8 shadow-xs text-xs font-mono font-medium text-black/70">
              <HiOutlineSparkles className="text-[#12A36B] h-3.5 w-3.5" />
              <span>Proven in Production</span>
            </div>
            <h2 className="font-bricolage text-[clamp(1.85rem,4.5vw,3.1rem)] font-extrabold tracking-[-0.035em] text-[#1a1a1a] leading-[1.12]">
              Built, Fixed &amp; <span className="text-[#12A36B]">Measured.</span>
            </h2>
            <HighlightText
              as="p"
              text="Real production sites with verified Google PageSpeed scores and measurable speed gains."
              highlights={[
                "verified Google PageSpeed scores",
                "measurable speed gains",
              ]}
              className="text-sm sm:text-base text-black/60 max-w-xl"
            />
          </div>

          <Link
            href="/projects"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1a1a1a] hover:text-[#02B980] transition-colors"
          >
            <span>View all projects</span>
            <HiOutlineArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* 3 Simultaneously Visible Outcome Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FLAGSHIP_PROOF_CARDS.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group rounded-3xl border border-black/10 bg-white overflow-hidden shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#02B980] hover:shadow-lg flex flex-col justify-between"
            >
              <div>
                {/* Crisp 16:10 Visual */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4f4f4] border-b border-black/8">
                  <Image
                    src={card.image}
                    alt={`${card.title} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                {/* Outcome Badge + Title + Problem -> Result */}
                <div className="p-5 space-y-3">
                  <span className="inline-flex items-center rounded-full bg-[#02B980]/10 px-3 py-1 text-[11px] font-mono font-bold text-[#0F8A5A]">
                    {card.badge}
                  </span>

                  <h3 className="font-bricolage text-xl font-extrabold tracking-tight text-[#1a1a1a]">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13.5px] text-black/65 leading-relaxed">
                    {card.summary}
                  </p>
                </div>
              </div>

              {/* Clean Footer Actions */}
              <div className="px-5 pb-5 pt-3 border-t border-black/6 flex items-center justify-between gap-3">
                <a
                  href={card.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#1a1a1a] hover:text-[#02B980] transition-colors"
                >
                  <span>Visit live site</span>
                  <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <Link
                  href={card.secondaryHref}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-black/55 hover:text-[#02B980] transition-colors"
                >
                  <span>{card.secondaryLabel}</span>
                  <HiOutlineArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
