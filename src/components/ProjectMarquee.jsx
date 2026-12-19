"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import { fetchProjects } from "@/utils/projectApi";
import { fallbackProjects } from "@/data/fallbackProjects";

function isExcludedProject(project) {
  if (!project || !project.image) return true;
  if (project.status === "upcoming") return true;

  const id = String(project.id || project._id || "").toLowerCase();
  const slug = String(project.slug || "").toLowerCase();
  const title = String(project.title || "").toLowerCase();

  if (
    id.includes("payment-tracker") ||
    slug.includes("payment-tracker") ||
    title.includes("payment-tracker") ||
    title.includes("payment tracker")
  ) {
    return true;
  }

  return false;
}

function getCategoryLabel(project) {
  if (Array.isArray(project.categories) && project.categories.length > 0) {
    return project.categories[0];
  }
  if (typeof project.category === "string" && project.category.trim()) {
    return project.category.split(",")[0].trim();
  }
  return "Full Stack";
}

function MarqueeCard({ project }) {
  const detailsId = project.id || project._id;
  const href = project.liveUrl || (detailsId ? `/projects/${detailsId}` : "/projects");
  const isExternal = Boolean(project.liveUrl);

  const cardContent = (
    <div className="group/card w-[280px] sm:w-[340px] shrink-0 rounded-2xl border border-black/10 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#1FB57A]/40 hover:shadow-xl hover:shadow-[#12A36B]/10">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f4f4f4]">
        <Image
          src={project.image}
          alt={project.title || "Project"}
          fill
          sizes="(max-width: 640px) 280px, 340px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover/card:scale-[1.03]"
        />
      </div>

      <div className="flex items-center justify-between gap-2 px-2 pb-1 pt-2.5">
        <div className="min-w-0">
          <p className="truncate text-xs font-bold text-[#1a1a1a] transition-colors group-hover/card:text-[#12A36B]">
            {project.title}
          </p>
          <p className="truncate font-mono text-[10px] text-black/50">
            {getCategoryLabel(project)}
          </p>
        </div>
        <HiOutlineArrowUpRight className="h-3.5 w-3.5 shrink-0 text-black/30 transition-all duration-200 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-[#12A36B]" />
      </div>
    </div>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="block focus:outline-none"
      >
        {cardContent}
      </a>
    );
  }

  return (
    <Link href={href} className="block focus:outline-none">
      {cardContent}
    </Link>
  );
}

export default function ProjectMarquee() {
  const [projects, setProjects] = useState(() =>
    fallbackProjects.filter((p) => !isExcludedProject(p))
  );

  useEffect(() => {
    let active = true;

    fetchProjects()
      .then((data) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const filtered = data.filter((p) => !isExcludedProject(p));
        if (filtered.length > 0) {
          setProjects(filtered);
        }
      })
      .catch(() => {
        // Keep fallbackProjects on error
      });

    return () => {
      active = false;
    };
  }, []);

  if (projects.length === 0) return null;

  return (
    <div className="group/marquee relative w-full overflow-hidden py-2">
      {/* Soft Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#eeeeee] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#eeeeee] to-transparent" />

      <div className="animate-marquee-showcase gap-4 sm:gap-5 group-hover/marquee:[animation-play-state:paused]">
        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          {projects.map((project, index) => (
            <MarqueeCard
              key={project.id || project._id || `marquee-${index}`}
              project={project}
            />
          ))}
        </div>
        <div
          className="flex shrink-0 items-center gap-4 sm:gap-5"
          aria-hidden="true"
        >
          {projects.map((project, index) => (
            <MarqueeCard
              key={`${project.id || project._id || index}-dup`}
              project={project}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
