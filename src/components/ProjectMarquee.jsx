"use client";

import Image from "next/image";
import Link from "next/link";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const showcaseItems = [
  {
    id: "jerseyx",
    title: "JerseyXSports",
    outcome: "E-Commerce · -70% Mobile Load",
    domain: "jerseyxsports.com",
    href: "https://jerseyxsports.com",
    external: true,
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614064/zabed-folio/qbsoqrajikawjocplgb6.jpg",
  },
  {
    id: "hatkhola-bazar",
    title: "Hatkhola Bazar",
    outcome: "Store & ERP · 1,000+ Customers",
    domain: "hatkhola-bazar.zabedmahmud.com",
    href: "https://hatkhola-bazar.zabedmahmud.com",
    external: true,
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614069/zabed-folio/mrd7sbop2vr4syulzmie.webp",
  },
  {
    id: "neighbornotes",
    title: "NeighborNotes",
    outcome: "Civic SaaS · 2-Step Verified",
    domain: "neighbor-notes-client-eta.vercel.app",
    href: "https://neighbor-notes-client-eta.vercel.app/",
    external: true,
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614071/zabed-folio/t3ncilxo7paey7kayto2.png",
  },
  {
    id: "icaw",
    title: "ICAW",
    outcome: "AI Workspace · Grounded Tutor",
    domain: "zabedmahmud.com/case-study/icaw",
    href: "/case-study/icaw",
    external: false,
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614073/zabed-folio/allmufzwaeilam5xxj8a.png",
  },
  {
    id: "taskly",
    title: "Taskly",
    outcome: "Marketplace · Stripe Escrow",
    domain: "taskly-client-zabedfolio.vercel.app",
    href: "https://taskly-client-zabedfolio.vercel.app/",
    external: true,
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614075/zabed-folio/t7egdkgfuxpnaywfafwv.png",
  },
  {
    id: "sportnest",
    title: "SportNest",
    outcome: "Booking Platform · Real-Time Slots",
    domain: "sport-nest-zabedfolio.vercel.app",
    href: "https://sport-nest-zabedfolio.vercel.app/",
    external: true,
    image:
      "https://res.cloudinary.com/wnucqwf6/image/upload/f_auto,q_auto/v1797614086/zabed-folio/tt3a9pwhed0wlf5s7pqf.png",
  },
];

function MarqueeCard({ item }) {
  const cardContent = (
    <div className="group/card w-[280px] sm:w-[340px] shrink-0 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1FB57A]/40 hover:shadow-xl hover:shadow-[#12A36B]/10">
      {/* Minimal Browser Chrome */}
      <div className="flex h-7 items-center justify-between border-b border-black/[0.06] bg-[#fafafa] px-3">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-black/15" />
          <span className="h-2 w-2 rounded-full bg-black/15" />
          <span className="h-2 w-2 rounded-full bg-black/15" />
        </div>
        <span className="max-w-[170px] truncate font-mono text-[10px] text-black/45">
          {item.domain}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-[#12A36B]" />
      </div>

      {/* 16:10 Project Screenshot */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f4f4f4]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 280px, 340px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
        />
      </div>

      {/* Clean Outcome Footer */}
      <div className="flex items-center justify-between gap-2 border-t border-black/[0.06] bg-white px-3.5 py-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[#1a1a1a] transition-colors group-hover/card:text-[#12A36B]">
            {item.title}
          </p>
          <p className="truncate font-mono text-[10px] text-black/50">
            {item.outcome}
          </p>
        </div>
        <HiOutlineArrowUpRight className="h-3.5 w-3.5 shrink-0 text-black/30 transition-all duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-[#12A36B]" />
      </div>
    </div>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none"
      >
        {cardContent}
      </a>
    );
  }

  return (
    <Link href={item.href} className="block focus:outline-none">
      {cardContent}
    </Link>
  );
}

export default function ProjectMarquee() {
  return (
    <div className="group/marquee relative w-full overflow-hidden py-2">
      {/* Soft Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#eeeeee] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#eeeeee] to-transparent" />

      <div className="animate-marquee-showcase gap-4 sm:gap-5 group-hover/marquee:[animation-play-state:paused]">
        {/* First set */}
        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          {showcaseItems.map((item) => (
            <MarqueeCard key={item.id} item={item} />
          ))}
        </div>
        {/* Seamless duplicate set */}
        <div className="flex shrink-0 items-center gap-4 sm:gap-5" aria-hidden="true">
          {showcaseItems.map((item) => (
            <MarqueeCard key={`${item.id}-dup`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}
