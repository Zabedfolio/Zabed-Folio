import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import mainPic from "@/assets/main-pic.jpg";

export default function CaseStudyStickyBooking() {
  return (
    <>
      {/* Desktop: Sticky Bottom-Right Floating Card (xl+) */}
      <aside
        aria-label="Book a 30-min call"
        className="hidden xl:block fixed bottom-6 right-6 z-40 w-72 rounded-3xl border border-black/10 bg-white/95 backdrop-blur-md p-5 shadow-xl shadow-black/10 space-y-3.5"
      >
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-2xl border border-black/10">
            <Image
              src={mainPic}
              alt="Zabed Mahmud"
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="font-bricolage text-sm font-extrabold text-[#1a1a1a] leading-tight">
              Need something similar?
            </p>
            <p className="text-[11px] font-medium text-black/55">
              Fixed scope · Replies within 24h
            </p>
          </div>
        </div>

        <p className="text-xs text-black/65 leading-relaxed">
          Let&apos;s look at your product, fix what&apos;s slowing it down, or plan your next build.
        </p>

        <Link
          href="/30-min"
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#12A36B]/20 transition hover:scale-[1.02]"
        >
          <span>Book a free 30-min call</span>
          <LuArrowRight className="h-3.5 w-3.5" />
        </Link>
      </aside>

      {/* Mobile / Tablet / Laptop (< xl): Clean Bottom Card */}
      <div className="xl:hidden px-4 sm:px-6 pb-16 pt-4 max-w-4xl mx-auto">
        <div className="rounded-3xl border border-black/10 bg-[#f8faf9] p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-black/10">
              <Image
                src={mainPic}
                alt="Zabed Mahmud"
                fill
                sizes="48px"
                className="object-cover object-top"
              />
            </div>
            <div>
              <p className="font-bricolage text-base font-extrabold text-[#1a1a1a]">
                Need a similar build or fix?
              </p>
              <p className="text-xs text-black/60">
                Fixed scope · Replies within 24h · No obligation
              </p>
            </div>
          </div>

          <Link
            href="/30-min"
            className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#1FB57A] to-[#12A36B] hover:from-[#19A36D] hover:to-[#0E8A5A] px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-[#12A36B]/20 transition"
          >
            <span>Book a free 30-min call</span>
            <LuArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
}
