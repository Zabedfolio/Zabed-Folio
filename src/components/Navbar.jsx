'use client';

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ExperienceModal from "@/components/ExperienceModal";
import EducationModal from "@/components/EducationModal";
import {
  HiOutlineHome,
  HiOutlineFolder,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineMenuAlt4,
  HiOutlineX,
  HiOutlineDocumentText,
  HiOutlineBookOpen,
} from "react-icons/hi";
import { LuBadgeDollarSign } from "react-icons/lu";

function BrandZLogo({ className = "h-11 w-11 sm:h-12 sm:w-12" }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Zabed Mahmud Logo"
    >
      <defs>
        <linearGradient id="zabedZGrad" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22C58B" />
          <stop offset="50%" stopColor="#12A36B" />
          <stop offset="100%" stopColor="#096B45" />
        </linearGradient>
      </defs>
      {/* Top stylized stroke of Z */}
      <path
        d="M14 20 C24 22 58 22 76 14 C79 13 82 16 79 20 L55 48 C53 50 49 50 47 48 L39 40 C37 38 40 34 43 34 L54 34 L28 34 C20 34 14 28 14 20 Z"
        fill="url(#zabedZGrad)"
      />
      {/* Bottom stylized stroke of Z */}
      <path
        d="M86 80 C76 78 42 78 24 86 C21 87 18 84 21 80 L45 52 C47 50 51 50 53 52 L61 60 C63 62 60 66 57 66 L46 66 L72 66 C80 66 86 72 86 80 Z"
        fill="url(#zabedZGrad)"
      />
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [experienceOpen, setExperienceOpen] = useState(false);
  const [educationOpen, setEducationOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("story");

  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["story", "proof-of-work", "process"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.15, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));

    // Also handle top-of-page scroll so Home stays active at scrollY === 0
    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection("story");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const navItems = [
    {
      type: "link",
      href: "/",
      label: "Home",
      icon: HiOutlineHome,
      isActive: pathname === "/" && activeSection === "story",
    },
    {
      type: "link",
      href: "/projects",
      label: "Projects",
      icon: HiOutlineFolder,
      isActive:
        pathname.startsWith("/projects") ||
        (pathname === "/" && activeSection === "proof-of-work"),
    },
    {
      type: "link",
      href: "/case-study",
      label: "Case Study",
      icon: HiOutlineBookOpen,
      isActive: pathname.startsWith("/case-study"),
    },
    {
      type: "button",
      label: "Experience",
      icon: HiOutlineBriefcase,
      onClick: () => setExperienceOpen(true),
    },
    {
      type: "button",
      label: "Education",
      icon: HiOutlineAcademicCap,
      onClick: () => setEducationOpen(true),
    },
    {
      type: "link",
      href: "/service",
      label: "Service",
      icon: LuBadgeDollarSign,
      isActive:
        pathname === "/service" ||
        pathname === "/pricing" ||
        pathname === "/web-dev-services" ||
        pathname === "/fix-maintain" ||
        pathname === "/scale-maintain" ||
        pathname === "/canva-design-service" ||
        pathname === "/ghost-writting-service",
    },
  ];

  return (
    <>
      {/* Desktop Vertical Sidebar Navigation Dock (Expands cleanly on hover to show labels) */}
      <aside className="group/sidebar hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-50 flex-col gap-1.5 w-[58px] hover:w-44 rounded-3xl border border-black/10 bg-white/85 p-2 shadow-xl shadow-black/5 backdrop-blur-xl transition-all duration-300 ease-out overflow-hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.type === "link" && (item.isActive !== undefined ? item.isActive : pathname === item.href);

          return (
            <div key={item.label} className="relative w-full">
              {item.type === "link" ? (
                <Link
                  href={item.href}
                  onClick={item.onClick}
                  aria-label={item.label}
                  className={`relative flex items-center h-10 w-full px-[11px] rounded-2xl transition-all duration-200 ${
                    isActive
                      ? "bg-[#1a1a1a] text-white shadow-md shadow-black/10"
                      : "text-black/60 hover:bg-black/5 hover:text-[#1a1a1a]"
                  }`}
                >
                  <Icon className="text-xl shrink-0" />
                  <span className="ml-3 text-xs font-bold tracking-tight whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-200">
                    {item.label}
                  </span>
                  {isActive && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#1FB57A] shrink-0 opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-200" />
                  )}
                </Link>
              ) : (
                <button
                  onClick={item.onClick}
                  aria-label={item.label}
                  className="relative flex items-center h-10 w-full px-[11px] rounded-2xl text-black/60 hover:bg-black/5 hover:text-[#1a1a1a] transition-all duration-200 cursor-pointer"
                >
                  <Icon className="text-xl shrink-0" />
                  <span className="ml-3 text-xs font-bold tracking-tight whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-200">
                    {item.label}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </aside>

      {/* Top Left Brand "Z" Logo (Same level as Book a free call) */}
      <Link
        href="/"
        aria-label="Zabed Mahmud Home"
        className="hidden md:inline-flex fixed top-3.5 sm:top-4 left-5 sm:left-8 z-50 items-center justify-center transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <BrandZLogo className="h-12 w-12 drop-shadow-sm" />
      </Link>

      {/* Mobile Menu Trigger & Logo */}
      <div className="md:hidden fixed top-4 left-4 z-50 flex items-center gap-2.5">
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white/90 text-[#1a1a1a] shadow-lg backdrop-blur-md">
              <HiOutlineMenuAlt4 className="text-xl" />
            </button>
          </Dialog.Trigger>

          <AnimatePresence>
            {open && (
              <Dialog.Portal forceMount>
                <Dialog.Overlay asChild>
                  <motion.div
                    className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                </Dialog.Overlay>

                <Dialog.Content asChild>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -10 }}
                    className="fixed inset-x-4 top-4 z-[60] rounded-3xl border border-black/10 bg-white p-6 shadow-2xl"
                  >
                    <div className="flex items-center justify-between pb-4 border-b border-black/5">
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#1a1a1a]">
                        Navigation
                      </div>
                      <Dialog.Close asChild>
                        <button className="rounded-full border border-black/10 bg-black/5 p-2 text-[#1a1a1a]">
                          <HiOutlineX className="text-lg" />
                        </button>
                      </Dialog.Close>
                    </div>

                    <div className="flex flex-col py-4 gap-2">
                      {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = item.type === "link" && (item.isActive !== undefined ? item.isActive : pathname === item.href);

                        return item.type === "link" ? (
                          <Link
                            key={item.label}
                            href={item.href}
                            onClick={(e) => {
                              setOpen(false);
                              if (item.onClick) item.onClick(e);
                            }}
                            className={`flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-base font-bold transition-all ${
                              isActive
                                ? "bg-[#1a1a1a] text-white"
                                : "text-black/70 hover:bg-black/5 hover:text-[#1a1a1a]"
                            }`}
                          >
                            <Icon className="text-xl" />
                            <span>{item.label}</span>
                          </Link>
                        ) : (
                          <button
                            key={item.label}
                            onClick={() => {
                              setOpen(false);
                              item.onClick();
                            }}
                            className="flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-base font-bold text-black/70 hover:bg-black/5 hover:text-[#1a1a1a] transition-all w-full text-left"
                          >
                            <Icon className="text-xl" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}

                      {/* Mobile Drawer Resume Link */}
                      <a
                        href="/Zabed_Mahmud_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3.5 rounded-2xl px-4 py-3.5 text-base font-bold text-black/70 hover:bg-black/5 hover:text-[#1a1a1a] transition-all border border-black/8 mt-1 bg-black/[0.02]"
                      >
                        <HiOutlineDocumentText className="text-xl text-[#12A36B]" />
                        <span>View Resume (PDF)</span>
                      </a>
                    </div>
                  </motion.div>
                </Dialog.Content>
              </Dialog.Portal>
            )}
          </AnimatePresence>
        </Dialog.Root>
        <Link
          href="/"
          aria-label="Zabed Mahmud Home"
          className="inline-flex items-center justify-center transition-transform duration-300 active:scale-95"
        >
          <BrandZLogo className="h-10 w-10 drop-shadow-sm" />
        </Link>
      </div>

      {/* Top Right Fixed Action Buttons */}
      <div className="fixed top-4 sm:top-5 right-4 sm:right-8 z-50 flex items-center gap-2 sm:gap-2.5">
        <a
          href="/Zabed_Mahmud_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white/90 hover:bg-white border border-black/10 px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-bold text-[#1a1a1a] shadow-lg shadow-black/5 backdrop-blur-md transition-all duration-300 hover:scale-105 active:scale-95"
          title="View & Download Resume"
        >
          <HiOutlineDocumentText className="text-base text-[#12A36B]" />
          <span>Resume</span>
        </a>

        {pathname !== "/30-min" && (
          <a
            href="https://zabedmahmud.com/30-min"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-4 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-xl shadow-[#12A36B]/25 transition-all duration-300 hover:scale-105 hover:shadow-[#12A36B]/40 active:scale-95 tracking-wide whitespace-nowrap"
          >
            Book a free call
          </a>
        )}
      </div>

      {/* Experience & Education Modals */}
      <ExperienceModal open={experienceOpen} onOpenChange={setExperienceOpen} />
      <EducationModal open={educationOpen} onOpenChange={setEducationOpen} />
    </>
  );
}
