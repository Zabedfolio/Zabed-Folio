'use client';

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HiOutlineExternalLink, HiOutlineX } from "react-icons/hi";
import { fetchProjects } from "@/utils/projectApi";

export default function ExperienceModal({ open, onOpenChange }) {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    if (open) {
      fetchProjects()
        .then((data) => {
          if (Array.isArray(data)) {
            setProjects(data);
          }
        })
        .catch(() => {});
    }
  }, [open]);

  const getProjectLink = (keyword) => {
    if (!projects || projects.length === 0) return null;
    const match = projects.find(
      (p) =>
        p.title?.toLowerCase().includes(keyword.toLowerCase()) ||
        p.id?.toLowerCase().includes(keyword.toLowerCase()) ||
        p._id?.toLowerCase().includes(keyword.toLowerCase())
    );
    return match ? `/projects/${match._id || match.id}` : null;
  };

  const flixoraHref = getProjectLink("flixora");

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
                      Building and testing product features with Next.js, React and Node.js. Collaborating through Git branches and code reviews.
                    </p>
                  </div>

                  {/* 2. Programming Hero Endgame */}
                  <div className="rounded-2xl border border-black/8 bg-black/[0.02] p-4 sm:p-5 space-y-2">
                    <div className="flex items-center gap-2.5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/endgame.webp"
                        alt="Programming Hero Endgame"
                        className="h-8 w-8 sm:h-9 sm:w-9 rounded-md object-contain shrink-0 bg-[#1a1a1a] p-1 shadow-sm transition-transform duration-300 hover:scale-110"
                      />
                      <div>
                        <div className="font-extrabold text-[#931BFD] leading-tight">
                          Team Lead &amp; Scrum Leader, Programming Hero Endgame
                        </div>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm text-black/75 leading-relaxed pt-1">
                      Led a six-developer team as scrum leader and team lead. Delivered{" "}
                      {flixoraHref ? (
                        <Link
                          href={flixoraHref}
                          onClick={() => onOpenChange(false)}
                          className="font-extrabold text-[#12A36B] underline decoration-[#1FB57A]/50 underline-offset-4 hover:decoration-[#12A36B] transition-all inline-flex items-baseline gap-1"
                        >
                          <span>Flixora</span>
                          <HiOutlineExternalLink className="h-3.5 w-3.5 inline text-[#12A36B]" />
                        </Link>
                      ) : (
                        <a
                          href="https://flixora-client.vercel.app"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-extrabold text-[#12A36B] underline decoration-[#1FB57A]/50 underline-offset-4 hover:decoration-[#12A36B] transition-all inline-flex items-baseline gap-1"
                        >
                          <span>Flixora</span>
                          <HiOutlineExternalLink className="h-3.5 w-3.5 inline text-[#12A36B]" />
                        </a>
                      )}
                      , a streaming and cinema booking platform with seat holds, Stripe subscriptions and QR tickets.
                    </p>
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

                  {/* MERN Stack Foundation */}
                  <div className="pt-2 flex items-center gap-2.5 text-xs sm:text-sm text-black/70">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/programming-hero.png"
                      alt="Programming Hero"
                      className="h-7 w-7 rounded-md object-contain shrink-0 shadow-sm"
                    />
                    <p>
                      Learned the MERN stack through{" "}
                      <span className="font-extrabold text-[#AE2ED6]">Programming Hero</span> (Jan 2026).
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
