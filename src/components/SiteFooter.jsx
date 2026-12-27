"use client";

import Image from "next/image";
import Link from "next/link";
import { HiOutlineMail, HiOutlineDocumentText } from "react-icons/hi";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import {
  FaFacebookF,
  FaWhatsapp,
  FaTelegramPlane,
  FaLinkedinIn,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";

const footerLinks = [
  { label: "Services", href: "/service" },
  { label: "Projects", href: "/projects" },
  { label: "Case Studies", href: "/case-study" },
  { label: "Book a Call", href: "/30-min" },
];

const socialLinks = [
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
    name: "Facebook",
    icon: FaFacebookF,
    href: "https://www.facebook.com/profile.php?id=61585623848571",
  },
  {
    name: "Resume",
    icon: HiOutlineDocumentText,
    href: "/Zabed_Mahmud_Resume.pdf",
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-16 sm:mt-20 border-t border-black/10 pt-10 pb-8">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        {/* Brand & Reassurance */}
        <div className="space-y-2.5 max-w-md">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/z-logo.png"
              alt="Zabed Mahmud"
              width={28}
              height={28}
              className="h-7 w-auto object-contain"
            />
            <span className="font-bricolage text-base font-bold text-[#1a1a1a]">
              Zabed Mahmud
            </span>
          </Link>
          <p className="text-xs sm:text-sm text-black/55 leading-relaxed">
            Full code ownership · Direct communication · Based in Bangladesh, working worldwide.
          </p>
        </div>

        {/* Navigation & Email */}
        <div className="flex flex-col gap-4 sm:items-end">
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-black/65">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#12A36B]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:zabedfolio@gmail.com"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-mono font-semibold text-[#1a1a1a] shadow-sm transition hover:border-[#1FB57A]/40 hover:text-[#12A36B]"
            >
              <HiOutlineMail className="text-sm" />
              <span>zabedfolio@gmail.com</span>
            </a>

            <a
              href="https://zabedmahmud.com/30-min"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-4 py-2 text-xs font-bold text-white shadow-sm transition"
            >
              <span>Book a free call</span>
              <HiOutlineArrowUpRight className="text-sm" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-black/[0.06] pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <span className="text-[11px] font-mono text-black/40">
          © {new Date().getFullYear()} Zabed Mahmud. All rights reserved.
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {socialLinks.map(({ name, icon: Icon, href }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-black/10 bg-white text-black/65 shadow-xs transition hover:border-[#02B980] hover:text-[#02B980]"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
