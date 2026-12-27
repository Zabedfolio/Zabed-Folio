'use client';

import {
  FaFacebookF,
  FaWhatsapp,
  FaTelegramPlane,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";



import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import mainPic from '@/assets/main-pic.jpg';
import ServicesSection from "@/components/ServicesSection";
import WhoIHelpStrip from "@/components/WhoIHelpStrip";
import ProjectMarquee from "@/components/ProjectMarquee";
import ProductionShowcase from "@/components/ProductionShowcase";
import TestimonialsSection from "@/components/TestimonialsSection";
import WorkProcess from "@/components/WorkProcess";
import FaqSection from "@/components/FaqSection";
import SiteFooter from "@/components/SiteFooter";
import {
  SiReact,
  SiNextdotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiSocketdotio,
  SiDocker,
  SiZod,
  SiReactquery,
  SiJsonwebtokens,
  SiPython,
} from 'react-icons/si';
import { HiOutlineGlobeAlt, HiOutlineCode, HiOutlineArrowRight, HiOutlineDocumentText } from 'react-icons/hi';
import { LuBadgeDollarSign } from 'react-icons/lu';

const TECH_MAP = {
  react: { name: "ReactJS", icon: SiReact, color: "#00B4D8", bg: "rgba(0, 180, 216, 0.1)", border: "rgba(0, 180, 216, 0.25)" },
  next: { name: "NextJS", icon: SiNextdotjs, color: "#1a1a1a", bg: "rgba(0, 0, 0, 0.06)", border: "rgba(0, 0, 0, 0.15)" },
  express: { name: "Express.js", icon: SiExpress, color: "#1a1a1a", bg: "rgba(0, 0, 0, 0.06)", border: "rgba(0, 0, 0, 0.15)" },
  postgres: { name: "PostgreSQL", icon: SiPostgresql, color: "#336791", bg: "rgba(51, 103, 145, 0.1)", border: "rgba(51, 103, 145, 0.25)" },
  mongo: { name: "MongoDB", icon: SiMongodb, color: "#13AA52", bg: "rgba(19, 170, 82, 0.1)", border: "rgba(19, 170, 82, 0.25)" },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4", bg: "rgba(6, 182, 212, 0.1)", border: "rgba(6, 182, 212, 0.25)" },
  typescript: { name: "TypeScript", icon: SiTypescript, color: "#3178C6", bg: "rgba(49, 120, 198, 0.1)", border: "rgba(49, 120, 198, 0.25)" },
  javascript: { name: "JavaScript", icon: SiJavascript, color: "#B89600", bg: "rgba(247, 223, 30, 0.15)", border: "rgba(214, 186, 0, 0.3)" },
  html: { name: "HTML", icon: SiHtml5, color: "#E34F26", bg: "rgba(227, 79, 38, 0.1)", border: "rgba(227, 79, 38, 0.25)" },
  css: { name: "CSS", icon: SiCss, color: "#1572B6", bg: "rgba(21, 114, 182, 0.1)", border: "rgba(21, 114, 182, 0.25)" },
  restapi: { name: "REST APIs", icon: HiOutlineGlobeAlt, color: "#12A36B", bg: "rgba(31, 181, 122, 0.1)", border: "rgba(18, 163, 107, 0.25)" },
  node: { name: "Node.js", icon: SiNodedotjs, color: "#339933", bg: "rgba(51, 153, 51, 0.1)", border: "rgba(51, 153, 51, 0.25)" },
  socketio: { name: "Socket.io", icon: SiSocketdotio, color: "#1a1a1a", bg: "rgba(0, 0, 0, 0.06)", border: "rgba(0, 0, 0, 0.15)" },
  docker: { name: "Docker", icon: SiDocker, color: "#2496ED", bg: "rgba(36, 150, 237, 0.1)", border: "rgba(36, 150, 237, 0.25)" },
  zod: { name: "Zod", icon: SiZod, color: "#3E67B1", bg: "rgba(62, 103, 177, 0.1)", border: "rgba(62, 103, 177, 0.25)" },
  reactquery: { name: "React Query", icon: SiReactquery, color: "#FF4154", bg: "rgba(255, 65, 84, 0.1)", border: "rgba(255, 65, 84, 0.25)" },
  contextapi: { name: "Context API", icon: SiReact, color: "#087EA4", bg: "rgba(8, 126, 164, 0.1)", border: "rgba(8, 126, 164, 0.25)" },
  jwt: { name: "JWT", icon: SiJsonwebtokens, color: "#D63AFF", bg: "rgba(214, 58, 255, 0.1)", border: "rgba(214, 58, 255, 0.25)" },
  python: { name: "Python", icon: SiPython, color: "#3776AB", bg: "rgba(55, 118, 171, 0.1)", border: "rgba(55, 118, 171, 0.25)" },
};

function TechBadge({ name, techKey }) {
  const item = TECH_MAP[techKey] || { name: name || techKey, icon: HiOutlineCode, color: "#12A36B", bg: "rgba(31, 181, 122, 0.1)", border: "rgba(18, 163, 107, 0.2)" };
  const Icon = item.icon;

  return (
    <span
      style={{ backgroundColor: item.bg, borderColor: item.border }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border font-mono text-[11.5px] font-bold align-middle mx-0.5 shadow-sm transition-transform hover:scale-105 duration-200"
    >
      <Icon style={{ color: item.color }} className="h-3.5 w-3.5 shrink-0" />
      <span className="text-[#1a1a1a]">{item.name}</span>
    </span>
  );
}

// Social links bar
const socialLinks = [
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/profile.php?id=61585623848571",
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    href: "https://wa.me/8801979333880",
  },
  {
    name: "Telegram",
    icon: FaTelegramPlane,
    href: "https://t.me/Zabed_Mahmud",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: "https://www.instagram.com/zaabed_maahmud/",
  },
  {
    name: "LinkedIn",
    icon: FaLinkedinIn,
    href: "https://linkedin.com/in/zabedfolio",
  },
  {
    name: "GitHub",
    icon: FaGithub,
    href: "https://github.com/Zabedfolio",
  },
  {
    name: "Resume",
    icon: HiOutlineDocumentText,
    href: "/Zabed_Mahmud_Resume.pdf",
  },
];

export default function About() {
  return (
    <section id="story" className="relative z-10 pt-28 pb-40 sm:pt-36 sm:pb-52 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-10">

          {/* Main Hero Hook & Subline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5"
          >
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
                <span>See our service</span>
              </a>
            </div>

            <p className="text-xs font-medium text-black/55">
              Fixed-scope pricing · Replies within 24h · No obligation
            </p>

            {/* Smooth Expanding Social Links Bar (expands on desktop hover only) */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="group relative inline-flex h-11 items-center justify-center rounded-2xl border border-black/10 bg-black/8 hover:bg-black/15 px-3.5 text-[#1a1a1a] shadow-sm transition-all duration-300 ease-out hover:shadow-md cursor-pointer overflow-hidden"
                >
                  <Icon className="text-lg shrink-0 text-[#1a1a1a] transition-transform duration-300 md:group-hover:scale-110" />
                  <span className="hidden md:inline-block max-w-0 opacity-0 whitespace-nowrap overflow-hidden transition-all duration-300 ease-out md:group-hover:max-w-xs md:group-hover:opacity-100 md:group-hover:ml-2.5 font-sans text-sm font-bold text-[#1a1a1a]">
                    {name}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Proof Stats Row + Visual Project Marquee */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 pt-1"
          >
            {/* Client-First Outcome Stats Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm flex items-center justify-between sm:block">
                <p className="font-bricolage text-lg sm:text-xl font-extrabold text-[#02B980] tabular-nums">
                  99–100 / 100
                </p>
                <p className="text-xs font-medium text-black/65">
                  Live Google PageSpeed Scores
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm flex items-center justify-between sm:block">
                <p className="font-bricolage text-lg sm:text-xl font-extrabold text-[#1a1a1a] tabular-nums">
                  1.75x Faster
                </p>
                <p className="text-xs font-medium text-black/65">
                  Verified Main-Content Load (LCP)
                </p>
              </div>
              <div className="rounded-2xl border border-black/10 bg-white px-4 py-3 shadow-sm flex items-center justify-between sm:block">
                <p className="font-bricolage text-lg sm:text-xl font-extrabold text-[#1a1a1a]">
                  Live Stores &amp; US SaaS
                </p>
                <p className="text-xs font-medium text-black/65">
                  Shipped &amp; Maintained in Production
                </p>
              </div>
            </div>

            {/* Single-Row Visual Project Screenshot Marquee */}
            <ProjectMarquee />
          </motion.div>

          {/* 3-Card Pain-Point Self-Selection Strip */}
          <WhoIHelpStrip />

          {/* Services Section (Build, Fix & Optimize, Care Plans + Free Audit) */}
          <ServicesSection />

          {/* Production Engineering Showcase (Flagship Works) */}
          <ProductionShowcase />

          {/* Client Reviews & LinkedIn Recommendations */}
          <TestimonialsSection />

          {/* Core Tech Stack */}
          <div className="rounded-3xl border border-black/8 bg-white p-6 sm:p-8 shadow-sm">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#12A36B] mb-3">
              Tech Stack
            </p>
            <p className="text-[1.02rem] leading-[2.1] text-black/65 font-normal">
              I&apos;m Zabed, a Full-Stack Developer from Chittagong, Bangladesh <span className="opacity-100 text-black font-normal inline-block select-none">🇧🇩</span> — shipping fast, reliable products with <TechBadge techKey="react" />, <TechBadge techKey="next" />, <TechBadge techKey="node" />, <TechBadge techKey="express" />, <TechBadge techKey="postgres" />, <TechBadge techKey="mongo" />, <TechBadge techKey="tailwind" />, <TechBadge techKey="typescript" />, <TechBadge techKey="socketio" />, <TechBadge techKey="docker" />, <TechBadge techKey="zod" />, <TechBadge techKey="reactquery" />, <TechBadge techKey="contextapi" />, <TechBadge techKey="jwt" />, and <TechBadge techKey="python" />.
            </p>
          </div>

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