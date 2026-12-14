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
import { useEffect, useState } from 'react';
import mainPic from '@/assets/main-pic.jpg';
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

const JOURNEY_START = new Date("2026-01-01T00:00:00+06:00").getTime();

function useJourneyMonths() {
  const [months, setMonths] = useState(9);

  useEffect(() => {
    const now = new Date();
    const start = new Date("2026-01-01T00:00:00+06:00");
    const diffMonths = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth()) + 1;
    setMonths(Math.max(1, diffMonths));
  }, []);

  return months;
}

function useJourneySeconds() {
  const [mounted, setMounted] = useState(false);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    setMounted(true);
    setSeconds(Math.floor((Date.now() - JOURNEY_START) / 1000));
    const id = setInterval(() => {
      setSeconds(Math.floor((Date.now() - JOURNEY_START) / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return mounted ? seconds : null;
}

function formatSeconds(s) {
  return s.toLocaleString("en-US");
}

function AnimatedDigit({ char }) {
  const isDigit = /\d/.test(char);

  if (!isDigit) {
    return <span className="text-[#12A36B]/60 px-[0.5px]">{char}</span>;
  }

  return (
    <span className="inline-block font-mono font-extrabold text-[#12A36B] tabular-nums">
      {char}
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
  const months = useJourneyMonths();
  const seconds = useJourneySeconds();

  return (
    <section id="story" className="relative z-10 pt-28 pb-40 sm:pt-40 sm:pb-56 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-10">

          {/* Main Title Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-3"
          >
            {/* Title Line 1 */}
            <h1 className="font-bricolage text-[clamp(1.85rem,5.2vw,4.5rem)] font-extrabold leading-[1.15] tracking-[-0.04em] text-[#1a1a1a] flex flex-wrap items-center gap-x-2.5 sm:gap-x-3.5 gap-y-2">
              <span>Hey, I&apos;m</span>
              
              {/* Avatar Vector Badge */}
              <span className="relative inline-block h-10 w-10 sm:h-16 sm:w-16 md:h-20 md:w-20 rounded-xl sm:rounded-2xl overflow-hidden shadow-md shadow-black/10 rotate-[-3deg] transition-all duration-300 ease-out hover:rotate-0 hover:scale-110 sm:hover:scale-135 hover:z-30 hover:shadow-2xl hover:shadow-[#12A36B]/30 shrink-0 align-middle">
                <Image
                  src={mainPic}
                  alt="Zabed Mahmud"
                  fill
                  className="object-cover"
                  priority
                />
              </span>

              <span className="text-[#1a1a1a]">Zabed</span>
            </h1>

            {/* Title Line 2 */}
            <h2 className="font-bricolage font-extrabold tracking-[-0.035em] text-[#1a1a1a] space-y-2">
              <span className="block text-[clamp(1.45rem,3.6vw,2.75rem)] leading-[1.15]">
                Full-Stack Developer
              </span>

              <span className="flex flex-wrap lg:flex-nowrap items-center gap-x-2.5 gap-y-2 text-[clamp(1.02rem,2.05vw,1.62rem)] leading-[1.25]">
                {/* E-commerce & SaaS with Icon */}
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="inline-flex items-center justify-center h-7 w-7 sm:h-9 sm:w-9 rounded-xl bg-[#1a1a1a] text-white shadow-md shadow-black/10 transition-transform hover:scale-105 duration-300 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1FB57A]">
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                    </svg>
                  </span>
                  <span>Building high-performance E-commerce,</span>
                </span>

                {/* SaaS & AI-Powered Web Apps with Icon */}
                <span className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span className="inline-flex items-center justify-center h-7 w-7 sm:h-9 sm:w-9 rounded-xl bg-[#1a1a1a] text-white shadow-md shadow-black/10 transition-transform hover:scale-105 duration-300 shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#1FB57A]">
                      <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
                      <rect x="9" y="9" width="6" height="6"></rect>
                      <line x1="9" y1="1" x2="9" y2="4"></line>
                      <line x1="15" y1="1" x2="15" y2="4"></line>
                      <line x1="9" y1="20" x2="9" y2="23"></line>
                      <line x1="15" y1="20" x2="15" y2="23"></line>
                      <line x1="20" y1="9" x2="23" y2="9"></line>
                      <line x1="20" y1="15" x2="23" y2="15"></line>
                      <line x1="1" y1="9" x2="4" y2="9"></line>
                      <line x1="1" y1="15" x2="4" y2="15"></line>
                    </svg>
                  </span>
                  <span>SaaS &amp; AI-powered web apps</span>
                </span>
              </span>
            </h2>

            {/* Smooth Expanding Social Links Bar */}
            <div className="pt-3 flex flex-wrap items-center gap-2.5 sm:gap-3">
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
            <div className="pt-2 space-y-2">
              <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl bg-white border border-black/10 px-4 py-2.5 shadow-sm text-xs sm:text-sm font-mono font-bold text-[#1a1a1a]">
                <span className="text-[#12A36B]">2 live client stores</span>
                <span className="text-black/25">·</span>
                <span>70% faster mobile load</span>
                <span className="text-black/25">·</span>
                <span>6-dev team led</span>
              </div>

              <p className="text-xs sm:text-sm text-black/45 font-normal">
                Building web apps for <span className="font-semibold text-black/65">{months}</span> months —{" "}
                <span className="font-mono font-semibold text-xs text-[#12A36B]/85 tracking-tight tabular-nums inline-flex items-baseline">
                  {seconds !== null ? (
                    formatSeconds(seconds).split("").map((char, i, arr) => {
                      const posFromRight = arr.length - 1 - i;
                      return <AnimatedDigit key={posFromRight} char={char} />;
                    })
                  ) : (
                    <span>...</span>
                  )}
                </span>{" "}
                seconds and counting.
              </p>
            </div>
          </motion.div>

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