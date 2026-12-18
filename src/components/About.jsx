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
import ProductionShowcase from "@/components/ProductionShowcase";
import WorkProcess from "@/components/WorkProcess";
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

            {/* Smooth Expanding Social Links Bar */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex h-11 items-center justify-center rounded-2xl border border-black/8 bg-black/8 hover:bg-black/15 border border-black/10 px-3.5 text-[#1a1a1a] shadow-sm transition-all duration-300 ease-out hover:shadow-md cursor-pointer overflow-hidden"
                >
                  <Icon className="text-lg shrink-0 text-[#1a1a1a] transition-transform duration-300 group-hover:scale-110" />
                  <span className="max-w-0 opacity-0 whitespace-nowrap overflow-hidden transition-all duration-300 ease-out group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2.5 font-sans text-xs sm:text-sm font-bold text-[#1a1a1a]">
                    {name}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Intro Paragraphs & Proof Stats */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 text-[1.05rem] leading-[1.85] text-black/65 font-normal pt-2"
          >
            <p>
              I&apos;m a Full-Stack Developer from Chittagong, Bangladesh <span className="opacity-100 text-black font-normal inline-block select-none">🇧🇩</span>. I build fast e-commerce stores, SaaS products and AI-powered web apps. I&apos;ve shipped two live client stores, including one that cut mobile load times by 70%.
            </p>

            <p className="leading-[2.2]">
              I use <TechBadge techKey="react" />, <TechBadge techKey="next" />, <TechBadge techKey="express" />, <TechBadge techKey="postgres" />, <TechBadge techKey="mongo" />, <TechBadge techKey="tailwind" />, and <TechBadge techKey="typescript" /> most of the time. My focus is on building clean, high-performance web products, scalable APIs, and intuitive user interfaces.
            </p>

            {/* Proof Stats Row */}
            <div className="pt-2">
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl bg-white border border-black/10 px-4 py-2.5 shadow-sm text-xs sm:text-sm font-mono font-bold text-[#1a1a1a]">
                <span className="text-[#12A36B]">Two live client stores</span>
                <span className="text-black/25">·</span>
                <span>six-developer team led</span>
                <span className="text-black/25">·</span>
                <span>currently contributing to a USA-based vendor project</span>
              </div>
            </div>
          </motion.div>

          {/* Services Section (Build, Fix & Optimize, Care Plans + Waitlist) */}
          <ServicesSection />

          {/* Production Engineering Showcase (Flagship Works) */}
          <ProductionShowcase />

          {/* Section Heading: Little more about me.. */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pt-10 border-t border-black/8"
          >
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-black/35 font-bricolage">
              Little more <span className="text-[#1a1a1a]">about me..</span>
            </h3>
          </motion.div>

          {/* Condensed Story Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3 text-[1.05rem] leading-[1.8] text-black/65 font-normal pb-6"
          >
            <p>
              I started web development in <span className="font-semibold text-[#1a1a1a]">March 2024</span>, hooked by turning raw code into live interactive experiences.
            </p>
            <p>
              In <span className="font-semibold text-[#1a1a1a]">January 2026</span>, I went all-in on the full-stack path—building with React, Next.js, Express.js, MongoDB, PostgreSQL, and REST APIs.
            </p>
            <p>
              My{" "}
              <a
                href="https://zabedfolio.github.io/Knowledge_A01/"
                target="_blank"
                rel="noopener noreferrer"
                className="group/link relative inline-flex items-baseline gap-1 font-semibold text-[#1a1a1a] underline decoration-[#1FB57A]/50 underline-offset-4 transition-all hover:decoration-[#12A36B]"
              >
                first project
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" fill="currentColor" className="mb-0.5 h-2.5 w-2.5 opacity-40 transition-opacity group-hover/link:opacity-100">
                  <path d="M3.5 1.5a.5.5 0 0 0 0 1H8.29L1.65 9.15a.5.5 0 1 0 .7.7L9 3.21V8a.5.5 0 0 0 1 0V2a.5.5 0 0 0-.5-.5H3.5Z" />
                </svg>
              </a>
              {" "}was a knowledge-base platform, and I&apos;m still building real-world apps every day.
            </p>
          </motion.div>

          {/* 5-Step Work Process (From Meeting to Launch) */}
          <WorkProcess />

        </div>
      </div>
    </section>
  );
}