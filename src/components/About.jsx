'use client';

import Image from 'next/image';
import Link from 'next/link';
import mainPic from '@/assets/main-pic.jpg';
import zabedStoryPic from '@/assets/zabed-story.jpg';
import ServicesSection from "@/components/ServicesSection";
import WhoIHelpStrip from "@/components/WhoIHelpStrip";
import ProjectMarquee from "@/components/ProjectMarquee";
import ProductionShowcase from "@/components/ProductionShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import WorkProcess from "@/components/WorkProcess";
import FaqSection from "@/components/FaqSection";
import SiteFooter from "@/components/SiteFooter";
import { HiOutlineArrowRight } from 'react-icons/hi';

export default function About() {
  return (
    <section id="story" className="relative z-10 pt-28 pb-40 sm:pt-36 sm:pb-52 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-16 sm:space-y-24">

          {/* Main Hero Hook & Subline (Instant First Paint) */}
          <div className="space-y-5">
            <h1 className="font-bricolage text-[clamp(2rem,4.8vw,3.9rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-[#1a1a1a]">
              AI can build your website.{" "}
              <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-2">
                <span>But who makes sure it actually</span>
                <span className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="text-[#12A36B]">works?</span>
                  {/* Static Portrait Standing Still After "works?" */}
                  <span className="relative inline-block h-11 w-11 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-2xl overflow-hidden shadow-md shadow-black/10 ring-2 ring-white shrink-0 align-middle">
                    <Image
                      src={mainPic}
                      alt="Zabed Mahmud"
                      fill
                      className="object-cover"
                      priority
                    />
                  </span>
                </span>
              </span>
            </h1>

            <p className="font-bricolage text-base sm:text-[1.28rem] font-bold tracking-tight text-black/75 lg:whitespace-nowrap leading-snug">
              I build, fix and scale websites and web apps for founders and businesses.
            </p>

            {/* Primary Dual CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Link
                href="/30-min"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-6 py-3 text-sm font-extrabold text-white shadow-lg shadow-[#12A36B]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Book a free call</span>
                <HiOutlineArrowRight className="text-base" />
              </Link>

              <a
                href="#services"
                onClick={(e) => {
                  const el = document.getElementById("services");
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white hover:bg-black/[0.03] px-6 py-3 text-sm font-bold text-[#1a1a1a] shadow-sm transition-all hover:border-black/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>See my services</span>
              </a>
            </div>

            <p className="text-xs font-medium text-black/55">
              Fixed-scope pricing · Replies within 24h · No obligation
            </p>
          </div>

          {/* Proof Stats Row + Visual Project Marquee (Instant First Paint) */}
          <div className="space-y-6 pt-1">
            {/* Client-First Outcome Stats Bar (Unified Divided Card) */}
            <div className="rounded-3xl border border-black/10 bg-white shadow-sm grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10">
              <div className="px-6 py-5 sm:py-6 text-center space-y-1">
                <p className="font-bricolage text-3xl sm:text-4xl font-medium tracking-tight text-[#0F8A5A] tabular-nums">
                  99–100
                </p>
                <p className="text-xs sm:text-sm font-normal text-black/60">
                  Google PageSpeed scores
                </p>
              </div>
              <div className="px-6 py-5 sm:py-6 text-center space-y-1">
                <p className="font-bricolage text-3xl sm:text-4xl font-medium tracking-tight text-[#0F8A5A] tabular-nums">
                  1.75x
                </p>
                <p className="text-xs sm:text-sm font-normal text-black/60">
                  faster mobile load (LCP)
                </p>
              </div>
              <div className="px-6 py-5 sm:py-6 text-center space-y-1">
                <p className="font-bricolage text-3xl sm:text-4xl font-medium tracking-tight text-[#0F8A5A] tabular-nums">
                  5+
                </p>
                <p className="text-xs sm:text-sm font-normal text-black/60">
                  live production builds
                </p>
              </div>
            </div>

            {/* Single-Row Visual Project Screenshot Marquee */}
            <ProjectMarquee />
          </div>

          {/* 3-Card Pain-Point Self-Selection Strip */}
          <WhoIHelpStrip />

          {/* Services Section (Build, Fix & Optimize, Care Plans + Free Audit) */}
          <ServicesSection />

          {/* Production Engineering Showcase (Flagship Works) */}
          <ProductionShowcase />

          {/* Client Reviews & LinkedIn Recommendations */}
          <TestimonialsSection />

          {/* Human Story Section ("Hi, I'm Zabed.") */}
          <section className="pt-8 sm:pt-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
              {/* Large Editorial Portrait matching text column height */}
              <div className="lg:col-span-5">
                <div className="relative h-[360px] sm:h-[420px] lg:h-full w-full max-w-sm mx-auto lg:max-w-none overflow-hidden rounded-3xl border border-black/10 bg-white shadow-md">
                  <Image
                    src={zabedStoryPic}
                    alt="Zabed Mahmud"
                    fill
                    sizes="(max-width: 1024px) 384px, 360px"
                    className="object-cover object-[50%_30%] scale-[1.28]"
                  />
                </div>
              </div>

              {/* Story + Big Light-Weight Stats + Core Stack */}
              <div className="lg:col-span-7 space-y-6">
                <h2 className="font-bricolage text-3xl sm:text-4xl lg:text-[2.65rem] font-medium tracking-tight text-[#1a1a1a] leading-[1.12]">
                  Hi, I&apos;m <span className="text-[#0F8A5A]">Zabed.</span>
                </h2>

                <div className="space-y-4 text-base sm:text-[1.125rem] leading-[1.7] text-black/75">
                  <p>
                    I started working with clients in 2021 on contract visual design and video editing, then spent three years running my own store—handling inventory, packing, and accounts myself. Those 5+ years of client deadlines and store operations taught me an order button is only the front; the business lives with everything after the click.
                  </p>
                  <p>
                    Now I bring that same reliability to full-stack web development—building and fixing stores and web apps for founders with fast mobile pages, dependable checkouts, and code that holds up when real customers show up.
                  </p>
                </div>

                {/* 2-Column Hairline Highlights (Big & Light-Weight) */}
                <div className="grid grid-cols-2 gap-x-6 border-t border-black/10 pt-5">
                  <div className="space-y-0.5">
                    <p className="font-bricolage text-2xl sm:text-3xl font-medium tracking-tight text-[#0F8A5A] tabular-nums">
                      1-on-1
                    </p>
                    <p className="text-xs text-black/55">
                      Direct work with me, no middlemen
                    </p>
                  </div>
                  <div className="space-y-0.5">
                    <p className="font-bricolage text-2xl sm:text-3xl font-medium tracking-tight text-[#0F8A5A] tabular-nums">
                      3 days
                    </p>
                    <p className="text-xs text-black/55">
                      Health Check report turnaround
                    </p>
                  </div>
                </div>

                <div className="pt-1">
                  <Link
                    href="/more-about-page"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F8A5A] hover:underline underline-offset-2"
                  >
                    <span>Full background</span>
                    <HiOutlineArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 5-Step Work Process (From Meeting to Launch) */}
          <WorkProcess />

          {/* Common Questions (FAQ) */}
          <FaqSection />

          {/* Minimal Conversion Footer */}
          <SiteFooter />

        </div>
      </div>
    </section>
  );
}