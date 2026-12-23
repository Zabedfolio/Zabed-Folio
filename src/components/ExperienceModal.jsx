'use client';

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { HiOutlineX, HiOutlineChevronDown } from "react-icons/hi";
import { HiOutlineArrowUpRight } from "react-icons/hi2";

const rapidServicesTech = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "Motion",
  "Better Auth",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "Stripe",
  "Leaflet",
  "Vercel",
];

export default function ExperienceModal({ open, onOpenChange }) {
  const [showArcscapeDetails, setShowArcscapeDetails] = useState(false);
  const [showZabedfolioDetails, setShowZabedfolioDetails] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              />
            </Dialog.Overlay>

            <Dialog.Content className="fixed inset-0 z-[101] flex items-center justify-center p-4 sm:p-6 overflow-y-auto outline-none">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-2xl my-auto max-h-[85vh] overflow-y-auto rounded-3xl border border-black/10 bg-white p-6 sm:p-10 shadow-2xl space-y-6 text-[#1a1a1a]"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-black/8 pb-4">
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
                    My Experience & Journey
                  </h2>
                  <Dialog.Close asChild>
                    <button className="rounded-full border border-black/10 bg-black/4 p-2 text-[#1a1a1a] hover:bg-black/8 transition">
                      <HiOutlineX className="text-xl" />
                    </button>
                  </Dialog.Close>
                </div>

                {/* Reverse-Chronological Experience List */}
                <div className="space-y-5 text-sm sm:text-base leading-relaxed text-black/80 font-normal">
                  {/* 1. Arcscape */}
                  <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/arcscape.jpeg"
                          alt="Arcscape"
                          className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-cover shrink-0 shadow-sm transition-transform duration-300 hover:scale-110"
                        />
                        <div>
                          <div className="font-extrabold text-[#1a1a1a] leading-tight">
                            Software Engineer, Arcscape
                          </div>
                          <div className="text-xs font-mono text-black/50">
                            Remote · Nov 2026 - Present
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#12A36B]/10 text-[#0F8A5A] text-[11px] font-mono font-bold">
                        Current
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-black/75 leading-relaxed pt-1">
                      Contributing to frontend engineering, UI refinements, and responsive design on{" "}
                      <a
                        href="https://rapidservices.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#12A36B] underline decoration-[#12A36B]/40 underline-offset-2 hover:text-[#0F8A5A]"
                      >
                        rapidservices.com
                      </a>{" "}
                      using Next.js and React, collaborating with the team through Git branches and code reviews.
                    </p>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => setShowArcscapeDetails((prev) => !prev)}
                        aria-expanded={showArcscapeDetails}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#1a1a1a] shadow-xs transition hover:border-[#1FB57A]/40 hover:text-[#12A36B]"
                      >
                        <span>
                          {showArcscapeDetails ? "Hide" : "View"} Rapidservices details
                        </span>
                        <HiOutlineChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            showArcscapeDetails ? "rotate-180 text-[#12A36B]" : "text-black/50"
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {showArcscapeDetails && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 rounded-xl border border-black/8 bg-white p-3.5 sm:p-4 space-y-3 text-xs text-black/75">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="font-bold text-[#1a1a1a]">
                                  Rapidservices — Moving &amp; Relocation Marketplace
                                </p>
                                <a
                                  href="https://rapidservices.com"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#12A36B] hover:underline"
                                >
                                  <span>rapidservices.com</span>
                                  <HiOutlineArrowUpRight className="h-3 w-3" />
                                </a>
                              </div>

                              <p className="leading-relaxed text-black/70">
                                Owned frontend architecture, UI redesign, and authentication for Rapidservices—migrating the app to Next.js 16 and Tailwind CSS v4, building public, agency, and admin portals, and configuring Supabase/Vercel deployments.
                              </p>

                              <div className="space-y-1.5">
                                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/45">
                                  Key Highlights
                                </p>
                                <ul className="space-y-1.5 list-disc pl-4 leading-relaxed text-black/70">
                                  <li>
                                    <span className="font-semibold text-[#1a1a1a]">Frontend Migration &amp; UI Build:</span> Migrated the frontend to Next.js 16 (App Router) and Tailwind CSS v4 with Satoshi Variable typography; built and redesigned the Homepage, About Us, Be Our Partner, Blog, Legal pages, and the Admin &amp; Agency Dashboards.
                                  </li>
                                  <li>
                                    <span className="font-semibold text-[#1a1a1a]">Booking Tracker &amp; Route Maps:</span> Redesigned Track My Booking (/bookings) with a live SSE + Leaflet route tracker map and updated the Request Quote map flow.
                                  </li>
                                  <li>
                                    <span className="font-semibold text-[#1a1a1a]">Auth &amp; Role-Based Navigation:</span> Integrated Better Auth (dedicated better_auth PostgreSQL schema + Supabase SSL) and Google OAuth 2.0 sign-in/callback handling, redesigned /agency/login and /agency/register, moved admin login to /admin, and built a role-aware Navbar with a floating mobile menu.
                                  </li>
                                  <li>
                                    <span className="font-semibold text-[#1a1a1a]">Database &amp; Deployment Setup:</span> Applied Prisma migrations on Supabase (PostgreSQL) (resolving PgBouncer vs. session-pooler locks) and configured Vercel production env vars and Google Cloud Console OAuth redirect URIs.
                                  </li>
                                </ul>
                              </div>

                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {rapidServicesTech.map((tech) => (
                                  <span
                                    key={tech}
                                    className="rounded-md border border-black/8 bg-[#f7f7f8] px-2 py-0.5 font-mono text-[10px] font-medium text-black/65"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* 2. Zabedfolio */}
                  <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 sm:p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src="/linkedin-company-logo.png"
                          alt="Zabedfolio"
                          className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-cover shrink-0 shadow-sm transition-transform duration-300 hover:scale-110"
                        />
                        <div>
                          <div className="font-extrabold text-[#1a1a1a] leading-tight">
                            Founder, <span className="text-[#12A36B]">Zabedfolio</span>{" "}
                            <span className="font-normal text-black/50">· Freelance</span>
                          </div>
                          <div className="text-xs font-mono text-black/50">
                            Remote · Dec 2026 - Present
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#12A36B]/10 text-[#0F8A5A] text-[11px] font-mono font-bold">
                        Current
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-black/75 leading-relaxed pt-1">
                      Building a website is easy. Building one that actually works for your business is what matters. I help founders, startups, and businesses build, improve, and scale high-performance websites and web applications.
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowZabedfolioDetails((prev) => !prev)}
                        aria-expanded={showZabedfolioDetails}
                        className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-[#1a1a1a] shadow-xs transition hover:border-[#1FB57A]/40 hover:text-[#12A36B]"
                      >
                        <span>
                          {showZabedfolioDetails ? "Hide" : "View"}{" "}services &amp; process
                        </span>
                        <HiOutlineChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            showZabedfolioDetails ? "rotate-180 text-[#12A36B]" : "text-black/50"
                          }`}
                        />
                      </button>

                      <Link
                        href="/free-audit"
                        onClick={() => onOpenChange(false)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#12A36B]/10 px-3 py-1.5 text-xs font-bold text-[#0F8A5A] hover:bg-[#12A36B]/20 transition"
                      >
                        <span>Get a Free 15-Min Audit</span>
                        <HiOutlineArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <AnimatePresence initial={false}>
                      {showZabedfolioDetails && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 rounded-xl border border-black/8 bg-white p-3.5 sm:p-4 space-y-3 text-xs text-black/75">
                            <p className="leading-relaxed text-black/70">
                              From launching a new e-commerce store to fixing performance issues on an existing application, I focus on building practical, scalable solutions.
                            </p>

                            <div className="space-y-1.5">
                              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/45">
                                What I help businesses with
                              </p>
                              <ul className="space-y-1.5 list-disc pl-4 leading-relaxed text-black/70">
                                <li>
                                  <span className="font-semibold text-[#1a1a1a]">Website Development:</span> Business websites, agency portfolios, and personal websites.
                                </li>
                                <li>
                                  <span className="font-semibold text-[#1a1a1a]">E-commerce Development:</span> Custom online stores, payment integrations, checkout systems, and order management.
                                </li>
                                <li>
                                  <span className="font-semibold text-[#1a1a1a]">SaaS &amp; Web Applications:</span> Custom platforms, dashboards, business tools, and MVP development.
                                </li>
                                <li>
                                  <span className="font-semibold text-[#1a1a1a]">Performance Optimization:</span> Improve loading speed, Core Web Vitals, and overall user experience.
                                </li>
                                <li>
                                  <span className="font-semibold text-[#1a1a1a]">Technical Improvements:</span> Fix bugs, resolve technical issues, improve existing codebases, and optimize applications built with traditional or AI-powered tools.
                                </li>
                              </ul>
                            </div>

                            <div className="space-y-1.5">
                              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/45">
                                How I Work
                              </p>
                              <ul className="space-y-1 list-disc pl-4 leading-relaxed text-black/70">
                                <li>Understand your business, goals, and technical requirements.</li>
                                <li>Plan the right solution and development approach.</li>
                                <li>Build, improve, or optimize your website or application.</li>
                                <li>Test, deploy, and help you move forward with confidence.</li>
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* 3. FlyRank AI */}
                  <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 sm:p-5 space-y-2">
                    <div className="flex items-center gap-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/flyrank_logo.jpeg"
                        alt="FlyRank AI"
                        className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-cover shrink-0 shadow-sm transition-transform duration-300 hover:scale-110"
                      />
                      <div>
                        <div className="font-extrabold text-[#1a1a1a] leading-tight">
                          Frontend Developer Intern,{" "}
                          <span className="text-[#12A36B]">FlyRank AI</span>
                        </div>
                        <div className="text-xs font-mono text-black/50">
                          Jul 2026 - Aug 2026
                        </div>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-black/75 leading-relaxed pt-1">
                      Built reusable React components with hooks and props, styled with Tailwind CSS for responsive layouts.
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-black/8 flex justify-end">
                  <Dialog.Close asChild>
                    <button className="rounded-full bg-[#1a1a1a] hover:bg-black px-6 py-2.5 text-xs font-bold text-white transition shadow-md">
                      Close Story
                    </button>
                  </Dialog.Close>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
