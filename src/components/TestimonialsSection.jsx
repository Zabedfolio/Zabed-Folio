"use client";

import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { HiOutlineCheckBadge } from "react-icons/hi2";
import { HighlightText } from "@/components/HighlightText";

const testimonials = [
  {
    id: "hasan-mahmud",
    name: "Hasan Mahmud",
    role: "Founder, JerseyX",
    subline: "jerseyxsports.com",
    badge: "Client Review · JerseyX",
    badgeType: "client",
    avatar: "/testimonials/hasan-mahmud.jpg",
    highlights: [
      "creative and innovative mindset",
      "make the website more user-friendly and better for visitors",
    ],
    quote:
      "I’m really happy with my experience working with Zabed on my website, jerseyxsports.com. What I appreciate most is his creative and innovative mindset. He doesn’t just focus on getting the work done; he also comes up with new ideas, suggests improvements, and thinks about how to make the website more user-friendly and better for visitors. His professionalism, communication, and willingness to understand my vision have made the whole experience great. Highly recommended!",
  },
  {
    id: "redwanul-haque",
    name: "Redwanul Haque",
    role: "Media Buyer & Web Analytics Expert",
    subline: "Managed $8M+ Ad Spend · 10x+ ROAS",
    badge: "LinkedIn Recommendation",
    badgeType: "linkedin",
    avatar: "/testimonials/redwanul-haque.png",
    highlights: [
      "building clean, functional websites",
      "attention to detail and problem-solving mindset",
    ],
    quote:
      "I have seen Zabed’s journey as a web developer very closely, and I can confidently say his passion for coding is unmatched. He is constantly learning, upgrading his skills, and building clean, functional websites. His attention to detail and problem-solving mindset are truly impressive. Whether it’s a personal project or a freelance gig, he always puts 100% into it. I highly recommend him to anyone looking for a dedicated and talented developer!",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="pt-16 sm:pt-24 border-t border-black/8 scroll-mt-20">
      <div className="space-y-3 mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-3.5 py-1.5 text-xs font-mono font-semibold text-black/60 shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#12A36B]" />
          <span>Client &amp; Peer Proof</span>
        </div>
        <h2 className="font-bricolage text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#1a1a1a]">
          Trusted by <span className="text-[#12A36B]">Founders &amp; Operators.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
        {testimonials.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-[#1FB57A]/35 hover:shadow-md"
          >
            <div className="space-y-4">
              {/* Verification Badge */}
              <div className="flex items-center justify-between gap-2">
                {item.badgeType === "linkedin" ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0A66C2]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#0A66C2]">
                    <FaLinkedinIn className="text-[11px]" />
                    <span>{item.badge}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#12A36B]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#12A36B]">
                    <HiOutlineCheckBadge className="text-sm" />
                    <span>{item.badge}</span>
                  </span>
                )}
              </div>

              {/* Quote */}
              <blockquote className="text-[0.96rem] sm:text-[1rem] leading-[1.75] text-black/75">
                &ldquo;
                <HighlightText
                  text={item.quote}
                  highlights={item.highlights}
                />
                &rdquo;
              </blockquote>
            </div>

            {/* Author */}
            <div className="mt-6 flex items-center gap-3.5 border-t border-black/[0.06] pt-5">
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-black/10 bg-[#f4f4f4]">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#1a1a1a]">
                  {item.name}
                </p>
                <p className="truncate text-xs text-black/55">
                  {item.role} · <span className="font-mono text-[11px] text-black/45">{item.subline}</span>
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
