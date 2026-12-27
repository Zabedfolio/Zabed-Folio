import Link from "next/link";
import Navbar from "@/components/Navbar";
import ServiceHero from "@/components/ServiceHero";
import FreeAuditForm from "@/components/FreeAuditForm";
import FixProofSection from "@/components/FixProofSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import { HighlightText } from "@/components/HighlightText";
import {
  LuCircleAlert,
  LuGauge,
  LuListChecks,
  LuSmartphone,
} from "react-icons/lu";

export const metadata = {
  title: "Free 15-Min Website Audit — Zabed Mahmud",
  description:
    "Send your URL and get a free 15-minute video audit showing what's slowing your website down, breaking on mobile, and what to fix first — delivered in 48 hours.",
};

const auditChecks = [
  {
    icon: LuGauge,
    title: "Mobile Speed & Core Web Vitals",
    detail:
      "I inspect heavy images, render-blocking scripts, LCP, and layout shifts hurting mobile visitors.",
  },
  {
    icon: LuSmartphone,
    title: "Mobile UX & Checkout Walkthrough",
    detail:
      "I click through your key pages and checkout/forms on mobile to spot friction or broken layouts.",
  },
  {
    icon: LuCircleAlert,
    title: "Visible Console & Network Errors",
    detail:
      "I check browser console errors, failing API calls, 404s, and hydration warnings in production.",
  },
  {
    icon: LuListChecks,
    title: "Top 3 Priority Fixes",
    detail:
      "You get a clear, plain-English action list in a 15-minute video you can share with your team or have me fix.",
  },
];

export default function FreeAuditPage() {
  return (
    <div className="relative min-h-screen bg-[#eeeeee] text-[#1a1a1a] selection:bg-[#1FB57A]/20">
      <Navbar />
      <main className="relative z-10 pt-24 pb-28 sm:pt-32 sm:pb-36 px-4 sm:px-6 lg:px-8 md:pl-24">
        <div className="max-w-5xl mx-auto space-y-16">
          {/* Hero */}
          <ServiceHero
            badge="Free · 15-Min Video Audit"
            titleBefore="Get a free audit"
            icon="video"
            titleAfter="of your live site"
            subline="Drop your URL below. I'll record a short, personalized video showing what's slowing your site down, what's breaking on mobile, and what to fix first — no sales call required."
            ctaLabel="Request Free Audit ↓"
            ctaHref="#audit-form"
          />

          {/* 2-Column Core Block: What You Get + Request Form */}
          <div
            id="audit-form"
            className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: What I Check + Scope Boundary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#02B980]">
                  What You&apos;ll Get in 48 Hours
                </p>
                <h2 className="font-bricolage text-2xl sm:text-3xl font-extrabold text-[#1a1a1a] leading-tight">
                  15 minutes of honest, actionable feedback.
                </h2>
                <HighlightText
                  as="p"
                  text="Delivered in 48 hours with zero sales pressure — just clear, prioritized fixes."
                  highlights={["48 hours", "zero sales pressure"]}
                  className="text-xs sm:text-sm text-black/65 leading-relaxed"
                />
              </div>

              <div className="space-y-3">
                {auditChecks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-black/8 bg-white p-4 shadow-sm flex items-start gap-3.5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#02B980]/10 text-[#02B980]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="space-y-0.5">
                        <h3 className="text-sm font-bold text-[#1a1a1a]">
                          {item.title}
                        </h3>
                        <p className="text-xs text-black/60 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Scope Boundary */}
              <div className="rounded-2xl border border-black/8 bg-white/70 p-4 text-xs text-black/65 leading-relaxed">
                <strong className="text-[#1a1a1a]">Scope note:</strong> The free
                audit is a 15-minute screen-recorded review of your top 3
                issues. Need a full written code-level diagnostic or hands-on
                repair?{" "}
                <Link
                  href="/fix-maintain"
                  className="font-semibold text-[#02B980] hover:underline underline-offset-2"
                >
                  See the $129 Production Health Check &amp; Fix services →
                </Link>
              </div>
            </div>

            {/* Right: Request Form */}
            <div className="lg:col-span-7">
              <FreeAuditForm />
            </div>
          </div>

          {/* Proof & Testimonials */}
          <FixProofSection />
          <TestimonialsSection />
        </div>
      </main>
    </div>
  );
}
