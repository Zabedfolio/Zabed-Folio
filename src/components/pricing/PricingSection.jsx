'use client';

import { useRef, useState } from "react";
import Link from "next/link";
import { HiOutlineArrowRight } from "react-icons/hi";
import { PACKAGES, ADDONS, CUSTOM_SAAS, formatCurrency, getAddonPercentage } from "@/data/pricing";
import ServiceHero from "@/components/ServiceHero";
import BuildProofSection from "@/components/BuildProofSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AfterYouBookStrip from "@/components/AfterYouBookStrip";
import PackageCard from "./PackageCard";
import AddonCard from "./AddonCard";
import SummaryCard from "./SummaryCard";
import FAQAccordion from "./FAQAccordion";

export default function PricingSection() {
  const [selectedPackage, setSelectedPackage] = useState("business"); // default: Business
  const [selectedAddons, setSelectedAddons] = useState([]);
  const radioRefs = useRef([]);

  const handlePackageKeyNavigate = (index, e) => {
    const keysNext = ["ArrowDown", "ArrowRight"];
    const keysPrev = ["ArrowUp", "ArrowLeft"];
    if (!keysNext.includes(e.key) && !keysPrev.includes(e.key)) return;

    e.preventDefault();
    const total = PACKAGES.length;
    const nextIndex = keysNext.includes(e.key)
      ? (index + 1) % total
      : (index - 1 + total) % total;

    const nextPkg = PACKAGES[nextIndex];
    if (nextPkg) {
      setSelectedPackage(nextPkg.id);
      radioRefs.current[nextIndex]?.focus();
    }
  };

  const handleToggleAddon = (addonId) => {
    setSelectedAddons((prev) =>
      prev.includes(addonId) ? prev.filter((id) => id !== addonId) : [...prev, addonId]
    );
  };

  // Calculations (standardized in USD)
  const selectedPkg = PACKAGES.find((p) => p.id === selectedPackage) || PACKAGES[1];
  const basePrice = typeof selectedPkg.price === "number" ? selectedPkg.price : (selectedPkg.price?.USD || 0);

  const isFastTrack = selectedAddons.includes("fast");
  const fastAddon = ADDONS.find((a) => a.id === "fast");
  const fastTrackPct = getAddonPercentage(fastAddon, selectedPkg.id);
  const fastTrackPrice = isFastTrack ? Math.round(basePrice * fastTrackPct) : 0;

  const otherAddonPrices = selectedAddons
    .filter((id) => id !== "fast" && id !== "maintenance")
    .reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      if (!addon) return sum;
      const p = typeof addon.price === "number" ? addon.price : (addon.price?.USD || 0);
      return sum + p;
    }, 0);

  const totalOneTime = basePrice + fastTrackPrice + otherAddonPrices;

  const isMaintenance = selectedAddons.includes("maintenance");
  const maintenanceAddon = ADDONS.find((a) => a.id === "maintenance");
  const recurringMonthly = isMaintenance
    ? (typeof maintenanceAddon?.price === "number" ? maintenanceAddon.price : (maintenanceAddon?.price?.USD || 0))
    : 0;

  const bookingUrl = `/30-min?package=${selectedPkg.id}&addons=${
    selectedAddons.length > 0 ? selectedAddons.join(",") : "none"
  }&currency=USD`;

  return (
    <section id="pricing" className="section-shell scroll-mt-24 pt-24 pb-28 sm:pt-32 sm:pb-36">
      {/* Reusable Service Hero */}
      <ServiceHero
        badge="Build · Fixed scope · Fixed price"
        titleBefore="Launch a site"
        icon="rocket"
        titleAfter="that's ready for real customers"
        subline="Websites, online stores and web apps for founders and growing businesses. Pick a package, add what you need, and see your price instantly."
        ctaLabel="Book a 30-min call →"
        ctaHref="/30-min"
      />

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 sm:pt-14 items-start">
        {/* Left Column: Stack of Cards (approx 55% -> 7 cols on lg) */}
        <div className="lg:col-span-7 space-y-10">
          {/* Package Selection Group */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-black/50">
                1. Select Package (Required)
              </h3>
              <span className="text-xs text-black/40 font-mono">One-time payment</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Select web development package"
              className="space-y-3"
            >
              {PACKAGES.map((pkg, index) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  isSelected={selectedPackage === pkg.id}
                  onSelect={() => setSelectedPackage(pkg.id)}
                  onKeyNavigate={(e) => handlePackageKeyNavigate(index, e)}
                  radioRef={(el) => {
                    radioRefs.current[index] = el;
                  }}
                />
              ))}
            </div>

            <p className="pt-1 text-xs sm:text-sm text-black/55 leading-relaxed">
              Already have a site? You may not need a new build.{" "}
              <Link
                href="/fix-maintain"
                className="group inline-flex items-center gap-1 font-semibold text-[#02B980] hover:underline underline-offset-2"
              >
                <span>See Fix &amp; Optimize services</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>
            </p>
          </div>

          {/* Add-ons Selection Group */}
          <div className="space-y-4 pt-4 border-t border-black/8">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-black/50">
                2. Customize with Add-ons (Optional)
              </h3>
              <span className="text-xs text-black/40 font-mono">Multi-select</span>
            </div>

            <div className="space-y-3">
              {ADDONS.map((addon) => (
                <AddonCard
                  key={addon.id}
                  addon={addon}
                  isChecked={selectedAddons.includes(addon.id)}
                  packageBasePrice={basePrice}
                  selectedPackageId={selectedPkg.id}
                  onToggle={() => handleToggleAddon(addon.id)}
                />
              ))}
            </div>
          </div>

          {/* Custom SaaS / Web App Quote Banner */}
          <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-bricolage text-base sm:text-lg font-extrabold text-[#1a1a1a]">
                  {CUSTOM_SAAS.title}
                </h4>
                <span className="font-mono text-xs font-bold text-[#12A36B]">
                  · {CUSTOM_SAAS.price}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-black/60 leading-relaxed">
                {CUSTOM_SAAS.note}
              </p>
            </div>
            <Link
              href="/30-min"
              className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1a1a1a] hover:bg-black px-4 py-2.5 text-xs font-bold text-white transition whitespace-nowrap"
            >
              <span>Request a quote</span>
              <HiOutlineArrowRight className="text-sm" />
            </Link>
          </div>
        </div>

        {/* Right Column: Sticky Summary Card (approx 45% -> 5 cols on lg) */}
        <div className="lg:col-span-5">
          <SummaryCard
            selectedPackage={selectedPkg}
            selectedAddons={selectedAddons}
            totalOneTime={totalOneTime}
            recurringMonthly={recurringMonthly}
          />
        </div>
      </div>

      {/* Proven in Production (Live UI Screenshots) */}
      <div className="mt-16 sm:mt-20">
        <BuildProofSection heading="Built, shipped and running in production." />
      </div>

      {/* Client Reviews & LinkedIn Recommendations */}
      <TestimonialsSection />

      {/* What Happens After You Book */}
      <div className="mt-14 sm:mt-16">
        <AfterYouBookStrip />
      </div>

      {/* Client FAQs Accordion */}
      <FAQAccordion />

      {/* Mobile Compact Sticky Bottom Bar (< 1024px) */}
      <div className="lg:hidden fixed bottom-4 inset-x-4 z-40">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white/95 p-3.5 shadow-2xl backdrop-blur-md">
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase tracking-wider text-black/50">
              Total ({selectedPkg.name})
            </div>
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-lg font-bold font-bricolage text-[#1a1a1a]">
                {formatCurrency(totalOneTime)}
              </span>
              {recurringMonthly > 0 && (
                <span className="text-[11px] font-mono text-[#12A36B] font-semibold">
                  + {formatCurrency(recurringMonthly)}/mo
                </span>
              )}
            </div>
          </div>

          <Link
            href={bookingUrl}
            style={{ color: "#ffffff" }}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-[#1a1a1a] hover:bg-black px-4 py-2.5 text-xs font-bold !text-white text-white visited:!text-white visited:text-white shadow-md shadow-[#12A36B]/20 transition-transform active:scale-95"
          >
            <span style={{ color: "#ffffff" }} className="!text-white text-white font-bold">Book Call</span>
            <HiOutlineArrowRight style={{ color: "#ffffff" }} className="text-sm !text-white text-white" />
          </Link>
        </div>
      </div>
    </section>
  );
}
